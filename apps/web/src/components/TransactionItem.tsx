import Link from 'next/link';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faApple } from '@fortawesome/free-brands-svg-icons';
import { faChevronRight, faCreditCard } from '@fortawesome/free-solid-svg-icons';
import type { Transaction } from '@wallet/shared';
import { formatMoney, formatTransactionDate } from '@/lib/format';

const icons = {
  apple: faApple,
  card: faCreditCard,
};

export function TransactionItem({ transaction }: { transaction: Transaction }) {
  const isPayment = transaction.type === 'payment';
  const date = formatTransactionDate(new Date(transaction.occurredAt));

  return (
    // -mx-4 lets the hover background reach the edges of the padded list
    <Link
      href={`/transaction/${transaction.id}`}
      className="-mx-4 flex items-center p-4 hover:bg-gray-50"
    >
      <div className="mr-4 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gray-800">
        <FontAwesomeIcon icon={icons[transaction.icon]} className="text-white" />
      </div>

      <div className="flex min-w-0 flex-1 items-start justify-between gap-4">
        <div className="min-w-0">
          <h3 className="truncate font-semibold">{transaction.merchant}</h3>
          <p className="truncate text-sm text-gray-500">
            {transaction.status === 'pending' && 'Pending - '}
            {transaction.description}
          </p>
          <p className="truncate text-xs text-gray-400">
            {transaction.authorizedUser && `${transaction.authorizedUser} - `}
            {date}
          </p>
        </div>

        <div className="flex shrink-0 items-center">
          <div className="mr-2 flex flex-col items-end">
            <span className={`font-semibold ${isPayment ? 'text-green-600' : ''}`}>
              {isPayment && '+'}
              {formatMoney(transaction.amountCents)}
            </span>
            {transaction.cashbackPercent !== null && (
              <span className="mt-0.5 rounded bg-gray-50 px-1 text-xs font-medium text-gray-400">
                {transaction.cashbackPercent}%
              </span>
            )}
          </div>
          <FontAwesomeIcon icon={faChevronRight} className="text-sm text-gray-300" />
        </div>
      </div>
    </Link>
  );
}
