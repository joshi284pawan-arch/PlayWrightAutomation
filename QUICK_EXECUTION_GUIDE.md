# 🚀 Quick Execution Guide - YourAppLogin with Custom Locators

## 📋 Summary of Changes

All locators have been updated to use the exact CSS and XPath selectors you provided:

### **Locators Updated**:
1. ✅ Form Authentication Link: `#content > ul > li:nth-child(21) > a`
2. ✅ Username Field: `#username`
3. ✅ Password Field: `#password`
4. ✅ Flash Message: `#flash` (with XPath: `//*[@id="flash"]/text()`)

---

## 🎯 Methods Created

### **1. clickFormAuthenticationLink()**
```javascript
// Clicks using CSS locator: #content > ul > li:nth-child(21) > a
await loginPage.clickFormAuthenticationLink();
```

### **2. enterUsername(username)**
```javascript
// Enters username using CSS locator: #username
await loginPage.enterUsername('tomsmith');
```

### **3. enterPassword(password)**
```javascript
// Enters password using CSS locator: #password
await loginPage.enterPassword('SuperSecretPassword!');
```

### **4. getFlashMessageText()**
```javascript
// Gets flash message using CSS selector: #flash
// Prints to console automatically
const message = await loginPage.getFlashMessageText();
// Output: "You logged into a secure area!"
```

### **5. getFlashMessageTextViaXpath()**
```javascript
// Gets flash message using XPath: //*[@id="flash"]/text()
// Extracts text nodes directly
const message = await loginPage.getFlashMessageTextViaXpath();
```

---

## 🏃 Running the Test

### **Step 1: Run Feature File**
```powershell
cd "c:\Users\Admin\Downloads\PlayWrightAutomation+2\PlayWrightAutomation"

npx cucumber-js features/YourAppLogin.feature --exit
```

### **Step 2: Expected Console Output**
```
→ Navigating to: https://the-internet.herokuapp.com/
✓ Application loaded successfully
→ Waiting for page to load completely...
✓ Page loaded completely
→ Clicking on Form Authentication link...
✓ Clicked on Form Authentication link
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

1 scenario passed
10 steps passed
```

---

## 🔍 Testing the Locators Individually

### **Test Form Authentication Link Click**
```javascript
// This will click using: #content > ul > li:nth-child(21) > a
await loginPage.clickFormAuthenticationLink();
```

### **Test Username Entry**
```javascript
// This will fill using: #username
await loginPage.enterUsername('tomsmith');

// Verify
const usernameValue = await page.inputValue('#username');
console.log(`Username entered: ${usernameValue}`);
```

### **Test Password Entry**
```javascript
// This will fill using: #password
await loginPage.enterPassword('SuperSecretPassword!');

// Verify
const passwordValue = await page.inputValue('#password');
console.log(`Password entered: ${passwordValue}`);
```

### **Test Flash Message Extraction**
```javascript
// Login first
await loginPage.clickLoginButton();

// Get flash message using XPath: //*[@id="flash"]/text()
const flashMessage = await loginPage.getFlashMessageTextViaXpath();

// Console output:
// ═══════════════════════════════════════════
// FLASH MESSAGE (Via XPath):
// You logged into a secure area!
// ═══════════════════════════════════════════
```

---

## 📊 Complete Test Flow

```
START TEST
    ↓
[BEFORE HOOK]
    ├─ Launch browser
    ├─ Create context
    ├─ Create page
    └─ Initialize LoginPage POM
    ↓
[NAVIGATE TO URL]
    └─ https://the-internet.herokuapp.com/
    ↓
[STEP 1: Click Form Authentication]
    └─ Locator: #content > ul > li:nth-child(21) > a
    ✓ Clicked
    ↓
[STEP 2: Enter Username]
    └─ Locator: #username
    └─ Value: tomsmith
    ✓ Entered
    ↓
[STEP 3: Enter Password]
    └─ Locator: #password
    └─ Value: SuperSecretPassword!
    ✓ Entered
    ↓
[STEP 4: Click Login]
    └─ Page loads
    ✓ Clicked
    ↓
[STEP 5: Get Flash Message]
    └─ Locator: //*[@id="flash"]/text()
    └─ Value: "You logged into a secure area!"
    ✓ Printed to console
    ↓
[STEP 6: Click Logout]
    ✓ Clicked
    ↓
[STEP 7: Verify Logout Message]
    └─ Value: "You logged out of the secure area!"
    ✓ Verified
    ↓
[AFTER HOOK]
    ├─ Close page
    ├─ Close context
    └─ Close browser
    ↓
END TEST (PASSED)
```

