let allureInstance: any = null;

/**
 * Get the allure instance, with lazy loading and safety check
 */
async function getAllure(): Promise<any> {
  if (allureInstance) {
    return allureInstance;
  }
  
  try {
    // Try dynamic import for ES modules
    const allureModule = await import("allure-mocha/runtime");
    allureInstance = allureModule.allure || (allureModule as any).default?.allure;
    return allureInstance;
  } catch (error) {
    // Allure not available
    return null;
  }
}

/**
 * Get allure synchronously (for use in non-async contexts)
 * This will return null if allure is not yet loaded
 */
function getAllureSync(): any {
  return allureInstance;
}

export interface AllureTestMetadata {
  epic?: string;
  feature?: string;
  story?: string;
  severity?: "blocker" | "critical" | "normal" | "minor" | "trivial";
  parameters?: Record<string, string>;
  description?: string;
  tags?: string[];
}

/**
 * Configure Allure metadata for a test
 * Should be called at the beginning of each test (not in before hooks)
 */
export async function configureAllureMetadata(metadata: AllureTestMetadata): Promise<void> {
  try {
    const allure = await getAllure();
    
    if (!allure) {
      // Allure runtime not available, skip silently
      return;
    }
    
    if (metadata.epic && allure.epic) {
      allure.epic(metadata.epic);
    }
    
    if (metadata.feature && allure.feature) {
      allure.feature(metadata.feature);
    }
    
    if (metadata.story && allure.story) {
      allure.story(metadata.story);
    }
    
    if (metadata.severity && allure.severity) {
      allure.severity(metadata.severity);
    }
    
    if (metadata.description && allure.description) {
      allure.description(metadata.description);
    }
    
    if (metadata.parameters && allure.parameter) {
      Object.entries(metadata.parameters).forEach(([name, value]) => {
        allure.parameter(name, value);
      });
    }
    
    if (metadata.tags && allure.tag) {
      metadata.tags.forEach(tag => {
        allure.tag(tag);
      });
    }
  } catch (error) {
    // Silently fail if allure is not available
    // This can happen if allure-mocha is not properly initialized
  }
}

/**
 * Attach a screenshot to Allure report
 */
export async function attachScreenshot(name: string, screenshotPath: string): Promise<void> {
  try {
    const allure = await getAllure();
    if (!allure || !allure.attachment) {
      return; // Allure not available
    }
    
    const { readFileSync } = await import("fs");
    const screenshot = readFileSync(screenshotPath);
    allure.attachment(name, screenshot, "image/png");
  } catch (error) {
    // Silently fail if screenshot can't be attached
  }
}

/**
 * Get allure instance for direct use in tests
 */
export async function getAllureInstance(): Promise<any> {
  return await getAllure();
}

