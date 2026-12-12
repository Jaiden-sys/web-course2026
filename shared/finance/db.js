import Database from 'better-sqlite3';
import { mkdirSync } from 'node:fs';
import { dirname } from 'node:path';
export function openDatabase(filename) {
  if (filename !== ':memory:') mkdirSync(dirname(filename), { recursive: true });
  const db = new Database(filename);
  db.pragma('foreign_keys = ON');
  db.pragma('journal_mode = WAL');
  db.exec(`CREATE TABLE IF NOT EXISTS categories (
    id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL,
    type TEXT NOT NULL CHECK(type IN ('income','expense'))
  );
  CREATE TABLE IF NOT EXISTS transactions (
    id INTEGER PRIMARY KEY AUTOINCREMENT, amount REAL NOT NULL CHECK(amount > 0),
    category_id INTEGER NOT NULL, date TEXT NOT NULL, comment TEXT,
    FOREIGN KEY(category_id) REFERENCES categories(id)
  );`);
  if (db.prepare('SELECT COUNT(*) AS count FROM categories').get().count === 0) {
    db.transaction(() => {
      const add = db.prepare('INSERT INTO categories(name,type) VALUES (?,?)');
      const expense = add.run('Еда', 'expense').lastInsertRowid;
      const income = add.run('Зарплата', 'income').lastInsertRowid;
      const insert = db.prepare(
        'INSERT INTO transactions(amount,category_id,date,comment) VALUES (?,?,?,?)',
      );
      insert.run(2400, expense, '2026-10-02', 'Учебный пример: продукты');
      insert.run(65000, income, '2026-10-01', 'Учебный пример: зарплата');
    })();
  }
  return db;
}
