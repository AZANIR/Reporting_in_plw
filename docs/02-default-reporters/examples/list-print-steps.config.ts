/**
 * Приклад List reporter з printSteps: true
 *
 * Кожен test.step() виводиться окремим рядком у терміналі,
 * що зручно для відстеження прогресу великих тестів
 *
 * Змінна середовища: PLAYWRIGHT_LIST_PRINT_STEPS=true
 */

import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  reporter: [
    [
      'list',
      {
        printSteps: true, // кожен test.step() — окремий рядок
      },
    ],
  ],

  use: {
    baseURL: 'https://playwright.dev',
  },

  projects: [{ name: 'chromium', use: { channel: 'chromium' } }],
});
