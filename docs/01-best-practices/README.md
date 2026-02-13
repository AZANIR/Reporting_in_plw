# Модуль 01: Playwright Best practices для репортів

Хороші звіти в автоматизованому тестуванні — це не лише інформативний результат виконання тестів, але й інструмент для зрозумілого стану проекту та прийняття рішень.

---

## 1. Чіткість та зрозумілість

Репорти повинні бути легкими для розуміння. Вони мають чітко вказувати:
- які тести пройшли, а які — ні;
- що допомагає швидко виявляти проблеми.

### Практики

| Практика | Опис |
|----------|------|
| **Структурна назва тесту** | Назва відображає функціонал: `Користувач може увійти з валідними даними` замість `test 1` |
| **Зрозуміле повідомлення про помилку** | `expect(element, 'Посилання "API" має бути видимим у навігації')` — при падінні одразу видно причину |
| **Уникати неоднозначності** | Повідомлення має виключати різне трактування |

### Приклад зрозумілого expect

```typescript
// Погано — при падінні лише "Expected: true, Received: false"
await expect(await page.getByRole('link', { name: 'API' }).isVisible()).toBe(true);

// Добре — зрозумій контекст при падінні
await expect(
  page.getByRole('link', { name: 'API' }),
  'Посилання "API" має бути видимим у навігації головної сторінки'
).toBeVisible();
```

---

## 2. Детальність інформації

Інформація в звітах повинна бути деталізованою:
- **стек-трейси** — для локалізації помилки в коді;
- **скріншоти помилок** — `screenshot: 'only-on-failure'`;
- **вхідні та очікувані результати** — у повідомленні assert;
- **trace** — повний запис для відлагодження на CI.

---

## 3. test.step() — логування дій

`test.step()` дозволяє структурувати тест на кроки. Кожен крок відображається в HTML-репорті та Trace viewer, що спрощує відлагодження.

```typescript
test('Користувач може перейти на сторінку Get started', async ({ page }) => {
  await test.step('Клікнути Get started', async () => {
    await page.getByRole('link', { name: 'Get started' }).click();
  });

  await test.step('Перевірити URL', async () => {
    await expect(page).toHaveURL(/.*intro/);
  });

  await test.step('Перевірити заголовок', async () => {
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  });
});
```

---

## 4. Annotations та теги

Playwright підтримує **annotations** та **теги** — вони відображаються в HTML-репорті та дозволяють фільтрувати тести.

### Теги (@tag)

```typescript
test('Швидкий smoke-тест', { tag: '@smoke' }, async ({ page }) => { /* ... */ });
test('Повний регресійний тест @slow', async ({ page }) => { /* ... */ });

// Запуск: npx playwright test --grep @smoke
// Виключення: npx playwright test --grep-invert @slow
```

### Annotations (issue, category)

```typescript
test('Тест з посиланням на баг', {
  annotation: {
    type: 'issue',
    description: 'https://jira.com/BUG-1234',
  },
}, async ({ page }) => { /* ... */ });
```

### Runtime annotations

```typescript
test('Тест з динамічною аннотацією', async ({ page, browser }) => {
  test.info().annotations.push({
    type: 'browser version',
    description: browser.version(),
  });
  // ...
});
```

---

## 5. test.attach() — додавання файлів до звіту

Можна додати скріншот, JSON або текст до звіту вручну:

```typescript
test('Тест з кастомним attachment', async ({ page }) => {
  await page.goto('/');
  await test.info().attach('screenshot', {
    path: await page.screenshot(),
    contentType: 'image/png',
  });
  // або
  await test.info().attach('request-data', {
    body: JSON.stringify({ url: page.url() }),
    contentType: 'application/json',
  });
});
```

---

## 6. Soft assertions

Soft assertions не зупиняють тест. Усі невдалі перевірки збираються і показуються в кінці — корисно для збору кількох помилок у одному звіті.

```typescript
await expect.soft(page.getByTestId('status')).toHaveText('Success');
await page.getByRole('link', { name: 'next page' }).click();
await expect.soft(page.getByTestId('count')).toHaveText('10');
// Тест продовжиться, але в звіті будуть обидві помилки (якщо є)
```

---

## 7. Універсальність формату

Репорти можуть мати різний формат:
- **консольні** — list, dot, line;
- **HTML** — інтерактивний звіт;
- **JSON** — для програмної обробки;
- **JUnit** — для інтеграції з Jenkins, GitLab CI;
- **cloud-based** — Testomatio, Testmo, ReportPortal.

Репорт повинен давати можливість переглядати його людям з різними ролями і однаково добре розуміти.

---

## 8. Автоматизація відправки

Якщо тести виконуються автоматично, то й створення звітів має бути автоматизоване. Це дозволяє швидко знайти та виправити проблеми після кожного запуску тестів.

---

## 9. Графіки та діаграми

Візуалізація результатів тестів через графіки та діаграми робить звіти більш зрозумілими та допомагає відстежувати тенденції. Хмарні платформи (Testomatio, Testmo) надають такі можливості.

---

## 10. Системи сповіщень

Інтеграція звітів з системами сповіщень (Slack, електронна пошта) дозволяє команді оперативно реагувати на проблеми. Існують готові рішення (наприклад, playwright-mail-reporter).

---

## 11. Інтеграція з CI/CD

Підключення звітів до CI/CD дозволяє автоматично аналізувати результати після кожного коміту. Рекомендації:

- **GitHub Actions** — використовуйте `github` reporter для annotations у PR;
- **Інформація про середовище** — додавайте `tag` в конфіг для ідентифікації (наприклад, `@staging`, `@prod`);
- **Blob reporter** — для sharded tests з подальшим merge.

```typescript
reporter: process.env.CI ? 'github' : 'list',
// або для sharding:
reporter: 'blob',
tag: process.env.CI_ENVIRONMENT_NAME,
```

---

## Приклади

У папці [examples/](./examples/) знаходяться робочі приклади:
- тести з чіткими назвами та структурою;
- використання `test.step()` для логування дій;
- зрозумілі повідомлення в `expect()` для швидкої локалізації помилок;
- annotations, теги, `test.attach()`.
