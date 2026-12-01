// @ts-check
import { defineConfig, devices } from '@playwright/test';
import { worker } from 'node:cluster';
import { trace } from 'node:console';
import { permission } from 'node:process';

/**
 * @see https://playwright.dev/docs/test-configuration
 */
const config = ({
  testDir: './tests',
  retries: 1,
  testMatch: '**/*.spec.js',
  workers: 3,
  timeout: 40 * 1000,

  expect: {
    timeout: 5000
  },
  reporter: 'html',

  projects: [
    {
      name: 'safari execution',
      use:
      {
        browserName: 'webkit',
        headless: true,
        screenshot: 'off',
        trace: 'on',
        // ...devices['iphone 11']
      }
    },
    {
      name: 'chrome',
      use: {
        browserName: 'chromium',
        headless: false,
        screenshot: 'on',
        video: 'retain-on-failure',
        ignoreHttpsErrors: true,
        permissions: ['geolocation'],
        trace: 'on',
        ...devices['Galaxy Note 3']
        // viewport: { width: 720, hight: 720 }
      }
    }
  ],
  use: {
    actionTimeout: 10 * 1000,
    navigationTimeout: 30 * 1000,
  },
});

module.exports = config

