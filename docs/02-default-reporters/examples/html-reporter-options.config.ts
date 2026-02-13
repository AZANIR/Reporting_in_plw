/**
 * Приклад повної конфігурації HTML reporter
 *
 * Опції: open, outputFolder, title, host, port
 * Змінні: PLAYWRIGHT_HTML_OPEN, PLAYWRIGHT_HTML_OUTPUT_DIR, тощо
 */

import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  reporter: [
    ['list'],
    [
      'html',
      {
        open: 'never', // 'always' | 'never' | 'on-failure'
        outputFolder: 'playwright-report',
        title: 'Reporting in Playwright — Test Report',
        host: 'localhost',
        port: 9323,
        // attachmentsBaseURL — якщо attachments хостяться окремо
        // attachmentsBaseURL: 'https://ci-artifacts.example.com/',
      },
    ],
  ],

  use: {
    baseURL: 'https://playwright.dev',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },

  projects: [{ name: 'chromium', use: { channel: 'chromium' } }],
});
