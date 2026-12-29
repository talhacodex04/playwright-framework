import { defineConfig, devices } from '@playwright/test';
import 'dotenv/config';
import { users } from './tests/users';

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
  /* Use one worker on CI for stable runs */
  workers: process.env.CI ? 1 : undefined,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: [
    ['list'],
    ['html', { open: 'never' }],
    ['junit', { outputFile: 'reports/junit.xml' }],
  ],
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    /* Base URL to use in actions like `await page.goto('')`. */
    baseURL: process.env.BASE_URL ?? 'https://www.saucedemo.com',
    testIdAttribute: 'data-test',

    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    trace: 'on-first-retry',
    /* Save a screenshot when a test fails */
    screenshot: 'only-on-failure',
  },

  /* Configure projects for major browsers */
  projects: [
    {
        name: 'setup',
        testMatch: '**/*.setup.ts',
    },
    {
        name: 'api',
        testDir: './tests/api',
        use: { baseURL: process.env.API_BASE_URL ?? 'https://restful-booker.herokuapp.com' },
    },
    {
        name: 'chromium',
        testIgnore: '**/api/**',
        dependencies: ['setup'],
        use: { ...devices['Desktop Chrome'], storageState: users.standard.stateFile },
    },
    {
        name: 'firefox',
        testIgnore: '**/api/**',
        dependencies: ['setup'],
        use: { ...devices['Desktop Firefox'], storageState: users.standard.stateFile },
    },
    {
        name: 'webkit',
        testIgnore: '**/api/**',
        dependencies: ['setup'],
        use: { ...devices['Desktop Safari'], storageState: users.standard.stateFile },
    },
  ],
});
