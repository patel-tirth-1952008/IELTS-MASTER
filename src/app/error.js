'use client';

import { useEffect } from 'react';
import Link from 'next/link';

export default function GlobalError({ error, reset }) {
  useEffect(() => {
    console.error('[GlobalError]', error);
  }, [error]);

  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4">
      <div className="w-16 h-16 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 rounded-full flex items-center justify-center mb-6 text-2xl font-bold">
        !
      </div>
      <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white mb-3">
        Something went wrong!
      </h1>
      <p className="text-slate-600 dark:text-slate-400 max-w-md mb-8 text-sm">
        An unexpected error occurred while processing your request. Please try again or return to the homepage.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-4">
        <button
          onClick={() => reset()}
          className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-lg shadow transition"
        >
          Try Again
        </button>
        <Link
          href="/"
          className="px-6 py-2.5 bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 text-sm font-semibold rounded-lg transition"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}
