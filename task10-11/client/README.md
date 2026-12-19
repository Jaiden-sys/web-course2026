# Zen-Money · клиент Express + SQLite

В первом терминале из корня `npm run server`, во втором `npm run serve`; открыть http://localhost:8080/task10-11/client/. На Pages тот же интерфейс требует запущенный локальный Express API.
model.js — данные и сводка; view.js — DOM; controller.js — сценарии; api.js — fetch/async-await; main.js — запуск. CRUD использует GET/POST/PUT/DELETE. Фильтры category_id/type/from/to уходят в query-параметры и выполняются в SQL, не через фильтрацию операций в браузере. Сводка считается по полному списку; localStorage содержит только настройки. Необходимый backend находится в ../server/.
