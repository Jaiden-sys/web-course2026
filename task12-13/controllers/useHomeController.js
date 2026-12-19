'use client';
import { request } from '../lib/api';
import { useState, useEffect } from 'react';
import { useFinance } from '../components/FinanceProvider';

export function useHomeController() {
  const { transactions, categories, loading, error, remove } = useFinance();
  const [type, setType] = useState('all'),
    [actionError, setActionError] = useState(''),
    [busy, setBusy] = useState(null);
  async function deleteItem(id) {
    setBusy(id);
    setActionError('');
    try {
      await remove(id);
    } catch (e) {
      setActionError(e.message);
    } finally {
      setBusy(null);
    }
  }
  const [category, setCategory] = useState('all');
  const [from, setFrom] = useState(''),
    [to, setTo] = useState('');
  const [items, setItems] = useState([]);
  useEffect(() => {
    let cancelled = false;
    async function loadFiltered() {
      if (loading || error) return;
      const params = new URLSearchParams();
      if (type !== 'all') params.set('type', type);
      if (category !== 'all') params.set('category_id', category);
      if (from) params.set('from', from);
      if (to) params.set('to', to);
      try {
        const data = await request('/transactions?' + params);
        if (!cancelled) {
          setItems(data);
          setActionError('');
        }
      } catch (failure) {
        if (!cancelled) {
          setActionError(failure.message);
          setItems([]);
        }
      }
    }
    loadFiltered();
    return () => {
      cancelled = true;
    };
  }, [transactions, type, category, from, to, loading, error]);

  return {
    category,
    setCategory,
    from,
    setFrom,
    to,
    setTo,
    items,
    categories,
    loading,
    error,
    type,
    setType,
    actionError,
    busy,
    deleteItem,
  };
}
