import Link from 'next/link';
import { notFound } from 'next/navigation';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronLeft } from '@fortawesome/free-solid-svg-icons';
import { DetailRow } from '@/components/DetailRow';
import { getTransaction } from '@/lib/api';
import { formatDateTime, formatMoney } from '@/lib/format';

export default async function TransactionDetailPage({ params }: PageProps<'/transaction/[id]'>) {
  const { id } = await params;
  const transaction = await getTransaction(id);
  if (!transaction) notFound();

  const amount = `${transaction.type === 'payment' ? '+' : ''}${formatMoney(transaction.amountCents)}`;

  return (
    <div className="min-h-screen">
      <header className="flex items-center p-4">
        <Link href="/" className="text-gray-400" aria-label="Back to transactions">
          <FontAwesomeIcon icon={faChevronLeft} className="h-4 w-4" />
        </Link>
      </header>

      <div className="px-4 pb-8 text-center">
        <p className="text-[32px] font-medium">{amount}</p>
        <p className="text-sm text-gray-500">
          {transaction.merchant}
          <br />
          {transaction.description}
          <br />
          {formatDateTime(new Date(transaction.occurredAt))}
        </p>
      </div>

      <div className="px-5">
        <div className="rounded-xl bg-white shadow-sm">
          <div className="px-4 py-2">
            <p className="font-semibold">
              Status: {transaction.status === 'pending' ? 'Pending' : 'Approved'}
            </p>
            <p className="text-sm text-gray-500">{transaction.description}</p>
          </div>
          <dl>
            {transaction.authorizedUser && (
              <DetailRow label="Authorized User" value={transaction.authorizedUser} />
            )}
            <DetailRow label="Type" value={transaction.type === 'payment' ? 'Payment' : 'Credit'} />
            <DetailRow label="Description" value={transaction.description} />
            <DetailRow label="Total" value={amount} />
          </dl>
        </div>
      </div>
    </div>
  );
}
