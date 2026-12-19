# Тестирование

Из корня `npm ci`, однократно `npm run bdd:install --workspace=task14`, затем `npm test`. Jest проверяет настоящую модель быков/коров, Vitest/RTL — React 8/9, сортировки, ввод и memo-оптимизацию; Node test — модели, Express API, SQL-фильтры, валидацию и сохранение SQLite. Тесты изолированы от пользовательской базы.
Покрыты основные пользовательские сценарии (примерно 80% функциональности выбранных приложений, не показатель покрытия строк). Не проверяем автоматикой качество дизайна, реальный звук и долговечность serverless-хранилища. Результаты: ../verification/bsa-results.txt; снимок терминала — tests-result.png. Проверка memo: optimization.react.test.js.


## BDD — Cucumber + Playwright

Исполняемые требования описаны на Gherkin в `features/todo.feature`:
«Дано» (Given) — начальное состояние, «Когда» (When) — действие пользователя,
«Тогда» (Then) — ожидаемый результат. Это браузерные E2E-тесты, а не только unit-тесты.
Пять сценариев: добавление кнопкой, отклонение пустого ввода, завершение/фильтры,
удаление и сохранение после перезагрузки. Проверяется настоящее React-приложение 8–9.

Из корня репозитория:

```bash
npm ci
npm run bdd:install --workspace=task14
npm run test:bdd
# Или весь набор (Jest + Vitest/RTL + Node/API + BDD):
npm test
```

Браузер Chromium устанавливается один раз после установки/обновления Playwright.
Если ОС не хватает библиотек Chromium: `npx playwright install --with-deps chromium`.
Видимый браузер для демонстрации: `npm run test:bdd:headed --workspace=task14`.
Сервер Vite на свободном порту и браузер запускаются и завершаются автоматически;
существующие серверы, пользовательская база и localStorage не используются.

`features/steps/todo.mjs` связывает текст шагов с действиями Playwright и assertions.
`features/support/hooks.mjs` управляет сервером, браузером и изолированным контекстом
для каждого сценария. `cucumber.cjs` задаёт пути и отчёты.
HTML-отчёт: `test-results/bdd-report.html` в корне; при падении в него прикладывается
скриншот. Отчёт генерируется локально и не коммитится.

Для защиты: показать `.feature`, соответствующий step definition, запустить BDD и
открыть HTML-отчёт. Документация: [Cucumber](https://github.com/cucumber/cucumber-js/blob/main/docs/support_files/api_reference.md),
[Playwright assertions](https://playwright.dev/docs/test-assertions).
