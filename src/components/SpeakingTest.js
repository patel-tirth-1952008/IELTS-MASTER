"use client";

import { useEffect, useRef, useState } from "react";
import { useUser } from "@/components/UserProvider";
import { apiPost } from "@/lib/client/api";
import { Loader2, Send, Mic, Square, CheckCircle2, AlertCircle, Sparkles, Volume2 } from "lucide-react";

export default function SpeakingTest({ exam }) {
  const { applyStats } = useUser();
  const [mounted, setMounted] = useState(false);

  const partsList = Array.isArray(exam?.parts)
    ? exam.parts
    : Array.isArray(exam?.questions) && typeof exam.questions[0] === "object"
      ? exam.questions
      : Array.isArray(exam?.cueCards)
        ? exam.cueCards.map((c, i) => ({
            id: `cue-${i}`,
            part: i + 1,
            prompt: typeof c === "string" ? c : c?.prompt || "",
          }))
        : [];

  const hasMultipleParts = partsList.length > 0;

  const [activeIdx, setActiveIdx] = useState(0);
  const [texts, setTexts] = useState({});
  const [results, setResults] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [startedAt] = useState(() => Date.now());
  const [recording, setRecording] = useState(false);
  const [supported, setSupported] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const recRef = useRef(null);
  const activeIdxRef = useRef(0);

  useEffect(() => {
    activeIdxRef.current = activeIdx;
    // Stop audio when switching tabs
    if (typeof window !== "undefined" && window.speechSynthesis) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  }, [activeIdx]);

  useEffect(() => {
    setMounted(true);
    const SR = typeof window !== "undefined" && (window.SpeechRecognition || window.webkitSpeechRecognition);
    
    // Cleanup audio on unmount
    const cleanupAudio = () => {
      if (typeof window !== "undefined" && window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
    };

    if (!SR) return cleanupAudio;
    setSupported(true);
    const rec = new SR();
    rec.continuous = true;
    rec.interimResults = true;
    rec.lang = "en-GB";
    rec.onresult = (e) => {
      let final = "";
      for (let i = e.resultIndex; i < e.results.length; i++) {
        if (e.results[i].isFinal) final += e.results[i][0].transcript + " ";
      }
      if (!final) return;
      setTexts((prev) => {
        const idx = activeIdxRef.current;
        const existing = prev[idx] || "";
        return { ...prev, [idx]: (existing ? existing + " " : "") + final.trim() };
      });
    };
    rec.onend = () => setRecording(false);
    recRef.current = rec;
    
    return () => {
      cleanupAudio();
      try {
        recRef.current?.stop();
      } catch {
        /* noop */
      }
    };
  }, []);

  if (!mounted) return <div className="skeleton h-96 rounded-2xl" />;

  const activeQuestion = hasMultipleParts
    ? partsList[activeIdx]
    : { part: 1, prompt: "" };

  const currentText = texts[activeIdx] || "";
  const currentResult = results[activeIdx] || null;

  function playAudio() {
    if (typeof window === "undefined" || !window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    
    if (isSpeaking) {
      setIsSpeaking(false);
      return;
    }

    const utterance = new SpeechSynthesisUtterance(activeQuestion.prompt);
    utterance.lang = "en-GB";
    utterance.rate = 0.95; // Slightly slower for clarity
    
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    
    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  }

  function toggleRecording() {
    // Stop the text-to-speech if it's currently talking
    if (typeof window !== "undefined" && window.speechSynthesis) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }

    if (!recRef.current) return;
    try {
      if (recording) recRef.current.stop();
      else {
        recRef.current.start();
        setRecording(true);
      }
    } catch {
      setRecording(false);
    }
  }

  async function submit() {
    if (currentText.split(/\s+/).filter(Boolean).length < 10) {
      setError("Please speak or type at least a few sentences.");
      return;
    }
    
    if (typeof window !== "undefined" && window.speechSynthesis) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }

    try {
      recRef.current?.stop();
    } catch {
      /* noop */
    }
    setSubmitting(true);
    setError("");
    try {
      const data = await apiPost("/api/score/speaking", {
        examId: exam.id,
        part: activeQuestion.part || activeIdx + 1,
        transcript: currentText,
        timeTaken: Math.round((Date.now() - startedAt) / 1000),
      });
      setResults((prev) => ({ ...prev, [activeIdx]: data }));
      if (data.stats) applyStats(data.stats);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (e) {
      setError(e.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="space-y-4">
      {/* Tabs */}
      {hasMultipleParts && (
        <div className="mb-4 flex flex-wrap gap-2 border-b border-slate-200 pb-4">
          {partsList.map((q, i) => (
            <button
              key={q.id || i}
              type="button"
              onClick={() => {
                setError("");
                setActiveIdx(i);
              }}
              className={`rounded-lg px-4 py-2 text-sm font-bold transition-colors ${
                activeIdx === i
                  ? "bg-slate-900 text-white"
                  : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-100"
              }`}
            >
              Part {q.part || i + 1}
            </button>
          ))}
        </div>
      )}

      {/* Prompt card */}
      <div className="warm-card p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <span className="badge-blue">
            {hasMultipleParts ? `Part ${activeQuestion.part || activeIdx + 1}` : "Cue card"}
          </span>
          <button 
            onClick={playAudio} 
            className="flex items-center gap-2 rounded-full bg-slate-100 px-4 py-1.5 text-sm font-bold text-slate-700 hover:bg-slate-200 transition-colors"
          >
            {isSpeaking ? (
              <><Square size={16} className="text-red-500" /> Stop listening</>
            ) : (
              <><Volume2 size={16} className="text-[#0284C7]" /> Listen to question</>
            )}
          </button>
        </div>
        
        <div className="mt-4 whitespace-pre-wrap text-sm font-medium leading-relaxed text-slate-800">
          {activeQuestion.prompt || (
            <span className="text-slate-400 italic">No prompt found for this part. Check exam.parts data.</span>
          )}
        </div>
      </div>

      {currentResult ? (
        <div className="space-y-4">
          <div className="warm-card p-6 text-center">
            <p className="text-sm font-bold uppercase tracking-wider text-slate-500">
              Overall band {currentResult.aiUsed ? "Â· AI examiner" : "Â· quick estimate"}
            </p>
            <p className="text-5xl font-black tracking-tight text-slate-900">{currentResult.overall}</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Fluency & Coherence", currentResult.fluency],
              ["Lexical Resource", currentResult.lexical],
              ["Grammar", currentResult.grammar],
              ["Pronunciation*", currentResult.pronunciation],
            ].map(([label, band]) => (
              <div key={label} className="warm-card p-4 text-center">
                <p className="text-2xl font-black text-slate-900">{band ?? "â€”"}</p>
                <p className="text-xs font-semibold text-slate-600">{label}</p>
              </div>
            ))}
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="warm-card p-5">
              <h3 className="flex items-center gap-2 font-bold text-slate-900">
                <CheckCircle2 size={18} className="text-emerald-500" /> Strengths
              </h3>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-600">
                {(currentResult.strengths ?? []).map((s, i) => (
                  <li key={i}>{s}</li>
                ))}
              </ul>
            </div>
            <div className="warm-card p-5">
              <h3 className="flex items-center gap-2 font-bold text-slate-900">
                <AlertCircle size={18} className="text-[#D97706]" /> To improve
              </h3>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-600">
                {(currentResult.improvements ?? []).map((s, i) => (
                  <li key={i}>{s}</li>
                ))}
              </ul>
            </div>
          </div>
          {currentResult.sampleAnswer && (
            <div className="warm-card p-5">
              <h3 className="flex items-center gap-2 font-bold text-slate-900">
                <Sparkles size={18} className="text-[#0284C7]" /> Band-8 model answer
              </h3>
              <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-slate-600">
                {currentResult.sampleAnswer}
              </p>
            </div>
          )}
          <button
            type="button"
            onClick={() => setResults((prev) => ({ ...prev, [activeIdx]: null }))}
            className="btn-secondary"
          >
            Try this part again
          </button>
        </div>
      ) : (
        <div className="warm-card space-y-3 p-6">
          <div className="flex flex-wrap items-center gap-3">
            {supported ? (
              <button
                type="button"
                onClick={toggleRecording}
                className={recording ? "btn-secondary !border-red-300 !text-red-600" : "btn-primary"}
              >
                {recording ? <Square size={18} strokeWidth={1.75} /> : <Mic size={18} strokeWidth={1.75} />}
                {recording ? "Stop recording" : "Record answer"}
              </button>
            ) : (
              <span className="badge-yellow">Mic transcription not supported here â€” please type below</span>
            )}
            {recording && (
              <span className="flex items-center gap-2 text-sm font-semibold text-red-500">
                <span className="h-2 w-2 animate-pulse rounded-full bg-red-500" /> Listeningâ€¦
              </span>
            )}
          </div>
          <textarea
            className="warm-input min-h-[220px] leading-relaxed"
            placeholder="Your answer will appear here as you speak â€” or type it directlyâ€¦"
            value={currentText}
            onChange={(e) => setTexts((prev) => ({ ...prev, [activeIdx]: e.target.value }))}
          />
          <p className="text-xs text-slate-500">
            {currentText.split(/\s+/).filter(Boolean).length} words Â· aim for 120+ for a full Part-2 style answer.
          </p>
          {error && (
            <p className="rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-600">{error}</p>
          )}
          <button type="button" onClick={submit} disabled={submitting} className="btn-primary w-full sm:w-auto">
            {submitting ? <Loader2 size={18} className="animate-spin" /> : <Send size={18} strokeWidth={1.75} />}
            {submitting ? "AI is markingâ€¦" : "Get AI band score"}
          </button>
        </div>
      )}
    </div>
  );
}
