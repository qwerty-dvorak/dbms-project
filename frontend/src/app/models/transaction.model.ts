export type TransactionType = 'sale' | 'purchase' | 'return' | 'adjustment';
export type TransactionStatus = 'pending' | 'completed' | 'cancelled';

export interface TransactionItem {
  id?: number | string;
  productId: number | string;
  quantity: number;
  unitPrice: string;
}

export interface Transaction {
  id?: number | string;
  transactionType: TransactionType;
  transactionDate: string;
  partyId: number | string;
  totalAmount: string;
  status: TransactionStatus;
  notes?: string;
  items: TransactionItem[];
  createdAt?: string;
}
