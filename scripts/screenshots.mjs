// Writes full-page desktop and mobile screenshots to screenshots/ (gitignored).
// Serves the production build (run `npm run build` first; the npm script does).
import { chromium } from "@playwright/test";
import { mkdirSync } from "node:fs";
import { spawn } from "node:child_process";

const port = 4174;
const url = `http://localhost:${port}/`;
const viewports = {
  desktop: { width: 1440, height: 900 },
  mobile: { width: 390, height: 844 },
};

const server = spawn("npx", ["vite", "preview", "--port", String(port), "--strictPort"], { stdio: "ignore" });
try {
  for (let i = 0; i < 60; i++) {
    try { if ((await fetch(url)).ok) break; } catch { /* not up yet */ }
    await new Promise((r) => setTimeout(r, 500));
  }
  mkdirSync("screenshots", { recursive: true });
  const browser = await chromium.launch();
  for (const [name, viewport] of Object.entries(viewports)) {
    const page = await browser.newPage({ viewport, locale: "en-US" });
    await page.goto(url);
    await page.waitForTimeout(1000);
    // Scroll through the page so whileInView animations trigger.
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 400) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 100));
      }
      window.scrollTo(0, 0);
    });
    await page.waitForTimeout(1000);
    await page.screenshot({ path: `screenshots/${name}.png`, fullPage: true });
    console.log(`wrote screenshots/${name}.png`);
    await page.close();
  }
  await browser.close();
} finally {
  server.kill();
}
