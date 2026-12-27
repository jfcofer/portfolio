import type { Locale } from "../i18n/index.ts";

/** The parts of a life that the objects on the desk open, in reading order, with their addresses. */
export const stories = {
  music: { en: "music", es: "musica" },
  software: { en: "software", es: "software" },
  teaching: { en: "teaching", es: "ensenar" },
  studies: { en: "studies", es: "estudios" },
} satisfies Record<string, Record<Locale, string>>;

export type Story = keyof typeof stories;
export const storyNames = Object.keys(stories) as Story[];
