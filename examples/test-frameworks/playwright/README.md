# Reporting in Playwright — тестовий фреймворк

Навчальний Playwright-проєкт з прикладами по всіх 4 модулях Reporting.

## Швидкий старт

```bash
npm install
npx playwright install
npm run test
npm run report
```

## Модулі тестів

| Модуль | Папка | Опис |
|--------|-------|------|
| 01 | tests/01-best-practices/ | Best practices: чіткі назви, test.step(), зрозумілі повідомлення |
| 02 | tests/02-default-reporters/ | Default reporters, artifacts (screenshot, video, trace) |
| 03 | tests/03-external-cloud-reporters/ | Огляд хмарних платформ |
| 04 | tests/04-integrate-reporting/ | Інтеграція з Testomatio (потрібен API key) |

## Команди

```bash
npm run test           # Усі тести
npm run test:ui        # UI mode
npm run test:module1   # Модуль 01
npm run test:module2   # Модуль 02
npm run test:module3   # Модуль 03
npm run test:module4   # Модуль 04
npm run test:chromium  # Тільки Chromium
npm run report        # Відкрити HTML-звіт
```
