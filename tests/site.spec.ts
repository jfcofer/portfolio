import { globSync } from "node:fs";
import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

/** Every page of the build, so a new one is tested without being listed. */
const pages = globSync("**/*.html", { cwd: "dist" }).map(
  (file) => `/${file.replace(/(^index)?\.html$/, "")}`,
);

for (const page of pages) {
  for (const colorScheme of ["light", "dark"] as const) {
    test(`${page} is accessible in ${colorScheme} mode`, async ({
      page: tab,
    }) => {
      await tab.emulateMedia({ colorScheme });
      await tab.goto(page);
      const { violations } = await new AxeBuilder({ page: tab }).analyze();
      expect(violations).toEqual([]);
    });
  }

  test(`${page} fits a 320px screen and logs no errors`, async ({
    page: tab,
  }) => {
    const errors: string[] = [];
    // A missing page answers 404 by design; everything else logged is a fault.
    tab.on("console", (m) => {
      if (m.type() === "error" && !m.location().url.endsWith("/404"))
        errors.push(m.text());
    });
    tab.on("pageerror", (e) => errors.push(e.message));
    await tab.setViewportSize({ width: 320, height: 640 });
    await tab.goto(page);
    const overflow = await tab.evaluate(
      () =>
        document.documentElement.scrollWidth -
        document.documentElement.clientWidth,
    );
    expect(overflow).toBe(0);
    expect(errors).toEqual([]);
  });

  test(`${page} has no broken internal links`, async ({
    page: tab,
    request,
  }) => {
    await tab.goto(page);
    const hrefs = await tab
      .locator("[href^='/']")
      .evaluateAll((els) => els.map((el) => el.getAttribute("href") ?? ""));
    expect(hrefs.length).toBeGreaterThan(0);
    for (const href of new Set(hrefs)) {
      expect((await request.get(href)).status(), href).toBe(200);
    }
  });
}
