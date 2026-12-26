import { defineConfig, devices } from "@playwright/test";

const url = "http://localhost:4329";

export default defineConfig({
  testDir: "tests",
  fullyParallel: true,
  forbidOnly: Boolean(process.env["CI"]),
  reporter: "list",
  use: { baseURL: url },
  projects: [{ name: "chromium", use: devices["Desktop Chrome"] }],
  webServer: {
    // Without --ignore-lock, Astro moves the server to the background when an AI agent runs it.
    command: "astro preview --port 4329 --ignore-lock",
    url,
    reuseExistingServer: false,
  },
});
