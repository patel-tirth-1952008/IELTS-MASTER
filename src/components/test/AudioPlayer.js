"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Pause, Play, Restart } from "@/components/icons";

const SPEEDS = [0.8, 1, 1.2];
const canSpeak = () => typeof window !== "undefined" && "speechSynthesis" in window;

/** Reads a section aloud with the browser's own voice, one sentence at a time. */
export default function AudioPlayer({ transcript, label, onUnsupported }) {
  const sentences = useMemo(
    () => (transcript ?? "").split(/(?<=[.?!])\s+/).map((s) => s.trim()).filter(Boolean),
    [transcript]
  );
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [rate, setRate] = useState(1);
  const [voices, setVoices] = useState([]);
  const [voiceName, setVoiceName] = useState("");
  const [problem, setProblem] = useState("");
  // Speech callbacks fire late; a run number makes stale ones harmless.
  const run = useRef(0);
  const settings = useRef({});
  settings.current = { rate, voice: voices.find((v) => v.name === voiceName) };

  const stop = useCallback(() => {
    run.current += 1;
    if (canSpeak()) window.speechSynthesis.cancel();
    setPlaying(false);
  }, []);

  useEffect(() => {
    if (!canSpeak()) {
      setProblem("This browser cannot read text aloud. Try Chrome, Edge or Safari, or read the transcript instead.");
      onUnsupported?.();
      return;
    }
    const load = () => {
      const english = window.speechSynthesis.getVoices().filter((v) => /^en[-_]/i.test(v.lang));
      setVoices(english);
      setVoiceName((name) => name || (english.find((v) => /en[-_]GB/i.test(v.lang)) ?? english[0])?.name || "");
    };
    load();
    window.speechSynthesis.addEventListener?.("voiceschanged", load);
    return () => {
      window.speechSynthesis.removeEventListener?.("voiceschanged", load);
      run.current += 1;
      window.speechSynthesis.cancel();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    stop();
    setIndex(0);
  }, [transcript, stop]);

  const speakFrom = useCallback((start) => {
    window.speechSynthesis.cancel();
    const mine = (run.current += 1);
    setPlaying(true);
    setProblem("");
    const next = (i) => {
      if (mine !== run.current) return;
      if (i >= sentences.length) {
        setPlaying(false);
        setIndex(0);
        return;
      }
      setIndex(i);
      const u = new SpeechSynthesisUtterance(sentences[i]);
      u.lang = settings.current.voice?.lang ?? "en-GB";
      u.rate = settings.current.rate;
      if (settings.current.voice) u.voice = settings.current.voice;
      u.onend = () => next(i + 1);
      u.onerror = (e) => {
        if (mine !== run.current || e.error === "interrupted" || e.error === "canceled") return;
        setPlaying(false);
        setProblem("Your browser could not play this voice. Choose another voice, or read the transcript instead.");
        onUnsupported?.();
      };
      window.speechSynthesis.speak(u);
    };
    next(start);
  }, [sentences, onUnsupported]);

  const toggle = useCallback(() => {
    if (!canSpeak()) return;
    if (playing) stop();
    else speakFrom(index);
  }, [playing, stop, speakFrom, index]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.altKey && e.code === "KeyP") {
        e.preventDefault();
        toggle();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [toggle]);

  const progress = sentences.length ? Math.round(((playing || index ? index + 1 : 0) / sentences.length) * 100) : 0;
  return (
    <section aria-label="Audio" className="warm-card p-4 sm:p-5">
      <div className="flex items-center gap-4">
        <button type="button" onClick={toggle} className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-amber-500 text-slate-950 hover:bg-amber-600" aria-label={playing ? "Pause audio" : "Play audio"}>
          {playing ? <Pause size={22} aria-hidden="true" /> : <Play size={22} className="ml-0.5" aria-hidden="true" />}
        </button>
        <div className="min-w-0 flex-1">
          <p className="truncate font-bold text-ink">{label}</p>
          <div className="mt-2 h-1.5 rounded-full bg-tint" role="progressbar" aria-label="Audio progress" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100}>
            <div className="h-full rounded-full bg-amber-600 transition-[width]" style={{ width: `${progress}%` }} />
          </div>
        </div>
        <button type="button" onClick={() => { stop(); setIndex(0); }} className="chip"><Restart size={14} aria-hidden="true" /> Restart</button>
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <div role="group" aria-label="Speed" className="flex gap-1">
          {SPEEDS.map((s) => (
            <button key={s} type="button" aria-pressed={rate === s} onClick={() => setRate(s)} className={`chip ${rate === s ? "chip-on" : ""}`}>{s}x</button>
          ))}
        </div>
        {voices.length > 1 && (
          <label className="flex min-w-0 items-center gap-2 text-sm text-body">
            Voice
            <select className="warm-input !w-auto max-w-[190px] !py-1.5 text-sm" value={voiceName} onChange={(e) => setVoiceName(e.target.value)}>
              {voices.map((v) => <option key={v.name} value={v.name}>{v.name.replace(/^(Microsoft|Google) /, "")} ({v.lang})</option>)}
            </select>
          </label>
        )}
        <p className="text-sm text-muted">Read by your browser&apos;s voice.</p>
      </div>
      {problem && <p role="alert" className="notice-error mt-3">{problem}</p>}
    </section>
  );
}
