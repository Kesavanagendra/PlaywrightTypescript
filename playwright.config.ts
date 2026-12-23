import { defineConfig, devices } from '@playwright/test';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
import dotenv from 'dotenv';
import path from 'path';
dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  testDir: './tests',
  /* Run tests in files in parallel */
  fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : 1,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  // reporter: 'html',
 reporter: [
            ['html'],
           // ['list'],
           //  ['dot'],
            ['json' , {outputFile : 'JSON-TestReport.json'}],
            ['junit' , {outputFile : 'junit-TestReport.xml'}],
            ['./src/utils/CustomReporter.ts'],
            ['allure-playwright'],
  ],

  /* Below one is the custom test case timeout manually added by me on globally.*/
  timeout : 240000,

  /* Below one is the custom Assertions timeout manually added by me on globally.*/
  // expect : {
  //        timeout : 10000
  // },

  /* Below one is the custom spec file timeout manually added by me on globally. */
  // globalTimeout : 2000,

  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    /* Base URL to use in actions like `await page.goto('')`. */
    // baseURL: 'http://localhost:3000',

    /* Below config to record the video of test case execution */
    // video : 'on',

    testIdAttribute : 'data-tab-item',
    
    /* update below one config as headless : true, to run test without open the browser, And it will work only from terminal commands*/
    /*By default headless : false,  */
    headless : false,

    /* To add capture screenshots on HTML Report */
    screenshot : 'on',

    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    trace: 'on',

    /* Below one is the custom Actions timeout manually added by me on globally.*/
    // actionTimeout : 2000,

    /* To maximizxe the browser. */
    viewport : null,
    launchOptions:{
      // args: ['--start-maximized']
      // args: ['--window-size=1920,1080', '--disable-infobars']
      args: ['--start-fullscreen']
    },

    
  },

  /* Configure projects for major browsers */
  projects: [
    // {
    //   name: 'chromium',
    //   use: { ...devices['Desktop Chrome'] },
    // },

    // {
    //   name: 'firefox',
    //   use: { ...devices['Desktop Firefox'] },
    // },

    // {
    //   name: 'webkit',
    //   use: { ...devices['Desktop Safari'] },
    // },

    /* Test against mobile viewports. */
    // {
    //   name: 'Mobile Chrome',
    //   use: { ...devices['Pixel 5'] },
    // },
    // {
    //   name: 'Mobile Safari',
    //   use: { ...devices['iPhone 12'] },
    // },

    /* Test against branded browsers. */
    // {
    //   name: 'Microsoft Edge',
    //   use: { ...devices['Desktop Edge'], channel: 'msedge' },
    // },

    {
      name: 'Google Chrome',
      use: { 
        ...devices['Desktop Chrome'], 
        channel: 'chrome',
        // viewport : {width:1920, height:1080},
      },
    },
  ],

  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});
