# YourAppLogin Feature - Implementation Guide

## 📋 Overview

This document explains the complete implementation of the YourAppLogin feature file for testing the Heroku Internet Application's Form Authentication.

---

## 📁 Files Created/Updated

### 1. **Feature File**
```
features/YourAppLogin.feature
```
- Contains 1 complete scenario
- Tests login and logout flow
- Uses proper Gherkin syntax

### 2. **Step Definitions**
```
features/step_definitions/yourAppSteps.js
```
- Implements all steps from the feature file
- Includes Before and After hooks
- Handles browser initialization and cleanup
- Comprehensive error handling and logging

### 3. **Page Object Model**
```
pageobjects/LoginPage.js
```
- Encapsulates all UI interactions
- Contains selectors for login elements
- Provides methods for login/logout functionality
- Fully documented with JSDoc comments

### 4. **Hooks**
```
features/support/hooks.js
```
- Existing hooks for setup/teardown (can be used as backup)
- Step definitions also include Before/After hooks

---

## 🔗 File Dependencies & Flow

```
YourAppLogin.feature
       ↓
yourAppSteps.js (Step Definitions)
       ↓
LoginPage.js (Page Object Model)
       ↓
Playwright Browser
       ↓
https://the-internet.herokuapp.com/
```

---

## 📝 Step Definitions Breakdown

### **Import Statements**
```javascript
const { Given, When, Then, Before, After } = require('@cucumber/cucumber');
const { chromium } = require('@playwright/test');
const { expect } = require('@playwright/test');
const LoginPage = require('../../pageobjects/LoginPage');
```

### **Global Variables**
```javascript
let browser;      // Playwright browser instance
let context;      // Browser context for isolation
let page;         // Page object for interactions
let loginPage;    // LoginPage POM instance
```

### **Before Hook**
```javascript
Before(async function() {
  // 1. Launch browser
  // 2. Create context
  // 3. Create page
  // 4. Initialize LoginPage
})
```

### **After Hook**
```javascript
After(async function(scenario) {
  // 1. Take screenshot if failed
  // 2. Close page
  // 3. Close context
  // 4. Close browser
})
```

### **Step Implementations**

| Step | Function | Assertion |
|------|----------|-----------|
| Given: User navigates | `page.goto(BASE_URL)` | Page loaded |
| Given: User waits | `page.waitForLoadState()` | NetworkIdle |
| When: Click Form Auth | `loginPage.clickFormAuthenticationLink()` | Link clicked |
| Then: Login form visible | `loginPage.isLoginFormVisible()` | Form visible = true |
| When: Enter username | `loginPage.enterUsername()` | Input filled |
| When: Enter password | `loginPage.enterPassword()` | Input filled |
| When: Click Login | `loginPage.clickLoginButton()` | Button clicked |
| Then: Success message | `loginPage.getSuccessMessage()` | Message contains text |
| When: Click Logout | `loginPage.clickLogoutButton()` | Button clicked |
| Then: Login message | `loginPage.getLoginMessage()` | Message contains text |

---

## 🎯 Page Object Model - LoginPage

### **Selectors Used**

```javascript
// Form Authentication Link
this.formAuthenticationLink = 'a:has-text("Form Authentication")';

// Login Page Elements
this.usernameInput = 'input#username';
this.passwordInput = 'input#password';
this.loginButton = 'button:has-text("Login")';

// Messages
this.successMessage = '.flash.success';
this.loginMessage = '.flash.alert';

// Logout
this.logoutButton = 'a:has-text("Logout")';
```

### **Available Methods**

| Method | Purpose | Returns |
|--------|---------|---------|
| `clickFormAuthenticationLink()` | Click Form Auth link | void |
| `isLoginFormVisible()` | Check form visibility | boolean |
| `enterUsername(username)` | Fill username field | void |
| `enterPassword(password)` | Fill password field | void |
| `clickLoginButton()` | Click login button | void |
| `getSuccessMessage()` | Get success message text | string |
| `clickLogoutButton()` | Click logout button | void |
| `getLoginMessage()` | Get logout message text | string |
| `isLogoutButtonVisible()` | Check logout button | boolean |
| `login(username, password)` | Complete login flow | void |
| `logout()` | Complete logout flow | void |

---

## 🧪 Running the Tests

### **Run All Scenarios**
```powershell
npx cucumber-js features/YourAppLogin.feature --exit
```

### **Run with HTML Report**
```powershell
npx cucumber-js features/YourAppLogin.feature --format html:cucumber-report.html --exit
```

