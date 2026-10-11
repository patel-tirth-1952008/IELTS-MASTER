import Link from 'next/link';

export const metadata = {
  title: '404 - Page Not Found | IELTS Master',
};

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4">
      <span className="text-7xl font-extrabold text-blue-600 dark:text-blue-400 mb-2">404</span>
      <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-3">
        Page Not Found
      </h1>
      <p className="text-slate-600 dark:text-slate-400 max-w-md mb-8 text-sm">
        Sorry, we could not find the page you are looking for. It might have been moved or deleted.
      </p>
      <div className="flex flex-wrap gap-4 justify-center">
        <Link
          href="/dashboard"
          className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm rounded-lg shadow transition"
        >
          Go to Dashboard
        </Link>
        <Link
          href="/"
          className="px-6 py-2.5 bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-semibold text-sm rounded-lg transition"
        >
          Return Home
        </Link>
      </div>
    </div>
  );
}