---

## 🎯 Step-by-Step Execution Commands

### **1. Navigate to Project Directory**
```powershell
cd "c:\Users\Admin\Downloads\PlayWrightAutomation+2\PlayWrightAutomation"
```

### **2. Run Feature File (JavaScript Version)**
```powershell
npx cucumber-js features/YourAppLogin.feature --exit
```

### **3. View Results**
Look for:
- ✓ All steps should pass
- Console output showing flash message text
- HTML report generated: `cucumber-report.html`

### **4. Check HTML Report**
```powershell
# Open the generated HTML report
start cucumber-report.html
```

---

## 🔧 Locators Reference

### **Locator 1: Form Authentication Link**
```
Type: CSS Selector
Locator: #content > ul > li:nth-child(21) > a
Element: <a href="/login">Form Authentication</a>
Action: Click to navigate to login page
Method: clickFormAuthenticationLink()
```

### **Locator 2: Username Input**
```
Type: CSS Selector
Locator: #username
Element: <input type="text" id="username">
Value to Enter: tomsmith
Method: enterUsername('tomsmith')
```

### **Locator 3: Password Input**
```
Type: CSS Selector
Locator: #password
Element: <input type="password" id="password">
Value to Enter: SuperSecretPassword!
Method: enterPassword('SuperSecretPassword!')
```

### **Locator 4: Flash Message**
```
Type: CSS Selector / XPath
CSS Locator: #flash
XPath Locator: //*[@id="flash"]/text()
Element: <div id="flash" class="flash success">You logged into a secure area!</div>
Action: Extract and print text to console
Methods: 
  - getFlashMessageText()
  - getFlashMessageTextViaXpath()
```

---

## ✅ Verification

After running the test, verify:

### **✅ Check 1: All Steps Passed**
```
1 scenario passed
10 steps passed
```

### **✅ Check 2: Flash Message Printed**
Look for console output:
```
═══════════════════════════════════════════
FLASH MESSAGE TEXT:
You logged into a secure area!
═══════════════════════════════════════════
```

### **✅ Check 3: HTML Report Generated**
File should exist: `cucumber-report.html`

### **✅ Check 4: No Errors**
No errors in console output, all actions successful.

---

## 🐛 Troubleshooting

### **Issue: Locator not found**
```
Error: Failed to click Form Authentication link
```
**Solution**: 
- Verify the locator is correct: `#content > ul > li:nth-child(21) > a`
- Check if the page loaded completely
- Try increasing timeout

### **Issue: Flash message not found**
```
Error: Failed to get flash message text
```
**Solution**:
- Verify login was successful
- Check if flash element ID is really `flash`
- Try both methods: CSS and XPath

### **Issue: Login fails**
```
Error: Failed to enter username
```
**Solution**:
- Check if username field ID is `username`
- Check if password field ID is `password`
- Verify credentials are correct: `tomsmith` / `SuperSecretPassword!`

---

## 📝 Files Updated

| File | Changes |
|------|---------|
| `pageobjects/LoginPage.js` | ✅ Updated with all custom locators |
| `features/step_definitions/yourAppSteps.js` | ✅ Updated with flash message steps |
| `LOCATORS_AND_METHODS.md` | ✅ Created - detailed locator documentation |

---

## 🚀 Ready to Run!

Execute this command to run your tests:

```powershell
npx cucumber-js features/YourAppLogin.feature --exit
```

**Expected Result**: All steps pass with flash message printed to console!

---

**Framework**: Playwright + Cucumber (JavaScript)
**Application**: https://the-internet.herokuapp.com/
**Test Scenario**: Complete login and logout flow
**Status**: ✅ Ready to Execute
