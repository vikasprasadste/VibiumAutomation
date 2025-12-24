import { mkdirSync, writeFileSync } from "fs";
import { join } from "path";

let screenshotBasePath: string | null = null;

/**
 * Initialize screenshot directory for the current test run
 * @param testName - Name of the test file (e.g., "login.test.ts")
 */
export function initScreenshotPath(testName: string): string {
  const timestamp = new Date().toISOString().replace(/[:.]/g, "-").slice(0, 19);
  const testFolder = testName.replace(/\.(test|spec)\.(ts|js)$/, "");
  const basePath = join("screenshots", testFolder, timestamp);
  screenshotBasePath = basePath;
  
  // Create directory structure
  mkdirSync(basePath, { recursive: true });
  
  return basePath;
}

/**
 * Get the current screenshot directory path
 */
export function getScreenshotPath(): string {
  if (!screenshotBasePath) {
    // Fallback to default if not initialized
    const timestamp = new Date().toISOString().replace(/[:.]/g, "-").slice(0, 19);
    screenshotBasePath = join("screenshots", "default", timestamp);
    mkdirSync(screenshotBasePath, { recursive: true });
  }
  return screenshotBasePath;
}

/**
 * Save a screenshot with the given filename
 * @param filename - Name of the screenshot file (e.g., "before-username.png")
 * @param screenshotBuffer - Buffer containing the screenshot data
 */
export function saveScreenshot(filename: string, screenshotBuffer: Buffer): void {
  const path = getScreenshotPath();
  const fullPath = join(path, filename);
  writeFileSync(fullPath, screenshotBuffer);
  console.log(`Screenshot saved: ${fullPath}`);
}

