# Модуль 03: External/Cloud-based reports

Хмарні платформи для репортів надають централізований доступ до результатів тестів, розширений аналіз та зручну співпрацю в команді.

---

## Переваги хмарних рішень

| Перевага | Опис |
|----------|------|
| **Централізований доступ** | Команда переглядає, аналізує та порівнює дані з різних джерел (локально, CI, різні гілки) |
| **Розширений аналіз** | Графіки, діаграми, фільтри, тренди у часі |
| **Масштабованість** | Обробка великого обсягу тестів та паралельних запусків |
| **Співпраця** | Обмін результатами між QA, розробниками та стейкхолдерами |
| **Архівація** | Зручне зберігання історії тестів, порівняння run-to-run |
| **Доступність** | Перегляд звітів з будь-якого місця та пристрою |
| **Інтеграції** | Jira, GitHub, GitLab, Slack — автоматичні оновлення та сповіщення |

---

## Порівняльна таблиця платформ

| Платформа | Playwright npm | Ключові можливості | Інтеграції |
|-----------|----------------|--------------------|------------|
| **Testomatio** | @testomatio/reporter | Імпорт тестів, real-time звіти, artifacts | Jira, GitHub, Slack |
| **Testmo** | playwright-testmo-reporter | Кейси, сесії, швидкий UI | Jira, GitHub, GitLab |
| **ReportPortal** | @reportportal/agent-js-playwright | Глибокий аналіз, AI | Jira, Rally, Azure |
| **TestRail** | playwright-testrail-reporter | TMS, репорти | Jira, PivotTracker |
| **Qase** | playwright-qase-reporter | TMS, BDD | Jira, GitHub, GitLab |
| **Allure** | allure-playwright | Локальні звіти, історія | — |

---

## Testomatio (testomat.io)

Високорівнева система управління тестуванням, яка поєднує фреймворки автоматизації та інструменти звітності.

### Можливості

- Імпорт тестів через UI (Playwright, JavaScript/TypeScript/Gherkin)
- Real-time відстеження прогресу QA під час виконання
- Автоматична завантаження скріншотів та відео з failed тестів
- Ієрархія тестів відповідно до структури коду
- Auto-assign IDs, Purge old IDs, Prefer source code structure

### npm пакет

- [@testomatio/reporter](https://www.npmjs.com/package/@testomatio/reporter)
- [Документація](https://docs.testomat.io/tutorials/playwright/)

---

## ReportPortal

Веб-сервіс для підвищення ефективності автоматизованих тестів.

### Можливості

- Накопичення результатів з різних фреймворків
- Детальні звіти та глибокий аналіз
- AI-аналіз failures (автоматичне групування схожих багів)
- Дашборди, фільтри, метрики

### npm пакет

- [@reportportal/agent-js-playwright](https://www.npmjs.com/package/@reportportal/agent-js-playwright)
- [Документація](https://reportportal.io/)

---

## Testmo

Платформа управління тестовими кейсами, сесіями та автоматизацією.

### Можливості

- Єдиний інструмент для управління тестуванням
- Швидкий UI, детальні звіти
- Тест-кейси, тест-сесії, автоматизація в одному місці
- Швидка інтеграція з CI

### npm пакет

- [playwright-testmo-reporter](https://www.npmjs.com/package/playwright-testmo-reporter)
- [Документація](https://docs.testmo.com/integrations/automation/playwright)
- [Гайд Playwright + Testmo](https://testmo.com/guides/playwright-reporting-with-testmo)

---

## TestRail

Популярна система управління тестовими кейсами (TMS) з широкими можливостями створення репортів.

### Можливості

- Тест-кейси, тест-плани, тест-рани
- Детальні звіти та метрики
- Інтеграція з баг-трекерами

### npm пакет

- [playwright-testrail-reporter](https://www.npmjs.com/package/playwright-testrail-reporter)

**Застереження:** На момент написання пакет мав безпекові вразливості. Перевірте актуальний стан на npm/GitHub перед використанням. Можливо, варто розглянути власну реалізацію через TestRail API.

---

## Qase

Сучасна TMS з підтримкою BDD та автоматизації.

### Можливості

- Тест-кейси, тест-рани, звіти
- BDD (Gherkin) support
- Інтеграції з Jira, GitHub, GitLab

### npm пакет

- [playwright-qase-reporter](https://www.npmjs.com/package/playwright-qase-reporter)

---

## Allure Report (локальний / self-hosted)

Не хмарний, але потужний інструмент для красивих звітів з історією та timeline.

### Можливості

- Професійна візуалізація
- Timeline, історія тестів
- Групування за features, stories
- Можна хостити самостійно

### npm пакет

- [allure-playwright](https://github.com/allure-framework/allure-js/tree/main/packages/allure-playwright)

---

## Коли вибирати хмарне рішення

- **Команда 5+ людей** — централізація та спільний доступ важливі
- **CI/CD з багатьма гілками** — історія та порівняння run-to-run
- **Потреба в інтеграціях** — Jira, Slack, GitHub
- **Стейкхолдери без доступу до CI** — зручний веб-інтерфейс
- **Метрики та тренди** — графіки, flaky-аналіз

---

## Приклади

У папці [examples/](./examples/) — оглядові приклади конфігу для інтеграції з хмарними платформами. Детальна інтеграція розглядається в [Модулі 04](../04-integrate-reporting/README.md).
