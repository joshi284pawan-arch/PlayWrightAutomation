const { Given, When, Then, Before, After, setDefaultTimeout } = require('@cucumber/cucumber');
const { chromium } = require('@playwright/test');
const { expect } = require('@playwright/test');
const LoginPage = require('../../pageobjects/LoginPage');

// Set default timeout to 60 seconds
setDefaultTimeout(60 * 1000);

// Global variables for browser context
let browser;
let context;
let page;
let loginPage;

// Base URL from environment or config
const BASE_URL = process.env.BASE_URL || 'https://the-internet.herokuapp.com/';

/**
 * Before Hook - Executes before each scenario
 * Initializes browser, context, and page
 */
Before(async function() {
  try {
    // Launch browser
    browser = await chromium.launch({
      headless: false,
      args: ['--disable-blink-features=AutomationControlled']
    });

    // Create a new browser context
    context = await browser.newContext();

    // Create a new page
    page = await context.newPage();

    // Initialize page object
    loginPage = new LoginPage(page);

    console.log('✓ Browser initialized successfully (HEADED MODE)');
  } catch (error) {
    console.error('✗ Error during Before hook:', error);
    throw error;
  }
});

/**
 * After Hook - Executes after each scenario
 * Closes browser and cleans up resources
 */
After(async function(scenario) {
  try {
    // Take screenshot if scenario failed
    if (scenario.result.status === 'FAILED') {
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
      waitUntil: 'domcontentloaded',
      timeout: 30000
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
    const isVisible = await loginPage.isLoginFormVisible();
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
When('User enters username {string}', async function(username) {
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
When('User enters password {string}', async function(password) {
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
Then('User should see the success message {string}', async function(expectedMessage) {
  try {
    console.log(`→ Verifying success message: "${expectedMessage}"`);
    const actualMessage = await loginPage.getSuccessMessage();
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
Then('User should see the login message {string}', async function(expectedMessage) {
  try {
    console.log(`→ Verifying login message: "${expectedMessage}"`);
    const actualMessage = await loginPage.getLoginMessage();
    expect(actualMessage).toContain(expectedMessage);
    console.log('✓ Login message verified');
  } catch (error) {
    console.error('✗ Error verifying login message:', error);
    throw error;
  }
});

/**
 * Step: Get and print flash message text
 * Uses XPath locator: //*[@id="flash"]/text()
 */
Then('User gets the flash message text and prints to console', async function() {
  try {
    console.log('→ Getting flash message text using XPath...');
    const flashText = await loginPage.getFlashMessageText();
    
    // Print to console as requested
    console.log('═══════════════════════════════════════════');
    console.log('FLASH MESSAGE TEXT:');
    console.log(flashText);
    console.log('═══════════════════════════════════════════');
    
    console.log('✓ Flash message text printed to console');
  } catch (error) {
    console.error('✗ Error getting flash message text:', error);
    throw error;
  }
});

/**
 * Alternative step: Get flash message via XPath evaluation
 */
Then('User extracts flash message using XPath', async function() {
  try {
    console.log('→ Extracting flash message using XPath evaluation...');
    const flashText = await loginPage.getFlashMessageTextViaXpath();
    
    // Print to console as requested
    console.log('═══════════════════════════════════════════');
    console.log('FLASH MESSAGE (Via XPath):');
    console.log(flashText);
    console.log('═══════════════════════════════════════════');
    
    console.log('✓ Flash message extracted and printed to console');
  } catch (error) {
    console.error('✗ Error extracting flash message:', error);
    throw error;
  }
});

/**
 * Export for module usage (if needed)
 */
module.exports = {
  Before,
  After,
  Given,
  When,
  Then
};
