import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

/** One file per story and language, such as `diapason/es.md`. */
const story = defineCollection({
  loader: glob({ base: "./src/content", pattern: "*/*.md" }),
  schema: z.strictObject({
    title: z.string(),
    /** What the object on the desk says under its name. */
    label: z.string(),
    description: z.string(),
    sketches: z
      .strictObject({
        note: z.string(),
        captions: z.tuple([z.string(), z.string(), z.string()]),
      })
      .optional(),
  }),
});

export const collections = { story };
