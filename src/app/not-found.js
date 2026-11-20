import Link from 'next/link';

export const metadata = {
  title: '404 - Page Not Found | IELTS Master',
};

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4 bg-[#FCF9F2]">
      <span className="text-7xl font-extrabold text-[#D97706] mb-2">404</span>
      <h1 className="text-3xl font-extrabold text-slate-900 mb-3">
        Page Not Found
      </h1>
      <p className="text-slate-600 max-w-md mb-8 text-sm">
        Sorry, we could not find the page you are looking for. It might have been moved or updated.
      </p>
      <div className="flex flex-wrap gap-4 justify-center">
        <Link
          href="/practice"
          className="px-6 py-2.5 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-sm rounded-xl shadow transition"
        >
          Choose a Practice Module
        </Link>
        <Link
          href="/"
          className="px-6 py-2.5 bg-white hover:bg-slate-50 text-slate-800 border border-[#EBE3D5] font-bold text-sm rounded-xl transition"
        >
          Return Home
        </Link>
      </div>
    </div>
  );
}