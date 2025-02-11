import { CardData } from '@/types';

interface CardBalanceProps {
  data: Pick<CardData, 'limit' | 'balance' | 'available'>;
}

export function CardBalance({ data }: CardBalanceProps) {
  return (
    <div className="bg-white rounded-xl p-4 shadow-sm">
      <h2 className="text-[13px] font-medium text-gray-900">Card Balance</h2>
      <div className="mt-1 flex items-baseline gap-0.5">
        <span className="text-[32px] font-medium leading-8">$</span>
        <span className="text-[32px] font-medium leading-8">{data.balance.toFixed(2)}</span>
      </div>
      <div className="text-[13px] text-gray-500 mt-1">
        ${data.available.toFixed(2)} Available
      </div>
    </div>
  );
} 