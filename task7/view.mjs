export function createFeedView() {
  const state = {
    bind({ onSearch, onRetry, onMore, onHide }) {
      state.search.addEventListener('input', (event) => onSearch(event.target.value));
      state.retry.addEventListener('click', onRetry);
      state.observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) onMore();
        },
        { rootMargin: '200px' },
      );
      state.observer.observe(state.sentinel);
      window.addEventListener('pagehide', onHide);
    },
    dispose() {
      state.observer.disconnect();
    },
    nearEnd() {
      return state.sentinel.getBoundingClientRect().top < window.innerHeight + 200;
    },
    render(model) {
      const visible = model.visible;
      const fragment = document.createDocumentFragment();
      visible.forEach((post) => {
        const article = document.createElement('article');
        article.className = 'panel';
        const author = document.createElement('p');
        author.className = 'eyebrow';
        author.textContent = `Запись ${post.id} / Автор ${post.userId}`;
        const title = document.createElement('h2');
        title.textContent = post.title;
        const body = document.createElement('p');
        body.textContent = post.body;
        article.append(author, title, body);
        fragment.append(article);
      });
      state.list.replaceChildren(fragment);
      state.list.setAttribute('aria-busy', String(model.loading));
      state.empty.hidden = visible.length > 0 || !model.posts.length;
      state.count.textContent = `Загружено: ${model.posts.length} · Показано: ${visible.length}`;
      state.status.textContent = model.status;
      state.retry.hidden = !model.failed;
    },
  };
  state.list = document.querySelector('#posts');
  state.status = document.querySelector('#status');
  state.empty = document.querySelector('#empty');
  state.count = document.querySelector('#count');
  state.retry = document.querySelector('#retry');
  state.search = document.querySelector('#search');
  state.sentinel = document.querySelector('#sentinel');
  return state;
}
