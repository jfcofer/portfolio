/** Makes the files that are pictures of a page, after `astro build`: the CV as PDF and the preview of shared links. */
import { existsSync } from "node:fs";
import { join } from "node:path";
import { chromium } from "@playwright/test";
import { locales, path } from "../src/i18n/index.ts";
import { site } from "../infra/domains.ts";

const dist = "dist";
const browser = await chromium.launch();
try {
  const context = await browser.newContext({
    viewport: { width: 1200, height: 630 },
    reducedMotion: "reduce",
  });
  // Answer from the build under the real address, so links in the PDF are the public ones.
  await context.route("**/*", async (route) => {
    const { origin, pathname } = new URL(route.request().url());
    const file = [pathname, `${pathname}.html`, `${pathname}index.html`]
      .map((name) => join(dist, name))
      .find((name) => /\.\w+$/.test(name) && existsSync(name));
    if (origin === site && file) await route.fulfill({ path: file });
    else throw new Error(`Not in the build: ${route.request().url()}`);
  });

  const page = await context.newPage();
  for (const locale of locales) {
    await page.goto(site + path(locale), { waitUntil: "networkidle" });
    // A shared link already shows the name, so its picture is the whole desk.
    await page.evaluate(() => {
      for (const el of document.querySelectorAll<HTMLElement>(
        ".site-header, .intro, #lamp-switch",
      ))
        el.style.display = "none";
      const { style, scrollHeight } = document.body;
      style.zoom = String(innerHeight / scrollHeight);
    });
    await page.screenshot({ path: join(dist, `${path(locale, "share")}.png`) });

    const cv = path(locale, "cv");
    await page.goto(site + cv, { waitUntil: "networkidle" });
    await page.pdf({
      path: join(dist, `${cv}.pdf`),
      preferCSSPageSize: true,
      tagged: true,
    });
  }
} finally {
  await browser.close();
}
