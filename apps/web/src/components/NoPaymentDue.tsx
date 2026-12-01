import { formatPreviousMonth } from '@/lib/format';

export function NoPaymentDue() {
  return (
    <section className="relative h-full rounded-xl bg-white p-4 shadow-sm">
      <h2 className="text-[13px] font-medium text-gray-900">No Payment Due</h2>
      <p className="text-[13px] text-gray-400">
        You&apos;ve paid your {formatPreviousMonth()} balance.
      </p>
      <div
        className="absolute bottom-4 right-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#F5F5F5]"
        aria-hidden
      >
        <span className="text-3xl font-bold text-black">✓</span>
      </div>
    </section>
  );
}
