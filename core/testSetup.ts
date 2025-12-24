import { launchBrowser, getBrowser } from "./browserManager";
import { env } from "../config/env.config";
import { resolve } from "path";
import { fileURLToPath } from "url";
import { platform, arch } from "os";

// Set CLICKER_PATH if not already set
if (!process.env.CLICKER_PATH) {
  const __dirname = fileURLToPath(new URL(".", import.meta.url));
  const platformName = platform();
  const archName = arch();
  const binaryName = platformName === "win32" ? "clicker.exe" : "clicker";
  const clickerPath = resolve(
    __dirname,
    `../node_modules/@vibium/${platformName}-${archName}/bin/${binaryName}`
  );
  process.env.CLICKER_PATH = clickerPath;
}

// Mocha hooks
before(async function() {
  await launchBrowser();
  const vibe = getBrowser();
  await vibe.go(env.baseUrl);
});

after(async () => {
  const vibe = getBrowser();
  await vibe.quit();
});