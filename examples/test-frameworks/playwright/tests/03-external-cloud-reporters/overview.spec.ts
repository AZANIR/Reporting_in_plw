/**
 * Модуль 03: External/Cloud-based reports
 *
 * Інформаційні тести — демонструють, що тестовий фреймворк працює.
 * Реальна інтеграція з хмарними платформами (Testomatio, Testmo тощо)
 * налаштовується через reporter у playwright.config та відповідні npm пакети.
 *
 * Деталі — у docs/03-external-cloud-reporters/ та docs/04-integrate-reporting/
 */

import { test, expect } from '@playwright/test';

test.describe('External/Cloud reporters — огляд', () => {
  test('Базовий тест для демонстрації структури', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { name: 'Playwright' })).toBeVisible();
  });
});
