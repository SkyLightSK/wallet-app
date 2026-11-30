import { formatPoints } from '@/lib/format';

export function DailyPoints({ points }: { points: number }) {
  return (
    <section className="rounded-xl bg-white p-4 shadow-sm">
      <h2 className="text-[13px] font-medium text-gray-900">Daily Points</h2>
      <p className="mt-1 text-[13px] text-gray-500">{formatPoints(points)}</p>
    </section>
  );
}
