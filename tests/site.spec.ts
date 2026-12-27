import { globSync } from "node:fs";
import { gzipSync } from "node:zlib";
import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { storyNames } from "../src/content/stories.ts";
import { locales, path } from "../src/i18n/index.ts";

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

for (const locale of locales) {
  const home = path(locale);

  test(`${home} works without JavaScript`, async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false });
    const tab = await context.newPage();
    await tab.goto(home);
    await expect(tab.getByRole("button")).toHaveCount(0);
    for (const story of storyNames) {
      await tab.locator(`a[href="${path(locale, story)}"]`).click();
      await expect(tab.locator("h1")).toBeVisible();
      await expect(tab.getByRole("button")).toHaveCount(0);
      await tab.goBack();
    }
    await context.close();
  });

  test(`${home} opens every object by keyboard`, async ({
    page: tab,
  }, info) => {
    test.skip(info.project.name === "webkit", "Safari skips links by default");
    await tab.goto(home);
    const reached = new Set<string | null>();
    for (let i = 0; i < 20; i++) {
      await tab.keyboard.press("Tab");
      reached.add(
        await tab.evaluate(
          () => document.activeElement?.getAttribute("href") ?? null,
        ),
      );
    }
    for (const page of [...storyNames, "cv"])
      expect(reached).toContain(path(locale, page));
  });

  test(`${home} is still when motion is reduced`, async ({ page: tab }) => {
    await tab.emulateMedia({ reducedMotion: "reduce" });
    await tab.goto(home);
    const moving = () => tab.evaluate(() => document.getAnimations().length);
    expect(await moving()).toBe(0);
    for (const story of storyNames) {
      await tab.locator(`a.${story}`).hover();
      expect(await moving()).toBe(0);
    }
  });
}

test("the lamp changes the light and every page remembers it", async ({
  page: tab,
}) => {
  await tab.emulateMedia({ colorScheme: "light", reducedMotion: "reduce" });
  const background = () =>
    tab.evaluate(() => getComputedStyle(document.body).backgroundColor);
  await tab.goto("/");
  const day = await background();
  await tab.getByRole("button").click();
  const night = await background();
  expect(night).not.toBe(day);
  await tab.goto("/es/cv");
  expect(await background()).toBe(night);
  await tab.goto("/");
  await tab.getByRole("button").click();
  expect(await background()).toBe(day);
});

test("the pen draws when the notebook is touched, on a first visit", async ({
  page: tab,
}) => {
  await tab.goto("/");
  await expect(tab.locator("html")).toHaveAttribute("data-arrived", "");
  await tab.locator("a.teaching").hover();
  const moving = await tab.evaluate(() =>
    document
      .getAnimations()
      .map(({ effect }) =>
        (effect as KeyframeEffect).target?.getAttribute("class"),
      ),
  );
  expect(moving).toEqual(expect.arrayContaining(["doodle", "pen"]));
});

test("a string swings when struck and comes to rest", async ({ page: tab }) => {
  await tab.goto("/music");
  const string = tab.getByRole("button", { name: "string 6" });
  const line = string.locator("path");
  const rest = await line.getAttribute("d");
  for (const strike of [
    () => string.click(),
    async () => {
      await string.focus();
      await tab.keyboard.press("Enter");
    },
  ]) {
    await strike();
    await expect(line).not.toHaveAttribute("d", rest!);
    await expect(line).toHaveAttribute("d", "M24 0Q24.0 100 24 200");
  }
});

test("the sketchpad takes a line and clears it", async ({ page: tab }) => {
  await tab.goto("/teaching");
  const pad = tab.locator("#sketchpad");
  await pad.scrollIntoViewIfNeeded();
  const box = (await pad.boundingBox())!;
  await tab.mouse.move(box.x + 40, box.y + 40);
  await tab.mouse.down();
  await tab.mouse.move(box.x + 160, box.y + 120, { steps: 12 });
  await tab.mouse.up();
  await expect(pad.locator("path")).toHaveCount(1);
  await tab.getByRole("button", { name: "Clear" }).click();
  await expect(pad.locator("path")).toHaveCount(0);
});

test("the home page stays light", async ({ page: tab }) => {
  const KB = 1024;
  let total = 0;
  let scripts = 0;
  const loaded: Promise<void>[] = [];
  tab.on("response", (response) => {
    loaded.push(
      response.body().then((body) => {
        const size = gzipSync(body).length;
        total += size;
        if (response.request().resourceType() === "script") scripts += size;
      }),
    );
  });
  await tab.goto("/", { waitUntil: "networkidle" });
  await Promise.all(loaded);
  const inline = await tab
    .locator("script:not([src])")
    .evaluateAll((els) => els.map((el) => el.textContent).join(""));
  scripts += gzipSync(inline).length;
  expect(scripts).toBeLessThan(15 * KB);
  expect(total).toBeLessThan(200 * KB);
  console.log(`home: ${total} bytes in total, ${scripts} of script`);
});
