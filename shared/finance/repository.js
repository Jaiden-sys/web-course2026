import { fail, validId, categoryData, transactionData, filterData } from './validation.js';
const select = 'SELECT t.*, c.type FROM transactions t JOIN categories c ON c.id = t.category_id';
export function createFinanceRepository(db) {
  function getTransaction(value) {
    const item = db.prepare(`${select} WHERE t.id = ?`).get(validId(value));
    if (!item) fail('Операция не найдена.', 404);
    return item;
  }
  return {
    categories: () => db.prepare('SELECT * FROM categories ORDER BY id').all(),
    addCategory(value) {
      const data = categoryData(value);
      const { lastInsertRowid } = db
        .prepare('INSERT INTO categories(name,type) VALUES (@name,@type)')
        .run(data);
      return db.prepare('SELECT * FROM categories WHERE id = ?').get(lastInsertRowid);
    },
    transactions(value = {}) {
      const filters = filterData(value),
        clauses = [],
        params = {};
      for (const [key, column, operator] of [
        ['category_id', 't.category_id', '='],
        ['type', 'c.type', '='],
        ['from', 't.date', '>='],
        ['to', 't.date', '<='],
      ]) {
        if (filters[key] !== undefined) {
          clauses.push(`${column} ${operator} @${key}`);
          params[key] = filters[key];
        }
      }
      const where = clauses.length ? ` WHERE ${clauses.join(' AND ')}` : '';
      return db.prepare(`${select}${where} ORDER BY t.date DESC, t.id DESC`).all(params);
    },
    getTransaction,
    addTransaction(value) {
      const data = transactionData(value, db);
      const { lastInsertRowid } = db
        .prepare(
          'INSERT INTO transactions(amount,category_id,date,comment) VALUES (@amount,@category_id,@date,@comment)',
        )
        .run(data);
      return getTransaction(lastInsertRowid);
    },
    updateTransaction(id, value) {
      getTransaction(id);
      const data = transactionData(value, db);
      db.prepare(
        'UPDATE transactions SET amount=@amount,category_id=@category_id,date=@date,comment=@comment WHERE id=@id',
      ).run({ ...data, id: Number(id) });
      return getTransaction(id);
    },
    deleteTransaction(id) {
      getTransaction(id);
      db.prepare('DELETE FROM transactions WHERE id = ?').run(Number(id));
    },
  };
}
