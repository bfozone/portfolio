import { defineConfig } from "@playwright/test";

const baseURL = process.env.PLAYWRIGHT_BASE_URL;

export default defineConfig({
  testDir: "./tests",
  use: {
    baseURL: baseURL ?? "http://127.0.0.1:4322",
    reducedMotion: "reduce",
  },
  // Locally use the production build. CI runs against the actual nginx image.
  webServer: baseURL
    ? undefined
    : {
        command:
          "bun run build && bun run preview --ignore-lock --host 127.0.0.1 --port 4322",
        url: "http://127.0.0.1:4322",
      },
});
