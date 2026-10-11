const fs = require('fs');
const path = require('path');

function write(p, content) {
  const dir = path.dirname(p);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(p, content, 'utf8');
  console.log(' ✅ Written: ' + p);
}

// 1. BackToTop component
write('src/components/BackToTop.js', `"use client";
import { useState, useEffect } from "react";
import { ArrowUp } from "lucide-react";

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 300);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Back to top"
      className="fixed bottom-6 right-6 z-50 p-3 rounded-full bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold shadow-lg shadow-amber-500/20 transition-all transform hover:scale-110 active:scale-95 border border-amber-300"
    >
      <ArrowUp className="w-5 h-5" />
    </button>
  );
}
`);

// 2. Toast system
write('src/components/Toast.js', `"use client";
import { createContext, useContext, useState, useCallback } from "react";
import { CheckCircle2, AlertCircle, Info, X } from "lucide-react";

const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const showToast = useCallback((message, type = "info", duration = 4000) => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, duration);
  }, []);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div className="fixed top-5 right-5 z-[100] flex flex-col gap-2 max-w-sm w-full pointer-events-none px-4">
        {toasts.map((t) => (
          <div
            key={t.id}
            className={\`pointer-events-auto flex items-center justify-between gap-3 p-4 rounded-xl border shadow-xl backdrop-blur-md transition-all animate-in slide-in-from-top-2 \${
              t.type === "success"
                ? "bg-emerald-950/90 border-emerald-500/50 text-emerald-200"
                : t.type === "error"
                ? "bg-rose-950/90 border-rose-500/50 text-rose-200"
                : "bg-slate-900/90 border-slate-700 text-slate-200"
            }\`}
          >
            <div className="flex items-center gap-2.5 text-sm font-medium">
              {t.type === "success" && <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />}
              {t.type === "error" && <AlertCircle className="w-5 h-5 text-rose-400 shrink-0" />}
              {t.type === "info" && <Info className="w-5 h-5 text-amber-400 shrink-0" />}
              <span>{t.message}</span>
            </div>
            <button
              onClick={() => removeToast(t.id)}
              className="text-slate-400 hover:text-white p-1 shrink-0 rounded-lg"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    return { showToast: () => {} };
  }
  return context;
}
`);

// 3. PasswordInput with Eye Toggle
write('src/components/PasswordInput.js', `"use client";
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

export default function PasswordInput({ id, value, onChange, placeholder = "Enter password", required = false, className = "" }) {
  const [show, setShow] = useState(false);

  return (
    <div className="relative w-full">
      <input
        id={id}
        type={show ? "text" : "password"}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        className={\`w-full px-4 py-2.5 pr-11 bg-slate-900 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400 transition \${className}\`}
      />
      <button
        type="button"
        onClick={() => setShow(!show)}
        className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-amber-400 transition"
        aria-label={show ? "Hide password" : "Show password"}
      >
        {show ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
      </button>
    </div>
  );
}
`);

// 4. EmptyState component
write('src/components/EmptyState.js', `import Link from "next/link";
import { Inbox } from "lucide-react";

export default function EmptyState({
  title = "No data found",
  description = "There are no records matching your request right now.",
  actionHref,
  actionText
}) {
  return (
    <div className="flex flex-col items-center justify-center p-12 text-center bg-slate-900/40 rounded-2xl border border-slate-800 my-6">
      <div className="p-4 bg-slate-800/60 rounded-full text-slate-400 mb-4">
        <Inbox className="w-8 h-8 text-amber-400" />
      </div>
      <h3 className="type-h3 text-white mb-2">{title}</h3>
      <p className="type-body text-slate-400 max-w-md mb-6">{description}</p>
      {actionHref && actionText && (
        <Link
          href={actionHref}
          className="px-5 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold rounded-xl transition"
        >
          {actionText}
        </Link>
      )}
    </div>
  );
}
`);

// 5. Update layout.js to mount global ToastProvider & BackToTop
const layoutPath = 'src/app/layout.js';
if (fs.existsSync(layoutPath)) {
  let layoutCode = fs.readFileSync(layoutPath, 'utf8');

  if (!layoutCode.includes('ToastProvider')) {
    layoutCode = layoutCode.replace(
      'import { UserProvider } from "@/context/UserContext";',
      'import { UserProvider } from "@/context/UserContext";\nimport { ToastProvider } from "@/components/Toast";\nimport BackToTop from "@/components/BackToTop";'
    );

    layoutCode = layoutCode.replace(
      '<UserProvider>',
      '<UserProvider>\n        <ToastProvider>'
    );

    layoutCode = layoutCode.replace(
      '</UserProvider>',
      '          <BackToTop />\n        </ToastProvider>\n      </UserProvider>'
    );

    fs.writeFileSync(layoutPath, layoutCode, 'utf8');
    console.log(' ✅ Updated: src/app/layout.js with ToastProvider and BackToTop');
  }
}

console.log('\n✅ Batch 3 UI/UX Polish Components Complete!\n');
