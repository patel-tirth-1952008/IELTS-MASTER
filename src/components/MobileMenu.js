"use client";
import { useState } from "react";
import Link from "next/link";
import { Menu, X, BookOpen, Mic, PenTool, Headphones, Trophy, LayoutDashboard } from "lucide-react";

export default function MobileMenu({ user }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="md:hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle hamburger navigation menu"
        className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-amber-400 transition"
      >
        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      {isOpen && (
        <div className="fixed inset-x-0 top-16 bg-slate-950/95 border-b border-slate-800 p-6 shadow-2xl backdrop-blur-xl z-50 animate-in slide-in-from-top-2">
          <nav className="flex flex-col space-y-4">
            <Link
              href="/practice/reading"
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-3 text-slate-200 hover:text-amber-400 text-base font-medium p-2 rounded-lg hover:bg-slate-900/60"
            >
              <BookOpen className="w-5 h-5 text-amber-400" /> Reading Practice
            </Link>
            <Link
              href="/practice/listening"
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-3 text-slate-200 hover:text-amber-400 text-base font-medium p-2 rounded-lg hover:bg-slate-900/60"
            >
              <Headphones className="w-5 h-5 text-amber-400" /> Listening Practice
            </Link>
            <Link
              href="/practice/writing"
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-3 text-slate-200 hover:text-amber-400 text-base font-medium p-2 rounded-lg hover:bg-slate-900/60"
            >
              <PenTool className="w-5 h-5 text-amber-400" /> Writing Practice
            </Link>
            <Link
              href="/practice/speaking"
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-3 text-slate-200 hover:text-amber-400 text-base font-medium p-2 rounded-lg hover:bg-slate-900/60"
            >
              <Mic className="w-5 h-5 text-amber-400" /> Speaking Practice
            </Link>
            <Link
              href="/leaderboard"
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-3 text-slate-200 hover:text-amber-400 text-base font-medium p-2 rounded-lg hover:bg-slate-900/60"
            >
              <Trophy className="w-5 h-5 text-amber-400" /> Leaderboard
            </Link>
            {user ? (
              <Link
                href="/dashboard"
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-3 text-slate-200 hover:text-amber-400 text-base font-medium p-2 rounded-lg hover:bg-slate-900/60"
              >
                <LayoutDashboard className="w-5 h-5 text-amber-400" /> Dashboard
              </Link>
            ) : (
              <div className="pt-4 border-t border-slate-800 flex flex-col gap-3">
                <Link
                  href="/login"
                  onClick={() => setIsOpen(false)}
                  className="w-full text-center px-4 py-2.5 rounded-xl border border-slate-700 text-slate-200 hover:border-amber-400 font-medium"
                >
                  Sign In
                </Link>
                <Link
                  href="/register"
                  onClick={() => setIsOpen(false)}
                  className="w-full text-center px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold"
                >
                  Get Started Free
                </Link>
              </div>
            )}
          </nav>
        </div>
      )}
    </div>
  );
}
