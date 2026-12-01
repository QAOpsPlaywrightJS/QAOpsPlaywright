// @ts-check
import { defineConfig, devices } from '@playwright/test';
import { trace } from 'node:console';

/**
 * @see https://playwright.dev/docs/test-configuration
 */
const config = ({
  testDir: './tests',
  testMatch: '**/*.spec.js',
  retries:0,
  
  timeout:40*1000,

  expect : {
    timeout: 5000
  },
  reporter: 'html',

  use: {
    browserName: 'chromium',
    headless : false,
    screenshot: 'on', 
    trace: 'on', // off, on
    actionTimeout:10*1000,
    navigationTimeout: 30*1000,
  },
});

module.exports = config

