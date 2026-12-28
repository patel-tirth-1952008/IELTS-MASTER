"use client";
import { useState, useEffect } from "react";
import { Moon, Sun } from "lucide-react";

export default function ThemeToggle({ className = "" }) {
  const [dark, setDark] = useState(false);
  const [mounted, setMounted] = useState(false);

  // Sync with whatever the no-flash script in <head> already applied.
  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
    setMounted(true);
  }, []);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("ielts_theme", next ? "dark" : "light");
    } catch (e) {
      /* storage blocked — theme still applies for this session */
    }
  };

  return (
    <button
      onClick={toggleTheme}
      aria-label={mounted && dark ? "Switch to light mode" : "Switch to dark mode"}
      aria-pressed={mounted ? dark : undefined}
      title="Toggle dark mode"
      className={`inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#EBE3D5] bg-white text-slate-600 transition-colors hover:border-[#D97706] hover:text-[#D97706] ${className}`}
    >
      {mounted && dark ? (
        <Sun className="h-5 w-5 text-amber-400" strokeWidth={1.75} />
      ) : (
        <Moon className="h-5 w-5" strokeWidth={1.75} />
      )}
    </button>
  );
}
