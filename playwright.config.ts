import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "tests",
  use: { channel: "chrome", baseURL: "http://127.0.0.1:3131" },
  webServer: {
    command: "npm run dev -- -H 127.0.0.1 -p 3131",
    url: "http://127.0.0.1:3131",
    reuseExistingServer: true,
  },
});
