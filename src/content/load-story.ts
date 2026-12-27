import { getEntry } from "astro:content";
import type { Locale } from "../i18n/index.ts";
import type { Story } from "./stories.ts";

/** Fails the build when a story lacks a language. */
export async function loadStory(story: Story, locale: Locale) {
  const entry = await getEntry("story", `${story}/${locale}`);
  if (!entry) throw new Error(`Missing src/content/${story}/${locale}.md`);
  return entry;
}
