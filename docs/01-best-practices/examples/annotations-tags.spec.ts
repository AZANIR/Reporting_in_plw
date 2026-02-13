/**
 * Приклад використання annotations та тегів у Playwright
 *
 * Annotations та теги відображаються в HTML-репорті та дозволяють
 * фільтрувати тести через --grep / --grep-invert
 *
 * Запуск з тегом: npx playwright test --grep @smoke
 * Виключення тегу: npx playwright test --grep-invert @slow
 */

import { test, expect } from '@playwright/test';

// Тег через опцію test()
test('Швидкий smoke-тест головної сторінки', { tag: '@smoke' }, async ({
  page,
}) => {
  await page.goto('https://playwright.dev/');
  await expect(page.getByRole('heading', { name: 'Playwright' })).toBeVisible();
});

// Тег у назві тесту (має починатися з @)
test('Повний регресійний тест навігації @slow', async ({ page }) => {
  await page.goto('https://playwright.dev/');
  await page.getByRole('link', { name: 'Get started' }).click();
  await page.getByRole('link', { name: 'Installation' }).click();
  await expect(page).toHaveURL(/.*installation/);
});

// Annotation — посилання на issue (відображається в HTML-репорті)
test('Тест з посиланням на баг-тікет', {
  annotation: {
    type: 'issue',
    description: 'https://github.com/microsoft/playwright/issues/23180',
  },
}, async ({ page }) => {
  await page.goto('https://playwright.dev/');
  await expect(page.getByRole('link', { name: 'API' })).toBeVisible();
});

// Кілька annotations
test('Тест з кількома annotations', {
  annotation: [
    { type: 'issue', description: 'https://jira.com/BUG-123' },
    { type: 'category', description: 'navigation' },
  ],
}, async ({ page }) => {
  await page.goto('https://playwright.dev/');
  await expect(page.getByRole('heading', { name: 'Playwright' })).toBeVisible();
});

// Runtime annotation — додається під час виконання
test('Тест з динамічною аннотацією (browser version)', async ({
  page,
  browser,
}) => {
  test.info().annotations.push({
    type: 'browser version',
    description: browser.version(),
  });
  await page.goto('https://playwright.dev/');
  await expect(page.getByRole('heading', { name: 'Playwright' })).toBeVisible();
});
