import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";
import { defaultLocale, locales } from "./src/i18n/index.ts";

export default defineConfig({
  site: "https://jfcofer.com",
  trailingSlash: "never",
  // One file per page, so Cloudflare finds a 404.html for each language.
  build: { format: "file" },
  i18n: { locales: [...locales], defaultLocale },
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