### **Run with Tags**
```powershell
npx cucumber-js features/YourAppLogin.feature --tags "@Smoke" --exit
npx cucumber-js features/YourAppLogin.feature --tags "@Web" --exit
```

### **Run in Verbose Mode**
```powershell
npx cucumber-js features/YourAppLogin.feature --publish-quiet false --exit
```

### **Run with Parallel Execution**
```powershell
npx cucumber-js features/YourAppLogin.feature --parallel 2 --exit
```

---

## 📊 Expected Test Output

### **Console Output**
```
→ Navigating to: https://the-internet.herokuapp.com/
✓ Application loaded successfully
→ Waiting for page to load completely...
✓ Page loaded completely
→ Clicking on Form Authentication link...
✓ Form Authentication link clicked
→ Verifying login form is visible...
✓ Login form is visible
→ Entering username: tomsmith
✓ Username entered successfully
→ Entering password...
✓ Password entered successfully
→ Clicking Login button...
✓ Login button clicked
→ Verifying success message: "You logged into a secure area!"
✓ Success message verified
→ Clicking Logout button...
✓ Logout button clicked
→ Verifying login message: "You logged out of the secure area!"
✓ Login message verified
✓ Browser closed successfully
```

---

## 🛠️ Environment Variables

### **BASE_URL**
Set in `cucumber.js`:
```javascript
process.env.BASE_URL = 'https://the-internet.herokuapp.com/';
```

Can be overridden:
```powershell
# Windows PowerShell
$env:BASE_URL = 'https://custom-url.com'
npx cucumber-js features/YourAppLogin.feature --exit

# Or
npx cucumber-js features/YourAppLogin.feature --exit --require-module dotenv/config
```

---

## ✅ Credentials Used

**Username**: `tomsmith`
**Password**: `SuperSecretPassword!`

These are the default test credentials for the Heroku Internet Application's form authentication.

---

## 🔍 Error Handling

All methods include try-catch blocks with:
- **Console logging** for debugging
- **Error messages** for troubleshooting
- **Exception throwing** to fail tests appropriately

Example:
```javascript
try {
  // Do something
  console.log('✓ Action successful');
} catch (error) {
  console.error('✗ Action failed:', error);
  throw error;
}
```

---

## 📈 Scaling for More Scenarios

To add more scenarios:

1. **Add to Feature File**
   ```gherkin
   @Smoke
   Scenario: Another test
     When User does something
     Then User should see result
   ```

2. **Add to Step Definitions**
   ```javascript
   When('User does something', async function() {
     // Implementation
   });
   ```

3. **Add to Page Object Model**
   ```javascript
   async doSomething() {
     // Implementation
   }
   ```

---

## 🚀 Integration with CI/CD

### **GitHub Actions Example**
```yaml
- name: Run Cucumber Tests
  run: npx cucumber-js features/YourAppLogin.feature --format json:reports/cucumber.json
  
- name: Generate Report
  run: npx allure generate reports/cucumber.json -o allure-report
```

---

## 🐛 Troubleshooting

### **Issue: Selectors not found**
- **Solution**: Verify selectors in browser dev tools
- **Update**: Modify selectors in `LoginPage.js`

### **Issue: Timeout errors**
- **Solution**: Increase timeout in step definitions
- **Example**: `{ timeout: 10000 }`

### **Issue: Browser crashes**
- **Solution**: Set `headless: false` for debugging
- **Location**: `yourAppSteps.js` Before hook

### **Issue: Screenshots not saved**
- **Solution**: Ensure `screenshots` folder exists
- **Create**: `mkdir screenshots`

---

## 📚 Documentation Links

- [Playwright Docs](https://playwright.dev)
- [Cucumber.js Docs](https://cucumber.io/docs/cucumber/)
- [Heroku Internet App](https://the-internet.herokuapp.com/)

---

## ✨ Best Practices Implemented

✅ **Proper error handling** - Try-catch blocks everywhere
✅ **Comprehensive logging** - Console messages for debugging
✅ **Selector management** - Centralized in POM
✅ **Async/await** - Modern async patterns
✅ **JSDoc comments** - Well documented code
✅ **Separation of concerns** - Steps, POM, hooks separate
✅ **Reusable methods** - Helper methods in POM
✅ **Wait strategies** - Proper waits for elements

---

**Status**: ✅ Ready to Run
**Created**: January 31, 2026
**Application**: Heroku Internet Test Application
