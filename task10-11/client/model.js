import * as api from './api.js';
export const defaults = { type: 'all', category: 'all', from: '', to: '', theme: 'dark' };
export class FinanceModel {
  constructor(enhanced = false) {
    this.enhanced = enhanced;
    this.transactions = [];
    this.categories = [];
    this.editingId = null;
    this.busy = false;
    this.connected = false;
    this.settings = { ...defaults };
    if (enhanced) {
      try {
        const stored = JSON.parse(localStorage.getItem('zen-settings'));
        if (stored && typeof stored === 'object')
          for (const key of Object.keys(defaults))
            if (typeof stored[key] === 'string') this.settings[key] = stored[key];
      } catch {
        /* Настройки необязательны. */
      }
    }
  }
  get summary() {
    return summarizeTransactions(this.allTransactions || this.transactions);
  }
  get invalidRange() {
    return Boolean(this.settings.from && this.settings.to && this.settings.from > this.settings.to);
  }
  get visible() {
    return this.transactions;
  }
  async load() {
    const [transactions, allTransactions, categories] = await Promise.all([
      api.getTransactions(this.settings),
      api.getTransactions(),
      api.getCategories(),
    ]);
    this.transactions = transactions;
    this.allTransactions = allTransactions;
    this.categories = categories;
    this.connected = true;
  }
  validate(values) {
    const amount = Number(values.amount);
    return {
      amount: !Number.isFinite(amount) || Math.round(amount * 100) <= 0,
      categoryId: !this.categories.some(
        (item) => String(item.id) === values.categoryId && item.type === values.type,
      ),
      date: !values.date || !/^\d{4}-\d{2}-\d{2}$/.test(values.date),
    };
  }
  async save(values) {
    const data = {
      ...values,
      amount: Math.round(Number(values.amount) * 100) / 100,
      comment: values.comment.trim(),
    };
    if (this.editingId !== null) {
      const updated = await api.updateTransaction(this.editingId, data);
      this.transactions = this.transactions.map((item) =>
        item.id === this.editingId ? updated : item,
      );
    } else await api.addTransaction(data);
    await this.load();
  }
  async remove(id) {
    await api.deleteTransaction(id);
    await this.load();
  }
  async addCategory(values) {
    this.categories.push(await api.addCategory(values));
  }
  updateSettings(values) {
    this.settings = values;
    localStorage.setItem('zen-settings', JSON.stringify(values));
  }
  resetSettings() {
    this.updateSettings({ ...defaults, theme: this.settings.theme });
  }
}

export function summarizeTransactions(transactions) {
  const sum = (type) =>
    transactions
      .filter((item) => item.type === type)
      .reduce((total, item) => total + Math.round(Number(item.amount) * 100), 0) / 100;
  const income = sum('income'),
    expense = sum('expense');
  return { income, expense, balance: income - expense };
}
