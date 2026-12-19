'use client';
import { useTransactionDetailController } from '../controllers/useTransactionDetailController.js';
import TransactionDetailView from '../views/TransactionDetailView.jsx';
export default function TransactionDetail({ id }) {
  return <TransactionDetailView {...useTransactionDetailController({ id })} />;
}
