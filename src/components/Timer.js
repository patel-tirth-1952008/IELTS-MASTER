"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "@/components/icons";

const two = (n) => String(n).padStart(2, "0");

// Counts against the clock, not by ticks, so a sleeping tab stays accurate.
export default function Timer({ seconds, onExpire, stopped = false, autoStart = false }) {
  const [left, setLeft] = useState(seconds);
  const [running, setRunning] = useState(autoStart);
  const deadline = useRef(0);
  const expire = useRef(onExpire);
  expire.current = onExpire;

  useEffect(() => {
    if (!running || stopped) return;
    deadline.current = Date.now() + left * 1000;
    const id = setInterval(() => {
      const now = Math.max(0, Math.round((deadline.current - Date.now()) / 1000));
      setLeft(now);
      if (now === 0) {
        clearInterval(id);
        setRunning(false);
        expire.current?.();
      }
    }, 500);
    return () => clearInterval(id);
    // `left` is read once, when the clock starts or resumes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running, stopped]);

  const low = left <= 300 && left > 0 && running;
  const label = left === 0 ? "Time is up" : running ? "Pause" : left === seconds ? "Start timer" : "Resume";
  return (
    <div className="flex items-center gap-2">
      <span role="timer" className={`font-bold tabular-nums ${low ? "text-bad" : "text-ink"}`}>
        {two(Math.floor(left / 60))}:{two(left % 60)}
      </span>
      <span className="sr-only" aria-live="polite">{low && left % 60 === 0 ? `${left / 60} minutes left` : ""}</span>
      {left > 0 && !stopped && (
        <button type="button" onClick={() => setRunning((r) => !r)} aria-label={label} className="chip">
          {running ? <Pause size={14} aria-hidden="true" /> : <Play size={14} aria-hidden="true" />} <span className="hidden sm:inline">{label}</span>
        </button>
      )}
    </div>
  );
}
