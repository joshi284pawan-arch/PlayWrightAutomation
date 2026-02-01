import { Given, When, Then, Before, After, ITestCaseHookParameter } from '@cucumber/cucumber';
import { chromium, Browser, BrowserContext, Page } from '@playwright/test';
import { expect } from '@playwright/test';
import LoginPage from '../../pageobjects_ts/LoginPage';

// Global variables for browser context
let browser: Browser;
let context: BrowserContext;
let page: Page;
let loginPage: LoginPage;

// Base URL from environment or config
const BASE_URL: string = process.env.BASE_URL || 'https://the-internet.herokuapp.com/';

/**
 * Before Hook - Executes before each scenario
 * Initializes browser, context, and page
 */
Before(async function() {
  try {
    // Launch browser
    browser = await chromium.launch({
      headless: true,
      args: ['--disable-blink-features=AutomationControlled']
    });

    // Create a new browser context
    context = await browser.newContext();

    // Create a new page
    page = await context.newPage();

    // Initialize page object
    loginPage = new LoginPage(page);

    console.log('✓ Browser initialized successfully');
  } catch (error) {
    console.error('✗ Error during Before hook:', error);
    throw error;
  }
});

/**
 * After Hook - Executes after each scenario
 * Closes browser and cleans up resources
 */
After(async function(scenario: ITestCaseHookParameter) {
  try {
    // Take screenshot if scenario failed
    if (scenario.result?.status === 'FAILED') {
      const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
      const screenshotPath = `screenshots/failure-${scenario.pickle.name}-${timestamp}.png`;
      await page.screenshot({ path: screenshotPath });
      console.log(`✓ Screenshot saved: ${screenshotPath}`);
    }

    // Close page, context, and browser
    if (page) {
      await page.close();
    }
    if (context) {
      await context.close();
    }
    if (browser) {
      await browser.close();
    }

    console.log('✓ Browser closed successfully');
  } catch (error) {
    console.error('✗ Error during After hook:', error);
    throw error;
  }
});

/**
 * BACKGROUND STEPS
 */

/**
 * Step: User navigates to the Heroku Internet application
 */
Given('User navigates to the Heroku Internet application', async function() {
  try {
    console.log(`→ Navigating to: ${BASE_URL}`);
    await page.goto(BASE_URL, {
      waitUntil: 'domcontentloaded'
    });
    console.log('✓ Application loaded successfully');
  } catch (error) {
    console.error('✗ Error navigating to application:', error);
    throw error;
  }
});

/**
 * Step: User waits for the page to load completely
 */
Given('User waits for the page to load completely', async function() {
  try {
    console.log('→ Waiting for page to load completely...');
    await page.waitForLoadState('networkidle', { timeout: 10000 });
    console.log('✓ Page loaded completely');
  } catch (error) {
    console.error('✗ Error waiting for page load:', error);
    throw error;
  }
});

/**
 * SCENARIO STEPS
 */

/**
 * Step: User clicks on Form Authentication link
 */
When('User clicks on Form Authentication link', async function() {
  try {
    console.log('→ Clicking on Form Authentication link...');
    await loginPage.clickFormAuthenticationLink();
    console.log('✓ Form Authentication link clicked');
  } catch (error) {
    console.error('✗ Error clicking Form Authentication link:', error);
    throw error;
  }
});

/**
 * Step: User should see the login form
 */
Then('User should see the login form', async function() {
  try {
    console.log('→ Verifying login form is visible...');
    const isVisible: boolean = await loginPage.isLoginFormVisible();
    expect(isVisible).toBe(true);
    console.log('✓ Login form is visible');
  } catch (error) {
    console.error('✗ Error: Login form not visible:', error);
    throw error;
  }
});

/**
 * Step: User enters username "username"
 */
When('User enters username {string}', async function(username: string) {
  try {
    console.log(`→ Entering username: ${username}`);
    await loginPage.enterUsername(username);
    console.log('✓ Username entered successfully');
  } catch (error) {
    console.error('✗ Error entering username:', error);
    throw error;
  }
});

/**
 * Step: User enters password "password"
 */
When('User enters password {string}', async function(password: string) {
  try {
    console.log('→ Entering password...');
    await loginPage.enterPassword(password);
    console.log('✓ Password entered successfully');
  } catch (error) {
    console.error('✗ Error entering password:', error);
    throw error;
  }
});

/**
 * Step: User clicks the Login button
 */
When('User clicks the Login button', async function() {
  try {
    console.log('→ Clicking Login button...');
    await loginPage.clickLoginButton();
    // Wait for navigation to complete
    await page.waitForLoadState('networkidle');
    console.log('✓ Login button clicked');
  } catch (error) {
    console.error('✗ Error clicking Login button:', error);
    throw error;
  }
});

/**
 * Step: User should see the success message "message"
 */
Then('User should see the success message {string}', async function(expectedMessage: string) {
  try {
    console.log(`→ Verifying success message: "${expectedMessage}"`);
    const actualMessage: string = await loginPage.getSuccessMessage();
    expect(actualMessage).toContain(expectedMessage);
    console.log('✓ Success message verified');
  } catch (error) {
    console.error('✗ Error verifying success message:', error);
    throw error;
  }
});

/**
 * Step: User clicks the Logout button
 */
When('User clicks the Logout button', async function() {
  try {
    console.log('→ Clicking Logout button...');
    await loginPage.clickLogoutButton();
    // Wait for navigation to complete
    await page.waitForLoadState('networkidle');
    console.log('✓ Logout button clicked');
  } catch (error) {
    console.error('✗ Error clicking Logout button:', error);
    throw error;
  }
});

/**
 * Step: User should see the login message "message"
 */
Then('User should see the login message {string}', async function(expectedMessage: string) {
  try {
    console.log(`→ Verifying login message: "${expectedMessage}"`);
    const actualMessage: string = await loginPage.getLoginMessage();
    expect(actualMessage).toContain(expectedMessage);
    console.log('✓ Login message verified');
  } catch (error) {
    console.error('✗ Error verifying login message:', error);
    throw error;
  }
});

/**
 * Export for module usage (if needed)
 */
export {
  Before,
  After,
  Given,
  When,
  Then
};
