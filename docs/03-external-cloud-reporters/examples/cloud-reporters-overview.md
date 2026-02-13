# Огляд конфігурації хмарних репортерів

Нижче — загальна схема підключення різних хмарних репортерів. Конкретні кроки дивіться на сторінках npm пакетів.

## Testomatio

```typescript
reporter: [
  ['list'],
  [
    '@testomatio/reporter/lib/adapter/playwright.js',
    { apiKey: process.env.TESTOMATIO },
  ],
],
```

## Testmo

```typescript
reporter: [
  ['list'],
  [
    'playwright-testmo-reporter',
    {
      endpoint: process.env.TESTMO_URL,
      token: process.env.TESTMO_TOKEN,
      // інші опції з документації пакету
    },
  ],
],
```

## ReportPortal

Зазвичай використовується через `@reportportal/agent-js-playwright` або аналогічний пакет. Деталі — на [reportportal.io](https://reportportal.io/).

## TestRail

```typescript
reporter: [
  ['list'],
  [
    'playwright-testrail-reporter',
    {
      host: process.env.TESTRAIL_HOST,
      username: process.env.TESTRAIL_USER,
      password: process.env.TESTRAIL_PASSWORD,
      projectId: 1,
      // інші опції
    },
  ],
],
```

⚠️ Перевірте безпекові оновлення пакету перед використанням.
