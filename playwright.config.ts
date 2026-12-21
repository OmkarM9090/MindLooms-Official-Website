import { defineConfig, devices } from "@playwright/test";

/** E2E + accessibility tests. Run against a production build: `npm run build && npm run test:e2e`. */
export default defineConfig({
  testDir: "./tests/e2e",
  timeout: 45_000,
  workers: 2,
  reporter: [["list"]],
  use: { baseURL: process.env.E2E_BASE_URL ?? "http://127.0.0.1:3000", trace: "retain-on-failure" },
  webServer: {
    command: "npm run start",
    url: new URL("/api/health", process.env.E2E_BASE_URL ?? "http://127.0.0.1:3000").href,
    reuseExistingServer: true,
    timeout: 60_000,
  },
  projects: [
    { name: "chromium-desktop", use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 900 } } },
    { name: "chromium-mobile", use: { ...devices["Pixel 7"] } },
    // Firefox / WebKit: enable once browsers are installed (`npx playwright install firefox webkit`).
    ...(process.env.E2E_ALL_BROWSERS
      ? [
          { name: "firefox", use: { ...devices["Desktop Firefox"] } },
          { name: "webkit", use: { ...devices["Desktop Safari"] } },
        ]
      : []),
  ],
});
