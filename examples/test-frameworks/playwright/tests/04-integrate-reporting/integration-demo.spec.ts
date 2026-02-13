/**
 * Модуль 04: How to integrate reporting system
 *
 * Тести, які будуть надсилати результати на Testomatio (або іншу платформу),
 * якщо в playwright.config додано відповідний reporter та налаштовано API key.
 *
 * Для інтеграції з Testomatio:
 * 1. npm install @testomatio/reporter --save-dev
 * 2. Додати TESTOMATIO=key у .env
 * 3. Додати reporter у playwright.config.ts
 *
 * Деталі — docs/04-integrate-reporting/README.md
 */

import { test, expect } from '@playwright/test';

test.describe('Інтеграція репортингу — демо', () => {
  test('Тест для відправки на хмарну платформу', async ({ page }) => {
    await test.step('Відкрити сторінку', async () => {
      await page.goto('/');
    });

    await test.step('Перевірити контент', async () => {
      await expect(page.getByRole('heading', { name: 'Playwright' })).toBeVisible();
    });
  });
});
