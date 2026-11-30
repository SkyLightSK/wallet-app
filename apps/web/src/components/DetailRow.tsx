import type { ReactNode } from 'react';

interface DetailRowProps {
  label: string;
  value: ReactNode;
}

export function DetailRow({ label, value }: DetailRowProps) {
  return (
    <div className="mx-4 flex items-baseline justify-between gap-4 border-t border-gray-200 py-2">
      <dt className="font-semibold text-black">{label}</dt>
      <dd className="text-right">{value}</dd>
    </div>
  );
}
