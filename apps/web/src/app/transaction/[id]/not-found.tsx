import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="p-5">
      <div className="rounded-xl bg-white p-4 text-center shadow-sm">
        <p className="font-semibold">Transaction not found</p>
        <Link href="/" className="mt-2 inline-block text-sm text-gray-500 underline">
          Back to transactions
        </Link>
      </div>
    </div>
  );
}
