import sitemap from "@astrojs/sitemap";
import { defineConfig, fontProviders } from "astro/config";
import { site } from "./infra/domains.ts";
import { defaultLocale, locales } from "./src/i18n/index.ts";

export default defineConfig({
  site,
  // The highlighter needs inline styles, which the security policy blocks.
  markdown: { syntaxHighlight: false },
  trailingSlash: "never",
  // One file per page, so Cloudflare finds a 404.html for each language.
  build: { format: "file" },
  i18n: { locales: [...locales], defaultLocale },
  fonts: [
    {
      provider: fontProviders.local(),
      name: "Atkinson Hyperlegible Next",
      cssVariable: "--font-body",
      fallbacks: ["sans-serif"],
      options: {
        variants: [
          {
            src: [
              new URL(
                import.meta
                  .resolve("@fontsource-variable/atkinson-hyperlegible-next/files/atkinson-hyperlegible-next-latin-wght-normal.woff2"),
              ),
            ],
            weight: "200 800",
            style: "normal",
          },
        ],
      },
    },
  ],
  integrations: [
    sitemap({
      filter: (page) => !page.endsWith("/404"),
      i18n: { defaultLocale, locales: { en: "en", es: "es" } },
    }),
  ],
  security: {
    csp: {
      directives: [
        "default-src 'none'",
        "img-src 'self'",
        "font-src 'self'",
        "base-uri 'none'",
        "form-action 'none'",
      ],
    },
  },
});
