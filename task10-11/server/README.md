# Express API

Из корня `npm ci && npm run server`; либо здесь `npm install && npm start`. Node.js 22.12+, порт 3001. База `data/database.sqlite` создаётся автоматически; DATABASE_PATH и PORT переопределяются окружением.

Маршруты: GET/POST /categories, GET/POST /transactions, GET/PUT/DELETE /transactions/:id. GET /transactions поддерживает category_id, type, from, to; фильтры выполняются параметризованным SQL WHERE. Успех: 200, создание: 201, удаление: 204; валидация: 400, отсутствующий ID: 404, ошибка сервера: 500.

Проверка без фронтенда: `npm run test:models` из корня. [Лог запросов](../../verification/backend-results.txt). Пример: `curl http://localhost:3001/categories`. Для пустой новой базы остановить сервер и удалить локальный SQLite-файл.
