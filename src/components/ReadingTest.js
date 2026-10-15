"use client";

import { useEffect, useMemo, useState } from "react";
import Timer from "./Timer";
import { useUser } from "@/components/UserProvider";
import { apiPost, apiGet, apiDelete } from "@/lib/client/api";
import { CheckCircle2, XCircle, Loader2, Send, Trash2 } from "lucide-react";

export default function ReadingTest({ exam }) {
  const { applyStats } = useUser();
  const [mounted, setMounted] = useState(false);
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);
  const [pastSub, setPastSub] = useState(null);
  const [loadingPast, setLoadingPast] = useState(true);

  useEffect(() => {
    if (!exam?.id) return;
    apiGet(`/api/submissions?examId=${exam.id}`)
      .then((res) => {
        if (res?.submission) {
          setPastSub(res.submission);
          const detail = res.submission.answers?.detail || [];
          const pastAnswers = {};
          detail.forEach((d) => {
            if (d.userAnswer && d.userAnswer !== '�') {
              if (d.id) pastAnswers[d.id] = d.userAnswer;
              if (d.qId) pastAnswers[d.qId] = d.userAnswer;
              if (d.questionId) pastAnswers[d.questionId] = d.userAnswer;
            }
          });
          setAnswers(pastAnswers);
        }
        setLoadingPast(false);
      })
      .catch(() => setLoadingPast(false));
  }, [exam?.id]);

  const eraseData = async () => {
    if (!confirm("Are you sure you want to erase your previous score and retake this test?")) return;
    setSubmitting(true);
    try {
      const res = await apiDelete(`/api/submissions?examId=${exam.id}`);
      if (res.stats && applyStats) applyStats(res.stats);
      setPastSub(null);
      setResult(null);
      if (typeof setAnswers === "function") setAnswers({});
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (e) {
      console.error("Erase error", e);
    } finally {
      setSubmitting(false);
    }
  };

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [startedAt] = useState(() => Date.now());
  
  // NEW: State to track which passage tab is currently active
  const [activePassageIndex, setActivePassageIndex] = useState(0);

  useEffect(() => {
    setMounted(true);
  }, []);

  const questions = useMemo(
    () => (exam.passages ?? []).flatMap((p) => p.questions ?? []),
    [exam]
  );

  if (!mounted) {
    return <div className="skeleton h-96 rounded-2xl" />;
  }

  if (loadingPast) {
    return <div className="skeleton h-96 rounded-2xl flex items-center justify-center"><Loader2 className="animate-spin text-emerald-600" size={32} /></div>;
  }

  function setAnswer(id, value) {
    if (result) return;
    setAnswers((a) => ({ ...a, [id]: value }));
  }

  async function submit() {
    setSubmitting(true);
    setError("");
    try {
      const data = await apiPost("/api/score/reading", {
        examId: exam.id,
        answers,
        timeTaken: Math.round((Date.now() - startedAt) / 1000),
      });
      setResult(data);
      if (data.stats && applyStats) applyStats(data.stats);
      window.location.href = `/results?id=${data.submissionId}`;
    } catch (e) {
      setError(e.message);
    } finally {
      setSubmitting(false);
    }
  }

  if (result) {
    const byId = Object.fromEntries((result.detail ?? []).map((d) => [d.id, d]));
    return (
      <div className="space-y-4">
        <div className="warm-card p-6 text-center">
          <p className="text-sm font-bold uppercase tracking-wider text-slate-500">Your band score</p>
          <p className="text-5xl font-black tracking-tight text-slate-900">{result.bandScore}</p>
          <p className="mt-1 text-sm text-slate-600">
            {result.correct} of {result.total} correct
          </p>
        </div>
        {questions.map((q, i) => {
          const d = byId[q.id];
          return (
            <div key={q.id} className="warm-card p-5">
              <p className="font-semibold text-slate-800">
                Q{i + 1}. {q.text || q.question}
              </p>
              <div className="mt-2 flex flex-wrap items-center gap-2 text-sm">
                {d?.isCorrect ? (
                  <span className="flex items-center gap-1 font-semibold text-emerald-600">
                    <CheckCircle2 size={16} strokeWidth={1.75} /> Correct — {d.correctAnswer}
                  </span>
                ) : (
                  <span className="flex items-center gap-1 font-semibold text-red-500">
                    <XCircle size={16} strokeWidth={1.75} /> You: {d?.userAnswer || "—"} · Correct:{" "}
                    {d?.correctAnswer}
                  </span>
                )}
              </div>
              {d?.explanation && <p className="mt-1 text-sm text-slate-500">{d.explanation}</p>}
            </div>
          );
        })}
      </div>
    );
  }

  // Get the single active passage to render
  const activePassage = (exam.passages ?? [])[activePassageIndex];

  return (
    <div className="space-y-6">
      {pastSub && !result && (
        <div className="mb-6 warm-card p-6 text-center border-t-4 border-t-emerald-500 bg-white shadow-sm">
          <h2 className="text-2xl font-bold text-slate-800">Exam Completed</h2>
          <p className="text-slate-600 mt-1">You previously scored <span className="font-extrabold text-emerald-600">{pastSub.bandScore} Band</span> on this exam.</p>
          <div className="mt-4 flex flex-wrap justify-center gap-3">
            <a href={`/results?id=${pastSub.id}`} className="btn-primary">View Detailed Breakdown</a>
            <button onClick={eraseData} disabled={submitting} className="btn-secondary text-red-600 border-red-200 hover:bg-red-50 flex items-center gap-2">
              <Trash2 size={16} /> Erase Data & Retake
            </button>
          </div>
        </div>
      )}

      {/* Top Header: Progress and Timer */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm font-medium text-slate-500">
          {Object.keys(answers).length}/{questions.length} answered
        </p>
        <Timer seconds={exam.durationMin * 60} onExpire={submit} />
      </div>

      {/* NEW: Part 1 | Part 2 | Part 3 Tab Switcher */}
      {exam.passages && exam.passages.length > 1 && (
        <div className="flex flex-wrap gap-2">
          {exam.passages.map((p, idx) => (
            <button
              key={p.id || idx}
              onClick={() => setActivePassageIndex(idx)}
              className={`rounded-xl border px-5 py-2 text-sm font-bold transition-all ${
                activePassageIndex === idx
                  ? "border-[#D97706] bg-[#F59E0B] text-slate-950 shadow-sm"
                  : "border-[#EBE3D5] bg-white text-slate-600 hover:border-[#D97706] hover:text-slate-900"
              }`}
            >
              Part {idx + 1}
            </button>
          ))}
        </div>
      )}

      {/* Render Only the Active Passage */}
      {activePassage && (
        <section className="warm-card p-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
          <h2 className="type-h3">{activePassage.title}</h2>

          {/* Paragraph-labeled passages (A, B, C...) — render with visible letters */}
          {Array.isArray(activePassage.paragraphs) ? (
            <div className="mt-2 space-y-3 text-sm leading-relaxed text-slate-600">
              {activePassage.paragraphs.map((para) => (
                <p key={para.label}>
                  <span className="mr-2 inline-block rounded-md bg-[#F59E0B] px-2 py-0.5 text-xs font-black text-slate-950">
                    {para.label}
                  </span>
                  {para.text}
                </p>
              ))}
            </div>
          ) : (
            <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-slate-600">
              {/* Fallback to support both 'content' and 'text' schemas */}
              {activePassage.content || activePassage.text}
            </p>
          )}

          {/* Shared word bank shown ONCE at top of a question group, if provided */}
          {activePassage.wordBank && (
            <div className="mt-4 rounded-xl border border-[#EBE3D5] bg-white p-4">
              <p className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-500">Word bank</p>
              <div className="flex flex-wrap gap-2">
                {activePassage.wordBank.map((w) => (
                  <span
                    key={w.label}
                    className="rounded-md border border-[#EBE3D5] bg-[#FCF9F2] px-3 py-1 text-sm font-semibold text-slate-800"
                  >
                    <span className="mr-1 font-black text-[#D97706]">{w.label}.</span>
                    {w.text}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="mt-5 space-y-4">
            {(activePassage.questions ?? []).map((q, idx) => (
              <QuestionInput
                key={q.id}
                q={q}
                index={idx}
                value={answers[q.id]}
                onChange={(v) => setAnswer(q.id, v)}
                wordBank={activePassage.wordBank}
              />
            ))}
          </div>
        </section>
      )}

      {error && <p className="rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-600">{error}</p>}

      {/* Bottom Actions: Next Part and Submit */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-[#EBE3D5] pt-6">
        {activePassageIndex < (exam.passages?.length || 0) - 1 ? (
          <button
            onClick={() => {
              setActivePassageIndex((prev) => prev + 1);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="rounded-xl border border-[#EBE3D5] bg-white px-5 py-2.5 text-sm font-bold text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50"
          >
            Go to Part {activePassageIndex + 2}
          </button>
        ) : (
          <div /> /* Empty div keeps the submit button pushed to the right */
        )}

        <button onClick={submit} disabled={submitting} className="btn-primary w-full sm:w-auto">
          {submitting ? <Loader2 size={18} className="animate-spin" /> : <Send size={18} strokeWidth={1.75} />}
          {submitting ? "Scoring…" : "Submit answers"}
        </button>
      </div>
    </div>
  );
}

/**
 * Renders a single question — dispatches to the right UI based on `kind`.
 */
function QuestionInput({ q, value, onChange, wordBank }) {
  const kind = q.kind ?? q.type ?? "gap"; // Added q.type fallback support
  const questionText = q.text || q.question; // Support for both 'text' and 'question'

  // Word-bank powered questions render as a dropdown of A/B/C... options
  if (kind === "summary-wordbank") {
    const options = wordBank ?? q.options ?? [];
    return (
      <div className="rounded-xl border border-[#EBE3D5] bg-[#FCF9F2] p-4">
        <p className="text-sm font-semibold text-slate-800">{questionText}</p>
        <select
          className="warm-input mt-2 max-w-xs"
          value={value ?? ""}
          onChange={(e) => onChange(e.target.value)}
        >
          <option value="">-- choose --</option>
          {options.map((opt) => {
            const label = typeof opt === "string" ? opt : opt.label;
            const text = typeof opt === "string" ? opt : `${opt.label}. ${opt.text}`;
            return (
              <option key={label} value={label}>
                {text}
              </option>
            );
          })}
        </select>
      </div>
    );
  }

  // Paragraph matching: dropdown A-H
  if (kind === "paragraph-match" || kind === "person-match" || kind === "matching-headings") {
    const options = q.options ?? [];
    return (
      <div className="rounded-xl border border-[#EBE3D5] bg-[#FCF9F2] p-4">
        <p className="text-sm font-semibold text-slate-800">{questionText}</p>
        <select
          className="warm-input mt-2 max-w-xs"
          value={value ?? ""}
          onChange={(e) => onChange(e.target.value)}
        >
          <option value="">-- choose --</option>
          {options.map((opt) => {
            const label = typeof opt === "string" ? opt : opt.label;
            const text = typeof opt === "string" ? opt : `${opt.label} — ${opt.text}`;
            return (
              <option key={label} value={label}>
                {text}
              </option>
            );
          })}
        </select>
      </div>
    );
  }

  // Flowchart / sentence-completion / short-answer / gap — all text inputs
  if (
    kind === "gap" ||
    kind === "flowchart" ||
    kind === "sentence-completion" ||
    kind === "short-answer"
  ) {
    return (
      <div className="rounded-xl border border-[#EBE3D5] bg-[#FCF9F2] p-4">
        <p className="text-sm font-semibold text-slate-800">{questionText}</p>
        {q.hint && <p className="mt-1 text-xs text-slate-500">{q.hint}</p>}
        <input
          className="warm-input mt-2 max-w-md"
          placeholder="Type your answer"
          value={value ?? ""}
          onChange={(e) => onChange(e.target.value)}
        />
      </div>
    );
  }

  // Default: tfng, mcq, truefalse — button group
  return (
    <div className="rounded-xl border border-[#EBE3D5] bg-[#FCF9F2] p-4">
      <p className="text-sm font-semibold text-slate-800">{questionText}</p>
      <div className="mt-2 flex flex-wrap gap-2">
        {/* Support both `q.options` and hardcoded True/False options if missing */}
        {(q.options || (kind.includes("true") ? ["TRUE", "FALSE", "NOT GIVEN"] : [])).map((opt) => {
          const label = typeof opt === "string" ? opt : opt.label;
          const display = typeof opt === "string" ? opt : `${opt.label}. ${opt.text}`;
          return (
            <button
              key={label}
              type="button"
              onClick={() => onChange(label)}
              className={`rounded-xl border px-4 py-2 text-sm font-semibold transition-colors ${
                value === label
                  ? "border-[#D97706] bg-[#F59E0B] text-slate-950"
                  : "border-[#EBE3D5] bg-white text-slate-700 hover:border-[#D97706]"
              }`}
            >
              {display}
            </button>
          );
        })}
      </div>
    </div>
  );
}