import { CardBalance } from '@/components/CardBalance';
import { DailyPoints } from '@/components/DailyPoints';
import { NoPaymentDue } from '@/components/NoPaymentDue';
import { TransactionItem } from '@/components/TransactionItem';
import { getCard, getLatestTransactions } from '@/lib/api';

export default async function TransactionsPage() {
  const [card, transactions] = await Promise.all([getCard(), getLatestTransactions()]);

  return (
    <div className="space-y-3 p-5">
      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-3">
          <CardBalance card={card} />
          <DailyPoints points={card.dailyPoints} />
        </div>
        <NoPaymentDue />
      </div>

      <h2 className="px-0.5 pt-1 text-[17px] font-bold text-gray-900">Latest Transactions</h2>
      {transactions.items.length === 0 ? (
        <p className="rounded-xl bg-white p-4 text-sm text-gray-500 shadow-sm">
          No transactions yet.
        </p>
      ) : (
        <ul className="divide-y divide-gray-200 overflow-hidden rounded-xl bg-white px-4 shadow-sm">
          {transactions.items.map((tx) => (
            <li key={tx.id}>
              <TransactionItem transaction={tx} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
