import { createFeedModel } from './model.mjs';
import { createFeedView } from './view.mjs';
export function startFeed() {
  const model = createFeedModel();
  const view = createFeedView();
  let debounce,
    continuation,
    disposed = false;
  async function loadMore() {
    if (disposed || !model.canLoad) return;
    const pending = model.loadMore();
    view.render(model);
    await pending;
    if (disposed) return;
    view.render(model);
    if (model.canLoad && view.nearEnd()) continuation = setTimeout(loadMore, 100);
  }
  view.bind({
    onMore: loadMore,
    onRetry: () => {
      model.failed = false;
      loadMore();
    },
    onSearch: (value) => {
      clearTimeout(debounce);
      debounce = setTimeout(() => {
        model.search(value);
        view.render(model);
        if (!model.query && view.nearEnd()) loadMore();
      }, 300);
    },
    onHide: () => {
      disposed = true;
      view.dispose();
      clearTimeout(debounce);
      clearTimeout(continuation);
    },
  });
  loadMore();
}

startFeed();
