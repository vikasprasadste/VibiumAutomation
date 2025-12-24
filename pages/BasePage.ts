import { getBrowser } from "../core/browserManager";

export class BasePage {
  protected get vibe() {
    return getBrowser();
  }

  async open(url: string) {
    await this.vibe.go(url);
  }

  async find(selector: string) {
    return this.vibe.find(selector);
  }

  async quit() {
    await this.vibe.quit();
  }

  /**
   * Dismiss any alerts, modals, or notifications that might be blocking the page
   */
  async dismissAlerts() {
    try {
      // Try to find and close common alert/dialog patterns
      const alerts = await this.vibe.evaluate(() => {
        const selectors = [
          'button[aria-label*="close" i]',
          'button[aria-label*="dismiss" i]',
          '.oxd-toast-close',
          '[role="alert"] button',
          '.toast-close',
          '.notification-close'
        ];
        
        let closed = 0;
        for (const selector of selectors) {
          const elements = document.querySelectorAll(selector);
          elements.forEach(el => {
            if ((el as HTMLElement).offsetParent !== null) {
              (el as HTMLElement).click();
              closed++;
            }
          });
        }
        return closed;
      });
      
      if (alerts > 0) {
        await new Promise(resolve => setTimeout(resolve, 500));
      }
    } catch (error) {
      // Ignore errors - alerts might not exist
      console.log("No alerts to dismiss");
    }
  }
}
