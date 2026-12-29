import { existsSync } from "node:fs"
import { defineConfig } from "@playwright/test"

const baseURL = "http://127.0.0.1:4173/gh-pages/"

export default defineConfig({
  testDir: "tests",
  use: {
    baseURL,
    channel:
      process.env.PLAYWRIGHT_CHANNEL ??
      (existsSync("/opt/google/chrome/chrome") ? "chrome" : undefined),
    reducedMotion: "reduce",
  },
  webServer: {
    command: "pnpm preview --host 127.0.0.1 --port 4173 --strictPort",
    url: baseURL,
  },
})
