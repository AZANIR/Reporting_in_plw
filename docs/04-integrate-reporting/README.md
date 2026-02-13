# Модуль 04: How to integrate reporting system

Інтеграція хмарних сервісів для звітності в Playwright здійснюється через API цих сервісів. Зазвичай існують готові npm пакети — достатньо встановити потрібний і слідувати інструкціям.

---

## Загальний принцип

1. **Встановити** npm пакет репортера
2. **Отримати** API ключ / токен на платформі
3. **Додати** репортер у `playwright.config.ts`
4. **Запустити** тести — результати надсилаються на платформу

Більшість платформ автоматично завантажують скріншоти та відео з failed тестів.

---

## Покрокова інтеграція Testomatio

### Крок 1. Встановити пакет

```bash
npm install @testomatio/reporter --save-dev
```

### Крок 2. API ключ

1. Зареєструйтеся на [testomat.io](https://testomat.io/)
2. Згенеруйте API ключ у налаштуваннях проекту
3. Помістіть у `.env`:

```
TESTOMATIO=your_api_key_here
```

Файл `.env` не комітити в репозиторій. Використовуйте `.env.example` як шаблон.

### Крок 3. Додати репортер у конфіг

```typescript
import { defineConfig } from '@playwright/test';

export default defineConfig({
  reporter: [
    ['list'],
    [
      '@testomatio/reporter/lib/adapter/playwright.js',
      {
        apiKey: process.env.TESTOMATIO,
      },
    ],
  ],
  // ... інші опції
});
```

Альтернативний шлях (з офіційної документації):

```typescript
[
  '@testomatio/reporter/playwright',
  { apiKey: process.env.TESTOMATIO },
],
```

### Крок 4. Запустити тести

```bash
# Локально з .env
npm run test

# Або явно передати ключ
TESTOMATIO=your_key npx playwright test
```

Результати з'являться на платформі Testomatio в реальному часі. Скріншоти та відео з failed тестів завантажуються автоматично.

### Опційно: імпорт тестів

Testomatio дозволяє імпортувати структуру тестів через UI (Imports → Playwright → скопіювати команду). Це створює тест-кейси на платформі з відповідністю до вашого коду.

---

## Інтеграція Testmo

### Встановлення

```bash
npm install playwright-testmo-reporter --save-dev
```

### Конфігурація

```typescript
reporter: [
  ['list'],
  [
    'playwright-testmo-reporter',
    {
      endpoint: process.env.TESTMO_URL,
      token: process.env.TESTMO_TOKEN,
      project: process.env.TESTMO_PROJECT_ID,
      // інші опції з документації
    },
  ],
],
```

Деталі: [docs.testmo.com](https://docs.testmo.com/integrations/automation/playwright)

---

## Інтеграція ReportPortal

### Встановлення

```bash
npm install @reportportal/agent-js-playwright --save-dev
```

### Конфігурація

Потрібні змінні середовища: `RP_UUID`, `RP_ENDPOINT`, `RP_PROJECT`, `RP_LAUNCH` тощо. Детальна інструкція — на [reportportal.io](https://reportportal.io/).

---

## Інтеграція з CI/CD

### GitHub Actions

Додайте секрети (Settings → Secrets): `TESTOMATIO`, `TESTMO_TOKEN` тощо.

```yaml
- name: Run tests
  env:
    TESTOMATIO: ${{ secrets.TESTOMATIO }}
  run: npx playwright test
```

### GitLab CI

```yaml
test:
  script:
    - npx playwright test
  variables:
    TESTOMATIO: $TESTOMATIO_API_KEY
```

Змінну `TESTOMATIO_API_KEY` налаштуйте в CI/CD Variables (masked).

### Умовна інтеграція

Щоб не надсилати на хмару при локальній розробці без ключа:

```typescript
reporter: [
  ['list'],
  ['html', { open: 'never' }],
  ...(process.env.TESTOMATIO
    ? [
        [
          '@testomatio/reporter/lib/adapter/playwright.js',
          { apiKey: process.env.TESTOMATIO },
        ],
      ]
    : []),
],
```

---

## Таблиця npm пакетів

| Платформа | npm пакет | Основні змінні |
|-----------|-----------|----------------|
| Testomatio | [@testomatio/reporter](https://www.npmjs.com/package/@testomatio/reporter) | `TESTOMATIO` |
| Testmo | [playwright-testmo-reporter](https://www.npmjs.com/package/playwright-testmo-reporter) | `TESTMO_URL`, `TESTMO_TOKEN` |
| TestRail | [playwright-testrail-reporter](https://www.npmjs.com/package/playwright-testrail-reporter) | `TESTRAIL_*` |
| Qase | [playwright-qase-reporter](https://www.npmjs.com/package/playwright-qase-reporter) | Згідно документації |
| ReportPortal | [@reportportal/agent-js-playwright](https://www.npmjs.com/package/@reportportal/agent-js-playwright) | `RP_*` |

Детальні інструкції — на сторінках пакетів у npm або GitHub.

---

## Застереження та рекомендації

| Питання | Рекомендація |
|---------|--------------|
| **Безпека** | API ключі та токени зберігайте в `.env` або CI secrets, ніколи в коді |
| **Вразливості** | Перевіряйте `npm audit` та оновлення пакетів (TestRail reporter мав історію вразливостей) |
| **Відповідальність** | Репорти — важлива складова процесу; плануйте репортинг з самого початку |
| **Fallback** | Залишайте локальний HTML reporter — він працює без інтернету та ключів |
| **Rate limits** | Деякі платформи мають ліміти запитів; при великій кількості тестів враховуйте це |

---

## Troubleshooting

### Результати не з'являються на платформі

- Перевірте наявність API ключа: `console.log(!!process.env.TESTOMATIO)`
- Перевірте мережеві помилки в логах Playwright
- Переконайтеся, що тести реально виконуються (не skip)

### Помилки авторизації

- Перегенеруйте API ключ на платформі
- Перевірте, що ключ не має зайвих пробілів
- Для CI — перевірте, що secret правильно передається

### Повільно надсилаються artifacts

- Деякі платформи асинхронно обробляють скріншоти/відео
- Перевірте розмір artifacts — великі відео можуть сповільнювати завантаження

---

## Приклади

У папці [examples/](./examples/) — повний приклад конфігу з Testomatio та `.env.example`.
