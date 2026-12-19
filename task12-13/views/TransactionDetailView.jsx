'use client';
import Link from 'next/link';
import { money } from '../lib/money';

export default function TransactionDetailView({ id, item, category, error, loading }) {
  return (
    <section className="panel">
      {loading && <p role="status">Загрузка операции…</p>}
      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
      {!loading && !error && item && (
        <>
          <p className="eyebrow">
            {item.type === 'income' ? 'Доход' : 'Расход'} / {category}
          </p>
          <h2 className={item.type}>{money(item.amount)}</h2>
          <p>
            Дата: <time dateTime={item.date}>{item.date}</time>
          </p>
          <p>{item.comment || 'Без комментария'}</p>
          <Link href={`/add?id=${item.id}`}>Редактировать операцию ↗</Link>
        </>
      )}
      <p>
        <Link href="/">← К операциям</Link>
      </p>
    </section>
  );
}
