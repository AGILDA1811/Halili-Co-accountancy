import { defineConfig, devices } from "@playwright/test";

const port = 3099;
const baseURL = `http://127.0.0.1:${port}`;

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  use: {
    baseURL,
    extraHTTPHeaders: {
      "x-e2e-secret": "ci-e2e-secret-value",
    },
    trace: "on-first-retry",
  },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  webServer: {
    command: `npx next start -H 127.0.0.1 -p ${port}`,
    url: baseURL,
    reuseExistingServer: false,
    timeout: 120_000,
    env: {
      ...process.env,
      SITE_URL: baseURL,
      E2E_TURNSTILE_BYPASS: "1",
      E2E_SECRET: "ci-e2e-secret-value",
    },
  },
});
