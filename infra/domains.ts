/** What the domains must look like from the outside. `pnpm check:live` compares it with reality. */

export const site = "https://jfcofer.com";

const lockedMail = {
  MX: ["0 ."],
  TXT: ["v=spf1 -all"],
};

const everyZone = {
  NS: ["emma.ns.cloudflare.com.", "reese.ns.cloudflare.com."],
  dmarc: "v=DMARC1; p=reject; sp=reject; adkim=s; aspf=s;",
  /** Must be allowed to issue. Cloudflare adds its other certificate partners by itself. */
  caa: "letsencrypt.org",
};

export const zones = {
  "jfcofer.com": { ...everyZone, ...lockedMail },
  "jfcofer.dev": { ...everyZone, ...lockedMail },
};

/** Hosts that answer every path with a 301 to the same path on `site`. */
export const redirectHosts = [
  "www.jfcofer.com",
  "jfcofer.dev",
  "www.jfcofer.dev",
];

export const hsts = "max-age=31536000; includeSubDomains";

/** Fail this many days before a registration runs out. */
export const expiryWarningDays = 60;
