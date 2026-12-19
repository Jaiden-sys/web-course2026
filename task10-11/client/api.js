const base = 'http://localhost:3001';
function normalize(value) {
  return value && 'category_id' in value
    ? { ...value, categoryId: String(value.category_id) }
    : value;
}
async function request(path, options = {}) {
  try {
    const response = await fetch(`${base}${path}`, {
      ...options,
      headers: { 'Content-Type': 'application/json' },
      signal: AbortSignal.timeout(10000),
    });
    const data = response.status === 204 ? null : await response.json();
    if (!response.ok) throw new Error(data?.error || `HTTP ${response.status}`);
    return Array.isArray(data) ? data.map(normalize) : normalize(data);
  } catch (error) {
    throw new Error(`Не удалось выполнить запрос: ${error.message}. API Express: localhost:3001.`);
  }
}
export const getTransactions = (settings = {}) => {
  const params = new URLSearchParams();
  for (const [name, value] of Object.entries({
    type: settings.type,
    category_id: settings.category,
    from: settings.from,
    to: settings.to,
  }))
    if (value && value !== 'all') params.set(name, value);
  return request('/transactions?' + params);
};
export const getCategories = () => request('/categories');
const payload = (data) => ({
  amount: data.amount,
  category_id: Number(data.categoryId),
  date: data.date,
  comment: data.comment,
});
export const addTransaction = (data) =>
  request('/transactions', { method: 'POST', body: JSON.stringify(payload(data)) });
export const updateTransaction = (id, data) =>
  request(`/transactions/${encodeURIComponent(id)}`, {
    method: 'PUT',
    body: JSON.stringify(payload(data)),
  });
export const deleteTransaction = (id) =>
  request(`/transactions/${encodeURIComponent(id)}`, { method: 'DELETE' });
export const addCategory = (data) =>
  request('/categories', { method: 'POST', body: JSON.stringify(data) });
