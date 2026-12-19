'use client';
import Connection from '../components/Connection';
import { money } from '../lib/money';

export default function StatsView({ expenses, loading, error, income, expense, balance }) {
  return (
    <main>
      <p className="eyebrow">Статистика / Общая картина</p>
      <h1>
        Знайте, куда
        <br />
        движетесь.
      </h1>
      <Connection />
      {!loading && !error && (
        <>
          <section className="summary">
            {[
              ['Доходы', income],
              ['Расходы', expense],
              ['Баланс', balance],
            ].map(([label, value]) => (
              <article className="panel" key={label}>
                <h2>{label}</h2>
                <p>{money(value)}</p>
              </article>
            ))}
          </section>
          <section className="panel">
            <h2>Расходы по категориям</h2>
            <ul className="list">
              {expenses.map((category) => (
                <li key={category.id}>
                  <span className="text">{category.name}</span>
                  <strong>{money(category.sum)}</strong>
                </li>
              ))}
            </ul>
          </section>
        </>
      )}
    </main>
  );
}
