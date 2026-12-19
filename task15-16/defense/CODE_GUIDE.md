# Карта кода для защиты

- 3: startTodo содержит состояние; render отображает; список использует делегирование.
- 4–6: model.mjs — правила, view.mjs — DOM/Canvas, controller.mjs — события/таймеры/rAF; фабрики вместо классов.
- 7: loadMore/fetch находится в модели, observer в представлении, debounce в контроллере.
- 8: App вызывает useTodoController, передаёт props; TodoForm держит локальный текст и выбранное состояние.
- 9: useMemo выбирает и сортирует копию; useCallback сохраняет функции; React.memo сравнивает props. При toggle меняется объект одной задачи, остальные сохраняют ссылки.
- 10: shared/finance/db.js создаёт schema; repository.js формирует SQL WHERE с именованными параметрами; validation.js проверяет ввод; Express app.js подключает маршруты.
- 11: api.getTransactions переводит настройки в query-параметры; model.load запрашивает выбранный и полный список, view рисует, controller координирует.
- 12/13: app/api — HTTP-адаптер, lib/db.js — singleton, общая модель SQLite; браузер вызывает /api, а не localhost:3001. Views получают состояние от hooks.
- 14: npm test; optimization.react.test.js доказывает отсутствие рендеров неизменённых заметок; finance-api.test.mjs проверяет реальный Express/SQLite.
- 15: TodoModel — правила, TodoService — DI, TodoController — события, view.html — шаблон.

Что объяснить: почему нельзя доверять клиентской валидации; как параметризованный SQL защищает значения; почему filter/sort реестры проще расширять; почему useCallback без React.memo не гарантирует пропуск рендера; почему SQLite на Vercel временная; чем Express-маршрут отличается от Next Route Handler.
