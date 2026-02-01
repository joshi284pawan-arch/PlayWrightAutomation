// @ts-check
const { devices } = require('@playwright/test');

// Base URL for the application
export const BASE_URL = 'https://the-internet.herokuapp.com/';

const config = {
  testDir: './tests',
  retries: 0,
  
  /* Maximum time one test can run for. */
  timeout: 30 * 1000,
  expect: {
    timeout: 5000
  },
  
  reporter: 'html',
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    baseURL: BASE_URL,
    browserName: 'chromium',
    headless: true,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'on', // off, on
  },
};

module.exports = config;
