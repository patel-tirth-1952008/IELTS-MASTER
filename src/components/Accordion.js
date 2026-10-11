'use client';
import { useState } from 'react';

export default function Accordion({ title, children }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-slate-200 dark:border-slate-700 rounded-lg mb-2 overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full text-left px-4 py-3 bg-slate-50 dark:bg-slate-800/50 hover:bg-slate-100 dark:hover:bg-slate-800 font-semibold flex justify-between items-center transition"
      >
        {title}
        <span className="text-slate-400">{open ? '−' : '+'}</span>
      </button>
      {open && <div className="p-4 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 text-sm leading-relaxed">{children}</div>}
    </div>
  );
}
