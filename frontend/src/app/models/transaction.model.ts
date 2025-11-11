export type TransactionType = 'sale' | 'purchase' | 'return' | 'adjustment';
export type TransactionStatus = 'pending' | 'completed' | 'cancelled';

export interface TransactionItem {
  id?: number;
  productId: number;
  quantity: number;
  unitPrice: string;
}

export interface Transaction {
  id?: number;
  transactionType: TransactionType;
  transactionDate: string;
  partyId: number;
  totalAmount: string;
  status: TransactionStatus;
  notes?: string;
  items: TransactionItem[];
}
