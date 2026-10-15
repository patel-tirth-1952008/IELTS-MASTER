'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { X } from 'lucide-react';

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

  const close = () => {
    setShow(false);
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-slate-900 text-slate-200 p-4 shadow-2xl z-50 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm border-t border-slate-700">
      <p className="flex-1 pr-2">
        We use cookies to improve your experience and analyze site traffic. By continuing, you agree to our{' '}
        <Link href="/cookies" className="text-blue-400 hover:underline font-semibold">Cookie Policy</Link>.
      </p>
      <div className="flex items-center gap-3 whitespace-nowrap">
        <button 
          onClick={accept} 
          className="px-5 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-lg transition-colors shadow-sm"
        >
          Accept All
        </button>
        <button 
          onClick={close} 
          aria-label="Close Cookie Banner"
          className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
        >
          <X size={20} />
        </button>
      </div>
    </div>
  );
}
