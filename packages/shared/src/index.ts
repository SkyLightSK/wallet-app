// Response shapes of the wallet API. Types only, so both apps can
// `import type` from here without a build step.

export type TransactionType = 'payment' | 'credit';
export type TransactionStatus = 'pending' | 'approved';
export type MerchantIcon = 'apple' | 'card';

export interface Transaction {
  id: string;
  type: TransactionType;
  status: TransactionStatus;
  amountCents: number;
  merchant: string;
  description: string;
  /** ISO 8601 timestamp */
  occurredAt: string;
  authorizedUser: string | null;
  icon: MerchantIcon;
  /** null for payments, they don't earn cashback */
  cashbackPercent: number | null;
}

export interface TransactionPage {
  items: Transaction[];
  nextCursor: string | null;
}

export interface CardSummary {
  limitCents: number;
  balanceCents: number;
  availableCents: number;
  dailyPoints: number;
}

export interface ApiError {
  error: string;
  details?: unknown;
}
