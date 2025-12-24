import { BasePage } from "./BasePage";
import { saveScreenshot } from "../utils/screenshotUtils";

export class HomePage extends BasePage {
  /**
   * Verify that the dashboard is visible after login
   * Tries multiple common dashboard selectors
   * @returns Promise<Element> - The dashboard element if found
   * @throws Error if dashboard is not found
   */
  async verifyDashboard() {
    // Dismiss any alerts or notifications first
    await this.dismissAlerts();
    
    // Wait a moment for page to stabilize
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Try multiple common dashboard selectors
    const selectors = [
      '.oxd-layout',
      '.oxd-main-menu',
      '[class*="dashboard"]',
      '.dashboard',
      'main',
      '.main-content',
      '[role="main"]'
    ];
    
    for (const selector of selectors) {
      try {
        const element = await this.find(selector);
        if (element) {
          // Take screenshot of found dashboard
          const screenshot = await this.vibe.screenshot();
          saveScreenshot("dashboard-verified.png", screenshot);
          return element;
        }
      } catch (error) {
        // Try next selector
        continue;
      }
    }
    
    // If none found, take screenshot for debugging
    const screenshot = await this.vibe.screenshot();
    saveScreenshot("dashboard-not-found.png", screenshot);
    
    throw new Error("Dashboard element not found. Tried selectors: " + selectors.join(", "));
  }
}

