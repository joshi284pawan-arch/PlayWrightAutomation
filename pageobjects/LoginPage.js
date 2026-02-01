/**
 * LoginPage - Page Object Model
 * Encapsulates all interactions with the Login page of Heroku Internet Application
 * URL: https://the-internet.herokuapp.com/
 */

class LoginPage {
  /**
   * Constructor
   * @param {Page} page - Playwright Page object
   */
  constructor(page) {
    this.page = page;

    // Base URL
    this.baseUrl = 'https://the-internet.herokuapp.com/';

    // Selectors for Form Authentication link on home page (CSS Locator)
    this.formAuthenticationLink = '#content > ul > li:nth-child(21) > a';

    // Selectors for Login Page
    this.usernameInput = '#username';      // CSS Locator for username field
    this.passwordInput = '#password';      // CSS Locator for password field
    this.loginButton = 'button:has-text("Login")';

    // Selectors for Success/Message sections
    this.successMessage = '.flash.success';
    this.loginMessage = '#flash';  // Changed from '.flash.alert' to '#flash' to catch all flash messages
    this.logoutButton = 'a:has-text("Logout")';

    // XPath for getting flash message text
    this.flashMessageXpath = '//*[@id="flash"]/text()';

    // Selectors for form elements
    this.loginForm = '#login';
    this.usernameLabel = 'label:has-text("Username")';
    this.passwordLabel = 'label:has-text("Password")';
  }

  /**
   * Click on Form Authentication link from home page
   */
  async clickFormAuthenticationLink() {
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
  async isLoginFormVisible() {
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
  async enterUsername(username) {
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
  async enterPassword(password) {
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
  async clickLoginButton() {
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
  async getSuccessMessage() {
    try {
      await this.page.waitForSelector(this.successMessage, { timeout: 5000 });
      const message = await this.page.textContent(this.successMessage);
      console.log(`✓ Success message found: ${message}`);
      return message;
    } catch (error) {
      console.error('✗ Failed to get success message:', error);
      throw error;
    }
  }

  /**
   * Click the Logout button
   */
  async clickLogoutButton() {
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
  async getLoginMessage() {
    try {
      await this.page.waitForSelector(this.loginMessage, { timeout: 10000 });
      const message = await this.page.textContent(this.loginMessage);
      console.log(`✓ Login message found: ${message}`);
      return message;
    } catch (error) {
      console.error('✗ Failed to get login message:', error);
      throw error;
    }
  }

  /**
   * Get flash message text using XPath locator
   * XPath: //*[@id="flash"]/text()
   * Extracts the text content from the flash message element
   * @returns {Promise<string>} - Flash message text
   */
  async getFlashMessageText() {
    try {
      console.log('→ Getting flash message text using XPath: //*[@id="flash"]/text()');
      
      // Wait for the flash message element to appear
      await this.page.waitForSelector('#flash', { timeout: 5000 });
      
      // Get text content from the flash element
      const flashText = await this.page.textContent('#flash');
      
      if (flashText) {
        // Trim whitespace and print to console
        const trimmedText = flashText.trim();
        console.log(`✓ Flash message text: ${trimmedText}`);
        return trimmedText;
      } else {
        console.log('⚠️ Flash message element found but no text content');
        return '';
      }
    } catch (error) {
      console.error('✗ Failed to get flash message text:', error);
      throw error;
    }
  }

  /**
   * Get the entire flash message element (which includes hidden text nodes)
   * @returns {Promise<string>} - Complete flash message content
   */
  async getFlashMessageTextViaXpath() {
    try {
      console.log('→ Getting flash message text via XPath evaluation');
      
      // Use XPath to get the text node directly
      const flashText = await this.page.evaluate(() => {
        const flashElement = document.getElementById('flash');
        if (flashElement) {
          // Get all text nodes
          let textContent = '';
          for (let node of flashElement.childNodes) {
            if (node.nodeType === Node.TEXT_NODE) {
              textContent += node.textContent;
            }
          }
          return textContent.trim();
        }
        return '';
      });
      
      if (flashText) {
        console.log(`✓ Flash message text (via XPath): ${flashText}`);
        return flashText;
      } else {
        console.log('⚠️ No text content found in flash element');
        return '';
      }
    } catch (error) {
      console.error('✗ Failed to get flash message text via XPath:', error);
      throw error;
    }
  }

  /**
   * Check if logout button is visible
   * @returns {Promise<boolean>} - True if logout button is visible
   */
  async isLogoutButtonVisible() {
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
  async isUsernameFieldPresent() {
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
  async isPasswordFieldPresent() {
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
  async getCurrentUrl() {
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
  async getPageTitle() {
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
  async login(username, password) {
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
  async logout() {
    try {
      await this.clickLogoutButton();
      console.log('✓ Logout flow completed successfully');
    } catch (error) {
      console.error('✗ Logout flow failed:', error);
      throw error;
    }
  }
}

module.exports = LoginPage;