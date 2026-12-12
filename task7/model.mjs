export function createFeedModel() {
  const state = {
    get visible() {
      return state.posts.filter((post) => post.title.toLocaleLowerCase().includes(state.query));
    },
    get canLoad() {
      return !state.loading && !state.exhausted && !state.failed && !state.query;
    },
    search(value) {
      state.query = value.trim().toLocaleLowerCase();
    },
    async loadMore() {
      if (!state.canLoad) return;
      state.loading = true;
      state.status = 'Загрузка…';
      try {
        const response = await fetch(
          `https://jsonplaceholder.typicode.com/posts?_page=${state.page}&_limit=10`,
        );
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const batch = await response.json();
        if (
          !Array.isArray(batch) ||
          !batch.every(
            (post) => post && typeof post.title === 'string' && typeof post.body === 'string',
          )
        )
          throw new Error('Неверный формат ответа');
        state.posts.push(...batch);
        state.page++;
        state.exhausted = batch.length < 10 || state.posts.length >= 100;
        state.status = state.exhausted ? 'Больше постов нет' : '';
      } catch {
        state.failed = true;
        state.status = 'Не удалось загрузить посты. Проверьте соединение и повторите попытку.';
      } finally {
        state.loading = false;
      }
    },
  };
  state.posts = [];
  state.page = 1;
  state.loading = false;
  state.exhausted = false;
  state.failed = false;
  state.query = '';
  state.status = '';
  return state;
}
