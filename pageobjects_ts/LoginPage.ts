import { Page, Locator } from '@playwright/test';

/**
 * LoginPage - Page Object Model (TypeScript)
 * Encapsulates all interactions with the Login page of Heroku Internet Application
 * URL: https://the-internet.herokuapp.com/login
 */
export class LoginPage {
  private page: Page;

  // Selectors for Form Authentication link on home page
  private formAuthenticationLink: string = 'a:has-text("Form Authentication")';

  // Selectors for Login Page
  private usernameInput: string = 'input#username';
  private passwordInput: string = 'input#password';
  private loginButton: string = 'button:has-text("Login")';

  // Selectors for Success/Message sections
  private successMessage: string = '.flash.success';
  private loginMessage: string = '.flash.alert';
  private logoutButton: string = 'a:has-text("Logout")';

  // Selectors for form elements
  private loginForm: string = '#login';
  private usernameLabel: string = 'label:has-text("Username")';
  private passwordLabel: string = 'label:has-text("Password")';

  /**
   * Constructor
   * @param {Page} page - Playwright Page object
   */
  constructor(page: Page) {
    this.page = page;
  }

  /**
   * Click on Form Authentication link from home page
   */
  async clickFormAuthenticationLink(): Promise<void> {
    try {
      await this.page.click(this.formAuthenticationLink);
      await this.page.waitForLoadState('networkidle');
      console.log('✓ Clicked on Form Authentication link');
    } catch (error) {
      console.error('✗ Failed to click Form Authentication link:', error);
      throw error;
    }
  }

  /**
   * Check if login form is visible
   * @returns {Promise<boolean>} - True if login form is visible
   */
  async isLoginFormVisible(): Promise<boolean> {
    try {
      const isVisible = await this.page.isVisible(this.loginForm);
      return isVisible;
    } catch (error) {
      console.error('✗ Error checking login form visibility:', error);
      throw error;
    }
  }

  /**
   * Enter username in the username input field
   * @param {string} username - Username to enter
   */
  async enterUsername(username: string): Promise<void> {
    try {
      await this.page.fill(this.usernameInput, username);
      console.log(`✓ Entered username: ${username}`);
    } catch (error) {
      console.error('✗ Failed to enter username:', error);
      throw error;
    }
  }

  /**
   * Enter password in the password input field
   * @param {string} password - Password to enter
   */
  async enterPassword(password: string): Promise<void> {
    try {
      await this.page.fill(this.passwordInput, password);
      console.log('✓ Entered password');
    } catch (error) {
      console.error('✗ Failed to enter password:', error);
      throw error;
    }
  }

  /**
   * Click the Login button
   */
  async clickLoginButton(): Promise<void> {
    try {
      await this.page.click(this.loginButton);
      console.log('✓ Clicked Login button');
    } catch (error) {
      console.error('✗ Failed to click Login button:', error);
      throw error;
    }
  }

  /**
   * Get the success message text
   * @returns {Promise<string>} - Success message text
   */
  async getSuccessMessage(): Promise<string> {
    try {
      await this.page.waitForSelector(this.successMessage, { timeout: 5000 });
      const message = await this.page.textContent(this.successMessage);
      console.log(`✓ Success message found: ${message}`);
      return message || '';
    } catch (error) {
      console.error('✗ Failed to get success message:', error);
      throw error;
    }
  }

  /**
   * Click the Logout button
   */
  async clickLogoutButton(): Promise<void> {
    try {
      await this.page.click(this.logoutButton);
      console.log('✓ Clicked Logout button');
    } catch (error) {
      console.error('✗ Failed to click Logout button:', error);
      throw error;
    }
  }

  /**
   * Get the login message (displayed after logout)
   * @returns {Promise<string>} - Login message text
   */
  async getLoginMessage(): Promise<string> {
    try {
      await this.page.waitForSelector(this.loginMessage, { timeout: 5000 });
      const message = await this.page.textContent(this.loginMessage);
      console.log(`✓ Login message found: ${message}`);
      return message || '';
    } catch (error) {
      console.error('✗ Failed to get login message:', error);
      throw error;
    }
  }

  /**
   * Check if logout button is visible
   * @returns {Promise<boolean>} - True if logout button is visible
   */
  async isLogoutButtonVisible(): Promise<boolean> {
    try {
      const isVisible = await this.page.isVisible(this.logoutButton);
      return isVisible;
    } catch (error) {
      console.error('✗ Error checking logout button visibility:', error);
      throw error;
    }
  }

  /**
   * Check if username input field is present
   * @returns {Promise<boolean>} - True if username field is present
   */
  async isUsernameFieldPresent(): Promise<boolean> {
    try {
      const isPresent = await this.page.isVisible(this.usernameInput);
      return isPresent;
    } catch (error) {
      console.error('✗ Error checking username field:', error);
      throw error;
    }
  }

  /**
   * Check if password input field is present
   * @returns {Promise<boolean>} - True if password field is present
   */
  async isPasswordFieldPresent(): Promise<boolean> {
    try {
      const isPresent = await this.page.isVisible(this.passwordInput);
      return isPresent;
    } catch (error) {
      console.error('✗ Error checking password field:', error);
      throw error;
    }
  }

  /**
   * Get current page URL
   * @returns {Promise<string>} - Current page URL
   */
  async getCurrentUrl(): Promise<string> {
    try {
      const url = this.page.url();
      return url;
    } catch (error) {
      console.error('✗ Error getting current URL:', error);
      throw error;
    }
  }

  /**
   * Get page title
   * @returns {Promise<string>} - Page title
   */
  async getPageTitle(): Promise<string> {
    try {
      const title = await this.page.title();
      return title;
    } catch (error) {
      console.error('✗ Error getting page title:', error);
      throw error;
    }
  }

  /**
   * Perform complete login flow
   * @param {string} username - Username to login
   * @param {string} password - Password to login
   */
  async login(username: string, password: string): Promise<void> {
    try {
      await this.enterUsername(username);
      await this.enterPassword(password);
      await this.clickLoginButton();
      console.log('✓ Login flow completed successfully');
    } catch (error) {
      console.error('✗ Login flow failed:', error);
      throw error;
    }
  }

  /**
   * Perform logout
   */
  async logout(): Promise<void> {
    try {
      await this.clickLogoutButton();
      console.log('✓ Logout flow completed successfully');
    } catch (error) {
      console.error('✗ Logout flow failed:', error);
      throw error;
    }
  }
}