import { FinanceModel } from './model.js';
import { FinanceView } from './view.js';
export function startFinance({ Model = FinanceModel, View = FinanceView } = {}) {
  const view = new View();
  const model = new Model(view.enhanced);
  const actions = { edit, remove };
  let pendingReload = false;
  function release() {
    model.busy = false;
    if (model.invalidRange) model.transactions = [];
    render();
    if (pendingReload && !model.invalidRange) {
      pendingReload = false;
      load();
    }
  }
  const render = () => view.render(model, actions);
  function resetForm() {
    model.editingId = null;
    view.resetForm();
    render();
  }
  async function load() {
    if (model.busy) {
      pendingReload = true;
      return;
    }
    model.busy = true;
    view.message('Загрузка…');
    render();
    try {
      await model.load();
      view.message('');
      view.connection(true);
    } catch (error) {
      model.connected = false;
      view.message(error.message);
      view.connection(false);
    } finally {
      release();
    }
  }
  function edit(item) {
    if (!model.busy) {
      model.editingId = item.id;
      view.edit(item, model.categories);
    }
  }
  async function remove(id) {
    if (model.busy) return;
    model.busy = true;
    render();
    try {
      await model.remove(id);
      if (model.editingId === id) resetForm();
      view.message('Операция удалена.');
    } catch (error) {
      view.message(error.message);
    } finally {
      release();
    }
  }
  async function save(values) {
    if (model.busy || !model.connected) return;
    const errors = model.validate(values);
    view.validation(errors);
    if (Object.values(errors).some(Boolean)) return;
    model.busy = true;
    render();
    try {
      await model.save(values);
      resetForm();
      view.message('Операция сохранена.');
    } catch (error) {
      view.message(error.message);
    } finally {
      release();
    }
  }
  async function settings(values) {
    try {
      model.updateSettings(values);
    } catch {
      view.message('Браузер не разрешил сохранить настройки.');
    }
    view.applySettings(model.settings);
    if (model.invalidRange) {
      model.transactions = [];
      render();
      return;
    }
    await load();
  }
  async function addCategory(values) {
    if (model.busy || !model.connected) return;
    const name = values.name.trim();
    if (!name) {
      view.message('Введите название категории.');
      return;
    }
    model.busy = true;
    render();
    try {
      await model.addCategory({ ...values, name });
      view.resetCategory();
      view.message('Категория создана.');
    } catch (error) {
      view.message(error.message);
    } finally {
      release();
    }
  }
  view.bind({
    save,
    cancel: resetForm,
    reload: load,
    settings,
    addCategory,
    typeChanged: render,
    resetSettings: () =>
      settings({ type: 'all', category: 'all', from: '', to: '', theme: model.settings.theme }),
  });
  if (model.enhanced) view.applySettings(model.settings);
  resetForm();
  load();
}
