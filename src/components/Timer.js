"use client";

import { useEffect, useState } from "react";
import { Timer as TimerIcon, Play, Pause } from "lucide-react";

export default function Timer({ seconds, onExpire, isActive = true, autoStart = false }) {
  const [left, setLeft] = useState(seconds);
  const [mounted, setMounted] = useState(false);
  const [running, setRunning] = useState(autoStart);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    setLeft(seconds);
  }, [seconds]);

  useEffect(() => {
    if (!mounted || left <= 0 || !isActive || !running) return;
    const id = setInterval(() => {
      setLeft((v) => {
        if (v <= 1) {
          clearInterval(id);
          onExpire?.();
          return 0;
        }
        return v - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [mounted, onExpire, left, isActive, running]);

  if (!mounted) {
    return <div className="skeleton h-10 w-36 rounded-xl" />;
  }

  const m = Math.floor(left / 60);
  const s = left % 60;
  const urgent = left < 300 && running;

  return (
    <div className="flex items-center gap-2">
      <div
        className={`flex items-center gap-2 rounded-xl border px-3 py-1.5 font-mono text-base sm:text-lg font-bold transition-all ${
          urgent
            ? "border-red-200 bg-red-50 text-red-600 animate-pulse"
            : running
            ? "border-amber-200 bg-amber-50/50 text-slate-800"
            : "border-slate-200 bg-slate-50 text-slate-500 border-dashed"
        }`}
        role="timer"
      >
        <TimerIcon
          size={18}
          strokeWidth={1.75}
          className={running && isActive && left > 0 ? "animate-spin text-amber-600" : "text-slate-400"}
          style={{ animationDuration: "4s" }}
        />
        <span>
          {String(m).padStart(2, "0")}:{String(s).padStart(2, "0")}
        </span>
      </div>

      <button
        type="button"
        onClick={() => setRunning((prev) => !prev)}
        className={`flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold transition-all shadow-sm ${
          running
            ? "border-amber-300 bg-amber-100 text-amber-900 hover:bg-amber-200"
            : "border-emerald-500 bg-emerald-600 text-white hover:bg-emerald-700"
        }`}
        title={running ? "Pause Timer" : "Start Timer"}
      >
        {running ? (
          <>
            <Pause size={14} fill="currentColor" /> Pause
          </>
        ) : (
          <>
            <Play size={14} fill="currentColor" /> {left === seconds ? "Start Timer" : "Resume"}
          </>
        )}
      </button>
    </div>
  );
}
