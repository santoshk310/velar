import { API_DOMAIN } from '../config/api';
import { Transaction } from '../types/transaction';

type TransactionType = 'DEPOSIT' | 'WITHDRAWAL';

export async function createTransaction(amount: string, type: TransactionType, notes: string, token: string) {
  const response = await fetch(`${API_DOMAIN}/api/transactions/`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      amount,
      transaction_type: type,
      notes,
    }),
  });

  if (!response.ok) {
    throw new Error('Failed to create transaction');
  }

  return response.json();
}

export async function getTransactions(type: TransactionType, token: string): Promise<Transaction[]> {
  const response = await fetch(`${API_DOMAIN}/api/transactions/?type=${type}`, {
    headers: {
      'Authorization': `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error('Failed to fetch transactions');
  }

  return response.json();
}
