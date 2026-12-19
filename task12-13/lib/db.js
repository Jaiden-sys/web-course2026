import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { openDatabase } from '../../shared/finance/db.js';
import { createFinanceRepository } from '../../shared/finance/repository.js';
const key = Symbol.for('course.finance.sqlite');
export function getRepository() {
  if (!globalThis[key]) {
    const filename =
      process.env.DATABASE_PATH ||
      join(
        process.env.VERCEL ? tmpdir() : process.cwd(),
        process.env.VERCEL ? 'course-finance.sqlite' : 'data/database.sqlite',
      );
    const db = openDatabase(filename);
    globalThis[key] = { db, repository: createFinanceRepository(db) };
  }
  return globalThis[key].repository;
}
