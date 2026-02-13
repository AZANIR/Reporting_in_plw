<div align="center">

# Reporting in Playwright

### Навчальний курс для студентів «Автомейшен тестери»

**Від базових практик до хмарної інтеграції — повний гайд по репортингу в Playwright**

[![Playwright](https://img.shields.io/badge/Playwright-1.49+-2EAD33?logo=playwright)](https://playwright.dev)
[![Node](https://img.shields.io/badge/Node.js-18+-339933?logo=node.js)](https://nodejs.org)
[![License](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

</div>

---

## Про курс

**Reporting in Playwright** — комплексний навчальний посібник для побудови ефективної системи звітності в автоматизованому тестуванні: від best practices до інтеграції з хмарними платформами.

> Репорти — це не просто результати тестів. Це інструмент для прийняття рішень, комунікації з командою та покращення якості продукту.

### Що ви отримаєте

| Компонент | Опис |
|-----------|------|
| **4 модулі** | Best practices → Default reporters → Cloud platforms → Integration |
| **Теорія** | README з детальним описом кожної теми |
| **Приклади** | Робочий код з коментарями українською |
| **Фреймворк** | Повноцінний Playwright-проєкт, готовий до запуску |
| **Презентації** | Текстові матеріали у папці `prezentations/` |

---

## Швидкий старт

```bash
cd examples/test-frameworks/playwright
npm install
npx playwright install
npm run test
npm run report
```

**Передумови:** Node.js 18+, npm

---

## Зміст курсу

### Модуль 01 · Playwright Best practices

Кращі практики для репортів: чіткість, детальність, формат, автоматизація, графіки, CI/CD, логування дій.

[Документація](./docs/01-best-practices/README.md) · [Приклади](./docs/01-best-practices/examples/)

---

### Модуль 02 · Default included reporters

Вбудовані репортери Playwright: `list`, `dot`, `line`, `json`, `html`. Кілька репортерів одночасно. Artifacts: screenshot, video, trace.

[Документація](./docs/02-default-reporters/README.md) · [Приклади](./docs/02-default-reporters/examples/)

---

### Модуль 03 · External/Cloud-based reports

Хмарні платформи: Testomatio, ReportPortal, Testmo, TestRail. Переваги, огляд, npm пакети.

[Документація](./docs/03-external-cloud-reporters/README.md) · [Приклади](./docs/03-external-cloud-reporters/examples/)

---

### Модуль 04 · How to integrate reporting system

Покрокова інтеграція Testomatio, інші платформи (Testmo, Qase), застереження щодо безпеки.

[Документація](./docs/04-integrate-reporting/README.md) · [Приклади](./docs/04-integrate-reporting/examples/)

---

## Готовий фреймворк

Проєкт містить **повноцінний Playwright-фреймворк** з тестами по всіх модулях:

- Тести на [playwright.dev](https://playwright.dev/) — стабільні, робочі
- Детальні коментарі українською в кожному файлі
- Конфіг з list, html, json репортерами
- Artifacts: screenshot, video, trace

### Команди запуску

```bash
npm run test           # Усі тести (chromium, firefox, webkit)
npm run test:ui        # UI mode
npm run test:module1   # Модуль 01
npm run test:module2   # Модуль 02
npm run test:module3   # Модуль 03
npm run test:module4   # Модуль 04
npm run test:chromium  # Тільки Chromium
npm run report        # Відкрити HTML-звіт
```

### Додаткові опції

```bash
npx playwright test --reporter=line      # Компактний вивід
npx playwright test --project=firefox    # Один браузер
npx playwright show-report              # HTML-звіт
```

---

## Структура проєкту

```
Reporting_in_plw/
├── docs/                          # Документація модулів
│   ├── 01-best-practices/
│   ├── 02-default-reporters/
│   ├── 03-external-cloud-reporters/
│   └── 04-integrate-reporting/
│       ├── README.md
│       └── examples/
├── examples/test-frameworks/playwright/   # Робочий фреймворк
│   ├── playwright.config.ts
│   ├── package.json
│   └── tests/
│       ├── 01-best-practices/
│       ├── 02-default-reporters/
│       ├── 03-external-cloud-reporters/
│       └── 04-integrate-reporting/
├── prezentations/                 # Презентації
│   ├── 01_Best_practices.md
│   ├── 02_Default_reporters.md
│   └── 03_External_cloud_reporters.md
└── README.md
```

---

## Як використовувати

### Рекомендована послідовність

1. **Модуль 01** — Best practices
2. **Модуль 02** — Default reporters
3. **Модуль 03** — External/Cloud reports
4. **Модуль 04** — Integration

### Для студентів

1. Встановіть за інструкцією вище
2. Читайте README кожного модуля
3. Переглядайте презентації в `prezentations/`
4. Вивчайте приклади в `docs/XX-topic/examples/`
5. Запускайте тести в `examples/test-frameworks/playwright/`
6. Експериментуйте з різними репортерами

---

## Для кого цей курс

- Початківці в автоматизованому тестуванні
- Студенти курсів QA / тестування
- Розробники, які переходять на Playwright
- QA-інженери, які хочуть покращити репортинг

---

## Додаткові ресурси

- [Playwright Documentation](https://playwright.dev/docs/intro)
- [Playwright Test Reporters](https://playwright.dev/docs/test-reporters)
- [Playwright HTML Reporter](https://playwright.dev/docs/test-reporters#html-reporter)
- [Trace Viewer](https://playwright.dev/docs/trace-viewer)

---

<div align="center">

**Ліцензія:** MIT · [LICENSE](LICENSE)

</div>
