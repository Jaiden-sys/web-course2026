'use client';
import { useFinance } from './FinanceProvider';
export default function Connection() {
  const { loading, error, load } = useFinance();
  return (
    <>
      {loading && <p role="status">Загружаем операции…</p>}
      {error && (
        <section className="panel connection-state">
          <h2>Не удалось загрузить данные.</h2>
          <p role="alert">{error}</p>
          <button type="button" onClick={load}>
            Повторить подключение
          </button>
        </section>
      )}
    </>
  );
}
