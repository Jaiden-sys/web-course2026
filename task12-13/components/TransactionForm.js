'use client';
import { useTransactionFormController } from '../controllers/useTransactionFormController.js';
import TransactionFormView from '../views/TransactionFormView.jsx';
export default function TransactionForm() {
  return <TransactionFormView {...useTransactionFormController()} />;
}
