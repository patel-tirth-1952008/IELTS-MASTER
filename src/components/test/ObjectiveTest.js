"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { Spinner } from "@/components/icons";
import Timer from "@/components/Timer";
import { useUser } from "@/components/UserProvider";
import { useToast } from "@/components/Toast";
import { apiPost, apiGet } from "@/lib/client/api";
import { useDraft } from "./useDraft";
import AudioPlayer from "./AudioPlayer";
import QuestionInput from "./QuestionInput";
import Review from "./Review";

const NO_ANSWERS = {};

function Passage({ part }) {
  return (
    <article className="warm-card p-5 sm:p-6 lg:max-h-[calc(100vh-10.5rem)] lg:overflow-y-auto" tabIndex={0} aria-label="Reading passage">
      <h2 className="type-h2">{part.title}</h2>
      <div className="mt-4 space-y-4 text-base leading-7 text-body">
        {Array.isArray(part.paragraphs)
          ? part.paragraphs.map((p) => <p key={p.label}><strong className="mr-2 text-brand">{p.label}</strong>{p.text}</p>)
          : String(part.content ?? part.text ?? "").split(/\n{2,}/).map((p, i) => <p key={i} className="whitespace-pre-line">{p}</p>)}
      </div>
    </article>
  );
}

/** Reading and listening tests. */
export default function ObjectiveTest({ exam, kind, nextHref, nextLabel, listHref, listLabel }) {
  const parts = exam.passages ?? exam.sections ?? [];
  const partName = kind === "reading" ? "Passage" : "Section";
  const { ready, authenticated, applyStats } = useUser();
  const { showToast } = useToast();
  const [answers, setAnswers, draft] = useDraft(exam.id, NO_ANSWERS);
  const [active, setActive] = useState(0);
  const [result, setResult] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [confirming, setConfirming] = useState(false);
  const [showTranscript, setShowTranscript] = useState(false);
  const [last, setLast] = useState(null);
  const startedAt = useRef(Date.now());
  const top = useRef(null);

  const offsets = useMemo(() => {
    let n = 0;
    return parts.map((p) => {
      const start = n;
      n += p.questions.length;
      return start;
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [exam.id]);
  const total = parts.reduce((n, p) => n + p.questions.length, 0);
  const answered = parts.flatMap((p) => p.questions).filter((q) => String(answers[q.id] ?? "").trim()).length;
  const part = parts[active];

  useEffect(() => {
    if (!ready || !authenticated) return;
    apiGet(`/api/submissions?examId=${exam.id}`).then((d) => setLast(d.submissions?.[0] ?? null)).catch(() => {});
  }, [ready, authenticated, exam.id]);

  useEffect(() => {
    if (draft.restored) showToast("We brought back your unfinished answers.", "info");
  }, [draft.restored, showToast]);

  const goTo = (i) => {
    setActive(i);
    setConfirming(false);
    top.current?.scrollIntoView({ block: "start" });
  };

  useEffect(() => {
    const onKey = (e) => {
      const n = Number(e.code?.match(/^Digit(\d)$/)?.[1]);
      if (e.altKey && n >= 1 && n <= parts.length) {
        e.preventDefault();
        goTo(n - 1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function submit() {
    if (submitting || result) return;
    setSubmitting(true);
    setConfirming(false);
    setError("");
    try {
      const data = await apiPost(`/api/score/${kind}`, {
        examId: exam.id,
        answers,
        timeTaken: Math.round((Date.now() - startedAt.current) / 1000),
      });
      setResult(data);
      draft.clear();
      if (data.stats) applyStats(data.stats);
      if (data.saveFailed) showToast("Your result is below, but we could not save it to your account.", "error");
    } catch (e) {
      setError(`${e.message} Your answers are still here.`);
    } finally {
      setSubmitting(false);
    }
  }

  function retake() {
    setResult(null);
    setAnswers(NO_ANSWERS);
    draft.clear();
    setActive(0);
    setShowTranscript(false);
    startedAt.current = Date.now();
    window.scrollTo({ top: 0 });
  }

  if (result) {
    return (
      <Review fresh band={result.bandScore} correct={result.correct} total={result.total} detail={result.detail}>
        {nextHref && <Link href={nextHref} className="btn-primary">{nextLabel}</Link>}
        <button type="button" onClick={retake} className="btn-secondary">Take it again</button>
        <Link href={listHref} className="btn-secondary">{listLabel}</Link>
        {ready && !authenticated && (
          <p className="w-full text-sm text-body">
            <Link href="/register" className="link">Create a free account</Link> to save your scores and see your progress.
          </p>
        )}
      </Review>
    );
  }

  return (
    <div>
      {last && (
        <p className="notice mb-4">
          Last time you got {last.score} out of {total}, about band {last.bandScore}.{" "}
          <Link href={`/results?id=${last.id}`} className="link">See that result</Link>
        </p>
      )}
      <div ref={top} className="scroll-mt-20" />
      <div className="sticky top-16 z-30 -mx-4 border-b border-line bg-page px-4 py-3 sm:mx-0 sm:px-0">
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
          <div role="group" aria-label={`Choose a ${partName.toLowerCase()}`} className="flex gap-1">
            {parts.map((p, i) => (
              <button key={p.id ?? i} type="button" aria-pressed={active === i} onClick={() => goTo(i)} title={`Alt+${i + 1}`} className={`chip ${active === i ? "chip-on" : ""}`}>
                <span className="hidden sm:inline">{partName}</span><span className="sm:hidden">{partName[0]}</span> {i + 1}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-4 text-sm">
            <span className="text-body"><strong className="text-ink">{answered}</strong>/{total}<span className="hidden sm:inline"> answered</span></span>
            <Timer seconds={exam.durationMin * 60} onExpire={submit} stopped={submitting} />
          </div>
        </div>
      </div>

      <div className={`mt-5 grid gap-5 ${kind === "reading" ? "lg:grid-cols-2 lg:items-start" : ""}`}>
        {kind === "reading" ? (
          <div className="min-w-0 lg:sticky lg:top-36">
            {/* Every part stays in the HTML, so search engines can read all of it. */}
            {parts.map((p, i) => <div key={p.id ?? i} hidden={i !== active}><Passage part={p} /></div>)}
          </div>
        ) : (
          <div className="min-w-0 space-y-4">
            <AudioPlayer transcript={part.transcript} label={part.title} onUnsupported={() => setShowTranscript(true)} />
            <div className="warm-card p-4 sm:p-5">
              <button type="button" aria-expanded={showTranscript} onClick={() => setShowTranscript((s) => !s)} className="link text-sm">
                {showTranscript ? "Hide transcript" : "Show transcript"}
              </button>
              {!showTranscript && <span className="ml-2 text-sm text-muted">The real test has no transcript, so listen first.</span>}
              {parts.map((p, i) => <p key={p.id ?? i} hidden={!showTranscript || i !== active} className="mt-3 whitespace-pre-line leading-7 text-body">{p.transcript}</p>)}
            </div>
          </div>
        )}

        <section aria-label="Questions" className="min-w-0 space-y-3">
          {parts.map((p, k) => (
            <div key={p.id ?? k} hidden={k !== active} className="space-y-3">
            {kind === "listening" && <h2 className="type-h2">{p.title}</h2>}
            {p.description && <p className="text-body">{p.description}</p>}
            {p.wordBank && (
              <div className="warm-card p-4">
                <p className="font-semibold text-ink">Word bank</p>
                <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-body">
                  {p.wordBank.map((w) => <li key={w.label}><strong className="text-brand">{w.label}</strong> {w.text}</li>)}
                </ul>
              </div>
            )}
            {p.questions.map((q, i) => (
              <QuestionInput
                key={q.id}
                question={q}
                number={offsets[k] + i + 1}
                value={answers[q.id]}
                wordBank={p.wordBank}
                onChange={(v) => setAnswers((a) => ({ ...a, [q.id]: v }))}
              />
            ))}
            </div>
          ))}

          {error && <p role="alert" className="notice-error">{error}</p>}
          {confirming && (
            <div role="alert" className="notice">
              <p>You have {total - answered} unanswered {total - answered === 1 ? "question" : "questions"}. There is no penalty for guessing.</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <button type="button" onClick={submit} className="btn-primary">Submit anyway</button>
                <button type="button" onClick={() => setConfirming(false)} className="btn-secondary">Keep working</button>
              </div>
            </div>
          )}
          <div className="flex flex-wrap gap-3 pt-2">
            {active < parts.length - 1 && (
              <button type="button" onClick={() => goTo(active + 1)} className="btn-primary">Go to {partName.toLowerCase()} {active + 2}</button>
            )}
            {!confirming && (
              <button type="button" disabled={submitting} onClick={() => (answered < total ? setConfirming(true) : submit())} className={active < parts.length - 1 ? "btn-secondary" : "btn-primary"}>
                {submitting && <Spinner size={18} className="animate-spin" aria-hidden="true" />}
                {submitting ? "Checking your answers" : "Submit answers"}
              </button>
            )}
          </div>
          <p className="hidden pt-1 text-sm text-muted lg:block">
            Shortcuts: Alt+1 to Alt+{parts.length} changes {partName.toLowerCase()}{kind === "listening" ? ", Alt+P plays or pauses" : ""}. Answers save in this browser as you type.
          </p>
        </section>
      </div>
    </div>
  );
}
