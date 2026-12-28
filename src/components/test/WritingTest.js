"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Spinner } from "@/components/icons";
import Timer from "@/components/Timer";
import CopyButton from "@/components/CopyButton";
import Task1Visual from "@/components/Task1Visual";
import { useUser } from "@/components/UserProvider";
import { useToast } from "@/components/Toast";
import { apiPost } from "@/lib/client/api";
import { useDraft } from "./useDraft";
import AiResult from "./AiResult";
import SignInPrompt from "./SignInPrompt";

const EMPTY = {};
const countWords = (s) => s.split(/\s+/).filter(Boolean).length;

export default function WritingTest({ exam, nextHref, nextLabel, listHref, listLabel }) {
  const { ready, authenticated, applyStats } = useUser();
  const { showToast } = useToast();
  const [texts, setTexts, draft] = useDraft(exam.id, EMPTY);
  const [active, setActive] = useState(0);
  const [results, setResults] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const startedAt = useRef(Date.now());

  const task = exam.tasks[active];
  const text = texts[task.id] ?? "";
  const words = countWords(text);
  const result = results[task.id];
  const isTask1 = task.type === "task1";

  useEffect(() => {
    if (draft.restored) showToast("We brought back your unfinished writing.", "info");
  }, [draft.restored, showToast]);

  async function submit() {
    if (submitting) return;
    if (words < 40) return setError("Write at least 40 words so there is enough to mark.");
    setSubmitting(true);
    setError("");
    try {
      const data = await apiPost("/api/score/writing", {
        examId: exam.id,
        taskId: task.id,
        text,
        timeTaken: Math.round((Date.now() - startedAt.current) / 1000),
      });
      setResults((r) => ({ ...r, [task.id]: { ...data, answer: text } }));
      if (data.stats) applyStats(data.stats);
    } catch (e) {
      setError(e.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div>
      <div className="sticky top-16 z-30 -mx-4 flex flex-wrap items-center justify-between gap-2 border-b border-line bg-page px-4 py-3 sm:mx-0 sm:px-0">
        <div role="group" aria-label="Choose a task" className="flex gap-1">
          {exam.tasks.map((t, i) => (
            <button key={t.id} type="button" aria-pressed={active === i} onClick={() => { setActive(i); setError(""); }} className={`chip ${active === i ? "chip-on" : ""}`}>
              Task {t.type === "task1" ? 1 : 2}
            </button>
          ))}
        </div>
        <Timer seconds={(exam.durationMin ?? 60) * 60} onExpire={() => showToast("Time is up. You can still finish and get it marked.", "info")} />
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-2 lg:items-start">
        {exam.tasks.map((task, i) => (
        <section key={task.id} hidden={i !== active} aria-label="Question" className="warm-card min-w-0 p-5 sm:p-6">
          <h2 className="type-h2">Task {task.type === "task1" ? 1 : 2}</h2>
          <p className="mt-1 text-sm text-muted">
            {task.type === "task1" ? "Spend about 20 minutes. It counts for one third of your writing band." : "Spend about 40 minutes. It counts for two thirds of your writing band."}
          </p>
          <p className="mt-4 whitespace-pre-line leading-7 text-ink">{task.prompt}</p>
          <Task1Visual visual={task.visual} />
          {task.sampleAnswer && (
            <details className="mt-5 border-t border-line pt-4">
              <summary className="cursor-pointer font-bold text-ink">Sample answer ({countWords(task.sampleAnswer)} words)</summary>
              <p className="mt-3 whitespace-pre-line leading-7 text-body">{task.sampleAnswer}</p>
              <div className="mt-3"><CopyButton text={task.sampleAnswer} label="Copy sample" /></div>
            </details>
          )}
        </section>
        ))}

        {result ? (
          <AiResult fresh kind="writing" result={result}>
            <button type="button" onClick={() => setResults((r) => ({ ...r, [task.id]: null }))} className="btn-primary">Edit and try again</button>
            {active < exam.tasks.length - 1
              ? <button type="button" onClick={() => setActive(active + 1)} className="btn-secondary">Go to Task 2</button>
              : <Link href={nextHref ?? listHref} className="btn-secondary">{nextHref ? nextLabel : listLabel}</Link>}
          </AiResult>
        ) : (
          <section aria-label="Your answer" className="flex min-w-0 flex-col gap-3">
            <label htmlFor="essay" className="sr-only">Your answer</label>
            <textarea
              id="essay"
              className="warm-input min-h-[420px] !p-4 text-base leading-7"
              placeholder="Write your answer here. It saves in this browser as you type."
              maxLength={6000}
              value={text}
              onChange={(e) => setTexts((t) => ({ ...t, [task.id]: e.target.value }))}
              onKeyDown={(e) => {
                if ((e.ctrlKey || e.metaKey) && e.key === "Enter" && authenticated) submit();
              }}
            />
            <p className="flex justify-between text-sm" aria-live="off">
              <span className={words >= task.minWords ? "font-semibold text-good" : "text-body"}>{words} of {task.minWords} words</span>
              <span className="hidden text-muted lg:inline">Ctrl+Enter sends it for marking</span>
            </p>
            {error && <p role="alert" className="notice-error">{error}</p>}
            {ready && !authenticated ? (
              <SignInPrompt what="Your writing" />
            ) : (
              <button type="button" onClick={submit} disabled={submitting || !ready} className="btn-primary w-full sm:w-auto">
                {submitting && <Spinner size={18} className="animate-spin" aria-hidden="true" />}
                {submitting ? "Marking, usually under 20 seconds" : "Get my estimated band"}
              </button>
            )}
          </section>
        )}
      </div>
    </div>
  );
}
