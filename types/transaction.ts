export type TransactionStatus = 'COMPLETED' | 'PENDING';

export interface Transaction {
  id: number;
  amount: string;
  transaction_type: 'DEPOSIT' | 'WITHDRAWAL';
  status: TransactionStatus;
  created_at: string;
  reference_id: string;
  notes: string;
  previous_balance: string;
  current_balance: string;
}
