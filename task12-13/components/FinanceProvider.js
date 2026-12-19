'use client';
import { createContext, useContext } from 'react';
import { useFinanceController } from '../controllers/useFinanceController';
const FinanceContext = createContext(null);
export function useFinance() {
  return useContext(FinanceContext);
}
export function FinanceProvider({ children }) {
  const value = useFinanceController();
  return <FinanceContext.Provider value={value}>{children}</FinanceContext.Provider>;
}
