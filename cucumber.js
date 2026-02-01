// Cucumber configuration for Heroku Internet Test Application
// Base URL
const BASE_URL = 'https://the-internet.herokuapp.com/';

module.exports = {
  default: {
    require: ['features/step_definitions/*.js', 'features/support/*.js'],
    format: ['progress-bar', 'html:cucumber-report.html'],
    publishQuiet: true,
    timeout: 60000,  // 60 seconds timeout for each step
    // Set environment variable for base URL
    formatOptions: {
      snippetInterface: 'async-await'
    }
  },
  // Development profile - verbose output
  dev: {
    require: ['features/step_definitions/*.js', 'features/support/*.js'],
    format: ['progress-bar', 'html:cucumber-report.html'],
    publishQuiet: false,
    timeout: 60000,
  },
  // CI/CD profile - with all reporters
  ci: {
    require: ['features/step_definitions/*.js', 'features/support/*.js'],
    format: [
      'progress-bar',
      'html:cucumber-report.html',
      'json:cucumber-report.json'
    ],
    publishQuiet: true,
    timeout: 60000,
  },
};

// Export BASE_URL for use in step definitions
process.env.BASE_URL = BASE_URL;

// Example run commands:
// npx cucumber-js - Run with default config
// npx cucumber-js features/herokuApp.feature --exit - Run specific feature
// npx cucumber-js --parallel 2 --exit - Run with parallel execution
// npx cucumber-js --profile dev - Run with dev profile
// npx cucumber-js --profile ci - Run with CI profile