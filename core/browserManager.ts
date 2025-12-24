import { browser } from "vibium";

let vibe: any;

export async function launchBrowser() {
  vibe = await browser.launch({
    headless: process.env.HEADLESS === "true"
  });
console.log('Browser launched successfully');
  // 🔴 IMPORTANT: warm-up navigation
  await vibe.go("about:blank");
console.log('Browser warmed up successfully');
  return vibe;
}

export function getBrowser() {
  if (!vibe) {
    throw new Error("Browser not initialized");
  }
  return vibe;
}

export async function closeBrowser() {
  if (vibe) {
    await vibe.quit();
  }
}
