/**
 * Приклад конфігу з JUnit та GitHub reporters
 *
 * JUnit — для Jenkins, GitLab CI, Azure DevOps
 * GitHub — для annotations у GitHub Actions (помилки прямо в PR)
 */

import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,

  // JUnit для CI-систем (Jenkins, GitLab, Azure)
  // GitHub reporter — annotations у PR при падінні тестів
  reporter: process.env.CI
    ? [
        ['github'], // annotations у GitHub Actions
        ['junit', { outputFile: 'test-results/junit.xml' }],
        ['html', { open: 'never' }],
      ]
    : [
        ['list'],
        ['html', { open: 'never' }],
      ],

  use: {
    baseURL: 'https://playwright.dev',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
  },

  projects: [{ name: 'chromium', use: { channel: 'chromium' } }],
});
