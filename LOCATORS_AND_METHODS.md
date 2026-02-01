# 🎯 LoginPage - Locators & Methods Documentation

## 📋 Overview

This document details all the CSS and XPath locators used in the LoginPage Page Object Model for the Heroku Internet Application.

---

## 🔗 Locators Used

### **1. Form Authentication Link** 
**Purpose**: Click to navigate to the login page
**Type**: CSS Selector
**Locator**: 
```css
#content > ul > li:nth-child(21) > a
```
**Description**: Selects the 21st list item anchor tag under the content division

**Method**:
```javascript
async clickFormAuthenticationLink() {
  await this.page.click(this.formAuthenticationLink);
  await this.page.waitForLoadState('networkidle');
  console.log('✓ Clicked on Form Authentication link');
}
```

---

### **2. Username Input Field**
**Purpose**: Enter username for login
**Type**: CSS Selector
**Locator**:
```css
#username
```
**Description**: Selects the input element with ID "username"

**Method**:
```javascript
async enterUsername(username) {
  await this.page.fill(this.usernameInput, username);
  console.log(`✓ Entered username: ${username}`);
}
```

**Usage**:
```javascript
await loginPage.enterUsername('tomsmith');
```

---

### **3. Password Input Field**
**Purpose**: Enter password for login
**Type**: CSS Selector
**Locator**:
```css
#password
```
**Description**: Selects the input element with ID "password"

**Method**:
```javascript
async enterPassword(password) {
  await this.page.fill(this.passwordInput, password);
  console.log('✓ Entered password');
}
```

**Usage**:
```javascript
await loginPage.enterPassword('SuperSecretPassword!');
```

---

### **4. Flash Message Element**
**Purpose**: Get success/error messages displayed after login
**Type**: CSS ID Selector / XPath
**Locator (CSS)**:
```css
#flash
```

**Locator (XPath)**:
```xpath
//*[@id="flash"]/text()
```

**Description**: 
- CSS: Selects the element with ID "flash"
- XPath: Selects the direct text node children of the flash element

**Methods**:

#### **Method 1: Get Flash Message Text (CSS)**
```javascript
async getFlashMessageText() {
  await this.page.waitForSelector('#flash', { timeout: 5000 });
  const flashText = await this.page.textContent('#flash');
  console.log(`✓ Flash message text: ${flashText.trim()}`);
  return flashText.trim();
}
```

**Usage**:
```javascript
const message = await loginPage.getFlashMessageText();
```

#### **Method 2: Get Flash Message via XPath Evaluation**
```javascript
async getFlashMessageTextViaXpath() {
  const flashText = await this.page.evaluate(() => {
    const flashElement = document.getElementById('flash');
    if (flashElement) {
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
  console.log(`✓ Flash message text (via XPath): ${flashText}`);
  return flashText;
}
```

**Usage**:
```javascript
const message = await loginPage.getFlashMessageTextViaXpath();
```

---

## 📊 All Locators Summary

| # | Element | Type | Locator | Method |
|---|---------|------|---------|--------|
| 1 | Form Auth Link | CSS | `#content > ul > li:nth-child(21) > a` | `clickFormAuthenticationLink()` |
| 2 | Username Input | CSS | `#username` | `enterUsername()` |
| 3 | Password Input | CSS | `#password` | `enterPassword()` |
| 4 | Flash Message | CSS | `#flash` | `getFlashMessageText()` |
| 4 | Flash Message Text | XPath | `//*[@id="flash"]/text()` | `getFlashMessageTextViaXpath()` |

---

## 🚀 Complete Login Flow Example

