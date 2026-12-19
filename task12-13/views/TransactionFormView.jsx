'use client';
import Connection from '../components/Connection';
export default function TransactionFormView({
  categoryName,
  setCategoryName,
  categoryType,
  setCategoryType,
  categoryError,
  submitCategory,
  id,
  loading,
  connectionError,
  existing,
  values,
  error,
  busy,
  change,
  submit,
  categories,
}) {
  return (
    <>
      <Connection />
      {id && !loading && !connectionError && !existing ? (
        <p role="alert">Операция не найдена.</p>
      ) : (
        <form className="panel transaction-form" onSubmit={submit}>
          <label>
            Сумма, ₽
            <input
              name="amount"
              type="number"
              min="0.01"
              step="0.01"
              required
              value={values.amount}
              onChange={change}
            />
          </label>
          <label>
            Тип
            <select name="type" value={values.type} onChange={change}>
              <option value="expense">Расход</option>
              <option value="income">Доход</option>
            </select>
          </label>
          <label>
            Категория
            <select name="categoryId" required value={values.categoryId} onChange={change}>
              <option value="">Выберите категорию</option>
              {categories
                .filter((c) => c.type === values.type)
                .map((c) => (
                  <option key={c.id} value={String(c.id)}>
                    {c.name}
                  </option>
                ))}
            </select>
          </label>
          <label>
            Дата
            <input name="date" type="date" required value={values.date} onChange={change} />
          </label>
          <label>
            Комментарий
            <textarea name="comment" maxLength={500} value={values.comment} onChange={change} />
          </label>
          <p className="error" role="alert">
            {error}
          </p>
          <button disabled={busy || loading || Boolean(connectionError)}>
            {busy ? 'Сохранение…' : id ? 'Сохранить изменения' : 'Добавить операцию'}
          </button>
        </form>
      )}
      <details className="panel">
        <summary>Создать категорию</summary>
        <form onSubmit={submitCategory}>
          <label>
            Название категории
            <input
              value={categoryName}
              maxLength={100}
              onChange={(event) => setCategoryName(event.target.value)}
            />
          </label>
          <label>
            Тип новой категории
            <select value={categoryType} onChange={(event) => setCategoryType(event.target.value)}>
              <option value="expense">Расход</option>
              <option value="income">Доход</option>
            </select>
          </label>
          {categoryError && <p role="alert">{categoryError}</p>}
          <button disabled={busy || loading || Boolean(connectionError)}>Создать категорию</button>
        </form>
      </details>
    </>
  );
}
