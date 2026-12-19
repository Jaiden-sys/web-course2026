export async function request(path, options = {}) {
  try {
    const response = await fetch(`/api${path}`, {
      ...options,
      headers: { 'Content-Type': 'application/json' },
      signal: AbortSignal.timeout(10000),
    });
    const data = response.status === 204 ? null : await response.json();
    if (!response.ok) throw new Error(data?.error || `Ошибка сервера: ${response.status}`);
    const normalize = (item) =>
      item && 'category_id' in item ? { ...item, categoryId: String(item.category_id) } : item;
    return Array.isArray(data) ? data.map(normalize) : normalize(data);
  } catch (error) {
    throw new Error(`Не удалось выполнить запрос: ${error.message}`);
  }
}
