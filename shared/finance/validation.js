export function fail(message, status = 400) {
  const error = new Error(message);
  error.status = status;
  throw error;
}
export function validDate(value) {
  return (
    typeof value === 'string' &&
    /^\d{4}-\d{2}-\d{2}$/.test(value) &&
    !Number.isNaN(Date.parse(value)) &&
    new Date(value).toISOString().slice(0, 10) === value
  );
}
export function validId(value) {
  if (!/^\d+$/.test(String(value)) || !Number.isSafeInteger(Number(value)) || Number(value) < 1)
    fail('Некорректный идентификатор.');
  return Number(value);
}
export function categoryData(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) fail('Ожидается JSON-объект.');
  const name = typeof value.name === 'string' ? value.name.trim() : '';
  if (!name || name.length > 100) fail('Название категории должно содержать от 1 до 100 символов.');
  if (!['income', 'expense'].includes(value.type)) fail('Тип категории: income или expense.');
  return { name, type: value.type };
}
export function transactionData(value, db) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) fail('Ожидается JSON-объект.');
  const { amount, date } = value;
  if (
    typeof amount !== 'number' ||
    !Number.isFinite(amount) ||
    Math.round(amount * 100) <= 0 ||
    amount > 1e12
  )
    fail('Сумма должна быть положительным числом.');
  const category_id = validId(value.category_id);
  if (!db.prepare('SELECT id FROM categories WHERE id = ?').get(category_id))
    fail('Категория не существует.');
  if (!validDate(date)) fail('Укажите существующую дату в формате YYYY-MM-DD.');
  if (value.comment != null && (typeof value.comment !== 'string' || value.comment.length > 500))
    fail('Комментарий — строка до 500 символов.');
  return {
    amount: Math.round(amount * 100) / 100,
    category_id,
    date,
    comment: value.comment?.trim() || '',
  };
}
export function filterData(value = {}) {
  const filters = {};
  if (value.category_id && value.category_id !== 'all')
    filters.category_id = validId(value.category_id);
  if (value.type && value.type !== 'all') {
    if (!['income', 'expense'].includes(value.type)) fail('Некорректный тип фильтра.');
    filters.type = value.type;
  }
  for (const key of ['from', 'to'])
    if (value[key]) {
      if (!validDate(value[key])) fail('Некорректная дата фильтра.');
      filters[key] = value[key];
    }
  if (filters.from && filters.to && filters.from > filters.to)
    fail('Дата «с» должна быть не позже даты «по».');
  return filters;
}
