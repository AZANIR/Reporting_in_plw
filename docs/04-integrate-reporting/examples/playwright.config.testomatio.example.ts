/**
 * Приклад конфігу Playwright з інтеграцією Testomatio
 *
 * Перед використанням:
 * 1. npm install @testomatio/reporter --save-dev
 * 2. Створити .env з TESTOMATIO=your_api_key
 * 3. Перейменувати цей файл на playwright.config.ts або скопіювати reporter у свій конфіг
 */

import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,

  reporter: [
    ['list'],
    ['html', { open: 'never' }],
    // Інтеграція з Testomatio — результати надсилаються на платформу
    [
      '@testomatio/reporter/lib/adapter/playwright.js',
      {
        apiKey: process.env.TESTOMATIO,
        // Опційно: не надсилати, якщо ключ відсутній (локальна розробка)
        ...(process.env.TESTOMATIO && {
          enabled: true,
        }),
      },
    ],
  ],

  use: {
    baseURL: 'https://playwright.dev',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
  },

  projects: [
    { name: 'chromium', use: { channel: 'chromium' } },
  ],
});
