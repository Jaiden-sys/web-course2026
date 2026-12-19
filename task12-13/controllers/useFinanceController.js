'use client';
import { useEffect, useState, useCallback } from 'react';
import { loadFinance, saveTransaction, deleteTransaction, addCategory } from '../models/finance';
export function useFinanceController() {
  const [transactions, setTransactions] = useState([]),
    [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true),
    [error, setError] = useState('');
  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [items, groups] = await loadFinance();
      setTransactions(items);
      setCategories(groups);
    } catch (failure) {
      setError(failure.message);
    } finally {
      setLoading(false);
    }
  }, []);
  useEffect(() => {
    load();
  }, [load]);
  async function save(data, id) {
    const item = await saveTransaction(data, id);
    setTransactions((previous) =>
      id == null
        ? [...previous, item]
        : previous.map((old) => (String(old.id) === String(id) ? item : old)),
    );
    return item;
  }
  async function remove(id) {
    await deleteTransaction(id);
    setTransactions((previous) => previous.filter((item) => String(item.id) !== String(id)));
  }
  async function createCategory(data) {
    const category = await addCategory(data);
    setCategories((previous) => [...previous, category]);
    return category;
  }
  return { createCategory, transactions, categories, loading, error, load, save, remove };
}
