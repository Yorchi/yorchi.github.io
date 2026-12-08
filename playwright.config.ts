import { defineConfig } from "@playwright/test";

const baseURL = "http://127.0.0.1:41739";

export default defineConfig({
  testDir: "./tests/e2e",
  forbidOnly: Boolean(process.env.CI),
  workers: 2,
  timeout: 60_000,
  use: {
    baseURL,
    browserName: "chromium",
    trace: "retain-on-failure",
  },
  webServer: {
    command: "node tests/e2e/serve-static.mjs",
    url: baseURL,
    reuseExistingServer: false,
  },
  projects: [
    { name: "desktop", use: { viewport: { width: 1440, height: 900 } } },
    {
      name: "mobile",
      use: {
        viewport: { width: 320, height: 800 },
        isMobile: true,
        hasTouch: true,
      },
    },
  ],
});