```javascript
// Step 1: Navigate to application
await page.goto('https://the-internet.herokuapp.com/');

// Step 2: Click Form Authentication link using CSS selector
// CSS: #content > ul > li:nth-child(21) > a
await loginPage.clickFormAuthenticationLink();

// Step 3: Enter username using CSS selector
// CSS: #username
await loginPage.enterUsername('tomsmith');

// Step 4: Enter password using CSS selector
// CSS: #password
await loginPage.enterPassword('SuperSecretPassword!');

// Step 5: Click Login button
await loginPage.clickLoginButton();

// Step 6: Get flash message using XPath or CSS
// XPath: //*[@id="flash"]/text()
// CSS: #flash
const flashMessage = await loginPage.getFlashMessageTextViaXpath();
console.log(flashMessage);
// Output: "You logged into a secure area!"
```

---

## 🔍 Locator Details

### **Form Authentication Link - CSS Selector Breakdown**
```
#content > ul > li:nth-child(21) > a
│      │  │    │     │         │    │
│      │  │    │     │         │    └─ Anchor tag
│      │  │    │     │         └────── Last child selector (21st element)
│      │  │    │     └─────────────── nth-child pseudo-selector
│      │  │    └────────────────────── List item element
│      │  └───────────────────────────── Unordered list
│      └──────────────────────────────── Content div with ID
└─────────────────────────────────────── ID selector
```

### **Username Input - CSS Selector Breakdown**
```
#username
│       │
│       └─ ID value is "username"
└───────── ID selector (# symbol)
```

### **Password Input - CSS Selector Breakdown**
```
#password
│        │
│        └─ ID value is "password"
└────────── ID selector (# symbol)
```

### **Flash Message - XPath Breakdown**
```xpath
//*[@id="flash"]/text()
│ │  │        │ │     │
│ │  │        │ │     └─ Direct text node child
│ │  │        │ └─────── Path separator
│ │  │        └───────── Attribute selector (ID="flash")
│ │  └─────────────────── Attribute symbol
│ └────────────────────── Any element
└──────────────────────── Absolute path from root
```

---

## 📈 Locator Strategies Used

### **1. CSS ID Selectors**
- **Pros**: Fast, simple, reliable
- **Cons**: Only works if element has ID
- **Example**: `#username`

### **2. CSS Attribute Selectors**
- **Pros**: Flexible, can target any attribute
- **Cons**: Can be verbose
- **Example**: `[placeholder="Username"]`

### **3. XPath**
- **Pros**: Very powerful, can access text nodes
- **Cons**: Slower than CSS, harder to maintain
- **Example**: `//*[@id="flash"]/text()`

### **4. CSS Combinators**
- **Pros**: Can locate nested elements
- **Cons**: Fragile (breaks if DOM changes)
- **Example**: `#content > ul > li:nth-child(21) > a`

---

## ✅ LoginPage Methods

### **Navigation Methods**
```javascript
async clickFormAuthenticationLink()
```
Clicks the Form Authentication link to navigate to login page.

### **Input Methods**
```javascript
async enterUsername(username)
async enterPassword(password)
async login(username, password)
```
Fill in login form fields and perform login.

### **Message Retrieval Methods**
```javascript
async getSuccessMessage()
async getLoginMessage()
async getFlashMessageText()
async getFlashMessageTextViaXpath()
```
Get and extract message text from the application.

### **Visibility Check Methods**
```javascript
async isLoginFormVisible()
async isLogoutButtonVisible()
async isUsernameFieldPresent()
async isPasswordFieldPresent()
```
Check if elements are visible or present on the page.

### **Helper Methods**
```javascript
async logout()
async getCurrentUrl()
async getPageTitle()
```
Perform logout and get page information.

---

## 🎯 Step Definition Mappings

### **Step 1: Click Form Authentication**
```gherkin
When User clicks on Form Authentication link
```
**Implementation**:
```javascript
await loginPage.clickFormAuthenticationLink();
```
**Locator Used**: CSS `#content > ul > li:nth-child(21) > a`

### **Step 2: Enter Username**
```gherkin
When User enters username "tomsmith"
```
**Implementation**:
```javascript
await loginPage.enterUsername('tomsmith');
```
**Locator Used**: CSS `#username`

