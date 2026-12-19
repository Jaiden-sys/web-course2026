const elements = Object.fromEntries(
  ['summary', 'transactions', 'empty', 'visible-count'].map((id) => [
    id,
    document.getElementById(id),
  ]),
);
export const money = (amount) =>
  new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'RUB' }).format(amount);
export function renderSummary({ income, expense }) {
  const container = elements['summary'];
  const fragment = document.createDocumentFragment();
  [
    ['Доходы', income, 'income'],
    ['Расходы', expense, 'expense'],
    ['Баланс', income - expense, 'balance'],
  ].forEach(([title, total, type]) => {
    const card = document.createElement('article');
    card.className = `panel ${type}`;
    const name = document.createElement('h2');
    name.textContent = title;
    const value = document.createElement('p');
    value.textContent = money(total);
    card.append(name, value);
    fragment.append(card);
  });
  container.replaceChildren(fragment);
}
export function renderTransactions(transactions, categories, onEdit, onDelete) {
  const list = elements['transactions'];
  const fragment = document.createDocumentFragment();
  transactions.forEach((item) => {
    const li = document.createElement('li');
    const info = document.createElement('span');
    info.className = 'text';
    const name =
      categories.find((category) => String(category.id) === String(item.categoryId))?.name ??
      'Неизвестная категория';
    info.textContent = `${item.date} · ${name}${item.comment ? ' · ' + item.comment : ''}`;
    const amount = document.createElement('strong');
    amount.className = item.type;
    amount.textContent = `${item.type === 'income' ? '+' : '−'}${money(item.amount)}`;
    const edit = document.createElement('button');
    edit.type = 'button';
    edit.className = 'secondary';
    edit.textContent = 'Изменить';
    edit.addEventListener('click', () => onEdit(item));
    const remove = document.createElement('button');
    remove.type = 'button';
    remove.className = 'secondary';
    remove.textContent = 'Удалить';
    remove.addEventListener('click', () => onDelete(item.id));
    li.append(info, amount, edit, remove);
    fragment.append(li);
  });
  list.replaceChildren(fragment);
  elements['empty'].hidden = transactions.length > 0;
  elements['visible-count'].textContent = `(${transactions.length})`;
}
export function populateCategories(select, categories, type, all = false) {
  const current = select.value;
  select.replaceChildren();
  if (all) {
    const option = new Option('Все', 'all');
    select.add(option);
  }
  categories
    .filter((item) => !type || item.type === type)
    .forEach((item) => select.add(new Option(item.name, String(item.id))));
  if ([...select.options].some((option) => option.value === current)) select.value = current;
}

export class FinanceView {
  constructor() {
    this.form = document.querySelector('#transaction-form');
    this.filters = document.querySelector('#filters');
    this.categoryForm = document.querySelector('#category-form');
    this.elements = Object.fromEntries(
      [
        'message',
        'connection',
        'advanced',
        'filter-error',
        'form-title',
        'save',
        'cancel',
        'form-error',
        'reload',
        'reset',
      ].map((id) => [id, document.getElementById(id)]),
    );
    this.enhanced = document.body.dataset.enhanced === 'true';
  }
  bind(actions) {
    this.form.addEventListener('submit', (event) => {
      event.preventDefault();
      actions.save(Object.fromEntries(new FormData(this.form)));
    });
    this.form.elements.type.addEventListener('change', actions.typeChanged);
    this.elements.cancel.addEventListener('click', actions.cancel);
    this.elements.reload.addEventListener('click', actions.reload);
    if (this.enhanced) {
      this.filters.addEventListener('submit', (event) => event.preventDefault());
      this.filters.addEventListener('change', () =>
        actions.settings(Object.fromEntries(new FormData(this.filters))),
      );
      this.elements.reset.addEventListener('click', actions.resetSettings);
      this.categoryForm.addEventListener('submit', (event) => {
        event.preventDefault();
        actions.addCategory(Object.fromEntries(new FormData(this.categoryForm)));
      });
    }
  }
  message(text) {
    this.elements.message.textContent = text;
  }
  connection(connected) {
    this.elements.connection.textContent = connected
      ? 'Подключено · Express API и база SQLite'
      : 'Сервер недоступен. Данные не заменяются демонстрационными.';
  }
  applySettings(settings) {
    this.elements.advanced.hidden = false;
    Object.keys(settings).forEach((key) => {
      this.filters.elements[key].value = settings[key];
    });
    document.documentElement.dataset.theme = settings.theme;
  }
  render(model, actions) {
    populateCategories(
      this.form.elements.categoryId,
      model.categories,
      this.form.elements.type.value,
    );
    if (model.enhanced) {
      populateCategories(this.filters.elements.category, model.categories, null, true);
      this.filters.elements.category.value = model.settings.category;
    }
    this.elements['filter-error'].textContent = model.invalidRange
      ? 'Дата «с» должна быть не позже даты «по».'
      : '';
    renderSummary(model.summary);
    renderTransactions(model.visible, model.categories, actions.edit, actions.remove);
    this.elements.save.disabled = model.busy || !model.connected;
    elements.transactions.setAttribute('aria-busy', String(model.busy));
  }
  resetForm() {
    this.form.reset();
    const now = new Date();
    this.form.elements.date.value = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
    this.elements['form-title'].textContent = 'Новая операция';
    this.elements.save.textContent = 'Добавить операцию';
    this.elements.cancel.hidden = true;
    this.elements['form-error'].textContent = '';
    [...this.form.elements].forEach((field) => field.removeAttribute('aria-invalid'));
  }
  edit(item, categories) {
    this.form.elements.type.value = item.type;
    populateCategories(this.form.elements.categoryId, categories, item.type);
    ['amount', 'date', 'comment', 'categoryId'].forEach((key) => {
      this.form.elements[key].value = item[key] ?? '';
    });
    this.elements['form-title'].textContent = 'Редактирование операции';
    this.elements.save.textContent = 'Сохранить';
    this.elements.cancel.hidden = false;
    this.form.elements.amount.focus();
  }
  validation(errors) {
    Object.entries(errors).forEach(([key, invalid]) =>
      this.form.elements[key].setAttribute('aria-invalid', String(invalid)),
    );
    const first = Object.keys(errors).find((key) => errors[key]);
    this.elements['form-error'].textContent = first
      ? 'Укажите положительную сумму, категорию и дату.'
      : '';
    if (first) this.form.elements[first].focus();
  }
  resetCategory() {
    this.categoryForm.reset();
  }
}
