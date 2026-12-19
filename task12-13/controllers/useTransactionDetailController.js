'use client';
import { loadTransaction } from '../models/finance';
import { useEffect, useState } from 'react';

export function useTransactionDetailController({ id }) {
  const [item, setItem] = useState(null),
    [category, setCategory] = useState(''),
    [error, setError] = useState(''),
    [loading, setLoading] = useState(true);
  useEffect(() => {
    let cancelled = false;
    async function load() {
      setLoading(true);
      setError('');
      try {
        const data = await loadTransaction(id);
        if (!cancelled) {
          setItem(data.item);
          setCategory(data.category);
        }
      } catch (e) {
        if (!cancelled) setError(e.message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, [id]);
  return { id, item, category, error, loading };
}
