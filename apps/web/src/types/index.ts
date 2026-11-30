export type TransactionType = 'Payment' | 'Credit';

export interface Transaction {
  id: string;
  type: TransactionType;
  amount: number;
  name: string;
  description: string;
  date: string;
  isPending: boolean;
  authorizedUser?: string;
  icon: string;
}

export interface CardData {
  limit: number;
  balance: number;
  available: number;
  dailyPoints: number;
  transactions: Transaction[];
} 