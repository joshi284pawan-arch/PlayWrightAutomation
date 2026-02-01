# Quick Command Reference

## 📋 Essential Commands

### Run Tests

```powershell
# Run all Playwright tests
npm run regression

# Run all Cucumber feature files
npx cucumber-js

# Run specific feature file
npx cucumber-js features/greeting.feature --exit

# Run specific spec file
npx playwright test tests/demo.spec.js

# Run tests with browser visible
npx playwright test --headed

# Run tests in interactive UI mode
npx playwright test --ui
```

### Test Filtering

```powershell
# Run only Web tests (tagged with @Web)
npm run webTests

# Run only API tests (tagged with @API)
npm run APITests

# Run Safari tests
npm run SafariNewConfig
```

### Reports

```powershell
# View Playwright HTML report
npx playwright show-report

# Generate Allure report
npx allure generate allure-results --clean -o allure-report

# Open Allure report
npx allure open allure-report
```

### Maintenance

```powershell
# Update all packages
npm update

# Install Playwright browsers (if missing)
npx playwright install

# Install Playwright system dependencies
npx playwright install --with-deps

# Check installed packages
npm list --depth=0
```

## 🎯 Example Workflows

### Run a Feature File
```powershell
cd "c:\Users\Admin\Downloads\PlayWrightAutomation+2\PlayWrightAutomation"
npx cucumber-js features/greeting.feature --exit
```

### Run a Spec File in Headed Mode
```powershell
cd "c:\Users\Admin\Downloads\PlayWrightAutomation+2\PlayWrightAutomation"
npx playwright test tests/demo.spec.js --headed
```

### Run All Tests and Generate Reports
```powershell
cd "c:\Users\Admin\Downloads\PlayWrightAutomation+2\PlayWrightAutomation"
npm run regression
npx playwright show-report
```

### Run Cucumber with HTML Report
```powershell
cd "c:\Users\Admin\Downloads\PlayWrightAutomation+2\PlayWrightAutomation"
npx cucumber-js --format html:cucumber-report.html
```

## 📂 Important Files

- **package.json** - All npm dependencies and scripts
- **cucumber.js** - Cucumber configuration
- **playwright.config.js** - Main Playwright configuration
- **tsconfig.json** - TypeScript configuration
- **features/step_definitions/steps.js** - Cucumber steps (JavaScript)
- **features/step_definitions/steps.ts** - Cucumber steps (TypeScript)
- **pageobjects/** - Page Object Model classes
- **pageobjects_ts/** - Page Object Model TypeScript classes

## ✅ Installed Versions

- Playwright Test: v1.54.2
- Cucumber: v9.0.0
- TypeScript: v5.4.5
- Allure Playwright: v2.0.0-beta.15
- Node.js: v20.11.0

## 🔗 Useful Links

- [Playwright Documentation](https://playwright.dev)
- [Cucumber.js Documentation](https://cucumber.io/docs/cucumber/)
- [Allure Report](https://docs.qameta.io/allure/)
