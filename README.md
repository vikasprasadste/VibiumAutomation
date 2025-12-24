# Vibium Automation Framework

An AI-native web test automation framework built with **Vibium**, leveraging **MCP (Model Context Protocol)** for intelligent browser automation, visual testing, and comprehensive test reporting.

**Creator:** Jason Huggins  
**Version:** 1.0.0

---

## Table of Contents

1. [Overview](#overview)
2. [Prerequisites](#prerequisites)
3. [Installation & Setup](#installation--setup)
4. [Framework Architecture](#framework-architecture)
5. [Usage Guide](#usage-guide)
6. [Configuration](#configuration)
7. [Writing Tests](#writing-tests)
8. [Reporting](#reporting)
9. [Troubleshooting](#troubleshooting)

---

## Overview

Vibium is a next-generation test automation framework that combines:

- **AI-Powered Automation**: Uses MCP protocol to enable intelligent element detection and interaction
- **Visual Testing**: Built-in screenshot capture and visual regression support
- **Comprehensive Reporting**: Integration with Allure for beautiful, annotated test reports
- **Type Safety**: Full TypeScript support for maintainable test code
- **Cross-Platform**: Supports macOS, Linux, and Windows with platform-specific binaries

### Key Features

✅ Intelligent element detection (no brittle selectors)  
✅ AI-driven browser interactions  
✅ Automatic screenshot capture on key actions  
✅ Allure report integration with step-by-step documentation  
✅ Configurable environment settings (dev, staging, prod)  
✅ Page Object Model pattern for scalable tests  
✅ TypeScript for type safety and IDE support  

---

## Prerequisites

### System Requirements

- **Node.js**: v18 or higher
- **npm**: v8 or higher
- **Java**: JDK 25 (for Allure reporting)
- **macOS**: ARM64 (Apple Silicon) or Intel x86_64
- **Memory**: 4GB minimum (8GB recommended)

### Software Dependencies

Install these before setting up the framework:

```bash
# Install Node.js & npm (via Homebrew on macOS)
brew install node

# Install Java 25
brew tap adoptopenjdk/openjdk
brew install openjdk@25

# Verify installations
node --version    # v18+
npm --version     # v8+
java -version     # 25.0.1+
```

---

## Installation & Setup

### Step 1: Clone or Create Project

```bash
git clone <repository-url>
cd VibiumAutomationFramework
```

### Step 2: Set Up Node.js Environment

```bash
# Install all dependencies
npm install

# This automatically installs:
# - vibium (core framework)
# - @vibium/darwin-arm64 (platform-specific binary)
# - mocha (test runner)
# - chai (assertion library)
# - typescript & tsx (type-safe execution)
# - allure-js-commons & allure-mocha (reporting)
```

**What Gets Installed:**

| Package | Purpose | Version |
|---------|---------|---------|
| `vibium` | Core automation framework | ^0.1.2 |
| `@vibium/darwin-arm64` | ARM64 binary for browser control | ^0.1.2 |
| `mocha` | Test runner | ^11.7.5 |
| `chai` | Assertion library | ^6.2.2 |
| `typescript` | Type-safe JavaScript | ^5.5.0 |
| `tsx` | Native TS execution | ^4.21.0 |
| `allure-mocha` | Allure reporting | ^3.4.3 |
| `eslint` | Code quality | ^8.57.0 |
| `prettier` | Code formatting | ^3.3.0 |

### Step 3: Configure Java for Allure

Add Java 25 to your shell configuration:

```bash
# Add to ~/.zshrc (or ~/.bashrc for bash)
echo 'export JAVA_HOME=$(/usr/libexec/java_home -v 25)' >> ~/.zshrc
echo 'export PATH=$JAVA_HOME/bin:$PATH' >> ~/.zshrc

# Reload shell
source ~/.zshrc

# Verify
java -version
```

### Step 4: Configure Vibium

The framework automatically sets the `CLICKER_PATH` environment variable during test setup:

```typescript
// In core/testSetup.ts
const clickerPath = resolve(
  __dirname,
  `../node_modules/@vibium/darwin-arm64/bin/clicker`
);
process.env.CLICKER_PATH = clickerPath;
```

### Step 5: Set Environment Variables

Create a `.env` file or use the config:

```bash
# core/env.config.ts
export const env = {
  baseUrl: "http://localhost:3000",
  browser: {
    headless: false,
    slowMo: 100
  }
};
```

---

## Framework Architecture

### Directory Structure

```
VibiumAutomationFramework/
├── config/                    # Configuration files
│   └── env.config.ts         # Environment & base URL config
│
├── core/                      # Core framework setup
│   ├── browserManager.ts      # Browser initialization & lifecycle
│   └── testSetup.ts           # Mocha hooks (before/after)
│
├── pages/                     # Page Object Models (POM)
│   ├── BasePage.ts            # Base class with common methods
│   ├── LoginPage.ts           # Login page interactions
│   └── HomePage.ts            # Dashboard/home page interactions
│
├── tests/                     # Test suites
│   └── login.test.ts          # Login flow test example
│
├── utils/                     # Utility functions
│   ├── allureHelper.ts        # Allure reporting helpers
│   └── screenshotUtils.ts     # Screenshot capture utilities
│
├── types/                     # TypeScript type definitions
│   └── allure-mocha.d.ts      # Type definitions for Allure
│
├── screenshots/               # Screenshot storage
│   └── login/                 # Screenshots by feature
│
├── allure-results/            # Raw test results (auto-generated)
├── allure-report/             # HTML report (auto-generated)
│
├── package.json               # Dependencies & scripts
├── tsconfig.json              # TypeScript configuration
└── README.md                  # This file
```

### Core Components

#### 1. **BrowserManager** (`core/browserManager.ts`)
Handles browser lifecycle:
- Launch browser with Vibium
- Return browser instance
- Manage timeouts and waits

```typescript
import { launchBrowser, getBrowser } from "./core/browserManager";

// In tests
const vibe = getBrowser();
await vibe.go("http://example.com");
```

#### 2. **BasePage** (`pages/BasePage.ts`)
Abstract base for all page objects:
- Common element finding methods
- Waiting strategies
- Screenshot utilities

```typescript
export class BasePage {
  async find(selector: string) {
    // AI-powered element detection
  }
  
  async click(selector: string) {
    // Intelligent click handling
  }
}
```

#### 3. **Page Objects** (`pages/*.ts`)
Encapsulate page-specific interactions:

```typescript
export class LoginPage extends BasePage {
  async login(username: string, password: string) {
    await (await this.find('input[name="username"]')).type(username);
    await (await this.find('input[name="password"]')).type(password);
    await (await this.find('button[type="submit"]')).click();
  }
}
```

#### 4. **Allure Reporting** (`utils/allureHelper.ts`)
Enhance reports with:
- Test metadata (epic, feature, story)
- Step-by-step documentation
- Screenshot attachments
- Test parameters

```typescript
await configureAllureMetadata({
  epic: "Authentication",
  feature: "User Login",
  severity: "critical",
  description: "Verify successful login"
});
```

---

## Usage Guide

### Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode (re-run on file changes)
npm run test:watch

# Run specific test file
NODE_OPTIONS='--import tsx' mocha --timeout 60000 'tests/login.test.ts'
```

### Generating Reports

```bash
# Generate Allure report from results
npm run allure:generate

# Open report in browser
npm run allure:open

# Serve report with live updates
npm run allure:serve
```

### Code Quality

```bash
# Lint code
npm run lint

# Format code
npm run format
```

---

## Configuration

### Environment Configuration (`config/env.config.ts`)

```typescript
export const env = {
  baseUrl: "http://localhost:3000",
  browser: {
    headless: process.env.HEADLESS === 'true',
    slowMo: 100,  // milliseconds - for visual debugging
  },
  timeout: 30000, // milliseconds
  retries: 2,
};
```

### TypeScript Configuration (`tsconfig.json`)

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "ESNext",
    "moduleResolution": "node",
    "resolveJsonModule": true,
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true
  }
}
```

---

## Writing Tests

### Test Structure

```typescript
import { describe, it } from "mocha";
import { expect } from "chai";
import { LoginPage } from "../pages/LoginPage";
import { HomePage } from "../pages/HomePage";
import { configureAllureMetadata, attachScreenshot } from "../utils/allureHelper";

describe("Login Flow", () => {
  it("should login successfully", async function() {
    // Configure metadata
    await configureAllureMetadata({
      epic: "Authentication",
      feature: "User Login",
      story: "Successful Login",
      severity: "critical",
      description: "Verify successful login with valid credentials"
    });

    // Step 1: Login
    const login = new LoginPage();
    await login.login("Admin", "admin123");
    
    // Step 2: Verify dashboard
    const homePage = new HomePage();
    const dashboard = await homePage.verifyDashboard();
    expect(dashboard).to.exist;
    
    // Attach screenshot
    await attachScreenshot("Final State", "path/to/screenshot.png");
  });
});
```

### Common Test Patterns

#### Waiting for Elements

```typescript
// Wait for element to be visible
const element = await this.find('button.submit');
await element.waitForVisible();
await element.click();
```

#### Handling Alerts/Dialogs

```typescript
// Accept alert
await this.vibe.evaluate(() => {
  window.alert = () => true;
});
```

#### Taking Screenshots

```typescript
const screenshot = await this.vibe.screenshot();
saveScreenshot("my-screenshot.png", screenshot);
```

---

## Reporting

### Allure Report Features

1. **Test Overview**: Summary of pass/fail/skip rates
2. **Timeline**: Execution order and duration
3. **Behaviors**: Organized by epic/feature/story
4. **Severity**: Critical, major, minor, trivial
5. **Attachments**: Screenshots, logs, artifacts
6. **History**: Trend analysis across runs
7. **Comparison**: Before/after screenshots for visual regression

### Report Structure

```
allure-report/
├── index.html             # Entry point
├── app.js                 # Report app
├── data/
│   ├── suites.json        # Test suite data
│   ├── test-cases/        # Individual test results
│   └── timeline.json      # Execution timeline
├── history/               # Trend data
└── widgets/               # Report widgets
```

---

## Troubleshooting

### Issue: Clicker Binary Not Found

**Error**: `Error: unable to open clicker binary`

**Solution**:
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install

# Verify clicker exists
ls -la node_modules/@vibium/darwin-arm64/bin/clicker
```

### Issue: Java Not Found for Allure

**Error**: `java: command not found`

**Solution**:
```bash
# Install Java 25
brew install openjdk@25

# Export JAVA_HOME
export JAVA_HOME=$(/usr/libexec/java_home -v 25)
echo $JAVA_HOME  # Verify it's set
```

### Issue: Tests Hang or Timeout

**Solution**:
```bash
# Increase timeout in test
it("my test", async function() {
  this.timeout(120000);  // 2 minutes
  // test code
});

// Or configure globally in mocha options
```

### Issue: Private npm Registry Error

**Error**: `E401 Incorrect or missing password`

**Solution**:
```bash
# Remove private registry config
rm package-lock.json

# Configure public npm registry
npm config set registry https://registry.npmjs.org/

# Reinstall
npm install
```

### Issue: Screenshots Not Saving

**Solution**:
```bash
# Ensure screenshot directory exists
mkdir -p screenshots/login

# Check file permissions
chmod 755 screenshots/login

# Verify in test
const screenshotPath = getScreenshotPath();
console.log("Saving to:", screenshotPath);
```

---

## Best Practices

### 1. Page Object Model (POM)
Keep page interactions encapsulated:
```typescript
// ✅ Good
class LoginPage extends BasePage {
  async login(user, pass) { /* ... */ }
}

// ❌ Avoid
it("login test", async () => {
  await vibe.find('#username').type('user');
  // ...
});
```

### 2. Meaningful Test Assertions
```typescript
// ✅ Good
expect(dashboard).to.exist;
expect(errorMsg).to.include("Invalid credentials");

// ❌ Avoid
expect(true).to.be.true;
```

### 3. Allure Documentation
```typescript
// ✅ Good - Comprehensive metadata
await configureAllureMetadata({
  epic: "Authentication",
  feature: "Login",
  story: "User login with email",
  severity: "critical",
  parameters: { username: "test@example.com" },
  description: "Verify user can login with valid email and password"
});

// ❌ Avoid - Generic test descriptions
```

### 4. Screenshot Strategy
```typescript
// ✅ Good - Capture at key points
await attachScreenshot("Before Login", screenshot1);
await login.login(user, pass);
await attachScreenshot("After Login", screenshot2);

// ❌ Avoid - Capture on every action
```

---

## Advanced Topics

### Custom Selectors

```typescript
// Use Vibium's intelligent element detection
const button = await this.find('button.primary-action');

// Or fallback to explicit selectors
const input = await this.vibe.querySelector('input[type="email"]');
```

### Parallel Test Execution

```bash
# Run tests in parallel (requires mocha --parallel flag)
# Configure in package.json scripts
```

### CI/CD Integration

```yaml
# Example GitHub Actions workflow
- name: Install dependencies
  run: npm install

- name: Run tests
  run: npm test

- name: Generate report
  run: npm run allure:generate
```

---

## Resources

- **Vibium Docs**: https://vibium.com
- **Mocha Documentation**: https://mochajs.org
- **Chai Assertions**: https://www.chaijs.com
- **Allure Reports**: https://docs.qameta.io/allure
- **TypeScript**: https://www.typescriptlang.org

---

## License

Apache 2.0 (Same as Vibium)

---

## Support & Contributing

For issues, feature requests, or contributions:
- Report bugs via GitHub Issues
- Follow existing code style (prettier, eslint)
- Write tests for new features
- Update documentation

---

**Last Updated**: December 24, 2025  
**Framework Version**: 1.0.0  
**Vibium Version**: 0.1.2
