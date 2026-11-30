import type { CardSummary } from '@wallet/shared';
import { formatMoney } from '@/lib/format';

interface CardBalanceProps {
  card: Pick<CardSummary, 'balanceCents' | 'availableCents'>;
}

export function CardBalance({ card }: CardBalanceProps) {
  return (
    <section className="rounded-xl bg-white p-4 shadow-sm">
      <h2 className="text-[13px] font-medium text-gray-900">Card Balance</h2>
      <p className="mt-1 text-[32px] font-medium leading-8">{formatMoney(card.balanceCents)}</p>
      <p className="mt-1 text-[13px] text-gray-500">{formatMoney(card.availableCents)} Available</p>
    </section>
  );
}
