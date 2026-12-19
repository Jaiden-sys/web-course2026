# Лабораторные 12–13 · Zen-Money на Next.js

Из корня `npm ci`, `npm run dev --workspace=task12-13`, открыть http://localhost:3000. Отдельные Express/json-server не нужны. Сборка: `npm run build --workspace=task12-13`, запуск: `npm start --workspace=task12-13`.
`app/api/categories/route.js` — GET/POST; `app/api/transactions/route.js` — GET с SQL-фильтрами/POST; `[id]/route.js` — GET/PUT/DELETE. `lib/db.js` хранит одно подключение, schema/repository/validation переиспользуются из shared/finance. База создаётся в data/database.sqlite, путь можно задать DATABASE_PATH. MVC интерфейса: models/, controllers/, views/. Все клиентские запросы относительные `/api/...`.

Маршруты: /, /add, /stats, /transaction/[id]; навигация через next/link. Есть создание категорий, серверные фильтры, полный CRUD и обработка ошибок.

Это единое приложение на два занятия: 12 — перенос интерфейса и собственный API; 13 — динамические подробности, архитектура и деплой. Описание CSR/SSR/SSG, сравнение с Express и наблюдения SQLite — [DEPLOYMENT.md](DEPLOYMENT.md). Публичная версия: https://web-course-2026-two.vercel.app/.

`task12` в корне содержит только HTML-перенаправление. В существующем проекте Vercel Root Directory уже настроен на `task12-13`. Для нового проекта используйте тот же Root Directory и preset Next.js. Прежняя папка task12 больше не содержит приложения. Исходники и зависимости находятся только в task12-13.
