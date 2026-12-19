'use client';
import { categoryExpenses } from '../models/finance';
import { useFinance } from '../components/FinanceProvider';
import { totals } from '../lib/money';

export function useStatsController() {
  const { transactions, categories, loading, error } = useFinance();
  const { income, expense, balance } = totals(transactions);

  const expenses = categoryExpenses(transactions, categories);
  return { expenses, transactions, categories, loading, error, income, expense, balance };
}
