import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { defineConfig } from "@playwright/test";

function resolveChromiumPath(): string | undefined {
  if (process.env.CHROME_PATH && fs.existsSync(process.env.CHROME_PATH)) {
    return process.env.CHROME_PATH;
  }
  const msPlaywrightDir = path.join(os.homedir(), "AppData", "Local", "ms-playwright");
  if (!fs.existsSync(msPlaywrightDir)) {
    return undefined;
  }
  const entries = fs.readdirSync(msPlaywrightDir).filter((d) => d.startsWith("chromium-"));
  for (const dir of entries.sort().reverse()) {
    const candidate = path.join(msPlaywrightDir, dir, "chrome-win64", "chrome.exe");
    if (fs.existsSync(candidate)) {
      return candidate;
    }
  }
  return undefined;
}

const executablePath = resolveChromiumPath();

export default defineConfig({
  testDir: "./tests/e2e",
  timeout: 45_000,
  fullyParallel: false,
  retries: 0,
  reporter: [["list"]],
  projects: [
    {
      name: "chromium",
      use: {
        browserName: "chromium",
        ...(executablePath ? { launchOptions: { executablePath } } : {}),
      },
    },
  ],
  use: {
    baseURL: process.env.PLAYWRIGHT_BASE_URL || "http://127.0.0.1:3110",
    trace: "off",
  },
});
