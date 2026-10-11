'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function CookieBanner() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('cookie-consent');
    if (!consent) setShow(true);
  }, []);

  if (!show) return null;

  const accept = () => {
    localStorage.setItem('cookie-consent', 'true');
    setShow(false);
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-slate-900 text-slate-200 p-4 shadow-2xl z-50 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm border-t border-slate-700">
      <p>
        We use cookies to improve your experience and analyze site traffic. By continuing, you agree to our{' '}
        <Link href="/cookies" className="text-blue-400 hover:underline">Cookie Policy</Link>.
      </p>
      <div className="flex gap-3 whitespace-nowrap">
        <button onClick={accept} className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md font-semibold transition">
          Accept All
        </button>
      </div>
    </div>
  );
}
