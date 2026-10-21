"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useUser } from "@/components/UserProvider";
import { apiPost, apiGet, apiDelete } from "@/lib/client/api";
import { Loader2, Send, Mic, Square, CheckCircle2, AlertCircle, Sparkles, Volume2, ChevronLeft, ChevronRight, Trash2 } from "lucide-react";

/** Split a part prompt into one-at-a-time examiner questions. Part 2 = whole cue card. */
function splitIntoQuestions(prompt, part) {
  const text = (prompt || "").trim();
  if (!text) return [];
  if (part === 2) return [{ intro: "", question: text }];

  const lines = text.split(/\n+/).map((l) => l.trim()).filter(Boolean);
  const introLines = [];
  const questions = [];

  for (const line of lines) {
    const m = line.match(/^\d+[\.\)]\s*(.+)$/);
    if (m) questions.push(m[1].trim());
    else if (questions.length === 0) introLines.push(line);
  }

  if (questions.length === 0) return [{ intro: "", question: text }];

  const intro = introLines.join(" ").trim();
  return questions.map((q, i) => ({
    intro: i === 0 ? intro : "",
    question: q,
  }));
}

function speakText(text, { onEnd, onError } = {}) {
  if (typeof window === "undefined" || !window.speechSynthesis) {
    onError?.();
    return null;
  }
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "en-GB";
  u.rate = 0.92;
  u.onend = () => onEnd?.();
  u.onerror = () => onError?.();
  window.speechSynthesis.speak(u);
  return u;
}

