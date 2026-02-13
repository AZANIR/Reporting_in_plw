/**
 * Приклад тестів з дотриманням Best practices для репортів
 *
 * Best practices:
 * 1. Чіткі назви тестів — відображають функціонал
 * 2. test.step() — логування дій для зрозумілого звіту
 * 3. Зрозумілі повідомлення в expect() — швидка локалізація помилок
 */

import { test, expect } from '@playwright/test';

test.describe('Форма входу — Best practices приклад', () => {
  test.beforeEach(async ({ page }) => {
    // Перехід на сторінку для тестування
    await page.goto('https://playwright.dev/');
  });

  // Best practice 1: Чітка назва тесту — одразу зрозуміло, що перевіряється
  test('Головна сторінка Playwright відображає заголовок та навігацію', async ({
    page,
  }) => {
    // Best practice 2: test.step() — кожна дія логується в звіті
    await test.step('Перевірити наявність заголовка', async () => {
      const heading = page.getByRole('heading', { name: 'Playwright' });
      await expect(heading).toBeVisible();
    });

    await test.step('Перевірити наявність посилань навігації', async () => {
      const docsLink = page.getByRole('link', { name: 'Docs' });
      await expect(docsLink).toBeVisible();
    });
  });

  // Best practice 3: Зрозуміле повідомлення в expect — при падінні одразу видно причину
  test('Сторінка містить посилання на API Reference', async ({ page }) => {
    const apiLink = page.getByRole('link', { name: 'API' });

    // Замість expect(apiLink).toBeVisible() використовуємо кастомне повідомлення
    await expect(
      apiLink,
      'Посилання "API" має бути видимим у навігації головної сторінки'
    ).toBeVisible();
  });

  test('Користувач може перейти на сторінку Get started', async ({ page }) => {
    await test.step('Клікнути на Get started', async () => {
      await page.getByRole('link', { name: 'Get started' }).click();
    });

    await test.step('Перевірити URL сторінки Get started', async () => {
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
