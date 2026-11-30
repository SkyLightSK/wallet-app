import { CardBalance } from '@/components/CardBalance';
import { NoPaymentDue } from '@/components/NoPaymentDue';
import { DailyPoints } from '@/components/DailyPoints';
import { TransactionItem } from '@/components/TransactionItem';
import walletData from '@/data/wallet-data.json';
import { CardData } from '@/types';

export default function TransactionsList() {
  const { cardData } = walletData as { cardData: CardData };

  // Sort transactions by date in descending order (newest first)
  const sortedTransactions = [...cardData.transactions].sort((a, b) => {
    return new Date(b.date).getTime() - new Date(a.date).getTime();
  });

  return (
    <div className="p-5 space-y-3">
      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-3">
          <CardBalance data={cardData} />
          <DailyPoints dailyPoints={cardData.dailyPoints} />
        </div>
        <NoPaymentDue />
      </div>
      
      <h2 className="text-[17px] font-bold text-gray-900 px-0.5">Latest Transactions</h2>
      <div className="bg-white rounded-xl shadow-sm !mt-0">
        {sortedTransactions.map((transaction, index) => (
          <div key={transaction.id}>
            <TransactionItem 
              transaction={transaction} 
            />
            {index < sortedTransactions.length - 1 && (
              <div className="h-[1px] bg-gray-200 mx-4" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
} 