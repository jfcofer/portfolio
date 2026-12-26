import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "portfolio",
    compatibilityDate: "2026-12-25",
    domains: ["jfcofer.com"],
    workersDev: false,
    previewUrls: false,
    assets: { notFoundHandling: "404-page" },
  },
});
