/**
 * Модуль 01: test.info().attach()
 *
 * Додавання кастомних файлів (скріншот, JSON) до HTML-звіту
 */

import { test, expect } from '@playwright/test';

test('Тест з attachment — скріншот', async ({ page }) => {
  await page.goto('/');
  await test.info().attach('homepage', {
    body: await page.screenshot(),
    contentType: 'image/png',
  });
  await expect(page.getByRole('heading', { name: 'Playwright' })).toBeVisible();
});

test('Тест з attachment — JSON контекст', async ({ page }) => {
  await page.goto('/');
  await test.info().attach('page-info', {
    body: JSON.stringify({ url: page.url(), title: await page.title() }, null, 2),
    contentType: 'application/json',
  });
  await expect(page.getByRole('heading', { name: 'Playwright' })).toBeVisible();
});
