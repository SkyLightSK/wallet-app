'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronLeft } from '@fortawesome/free-solid-svg-icons';
import walletData from '@/data/wallet-data.json';

export default function TransactionDetail() {
  const { id } = useParams();
  const transaction = walletData.cardData.transactions.find(t => t.id === id);

  if (!transaction) return null;

  const DetailItem = ({ 
    label, 
    value, 
    subtitle,
    isLast = false,
    inline = false
  }: { 
    label: string, 
    value: React.ReactNode,
    subtitle?: string,
    isLast?: boolean,
    inline?: boolean
  }) => (
    <>
      <div className="py-2 px-4">
        <div className="flex items-baseline">
          <div className="font-semibold text-black">{label}</div>
          {inline ? (
            <>
              <div className="ml-1 font-semibold">{value}</div>
              <div className="ml-auto"></div>
            </>
          ) : (
            !subtitle && <div className="ml-auto text-right">{value}</div>
          )}
        </div>
        {subtitle && (
          <div>
            {!inline && <div className="mt-1">{value}</div>}
            <div className="text-gray-500 text-sm">{subtitle}</div>
          </div>
        )}
      </div>
      {!isLast && <div className="h-[1px] bg-gray-200 mx-4" />}
    </>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="p-4 flex items-center">
        <Link href="/" className="text-gray-400">
          <FontAwesomeIcon icon={faChevronLeft} className="w-4 h-4" />
        </Link>
      </div>

      {/* Amount */}
      <div className="px-4 pb-8 text-center">
        <div className="text-[32px] font-medium">
          {transaction.type === 'Payment' && '+'}${transaction.amount.toFixed(2)}
        </div>
        <div className="text-gray-500 text-sm">
          {transaction.name}
          <br />
          {transaction.description}
          <br />
          {new Date(transaction.date).toLocaleString('en-US', {
            month: 'numeric',
            day: 'numeric',
            year: '2-digit',
            hour: '2-digit',
            minute: '2-digit',
            hour12: true
          }).replace(',', '')}
        </div>
      </div>

      {/* Details */}
      <div className="px-5">
        <div className="bg-white rounded-xl shadow-sm">
          <DetailItem 
            label="Status:"
            value={transaction.isPending ? 'Pending' : 'Approved'}
            subtitle={transaction.description}
            inline={true}
          />
          {transaction.authorizedUser && (
            <DetailItem 
              label="Authorized User" 
              value={transaction.authorizedUser} 
            />
          )}
          <DetailItem 
            label="Type" 
            value={transaction.type} 
          />
          <DetailItem 
            label="Description" 
            value={transaction.description} 
          />
          <DetailItem 
            label="Total" 
            value={<>
              {transaction.type === 'Payment' && '+'}${transaction.amount.toFixed(2)}
            </>} 
            isLast={true}
          />
        </div>
      </div>
    </div>
  );
} 