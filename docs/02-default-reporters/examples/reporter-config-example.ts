/**
 * Приклад конфігурації різних репортерів у Playwright
 *
 * Демонструє:
 * - кілька репортерів одночасно (list + json)
 * - умовний вибір репортера (CI vs локально)
 * - HTML репортер з опцією open
 * - artifacts: screenshot, video, trace
 */

import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,

  // ========== Приклад 1: Кілька репортерів одночасно ==========
  // list — зручний вивід у терміналі
  // json — збереження результатів у файл для подальшого аналізу
  reporter: [
    ['list'],
    ['json', { outputFile: 'test-results/results.json' }],
    ['html', { open: 'never', outputFolder: 'playwright-report' }],
  ],

  // Альтернатива: умовний репортер для CI vs локально
  // reporter: process.env.CI ? 'dot' : 'list',

  use: {
    baseURL: 'https://playwright.dev',
    trace: 'on-first-retry', // Trace зберігається тільки при першому retry
    screenshot: 'only-on-failure', // Скріншот тільки при падінні тесту
    video: 'on-first-retry', // Відео тільки при retry (економія місця)
  },

  projects: [
    { name: 'chromium', use: { channel: 'chromium' } },
  ],
});
