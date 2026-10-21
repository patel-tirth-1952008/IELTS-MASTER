const fs = require('fs');
const path = require('path');

const filePath = fs.existsSync('src/components/SpeakingTest.js')
  ? 'src/components/SpeakingTest.js'
  : 'src/components/SpeakingTest.jsx';

const cleanCode = `"use client";

import { useEffect, useState, useRef, useMemo } from "react";
import { useUser } from "@/components/UserProvider";
import { apiPost } from "@/lib/client/api";
import {
  Mic,
  Square,
  Volume2,
  Loader2,
  Send,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  ChevronLeft,
  ChevronRight,
  Clock,
} from "lucide-react";

// Native Browser Text-To-Speech Helpers
function speakText(text, { onEnd, onError } = {}) {
  if (typeof window === "undefined" || !window.speechSynthesis) {
    onError?.();
    return;
  }
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "en-GB";
  utterance.rate = 0.95;
  if (onEnd) utterance.onend = onEnd;
  if (onError) utterance.onerror = onError;
  window.speechSynthesis.speak(utterance);
}

function stopSpeech() {
  if (typeof window !== "undefined" && window.speechSynthesis) {
    window.speechSynthesis.cancel();
  }
}

// Split prompt text into questions helper
function splitIntoQuestions(promptText, partNum) {
  if (!promptText) return [{ intro: "", question: "" }];
  const lines = promptText
    .split(/\n+/)
    .map((l) => l.trim())
    .filter(Boolean);

  if (partNum === 2) {
    return [{ intro: "Part 2 Cue Card", question: promptText }];
  }

  const items = [];
  let currentIntro = "";

  lines.forEach((line) => {
    if (line.endsWith("?") || line.includes("?")) {
      items.push({ intro: currentIntro, question: line });
      currentIntro = "";
    } else {
      currentIntro = currentIntro ? `${currentIntro} ${line}` : line;
    }
  });

  if (items.length === 0) {
    return [{ intro: "", question: promptText }];
  }
  return items;
}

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
  const [qIdx, setQIdx] = useState(0);
  const [phase, setPhase] = useState("ready"); // ready | listening | answer
  const [texts, setTexts] = useState({});
  const [results, setResults] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [startedAt] = useState(() => Date.now());
  const [recording, setRecording] = useState(false);
  const [supported, setSupported] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  // Timer state for speaking answer
  const [speakingTimeLeft, setSpeakingTimeLeft] = useState(40);
  const [timerActive, setTimerActive] = useState(false);

  const recRef = useRef(null);
  const activeIdxRef = useRef(0);
  const textareaRef = useRef(null);

  const activePart = hasMultipleParts
    ? partsList[activeIdx]
    : { part: 1, prompt: "" };

  const currentPartNum = Number(activePart?.part || activeIdx + 1);
  const timeLimitSeconds = currentPartNum === 1 ? 40 : 90;

  const questionItems = useMemo(
    () => splitIntoQuestions(activePart?.prompt || "", currentPartNum),
    [activePart?.prompt, currentPartNum]
  );

  const totalQ = questionItems.length;
  const safeQIdx = totalQ ? Math.min(qIdx, totalQ - 1) : 0;
  const currentItem = questionItems[safeQIdx] || { intro: "", question: "" };
  const displayQuestion = currentItem.question;
  const answerKey = `${activeIdx}:${safeQIdx}`;

  useEffect(() => {
    activeIdxRef.current = activeIdx;
  }, [activeIdx]);

  // Reset question index + stop audio/timer when switching Part tabs
  useEffect(() => {
    stopSpeech();
    setIsSpeaking(false);
    setQIdx(0);
    setPhase("ready");
    setError("");
    setTimerActive(false);
    setRecording(false);
    try {
      recRef.current?.stop();
    } catch {}
  }, [activeIdx]);

  // Handle countdown timer when answering
  useEffect(() => {
    if (!timerActive) return;

    setSpeakingTimeLeft(timeLimitSeconds);

    const timer = setInterval(() => {
      setSpeakingTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          stopRecordingAndTimer();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [timerActive, timeLimitSeconds]);

  useEffect(() => {
    setMounted(true);
    const SR =
      typeof window !== "undefined" &&
      (window.SpeechRecognition || window.webkitSpeechRecognition);

    const cleanup = () => {
      stopSpeech();
      try {
        recRef.current?.stop();
      } catch {}
    };

    if (!SR) {
      return cleanup;
    }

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
        const key = `${activeIdxRef.current}:${safeQIdx}`;
        const existing = prev[key] || "";
        return { ...prev, [key]: (existing ? existing + " " : "") + final.trim() };
      });
    };

    rec.onend = () => {
      setRecording(false);
    };

    recRef.current = rec;
    return cleanup;
  }, [safeQIdx]);

  const answerKeyRef = useRef(answerKey);
  useEffect(() => {
    answerKeyRef.current = answerKey;
  }, [answerKey]);

  useEffect(() => {
    if (!recRef.current) return;
    recRef.current.onresult = (e) => {
      let final = "";
      for (let i = e.resultIndex; i < e.results.length; i++) {
        if (e.results[i].isFinal) final += e.results[i][0].transcript + " ";
      }
      if (!final) return;
      const key = answerKeyRef.current;
      setTexts((prev) => {
        const existing = prev[key] || "";
        return { ...prev, [key]: (existing ? existing + " " : "") + final.trim() };
      });
    };
  }, [answerKey]);

  if (!mounted) return <div className="skeleton h-96 rounded-2xl" />;

  const currentText = texts[answerKey] || "";
  const currentResult = results[answerKey] || null;
  const partLabel = currentPartNum;

  function stopRecordingAndTimer() {
    setTimerActive(false);
    setRecording(false);
    try {
      recRef.current?.stop();
    } catch {}
  }

  function startAnswering() {
    stopSpeech();
    setIsSpeaking(false);
    setPhase("answer");
    setError("");

    if (timerActive) {
      stopRecordingAndTimer();
    } else {
      setTimerActive(true);
      if (supported && recRef.current) {
        try {
          recRef.current.start();
          setRecording(true);
        } catch {
          setRecording(false);
        }
      }
      setTimeout(() => textareaRef.current?.focus(), 100);
    }
  }

  function goToQuestion(next) {
    stopSpeech();
    setIsSpeaking(false);
    setPhase("ready");
    setError("");
    stopRecordingAndTimer();
    setQIdx(next);
  }

  function playCurrentQuestion() {
    if (typeof window === "undefined" || !window.speechSynthesis) {
      setError("Text-to-speech is not supported in this browser.");
      return;
    }

    stopRecordingAndTimer();

    if (isSpeaking) {
      stopSpeech();
      setIsSpeaking(false);
      setPhase("ready");
      return;
    }

    const chunks = [];
    if (currentItem.intro) chunks.push(currentItem.intro);
    chunks.push(currentItem.question);
    chunks.push("Please answer the question, or press listen again if you need to hear it once more.");

    const full = chunks.filter(Boolean).join(". ");
    setPhase("listening");
    setIsSpeaking(true);
    setError("");

    speakText(full, {
      onEnd: () => {
        setIsSpeaking(false);
        setPhase("answer");
      },
      onError: () => {
        setIsSpeaking(false);
        setPhase("answer");
      },
    });
  }

  async function submit() {
    if (currentText.split(/\s+/).filter(Boolean).length < 5) {
      setError("Please speak or type an answer (at least 5 words).");
      return;
    }

    stopSpeech();
    setIsSpeaking(false);
    stopRecordingAndTimer();

    setSubmitting(true);
    setError("");
    try {
      const data = await apiPost("/api/score/speaking", {
        examId: exam.id,
        part: partLabel,
        questionIndex: safeQIdx + 1,
        transcript: currentText,
        timeTaken: Math.round((Date.now() - startedAt) / 1000),
      });
      setResults((prev) => ({ ...prev, [answerKey]: data }));
      if (data.stats) applyStats(data.stats);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (e) {
      setError(e.message);
    } finally {
      setSubmitting(false);
    }
  }

  const mins = Math.floor(speakingTimeLeft / 60);
  const secs = speakingTimeLeft % 60;
  const timeFormatted = mins > 0 ? `${mins}:${String(secs).padStart(2, "0")}` : `${secs}s`;

  return (
    <div className="space-y-4">
      {/* Part tabs */}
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

      {/* One question at a time */}
      <div className="warm-card p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="badge-blue">Part {partLabel}</span>
            {totalQ > 0 && (
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600">
                {partLabel === 2
                  ? "Cue card"
                  : `Question ${safeQIdx + 1} of ${totalQ}`}
              </span>
            )}
          </div>

          {/* Question navigator */}
          {totalQ > 1 && (
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={safeQIdx <= 0}
                onClick={() => goToQuestion(safeQIdx - 1)}
                className="btn-secondary !px-3 !py-1.5 disabled:opacity-40"
              >
                <ChevronLeft size={16} /> Prev
              </button>
              <button
                type="button"
                disabled={safeQIdx >= totalQ - 1}
                onClick={() => goToQuestion(safeQIdx + 1)}
                className="btn-secondary !px-3 !py-1.5 disabled:opacity-40"
              >
                Next <ChevronRight size={16} />
              </button>
            </div>
          )}
        </div>

        {currentItem.intro ? (
          <p className="mt-4 text-sm font-semibold text-slate-500">{currentItem.intro}</p>
        ) : null}

        <div className="mt-3 whitespace-pre-wrap text-base font-semibold leading-relaxed text-slate-900">
          {displayQuestion || (
            <span className="text-slate-400 italic font-medium">
              No prompt found for this part.
            </span>
          )}
        </div>

        {/* Examiner controls */}
        <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-slate-200 pt-4">
          <button
            type="button"
            onClick={playCurrentQuestion}
            className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-bold transition-colors ${
              isSpeaking
                ? "bg-red-50 text-red-600 ring-1 ring-red-200"
                : "bg-sky-50 text-sky-800 ring-1 ring-sky-200 hover:bg-sky-100"
            }`}
          >
            {isSpeaking ? (
              <>
                <Square size={16} /> Stop
              </>
            ) : (
              <>
                <Volume2 size={16} />
                {phase === "answer" ? "Re-listen to question" : "Listen to question"}
              </>
            )}
          </button>

          {!isSpeaking && (
            <button
              type="button"
              onClick={startAnswering}
              className={`flex items-center gap-2 rounded-full px-5 py-2 text-sm font-bold transition-all ${
                timerActive
                  ? "bg-red-600 text-white hover:bg-red-700 animate-pulse shadow-md"
                  : "bg-amber-500 text-slate-950 hover:bg-amber-400 shadow-sm"
              }`}
            >
              {timerActive ? (
                <>
                  <Square size={16} /> Stop Answering ({timeFormatted})
                </>
              ) : (
                <>
                  <Mic size={16} /> Start Answer ({partLabel === 1 ? "40s" : "1:30"})
                </>
              )}
            </button>
          )}

          {phase === "listening" && isSpeaking && (
            <span className="text-sm font-semibold text-sky-700">Examiner is speaking...</span>
          )}
        </div>
      </div>

      {currentResult ? (
        <div className="space-y-4">
          <div className="warm-card p-6 text-center">
            <p className="text-sm font-bold uppercase tracking-wider text-slate-500">
              Overall band {currentResult.aiUsed ? "• AI examiner" : "• quick estimate"}
            </p>
            <p className="text-5xl font-black tracking-tight text-slate-900">
              {currentResult.overall}
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Fluency & Coherence", currentResult.fluency],
              ["Lexical Resource", currentResult.lexical],
              ["Grammar", currentResult.grammar],
              ["Pronunciation*", currentResult.pronunciation],
            ].map(([label, band]) => (
              <div key={label} className="warm-card p-4 text-center">
                <p className="text-2xl font-black text-slate-900">{band ?? "—"}</p>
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
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setResults((prev) => ({ ...prev, [answerKey]: null }))}
              className="btn-secondary"
            >
              Try this question again
            </button>
            {safeQIdx < totalQ - 1 && (
              <button
                type="button"
                onClick={() => goToQuestion(safeQIdx + 1)}
                className="btn-primary"
              >
                Next question <ChevronRight size={16} />
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="warm-card space-y-3 p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={startAnswering}
                className={`flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-bold transition-colors ${
                  timerActive
                    ? "bg-red-600 text-white"
                    : "btn-primary"
                }`}
              >
                {timerActive ? <Square size={18} /> : <Mic size={18} />}
                {timerActive
                  ? `Stop (${timeFormatted})`
                  : `Record / Answer (${partLabel === 1 ? "40s" : "1:30"})`}
              </button>
              {!supported && (
                <span className="text-xs font-semibold text-amber-700 bg-amber-50 border border-amber-200 px-2.5 py-1 rounded-lg">
                  Mic transcription unavailable — type answer below against clock
                </span>
              )}
            </div>

            <div className="flex items-center gap-1.5 text-xs font-bold text-slate-600 bg-slate-100 px-3 py-1.5 rounded-xl">
              <Clock size={14} className="text-slate-500" /> Time limit: {partLabel === 1 ? "40s" : "1:30"}
            </div>
          </div>

          <textarea
            ref={textareaRef}
            className="warm-input min-h-[180px] leading-relaxed"
            placeholder="Click 'Start Answer' to begin timer. Speak or type your answer here..."
            value={currentText}
            onChange={(e) =>
              setTexts((prev) => ({ ...prev, [answerKey]: e.target.value }))
            }
          />
          <p className="text-xs text-slate-500">
            {currentText.split(/\s+/).filter(Boolean).length} words
            {partLabel === 2
              ? " • aim for 120+ words for a full Part 2 answer."
              : " • a clear 3–5 sentence answer is enough for Part 1 / 3."}
          </p>

          {error && (
            <p className="rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-600">
              {error}
            </p>
          )}

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={submit}
              disabled={submitting}
              className="btn-primary w-full sm:w-auto"
            >
              {submitting ? (
                <Loader2 size={18} className="animate-spin" />
              ) : (
                <Send size={18} strokeWidth={1.75} />
              )}
              {submitting ? "AI is marking..." : "Get AI band score"}
            </button>
            {safeQIdx < totalQ - 1 && (
              <button
                type="button"
                onClick={() => goToQuestion(safeQIdx + 1)}
                className="btn-secondary"
              >
                Skip to next question
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
`;

fs.writeFileSync(filePath, cleanCode, 'utf-8');
console.log('? Successfully fixed SpeakingTest.js and removed missing imports');

fs.unlinkSync('scripts/fix-speaking-tts.cjs');
