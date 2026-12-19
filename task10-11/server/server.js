import { createModel } from './model.js';
import { createApp } from './app.js';
const { db, repository } = createModel();
const server = createApp(repository).listen(Number(process.env.PORT || 3001), '127.0.0.1', () =>
  console.log('Finance API: http://localhost:' + (process.env.PORT || 3001)),
);
function shutdown() {
  server.close(() => {
    db.close();
    process.exit(0);
  });
}
process.on('SIGTERM', shutdown);
process.on('SIGINT', shutdown);
server.on('error', (error) => {
  console.error(
    error.code === 'EADDRINUSE'
      ? 'Порт занят. Остановите прежний json-server/другой API или задайте PORT.'
      : error.message,
  );
  db.close();
  process.exit(1);
});
