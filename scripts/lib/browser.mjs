// Launch a browser for the UI checks without needing a Playwright download.
// Order: Playwright's own Chromium (if `npx playwright install chromium` was run),
// then the Chrome or Edge already installed on this computer.
// Override with BROWSER_PATH=<path to chrome/msedge executable>.
import { chromium } from "playwright-core";

export async function launchBrowser() {
  const tries = [];
  if (process.env.BROWSER_PATH) tries.push({ executablePath: process.env.BROWSER_PATH });
  tries.push({}, { channel: "chrome" }, { channel: "msedge" });
  const errors = [];
  for (const opts of tries) {
    try {
      return await chromium.launch(opts);
    } catch (e) {
      errors.push(`${JSON.stringify(opts)}: ${String(e.message).split("\n")[0]}`);
    }
  }
  console.error("Could not start a browser for the UI checks. Tried:\n  " + errors.join("\n  "));
  console.error("Fix: install Google Chrome or Microsoft Edge, or run `npx playwright install chromium`,");
  console.error("or set BROWSER_PATH to your browser's executable.");
  process.exit(2);
}
