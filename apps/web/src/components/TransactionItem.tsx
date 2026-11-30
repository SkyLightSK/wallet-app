'use client';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { IconProp } from '@fortawesome/fontawesome-svg-core';
import { faApple } from '@fortawesome/free-brands-svg-icons';
import { faCreditCard, faChevronRight } from '@fortawesome/free-solid-svg-icons';
import { Transaction } from '@/types';
import { formatDate } from '@/utils/points';
import Link from 'next/link';

const iconMap = {
  apple: faApple,
  'credit-card': faCreditCard,
} as const;

interface TransactionItemProps {
  transaction: Transaction;
}

const getCashbackPercent = (transaction: Transaction): string => {
  if (transaction.type === 'Payment') return '';
  
  if (transaction.name === 'Apple') {
    return '3%';
  }
  
  return '2%';
};

export function TransactionItem({ transaction }: TransactionItemProps) {
  const icon = iconMap[transaction.icon as keyof typeof iconMap] || faCreditCard;
  const formattedDate = formatDate(transaction.date);
  const cashback = getCashbackPercent(transaction);

  return (
    <Link href={`/transaction/${transaction.id}`}>
      <div className="flex items-center p-4 hover:bg-gray-50 cursor-pointer">
        <div className="w-10 h-10 rounded-lg bg-gray-800 flex items-center justify-center mr-4">
          <FontAwesomeIcon icon={icon} className="text-white" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex justify-between items-start gap-4">
            <div className="min-w-0">
              <h3 className="font-semibold truncate">{transaction.name}</h3>
              <p className="text-sm text-gray-500 truncate">
                {transaction.isPending && 'Pending - '}
                {transaction.description}
              </p>
              <p className="text-xs text-gray-400 truncate">
                {transaction.authorizedUser && `${transaction.authorizedUser} - `}
                {formattedDate}
              </p>
            </div>
            <div className="flex items-center shrink-0">
              <div className="flex flex-col items-end mr-2">
                <div className={`font-semibold ${transaction.type === 'Payment' ? 'text-green-600' : ''}`}>
                  {transaction.type === 'Payment' ? '+' : ''} 
                  ${transaction.amount.toFixed(2)}
                </div>
                {cashback && (
                  <div className="text-xs text-gray-400 mt-0.5 font-medium px-1 bg-gray-50 rounded">
                    {cashback}
                  </div>
                )}
              </div>
              <FontAwesomeIcon icon={faChevronRight} className="text-gray-300 text-sm" />
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
} 