function stopSpeech() {
  if (typeof window !== "undefined" && window.speechSynthesis) {
    window.speechSynthesis.cancel();
  }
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
  const [speakingTimeLeft, setSpeakingTimeLeft] = useState(40);
  const [supported, setSupported] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const recRef = useRef(null);
  const activeIdxRef = useRef(0);

  const activePart = hasMultipleParts
    ? partsList[activeIdx]
    : { part: 1, prompt: "" };

  const questionItems = useMemo(
    () => splitIntoQuestions(activePart?.prompt || "", activePart?.part || activeIdx + 1),
    [activePart?.prompt, activePart?.part, activeIdx]
  );

  const totalQ = questionItems.length;
  const safeQIdx = totalQ ? Math.min(qIdx, totalQ - 1) : 0;
  const currentItem = questionItems[safeQIdx] || { intro: "", question: "" };
  const displayQuestion = currentItem.question;
  const answerKey = `${activeIdx}:${safeQIdx}`;

  useEffect(() => {
    activeIdxRef.current = activeIdx;
  }, [activeIdx]);

  // Reset question index + stop audio when switching Part tabs
  useEffect(() => {
    stopSpeech();
    setIsSpeaking(false);
    setQIdx(0);
    setPhase("ready");
    setError("");
    try {
      recRef.current?.stop();
    } catch {
      /* noop */
    }
    setRecording(false);
  }, [activeIdx]);

  useEffect(() => {
    setMounted(true);
    const SR =
      typeof window !== "undefined" &&
      (window.SpeechRecognition || window.webkitSpeechRecognition);

    const cleanup = () => {
      stopSpeech();
      try {
        recRef.current?.stop();
      } catch {
        /* noop */
      }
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
        // Use ref-free append for active part; key rebuilt on render � store by composite in toggle
        const existing = prev[key] || "";
        return { ...prev, [key]: (existing ? existing + " " : "") + final.trim() };
      });
    };
    rec.onend = () => setRecording(false);
    recRef.current = rec;
    return cleanup;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  
  // Mic-synced timer effect: 40s for Part 1, 90s (1m30s) for Part 2 & Part 3
  useEffect(() => {
    if (!recording) return;
    const limit = (activePart?.part || activeIdx + 1) === 1 ? 40 : 90;
    setSpeakingTimeLeft(limit);

    const timer = setInterval(() => {
      setSpeakingTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          try { recRef.current?.stop(); } catch {}
          setRecording(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [recording, activePart, activeIdx]);

  // Keep speech-recognition append target correct when question changes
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
  const partLabel = activePart?.part || activeIdx + 1;

  function goToQuestion(next) {
    stopSpeech();
    setIsSpeaking(false);
    setPhase("ready");
    setError("");
    try {
      recRef.current?.stop();
    } catch {
      /* noop */
    }
    setRecording(false);
    setQIdx(next);
  }

  function playCurrentQuestion() {
    if (typeof window === "undefined" || !window.speechSynthesis) {
      setError("Text-to-speech is not supported in this browser.");
      return;
    }

    // Stop mic so examiner voice is not transcribed
    try {
      recRef.current?.stop();
    } catch {
      /* noop */
    }
    setRecording(false);

    if (isSpeaking) {
      stopSpeech();
      setIsSpeaking(false);
      setPhase("ready");
      return;
    }

    const chunks = [];
    if (currentItem.intro) chunks.push(currentItem.intro);
    chunks.push(currentItem.question);
    // After the question, examiner cue
    chunks.push("Please answer the question, or press listen again if you need to hear it once more.");

    const full = chunks.filter(Boolean).join(". ");
    setPhase("listening");
    setIsSpeaking(true);
    setError("");

    speakText(full, {
      onEnd: () => {
        setIsSpeaking(false);
        setPhase("answer"); // ready for answer / re-listen
      },
      onError: () => {
        setIsSpeaking(false);
        setPhase("answer");
      },
    });
  }

  function toggleRecording() {
    stopSpeech();
    setIsSpeaking(false);
    setPhase("answer");

    if (!recRef.current) return;
    try {
      if (recording) {
        recRef.current.stop();
        setRecording(false);
      } else {
        recRef.current.start();
        setRecording(true);
      }
    } catch {
      setRecording(false);
    }
  }

  async function submit() {
    if (currentText.split(/\s+/).filter(Boolean).length < 8) {
      setError("Please speak or type at least a short answer for this question.");
      return;
    }

    stopSpeech();
    setIsSpeaking(false);
    try {
      recRef.current?.stop();
    } catch {
      /* noop */
    }
    setRecording(false);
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
              No prompt found for this part. Check exam.parts data.
            </span>
          )}
        </div>

        {/* Examiner controls: listen one question ? answer or re-listen */}
        <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-slate-200 pt-4">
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
            ) : phase === "answer" || phase === "ready" ? (
              <>
                <Volume2 size={16} />
                {phase === "answer" ? "Re-listen to question" : "Listen to question"}
              </>
            ) : (
              <>
                <Volume2 size={16} /> Listen to question
              </>
            )}
          </button>

          {(phase === "answer" || phase === "ready") && !isSpeaking && (
            <button
              type="button"
              onClick={() => {
                setPhase("answer");
                if (supported && !recording) toggleRecording();
              }}
              className="btn-primary !rounded-full !px-4 !py-2 text-sm"
            >
              <Mic size={16} strokeWidth={1.75} />
              Answer this question
            </button>
          )}

          {phase === "listening" && isSpeaking && (
            <span className="text-sm font-semibold text-sky-700">Examiner is speaking�</span>
          )}

          {phase === "answer" && !isSpeaking && (
            <span className="text-sm font-medium text-slate-500">
              Your turn � record/type your answer, or re-listen.
            </span>
          )}
        </div>
      </div>

      {currentResult ? (
        <div className="space-y-4">
          <div className="warm-card p-6 text-center">
            <p className="text-sm font-bold uppercase tracking-wider text-slate-500">
              Overall band {currentResult.aiUsed ? "� AI examiner" : "� quick estimate"}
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
                <p className="text-2xl font-black text-slate-900">{band ?? "�"}</p>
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
          <div className="flex flex-wrap items-center gap-3">
            {supported ? (
              <button
                type="button"
                onClick={toggleRecording}
                className={
                  recording
                    ? "btn-secondary !border-red-300 !text-red-600"
                    : "btn-primary"
                }
              >
                {recording ? (
                  <Square size={18} strokeWidth={1.75} />
                ) : (
                  <Mic size={18} strokeWidth={1.75} />
                )}
                {recording ? "Stop recording" : "Record answer"}
              </button>
            ) : (
              <span className="badge-yellow">
                Mic transcription not supported here � please type below
              </span>
            )}
            {recording && (
              <span className="flex items-center gap-2 rounded-xl bg-red-50 border border-red-200 px-3 py-1 text-sm font-bold text-red-600 animate-pulse">
                <span className="h-2.5 w-2.5 rounded-full bg-red-600" />
                Listening... {Math.floor(speakingTimeLeft / 60)}:${String(speakingTimeLeft % 60).padStart(2, "0")} remaining
              </span>
            )}
            {!recording && (
              <span className="text-xs font-semibold text-slate-500 bg-slate-100 px-2.5 py-1 rounded-lg">
                ?? Time limit: {(activePart?.part || activeIdx + 1) === 1 ? "40 sec" : "1 min 30 sec"}
              </span>
            )}
          </div>
          <textarea
            className="warm-input min-h-[180px] leading-relaxed"
            placeholder="Your answer for this question will appear here as you speak � or type it directly�"
            value={currentText}
            onChange={(e) =>
              setTexts((prev) => ({ ...prev, [answerKey]: e.target.value }))
            }
          />
          <p className="text-xs text-slate-500">
            {currentText.split(/\s+/).filter(Boolean).length} words
            {partLabel === 2
              ? " � aim for 120+ for a full Part 2 answer."
              : " � a clear 3�5 sentence answer is enough for Part 1 / 3."}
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
              {submitting ? "AI is marking�" : "Get AI band score"}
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
