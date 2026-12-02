import { defineConfig, devices } from '@playwright/test';
import * as dotenv from 'dotenv';

dotenv.config();

/**
 * Playwright configuration for sauce-automation-lab.
 *
 * - UI tests run against https://www.saucedemo.com (public demo e-commerce site)
 * - API tests run against https://reqres.in (public REST API test service)
 * - Retries, tracing and screenshots tuned for CI reliability
 */
export default defineConfig({
  testDir: './tests',
  testMatch: '**/*.spec.ts',

  /* Maximum time one test can run */
  timeout: 30_000,

  /* Fail the build on CI if test.only was left in the source */
  forbidOnly: !!process.env.CI,

  /* Retry failed tests once in CI, never locally */
  retries: process.env.CI ? 1 : 0,

  /* Parallelize across workers; drop to 1 worker in CI for stability */
  workers: process.env.CI ? 1 : undefined,

  /* Reporter: concise list locally, full HTML report everywhere */
  reporter: [
    ['list'],
    ['html', { outputFolder: 'playwright-report', open: 'never' }],
  ],

  /* Shared settings for all projects */
  use: {
    baseURL: process.env.BASE_URL ?? 'https://www.saucedemo.com',

    /* Collect trace when retrying a failed test — invaluable for debugging */
    trace: 'on-first-retry',

    /* Screenshot only on failure — keeps reports lean */
    screenshot: 'only-on-failure',

    /* Full-page video on failure */
    video: 'retain-on-failure',

    /* Sensible viewport */
    viewport: { width: 1440, height: 900 },

    /* Ignore HTTPS errors against demo environments */
    ignoreHTTPSErrors: true,
  },

  /* Cross-browser matrix */
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
    /* Mobile smoke coverage */
    {
      name: 'mobile-chrome',
      use: { ...devices['Pixel 7'] },
      testMatch: '**/*.spec.ts',
      grep: /@smoke/,
    },
  ],

  /* Run a local dev server before starting the tests (none needed for hosted demo targets) */
  webServer: undefined,
});
