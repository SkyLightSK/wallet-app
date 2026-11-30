'use client';

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="p-5">
      <div className="rounded-xl bg-white p-4 text-center shadow-sm">
        <p className="font-semibold">Couldn&apos;t load your wallet</p>
        <p className="mt-1 text-sm text-gray-500">Check your connection and try again.</p>
        <button
          type="button"
          onClick={reset}
          className="mt-3 rounded-lg bg-gray-900 px-4 py-2 text-sm font-medium text-white"
        >
          Try again
        </button>
      </div>
    </div>
  );
}
