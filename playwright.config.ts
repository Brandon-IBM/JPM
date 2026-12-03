import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",
  testMatch: "**/*.spec.ts",
  fullyParallel: true,
  use: {
    baseURL: "http://127.0.0.1:43871/JPM/",
    ...devices["Desktop Chrome"],
    viewport: { width: 1366, height: 768 },
  },
  webServer: {
    command: "npm run preview -- --port 43871 --strictPort --base /JPM/",
    url: "http://127.0.0.1:43871/JPM/",
    reuseExistingServer: false,
  },
});
