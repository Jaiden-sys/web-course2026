'use client';
import Link from 'next/link';
import Connection from '../components/Connection';
import { money } from '../lib/money';

export default function HomeView({
  category,
  setCategory,
  from,
  setFrom,
  to,
  setTo,
  items,
  categories,
  loading,
  error,
  type,
  setType,
  actionError,
  busy,
  deleteItem,
}) {
  return (
    <main>
      <p className="eyebrow">Обзор / Ваши финансы</p>
      <h1>
        Каждая операция
        <br />
        на своём месте.
      </h1>
      <Connection />
      <section className="panel">
        <div className="row">
          <label>
            Тип операций
            <select value={type} onChange={(e) => setType(e.target.value)}>
              <option value="all">Все</option>
              <option value="income">Доходы</option>
              <option value="expense">Расходы</option>
            </select>
          </label>
          <label>
            Категория
            <select
              aria-label="Категория фильтра"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="all">Все</option>
              {categories.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name}
                </option>
              ))}
            </select>
          </label>
          <label>
            С
            <input
              aria-label="Дата с"
              type="date"
              value={from}
              onChange={(e) => setFrom(e.target.value)}
            />
          </label>
          <label>
            По
            <input
              aria-label="Дата по"
              type="date"
              value={to}
              onChange={(e) => setTo(e.target.value)}
            />
          </label>
          <Link className="button-link" href="/add">
            Новая операция ↗
          </Link>
        </div>
        <p className="error" role="alert">
          {actionError}
        </p>
        {!loading && !error && !items.length && <p className="empty">Операций пока нет.</p>}
        <ul className="list">
          {items.map((item) => (
            <li key={item.id}>
              <span className="text">
                <Link href={`/transaction/${item.id}`}>
                  {item.date} ·{' '}
                  {categories.find((category) => String(category.id) === String(item.categoryId))
                    ?.name || 'Категория'}
                </Link>
                <br />
                {item.comment}
              </span>
              <strong className={item.type}>
                {item.type === 'income' ? '+' : '−'}
                {money(item.amount)}
              </strong>
              <Link href={`/add?id=${item.id}`}>Изменить</Link>
              <button
                className="secondary"
                disabled={busy !== null}
                onClick={() => deleteItem(item.id)}
              >
                Удалить
              </button>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
