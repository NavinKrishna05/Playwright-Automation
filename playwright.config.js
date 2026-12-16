
// @ts-check
const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',

  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,

  reporter: [
    ['list'],
    ['html', { open: 'never' }]
  ],

  timeout: 30000,
  expect: {
    timeout: 5000,
  },

 
use: {
  baseURL: 'https://www.saucedemo.com/',
  headless: true,

  // Record every test video
  video: 'on',

  // Screenshot when test fails
  screenshot: 'only-on-failure',

  // Trace when test fails
  trace: 'retain-on-failure',
},


  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
