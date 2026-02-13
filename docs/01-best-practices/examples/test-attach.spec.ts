/**
 * Приклад використання test.info().attach() для додавання файлів до звіту
 *
 * attach() дозволяє вручну додати скріншот, JSON, текст тощо
 * до HTML-репорту — корисно для контексту при відлагодженні
 */

import { test, expect } from '@playwright/test';

test('Тест з кастомним attachment — скріншот', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Додаємо скріншот до звіту вручну (body для Buffer, path для файлу)
  await test.info().attach('homepage-screenshot', {
    body: await page.screenshot(),
    contentType: 'image/png',
  });

  await expect(page.getByRole('heading', { name: 'Playwright' })).toBeVisible();
});

test('Тест з attachment — JSON дані', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Додаємо JSON з контекстом (URL, title) до звіту
  await test.info().attach('page-context', {
    body: JSON.stringify(
      {
        url: page.url(),
        title: await page.title(),
        timestamp: new Date().toISOString(),
      },
      null,
      2
    ),
    contentType: 'application/json',
  });

  await expect(page.getByRole('heading', { name: 'Playwright' })).toBeVisible();
});

test('Тест з attachment — текстовий лог', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  const links = await page.getByRole('link').allTextContents();

  await test.info().attach('navigation-links', {
    body: links.join('\n'),
    contentType: 'text/plain',
  });

  expect(links.length).toBeGreaterThan(0);
});
