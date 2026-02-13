/**
 * Модуль 01: Annotations та теги
 *
 * Демонструє теги (@smoke, @slow) та annotations (issue, category).
 * Запуск: npx playwright test --grep @smoke
 */

import { test, expect } from '@playwright/test';

test('Smoke: головна сторінка', { tag: '@smoke' }, async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Playwright' })).toBeVisible();
});

test('Тест з annotation (issue)', {
  annotation: { type: 'issue', description: 'https://github.com/microsoft/playwright/issues/1' },
}, async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('link', { name: 'API' })).toBeVisible();
});

test('Тест з runtime annotation', async ({ page, browser }) => {
  test.info().annotations.push({
    type: 'browser',
    description: browser.version(),
  });
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Playwright' })).toBeVisible();
});
