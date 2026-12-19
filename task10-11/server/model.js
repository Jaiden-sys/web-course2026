import { fileURLToPath } from 'node:url';
import { openDatabase } from '../../shared/finance/db.js';
import { createFinanceRepository } from '../../shared/finance/repository.js';
export function createModel(
  filename = process.env.DATABASE_PATH ||
    fileURLToPath(new URL('./data/database.sqlite', import.meta.url)),
) {
  const db = openDatabase(filename);
  return { db, repository: createFinanceRepository(db) };
}
