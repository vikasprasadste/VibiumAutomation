import { BasePage } from "./BasePage";
import { saveScreenshot } from "../utils/screenshotUtils";

export class LoginPage extends BasePage {
  async login(username: string, password: string) {
    // Take screenshot before entering username
    const screenshotBefore = await this.vibe.screenshot();
    saveScreenshot("before-username.png", screenshotBefore);
    
    // Enter username - try both click+type and direct value setting
    const usernameField = await this.find('input[name="username"]');
    await usernameField.click();
    await new Promise(resolve => setTimeout(resolve, 300));
    
    // Try typing first
    await usernameField.type(username);
    await new Promise(resolve => setTimeout(resolve, 300));
    
    // Also set value directly via JavaScript as fallback
    await this.vibe.evaluate((username: string) => {
      const field = document.querySelector('input[name="username"]') as HTMLInputElement;
      if (field) {
        field.value = username;
        field.dispatchEvent(new Event('input', { bubbles: true }));
        field.dispatchEvent(new Event('change', { bubbles: true }));
      }
    }, username);
    
    // Verify username was entered
    const usernameValue = await usernameField.getAttribute("value");
    console.log("Username entered:", usernameValue);
    
    // Take screenshot after entering username
    const screenshotAfterUsername = await this.vibe.screenshot();
    saveScreenshot("after-username.png", screenshotAfterUsername);
    
    // Enter password - try both click+type and direct value setting
    const passwordField = await this.find('input[name="password"]');
    await passwordField.click();
    await new Promise(resolve => setTimeout(resolve, 300));
    
    // Try typing first
    await passwordField.type(password);
    await new Promise(resolve => setTimeout(resolve, 300));
    
    // Also set value directly via JavaScript as fallback
    await this.vibe.evaluate((password: string) => {
      const field = document.querySelector('input[name="password"]') as HTMLInputElement;
      if (field) {
        field.value = password;
        field.dispatchEvent(new Event('input', { bubbles: true }));
        field.dispatchEvent(new Event('change', { bubbles: true }));
      }
    }, password);
    
    // Verify password was entered (value might be hidden, so check if field exists)
    const passwordValue = await passwordField.getAttribute("value");
    console.log("Password entered (length):", passwordValue ? passwordValue.length : 0);
    
    // Take screenshot after entering password
    const screenshotAfterPassword = await this.vibe.screenshot();
    saveScreenshot("after-password.png", screenshotAfterPassword);
    
    // Wait a moment before clicking
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Take screenshot before clicking login
    const screenshotBeforeLogin = await this.vibe.screenshot();
    saveScreenshot("before-login-click.png", screenshotBeforeLogin);
    
    // Click login button
    try {
      const loginButton = await this.find('button[type="submit"]');
      await loginButton.click();
      
      // Wait a moment after clicking
      await new Promise(resolve => setTimeout(resolve, 2000));
    } catch (error) {
      console.error("Error clicking login button:", error);
      // Take screenshot even if click fails
      const screenshotOnError = await this.vibe.screenshot();
      saveScreenshot("error-on-login-click.png", screenshotOnError);
      throw error;
    }
    
    // Take screenshot after clicking login
    const screenshotAfterLogin = await this.vibe.screenshot();
    saveScreenshot("after-login-click.png", screenshotAfterLogin);
  }
}