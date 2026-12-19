import { request } from '../lib/api.js';
export async function loadFinance() {
  return Promise.all([request('/transactions'), request('/categories')]);
}
export async function saveTransaction(data, id) {
  return request(id == null ? '/transactions' : `/transactions/${encodeURIComponent(id)}`, {
    method: id == null ? 'POST' : 'PUT',
    body: JSON.stringify({
      amount: data.amount,
      category_id: Number(data.categoryId),
      date: data.date,
      comment: data.comment,
    }),
  });
}
export async function deleteTransaction(id) {
  await request(`/transactions/${encodeURIComponent(id)}`, { method: 'DELETE' });
}
export async function loadTransaction(id) {
  const item = await request(`/transactions/${encodeURIComponent(id)}`);
  const categories = await request('/categories');
  return {
    item,
    category:
      categories.find((c) => String(c.id) === String(item.categoryId))?.name ||
      'Неизвестная категория',
  };
}
export function selectTransactions(transactions, type) {
  return transactions
    .filter((item) => type === 'all' || item.type === type)
    .sort((a, b) => b.date.localeCompare(a.date));
}
export function categoryExpenses(transactions, categories) {
  return categories
    .filter((category) => category.type === 'expense')
    .map((category) => ({
      ...category,
      sum:
        transactions
          .filter(
            (item) => item.type === 'expense' && String(item.categoryId) === String(category.id),
          )
          .reduce((total, item) => total + Math.round(item.amount * 100), 0) / 100,
    }));
}
export function validateTransaction(values, categories) {
  const amount = Number(values.amount);
  if (
    !Number.isFinite(amount) ||
    Math.round(amount * 100) <= 0 ||
    !values.categoryId ||
    !values.date
  )
    return 'Укажите положительную сумму, категорию и дату.';
  if (!categories.some((c) => String(c.id) === values.categoryId && c.type === values.type))
    return 'Категория должна соответствовать типу операции.';
  return '';
}

export async function addCategory(data) {
  return request('/categories', { method: 'POST', body: JSON.stringify(data) });
}
