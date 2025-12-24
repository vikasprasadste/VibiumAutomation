import "../core/testSetup";
import { LoginPage } from "../pages/LoginPage";
import { HomePage } from "../pages/HomePage";
import { env } from "../config/env.config";
import { initScreenshotPath, getScreenshotPath } from "../utils/screenshotUtils";
import { fileURLToPath } from "url";
import { expect } from "chai";
import { configureAllureMetadata, attachScreenshot, getAllureInstance } from "../utils/allureHelper";

// Initialize screenshot path for this test file
const testFileName = fileURLToPath(import.meta.url).split("/").pop() || "login.test.ts";
initScreenshotPath(testFileName);

describe("Login Flow", () => {
  it("should login successfully", async function() {
    // Configure Allure metadata for this test
    await configureAllureMetadata({
      epic: "Authentication",
      feature: "User Login",
      story: "Successful Login",
      severity: "critical",
      parameters: {
        username: "Admin",
        expected_result: "Dashboard should be visible"
      },
      description: "Verify that user can successfully login with valid credentials and access the dashboard"
    });
    
    const allure = await getAllureInstance();
    
    // Step 1: Perform login
    if (allure?.step) {
      await allure.step("Step 1: Perform login", async () => {
        const login = new LoginPage();
        await login.login("Admin", "admin123");
        
        // Attach screenshot after login
        const screenshotPath = getScreenshotPath();
        await attachScreenshot("After Login", `${screenshotPath}/after-login-click.png`);
      });
    } else {
      // Fallback if allure is not available
      const login = new LoginPage();
      await login.login("Admin", "admin123");
      const screenshotPath = getScreenshotPath();
      await attachScreenshot("After Login", `${screenshotPath}/after-login-click.png`);
    }
    
    // Step 2: Verify dashboard is visible
    if (allure?.step) {
      await allure.step("Step 2: Verify dashboard is visible", async () => {
        const homePage = new HomePage();
        const dashboard = await homePage.verifyDashboard();
        expect(dashboard).to.exist;
        
        // Attach screenshot of dashboard
        const screenshotPath = getScreenshotPath();
        await attachScreenshot("Dashboard Verified", `${screenshotPath}/dashboard-verified.png`);
      });
    } else {
      // Fallback if allure is not available
      const homePage = new HomePage();
      const dashboard = await homePage.verifyDashboard();
      expect(dashboard).to.exist;
      const screenshotPath = getScreenshotPath();
      await attachScreenshot("Dashboard Verified", `${screenshotPath}/dashboard-verified.png`);
    }
  });
});