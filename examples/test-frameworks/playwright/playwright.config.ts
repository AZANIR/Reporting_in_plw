/**
 * Playwright Config — Reporting in Playwright (навчальний проєкт)
 *
 * Демонструє:
 * - кілька репортерів (list + html + json)
 * - artifacts: screenshot, video, trace
 * - умовний репортер для CI
 *
 * Для інтеграції з Testomatio — встановіть @testomatio/reporter та додайте в reporter
 */

import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,

  // Репортери: list для терміналу, html для перегляду, json для аналізу
  reporter: [
    ['list'],
    ['html', { open: 'never', outputFolder: 'playwright-report' }],
    ['json', { outputFile: 'test-results/results.json' }],
  ],

  use: {
    baseURL: 'https://playwright.dev',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'on-first-retry',
  },

  projects: [
    { name: 'chromium', use: { channel: 'chromium' } },
    { name: 'firefox', use: { channel: 'firefox' } },
    { name: 'webkit', use: { channel: 'webkit' } },
  ],
});