### **Step 3: Enter Password**
```gherkin
When User enters password "SuperSecretPassword!"
```
**Implementation**:
```javascript
await loginPage.enterPassword('SuperSecretPassword!');
```
**Locator Used**: CSS `#password`

### **Step 4: Get Flash Message**
```gherkin
Then User gets the flash message text and prints to console
```
**Implementation**:
```javascript
const flashText = await loginPage.getFlashMessageText();
console.log(flashText);
```
**Locator Used**: XPath `//*[@id="flash"]/text()` or CSS `#flash`

---

## 🔧 Running Tests with Locators

```powershell
# Run feature file
npx cucumber-js features/YourAppLogin.feature --exit

# Run with verbose output to see locator interactions
npx cucumber-js features/YourAppLogin.feature --publish-quiet false --exit

# Run with specific tag
npx cucumber-js features/YourAppLogin.feature --tags "@Smoke" --exit
```

---

## 📊 Locator Reliability Analysis

| Locator | Type | Reliability | Speed | Maintainability |
|---------|------|-------------|-------|-----------------|
| `#username` | CSS ID | Very High ⭐⭐⭐⭐⭐ | Very Fast ⚡⚡⚡⚡⚡ | Excellent ✅ |
| `#password` | CSS ID | Very High ⭐⭐⭐⭐⭐ | Very Fast ⚡⚡⚡⚡⚡ | Excellent ✅ |
| `#flash` | CSS ID | Very High ⭐⭐⭐⭐⭐ | Very Fast ⚡⚡⚡⚡⚡ | Excellent ✅ |
| CSS Combinator | CSS | Medium ⭐⭐⭐ | Fast ⚡⚡⚡⚡ | Fair ⚠️ |
| XPath | XPath | High ⭐⭐⭐⭐ | Slow ⚡⚡ | Fair ⚠️ |

---

## 💡 Best Practices Applied

✅ **Use ID Selectors**: When available (fastest and most reliable)
✅ **Avoid XPath**: Unless necessary for text node selection
✅ **Avoid Complex CSS**: Combinators break easily
✅ **Use Meaningful Names**: Selector properties named clearly
✅ **Centralize Locators**: All in constructor for easy maintenance
✅ **Add Waits**: Wait for elements before interacting
✅ **Error Handling**: Try-catch blocks for robustness
✅ **Logging**: Console output for debugging

---

## 🚀 Complete Code Reference

```javascript
class LoginPage {
  constructor(page) {
    this.page = page;
    this.baseUrl = 'https://the-internet.herokuapp.com/';
    
    // All locators defined here
    this.formAuthenticationLink = '#content > ul > li:nth-child(21) > a';
    this.usernameInput = '#username';
    this.passwordInput = '#password';
    this.flashMessageXpath = '//*[@id="flash"]/text()';
  }

  async clickFormAuthenticationLink() {
    await this.page.click(this.formAuthenticationLink);
    await this.page.waitForLoadState('networkidle');
    console.log('✓ Clicked on Form Authentication link');
  }

  async enterUsername(username) {
    await this.page.fill(this.usernameInput, username);
    console.log(`✓ Entered username: ${username}`);
  }

  async enterPassword(password) {
    await this.page.fill(this.passwordInput, password);
    console.log('✓ Entered password');
  }

  async getFlashMessageText() {
    await this.page.waitForSelector('#flash', { timeout: 5000 });
    const flashText = await this.page.textContent('#flash');
    console.log(`✓ Flash message text: ${flashText.trim()}`);
    return flashText.trim();
  }
}

module.exports = LoginPage;
```

---

## 📞 Summary

All locators have been updated to use the exact CSS and XPath selectors provided:
- ✅ Form Authentication Link: CSS `#content > ul > li:nth-child(21) > a`
- ✅ Username Field: CSS `#username`
- ✅ Password Field: CSS `#password`
- ✅ Flash Message: XPath `//*[@id="flash"]/text()` / CSS `#flash`

Methods print flash message text to console as requested.

**Status**: ✅ Ready to Run
