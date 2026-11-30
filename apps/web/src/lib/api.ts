import 'server-only';
import type { CardSummary, Transaction, TransactionPage } from '@wallet/shared';

const API_URL = process.env.API_URL ?? 'http://localhost:4100';

async function request(path: string): Promise<Response> {
  // Balances and transactions change all the time, so nothing is cached.
  return fetch(`${API_URL}${path}`, { cache: 'no-store' });
}

async function getJson<T>(path: string): Promise<T> {
  const res = await request(path);
  if (!res.ok) throw new Error(`GET ${path} failed with status ${res.status}`);
  return (await res.json()) as T;
}

export function getCard(): Promise<CardSummary> {
  return getJson('/api/card');
}

export function getLatestTransactions(limit = 10): Promise<TransactionPage> {
  return getJson(`/api/transactions?limit=${limit}`);
}

export async function getTransaction(id: string): Promise<Transaction | null> {
  const path = `/api/transactions/${encodeURIComponent(id)}`;
  const res = await request(path);
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`GET ${path} failed with status ${res.status}`);
  return (await res.json()) as Transaction;
}
