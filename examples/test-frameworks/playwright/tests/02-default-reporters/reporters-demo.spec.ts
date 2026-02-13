/**
 * Модуль 02: Default reporters та artifacts
 *
 * Демонструє:
 * - тести з кроками (відображаються в HTML-репорті)
 * - при падінні/retry — screenshot, video, trace з'являться в звіті
 *
 * Запуск: npm run test:module2
 * Перегляд: npm run report
 */

import { test, expect } from '@playwright/test';

test.describe('Default reporters — демонстрація', () => {
  test('Тест з кроками для trace viewer', async ({ page }) => {
    await test.step('Відкрити головну сторінку', async () => {
      await page.goto('/');
    });

    await test.step('Перевірити заголовок', async () => {
      await expect(page.getByRole('heading', { name: 'Playwright' })).toBeVisible();
    });

    await test.step('Клікнути API', async () => {
      await page.getByRole('link', { name: 'API' }).click();
    });

    await test.step('Перевірити сторінку API', async () => {
      await expect(page).toHaveURL(/.*api/);
    });
  });

  test('Сторінка містить посилання на інструменти', async ({ page }) => {
    await page.goto('/');
    const toolsLink = page.getByRole('link', { name: 'Trace Viewer' });
    await expect(toolsLink).toBeVisible();
  });
});
