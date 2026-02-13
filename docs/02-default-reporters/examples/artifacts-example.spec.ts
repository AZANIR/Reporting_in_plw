/**
 * Приклад тесту з artifacts: screenshot, video, trace
 *
 * При падінні або retry ці артефакти з'являться в HTML-репорті.
 * Запуск: npx playwright test artifacts-example.spec.ts
 * Перегляд: npx playwright show-report
 */

import { test, expect } from '@playwright/test';

test.describe('Приклад тесту з artifacts', () => {
  test('Успішний тест — artifacts не створюються (при on-first-retry)', async ({
    page,
  }) => {
    await page.goto('https://playwright.dev/');
    await expect(page.getByRole('heading', { name: 'Playwright' })).toBeVisible();
  });

  // Щоб побачити screenshot/trace у звіті — можна тимчасово зламати тест
  // або запустити з --retries=1 і додати flaky-умову
  test('Тест з кроками для демонстрації trace', async ({ page }) => {
    await test.step('Відкрити головну сторінку', async () => {
      await page.goto('https://playwright.dev/');
    });

    await test.step('Перевірити заголовок', async () => {
      await expect(page.getByRole('heading', { name: 'Playwright' })).toBeVisible();
    });

    await test.step('Клікнути Get started', async () => {
      await page.getByRole('link', { name: 'Get started' }).click();
    });

    await test.step('Перевірити URL', async () => {
      await expect(page).toHaveURL(/.*intro/);
    });
  });
});
