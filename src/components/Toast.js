"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { Cross } from "@/components/icons";

const ToastContext = createContext({ showToast: () => {} });
export const useToast = () => useContext(ToastContext);

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const remove = useCallback((id) => setToasts((all) => all.filter((t) => t.id !== id)), []);
  const showToast = useCallback((message, type = "info") => {
    const id = Math.random();
    setToasts((all) => [...all.slice(-2), { id, message, type }]);
    setTimeout(() => remove(id), type === "error" ? 8000 : 4500);
  }, [remove]);
  const value = useMemo(() => ({ showToast }), [showToast]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div role="status" aria-live="polite" className="pointer-events-none fixed inset-x-4 bottom-4 z-[60] flex flex-col items-center gap-2">
        {toasts.map((t) => (
          <div key={t.id} className={`pointer-events-auto flex max-w-md items-start gap-3 rounded-lg px-4 py-3 text-sm font-medium text-white ${t.type === "error" ? "bg-red-700" : "bg-slate-900"}`}>
            <span>{t.message}</span>
            <button type="button" onClick={() => remove(t.id)} aria-label="Dismiss" className="-m-1 rounded p-1 hover:bg-white/20"><Cross size={16} /></button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}
