/**
 * Модуль 01: Best practices для репортів
 *
 * Демонструє:
 * - чіткі назви тестів (відображають функціонал)
 * - test.step() для логування дій у звіті
 * - зрозумілі повідомлення в expect() для швидкої локалізації помилок
 * - теги @smoke для фільтрації: npx playwright test --grep @smoke
 */

import { test, expect } from '@playwright/test';

test.describe('Головна сторінка Playwright — Best practices', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('Сторінка відображає заголовок Playwright та навігацію', async ({
    page,
  }) => {
    await test.step('Перевірити заголовок', async () => {
      await expect(
        page.getByRole('heading', { name: 'Playwright' }),
        'Заголовок "Playwright" має бути видимим на головній сторінці'
      ).toBeVisible();
    });

    await test.step('Перевірити навігацію', async () => {
      await expect(
        page.getByRole('link', { name: 'Docs' }),
        'Посилання Docs має бути у навігації'
      ).toBeVisible();
    });
  });

  test('Користувач може перейти на сторінку Get started', async ({ page }) => {
    await test.step('Клікнути Get started', async () => {
      await page.getByRole('link', { name: 'Get started' }).click();
    });

    await test.step('Перевірити URL', async () => {
      await expect(page).toHaveURL(/.*intro/);
    });

    await test.step('Перевірити заголовок сторінки', async () => {
      await expect(
        page.getByRole('heading', { level: 1 }),
        'Заголовок сторінки Get started має бути видимим'
      ).toBeVisible();
    });
  });
});
