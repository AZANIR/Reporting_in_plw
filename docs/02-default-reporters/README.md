# Модуль 02: Default included reporters

Playwright Test має кілька вбудованих репортерів для різних потреб. Найпростіший спосіб спробувати — передати опцію `--reporter` у командному рядку.

---

## Запуск через CLI

```bash
npx playwright test --reporter=line
npx playwright test --reporter=dot
npx playwright test --reporter=html
```

---

## Список вбудованих репортерів

| Репортер | Опис | Коли використовувати |
|----------|------|----------------------|
| `list` | Детальний вивід — один рядок на тест, показує failures | За замовчуванням локально |
| `line` | Один рядок для останнього завершеного тесту, failures inline | Великі набори тестів |
| `dot` | Один символ на тест (· passed, F failed, × retry, ± flaky, T timeout, ° skipped) | CI — мінімум виводу |
| `html` | Інтерактивний HTML-звіт у браузері | Локальна розробка, архівація |
| `json` | Результати у форматі JSON | Програмна обробка, інтеграції |
| `junit` | JUnit-style XML | Jenkins, GitLab CI, Azure DevOps |
| `blob` | Бінарний звіт для merge sharded tests | Sharding на CI |
| `github` | Annotations у GitHub Actions | CI на GitHub |

---

## Dot reporter — символи статусів

| Символ | Значення |
|--------|----------|
| `·` | Passed |
| `F` | Failed |
| `×` | Failed або timed out — буде retry |
| `±` | Passed on retry (flaky) |
| `T` | Timed out |
| `°` | Skipped |

---

## Кілька репортерів одночасно

У конфігу можна вказати масив репортерів:

```typescript
import { defineConfig } from '@playwright/test';

export default defineConfig({
  reporter: [
    ['list'],
    ['json', { outputFile: 'test-results/results.json' }],
    ['html', { open: 'never', outputFolder: 'playwright-report' }],
  ],
});
```

---

## Різні репортери для локальної розробки та CI

```typescript
reporter: process.env.CI ? 'dot' : 'list',
```

Або для GitHub Actions з annotations:

```typescript
reporter: process.env.CI ? 'github' : 'list',
```

**Примітка:** `github` reporter не рекомендується з matrix strategy — stack traces можуть дублюватися.

---

## List reporter — додаткові опції

```typescript
reporter: [['list', { printSteps: true }]],
```

`printSteps: true` — кожен `test.step()` виводиться окремим рядком.

Змінні середовища: `PLAYWRIGHT_LIST_PRINT_STEPS`, `PLAYWRIGHT_FORCE_TTY`, `FORCE_COLOR`.

---

## HTML Reporter

HTML report — інтерактивний звіт, який відкривається командою:

```bash
npx playwright show-report
# або з кастомною папкою:
npx playwright show-report my-report
```

### Опції конфігурації

```typescript
reporter: [['html', {
  open: 'never',           // 'always' | 'never' | 'on-failure' (default)
  outputFolder: 'playwright-report',
  title: 'My Test Report',
  host: 'localhost',
  port: 9323,
  attachmentsBaseURL: 'https://external-storage.com/',  // для окремого хостингу attachments
  noCopyPrompt: false,
  noSnippets: false,
}]],
```

### Змінні середовища

| Змінна | Опція | Опис |
|--------|-------|------|
| `PLAYWRIGHT_HTML_OPEN` | `open` | Коли відкривати звіт |
| `PLAYWRIGHT_HTML_OUTPUT_DIR` | `outputFolder` | Папка для звіту (default: `playwright-report`) |
| `PLAYWRIGHT_HTML_TITLE` | `title` | Заголовок звіту |
| `PLAYWRIGHT_HTML_HOST` | `host` | Host для serve |
| `PLAYWRIGHT_HTML_PORT` | `port` | Порт (default: 9323) |

### Можливості HTML-звіту

- Фільтрація тестів за статусом (passed, failed, skipped)
- Пошук за тегами або ключовими словами
- Перегляд скріншотів, відео та trace
- Annotations (issue, category тощо)
- Кроки тесту (test.step)

---

## JSON reporter

```typescript
reporter: [['json', { outputFile: 'test-results/results.json' }]],
```

Або через CLI:

```bash
PLAYWRIGHT_JSON_OUTPUT_NAME=results.json npx playwright test --reporter=json
```

---

## JUnit reporter

Для інтеграції з Jenkins, GitLab CI, Azure DevOps:

```typescript
reporter: [['junit', { outputFile: 'test-results/junit.xml' }]],
```

Опції: `stripANSIControlSequences`, `includeProjectInTestName`, `suiteId`, `suiteName`.

---

## Blob reporter (для sharding)

Використовується для злиття звітів з кількох shards:

```typescript
reporter: 'blob',
tag: process.env.CI_ENVIRONMENT_NAME,  // наприклад "@staging" або "@linux"
```

Потім merge:

```bash
npx playwright merge-reports --reporter=html
```

---

## Artifacts: screenshot, video, trace

За замовчуванням вимкнені. Увімкнути в `playwright.config`:

```typescript
use: {
  screenshot: 'only-on-failure',  // 'off' | 'on' | 'only-on-failure'
  trace: 'on-first-retry',         // 'off' | 'on' | 'retain-on-failure' | 'on-first-retry' | 'on-all-retries'
  video: 'on-first-retry',         // 'off' | 'on' | 'retain-on-failure' | 'on-first-retry'
},
```

### Опції trace

| Значення | Опис |
|----------|------|
| `off` | Не зберігати |
| `on` | Завжди (важко для CI — багато пам'яті) |
| `on-first-retry` | Тільки при першому retry (рекомендовано для CI) |
| `retain-on-failure` | Зберігати при падінні |
| `on-all-retries` | При кожному retry |

Скріншоти, відео та trace відображаються на сторінці тесту в HTML-репорті.

---

## Trace viewer

Trace — детальний запис кожного кроку тесту. У Trace viewer можна:

- клікати на кожну дію в таймлайні;
- переглядати стан сторінки до/після дії;
- перевіряти логи, мережеві запити, консоль;
- взаємодіяти з DOM, відкривати DevTools;
- переглядати скріншоти на кожному кроці.

**Локальний запуск з trace:**

```bash
npx playwright test --trace=on
```

**Примітка:** Збереження trace у CI може споживати багато пам'яті. Використовуйте `on-first-retry` або `retain-on-failure`.

---

## Custom reporters

Можна створити власний репортер, реалізувавши інтерфейс `Reporter`:

```typescript
import type { FullConfig, FullResult, Reporter, Suite, TestCase, TestResult } from '@playwright/test/reporter';

class MyReporter implements Reporter {
  onBegin(config: FullConfig, suite: Suite) {
    console.log(`Starting ${suite.allTests().length} tests`);
  }
  onTestEnd(test: TestCase, result: TestResult) {
    console.log(`${test.title}: ${result.status}`);
  }
  onEnd(result: FullResult) {
    console.log(`Finished: ${result.status}`);
  }
}
export default MyReporter;
```

Використання:

```typescript
reporter: './my-reporter.ts',
```

Відкриті реалізації: [Allure](https://github.com/allure-framework/allure-js), [ReportPortal](https://github.com/reportportal/agent-js-playwright), [Monocart](https://github.com/cenfun/monocart-reporter), [Mail Reporter](https://github.com/estruyf/playwright-mail-reporter).

---

## Приклади

У папці [examples/](./examples/) — фрагменти конфігу та приклади тестів з різними репортерами та artifacts.
