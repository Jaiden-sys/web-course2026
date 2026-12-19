# Лабораторные 10–11 · Zen-Money, Express + SQLite

Один full-stack проект: `server/` — backend занятия 10, `client/` — frontend занятия 11.

Из корня репозитория:

```bash
npm ci
npm run server
# В другом терминале:
npm run serve
```

Открыть http://localhost:8080/task10-11/client/. Express API работает на :3001; SQLite автоматически создаётся в server/data/database.sqlite. База не коммитится. Старый json-server, если он занимает :3001, нужно остановить. Пользовательские файлы базы при объединении папок сохраняются.

Backend MVC: server/model.js + shared/finance — правила и SQL; controller.js — HTTP-сценарии; view.js — JSON. Frontend MVC: client/model.js, view.js, controller.js, api.js. Фильтры отправляются query-параметрами и выполняются SQL WHERE; сводка считается по полному списку. Поддержаны CRUD, категории, клиентская и серверная валидация, настройки UI. Подробнее: server/README.md и client/README.md.
