import express from 'express';
import cors from 'cors';
import { endpoint } from './controller.js';
export function createApp(repository) {
  const app = express();
  app.use(cors());
  app.use(express.json({ limit: '32kb' }));
  app.get(
    '/categories',
    endpoint(() => repository.categories()),
  );
  app.post(
    '/categories',
    endpoint((req) => repository.addCategory(req.body), 201),
  );
  app.get(
    '/transactions',
    endpoint((req) => repository.transactions(req.query)),
  );
  app.get(
    '/transactions/:id',
    endpoint((req) => repository.getTransaction(req.params.id)),
  );
  app.post(
    '/transactions',
    endpoint((req) => repository.addTransaction(req.body), 201),
  );
  app.put(
    '/transactions/:id',
    endpoint((req) => repository.updateTransaction(req.params.id, req.body)),
  );
  app.delete(
    '/transactions/:id',
    endpoint((req) => repository.deleteTransaction(req.params.id), 204),
  );
  app.use((req, res) => res.status(404).json({ error: 'Маршрут не найден.' }));
  app.use((error, req, res, next) =>
    res
      .status(error.status === 400 ? 400 : 500)
      .json({ error: error.status === 400 ? 'Некорректный JSON.' : 'Ошибка сервера.' }),
  );
  return app;
}
