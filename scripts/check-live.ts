/** Compares the live domains with infra/domains.ts and public/_headers. Read-only. */
import { readFile } from "node:fs/promises";
import {
  expiryWarningDays,
  hsts,
  redirectHosts,
  site,
  zones,
} from "../infra/domains.ts";

const failures: string[] = [];
const timeout = () => AbortSignal.timeout(15_000);

async function check(name: string, run: () => Promise<string | undefined>) {
  let problem: string | undefined;
  try {
    problem = await run();
  } catch (error) {
    const { message, cause } = error as Error;
    problem = cause instanceof Error ? `${message}: ${cause.message}` : message;
  }
  console.log(
    `${problem ? "FAIL" : "ok  "} ${name}${problem ? `: ${problem}` : ""}`,
  );
  if (problem) failures.push(name);
}

const differs = (actual: unknown, expected: unknown) =>
  JSON.stringify(actual) === JSON.stringify(expected)
    ? undefined
    : `expected ${JSON.stringify(expected)}, got ${JSON.stringify(actual)}`;

async function dns(name: string, type: string) {
  const response = await fetch(
    `https://cloudflare-dns.com/dns-query?name=${name}&type=${type}&do=1`,
    { headers: { accept: "application/dns-json" }, signal: timeout() },
  );
  const body = (await response.json()) as {
    AD: boolean;
    Answer?: { type: number; data: string }[];
  };
  const RRSIG = 46;
  const records = (body.Answer ?? [])
    .filter((answer) => answer.type !== RRSIG)
    // Long TXT records arrive as several quoted strings that belong together.
    .map((answer) => answer.data.replaceAll('" "', "").replace(/^"|"$/g, ""));
  return { signed: body.AD, records: records.sort() };
}

async function expiry(zone: string) {
  const server = zone.endsWith(".dev")
    ? "https://pubapi.registry.google/rdap"
    : "https://rdap.verisign.com/com/v1";
  const response = await fetch(`${server}/domain/${zone}`, {
    signal: timeout(),
  });
  const { events } = (await response.json()) as {
    events: { eventAction: string; eventDate: string }[];
  };
  const date = events.find(
    (event) => event.eventAction === "expiration",
  )?.eventDate;
  if (!date) return "no expiry date found";
  const days = Math.floor((Date.parse(date) - Date.now()) / 86_400_000);
  return days < expiryWarningDays ? `expires in ${days} days` : undefined;
}

/** Cloudflare injects scripts only into pages it serves to browsers, so ask as one. */
const browser = {
  accept: "text/html",
  "user-agent":
    "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36",
};

const visit = (url: string) =>
  fetch(url, { headers: browser, redirect: "manual", signal: timeout() });

async function redirects(from: string, to: string) {
  const response = await visit(from);
  return differs(
    [response.status, response.headers.get("location")],
    [301, to],
  );
}

async function expectedHeaders() {
  const text = await readFile(
    new URL("../public/_headers", import.meta.url),
    "utf8",
  );
  const everyPath =
    text.split(/\n(?=\/)/).find((block) => block.startsWith("/*\n")) ?? "";
  return [...everyPath.matchAll(/^\s+([\w-]+): (.+)$/gm)].map(
    ([, name, value]) => [name, value] as [string, string],
  );
}

const checks: Promise<void>[] = [];

for (const [zone, expected] of Object.entries(zones)) {
  checks.push(
    check(`${zone} DNSSEC and NS`, async () => {
      const { signed, records } = await dns(zone, "NS");
      return signed
        ? differs(records, expected.NS)
        : "DNSSEC does not validate";
    }),
    check(`${zone} MX`, async () =>
      differs((await dns(zone, "MX")).records, expected.MX),
    ),
    check(`${zone} TXT`, async () =>
      differs((await dns(zone, "TXT")).records, expected.TXT),
    ),
    check(`${zone} DMARC`, async () =>
      differs((await dns(`_dmarc.${zone}`, "TXT")).records, [expected.dmarc]),
    ),
    check(`${zone} CAA`, async () =>
      (await dns(zone, "CAA")).records.length > 0
        ? undefined
        : "no CAA records",
    ),
    check(`${zone} registration`, () => expiry(zone)),
  );
}

for (const host of redirectHosts) {
  checks.push(
    check(`${host} redirect`, () =>
      redirects(`https://${host}/a/b?c=d`, `${site}/a/b?c=d`),
    ),
    check(`${host} plain HTTP`, async () => {
      const { status, headers } = await visit(`http://${host}/`);
      const target = headers.get("location") ?? "";
      return status === 301 && target.startsWith("https://")
        ? undefined
        : `${status} ${target}`;
    }),
  );
}

checks.push(
  check("site plain HTTP", () =>
    redirects(site.replace("https", "http") + "/", `${site}/`),
  ),
  ...["/", "/es", "/robots.txt", "/sitemap-index.xml"].map((page) =>
    check(`site ${page}`, async () =>
      differs((await visit(site + page)).status, 200),
    ),
  ),
  ...["/missing", "/es/missing"].map((page) =>
    check(`site ${page}`, async () =>
      differs((await visit(site + page)).status, 404),
    ),
  ),
  check("site HSTS", async () =>
    differs((await visit(site)).headers.get("strict-transport-security"), hsts),
  ),
  check("site has no injected scripts", async () => {
    const html = await (await visit(site)).text();
    return /cloudflareinsights|cdn-cgi/.test(html)
      ? "Cloudflare adds a script"
      : undefined;
  }),
  ...(await expectedHeaders()).map(([name, value]) =>
    check(`site ${name}`, async () =>
      differs((await visit(site)).headers.get(name), value),
    ),
  ),
);

await Promise.all(checks);
if (failures.length > 0) {
  console.error(`\n${failures.length} of ${checks.length} checks failed.`);
  process.exit(1);
}
