"use client";

import { useFocusOnMount } from "@/lib/client/useFocusOnMount";
import CopyButton from "@/components/CopyButton";

const NAMES = {
  taskResponse: "Task response",
  coherenceCohesion: "Coherence and cohesion",
  lexicalResource: "Vocabulary",
  grammaticalRange: "Grammar",
  fluencyCoherence: "Fluency and coherence",
};

/** AI feedback for writing and speaking. Used after marking and in history. */
export default function AiResult({ kind, result: r, fresh = false, children }) {
  const heading = useFocusOnMount(fresh);
  const band = r.band ?? r.bandScore;
  const criteria = Object.entries(r.breakdown ?? {}).filter(([k, v]) => NAMES[k] && v?.score != null);
  return (
    <div className="space-y-5">
      <section className="warm-card p-6 sm:p-8">
        <h2 ref={heading} tabIndex={-1} className="text-sm font-semibold text-body outline-none">Estimated band{r.taskType ? ` for ${r.taskType === "task1" ? "Task 1" : "Task 2"}` : ""}<span className="sr-only"> {band}</span></h2>
        <p className="type-score mt-1 text-6xl">{band != null ? Number(band).toFixed(1) : "No band"}</p>
        {r.words ? <p className="mt-2 text-body">{r.words} words{r.minWords ? ` (minimum ${r.minWords})` : ""}</p> : null}
        {r.feedback && <p className="mt-4 max-w-prose leading-7 text-body">{r.feedback}</p>}
        <p className="mt-3 max-w-prose text-sm text-muted">
          This is an AI estimate for practice, not an official score.
          {kind === "speaking" && " It is based on a transcript, so pronunciation is not marked."}
        </p>
        {children && <div className="mt-5 flex flex-wrap gap-3">{children}</div>}
      </section>

      {criteria.length > 0 && (
        <section className="warm-card divide-y divide-line px-5 sm:px-6">
          {criteria.map(([key, c]) => (
            <div key={key} className="flex gap-4 py-4">
              <p className="type-score w-12 shrink-0 text-2xl">{Number(c.score).toFixed(1)}</p>
              <div><h3 className="font-bold text-ink">{NAMES[key]}</h3><p className="mt-1 text-sm leading-6 text-body">{c.feedback}</p></div>
            </div>
          ))}
        </section>
      )}

      {(r.strengths?.length > 0 || r.improvements?.length > 0) && (
        <section className="grid gap-5 md:grid-cols-2">
          {[["What works", r.strengths], ["What to do next", r.improvements]].map(([title, items]) => items?.length > 0 && (
            <div key={title} className="warm-card p-5 sm:p-6">
              <h2 className="type-h3">{title}</h2>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-body">{items.map((s) => <li key={s}>{s}</li>)}</ul>
            </div>
          ))}
        </section>
      )}

      {r.corrections?.length > 0 && (
        <section className="warm-card p-5 sm:p-6">
          <h2 className="type-h3">Corrections</h2>
          <ul className="mt-3 space-y-4 text-sm">
            {r.corrections.map((c, i) => (
              <li key={i}>
                <p className="text-bad"><span className="sr-only">You wrote: </span><del>{c.original}</del></p>
                <p className="mt-0.5 font-semibold text-good"><span className="sr-only">Better: </span>{c.better}</p>
                {c.why && <p className="mt-0.5 text-body">{c.why}</p>}
              </li>
            ))}
          </ul>
        </section>
      )}

      {r.answer && (
        <details className="warm-card p-5 sm:p-6">
          <summary className="cursor-pointer font-bold text-ink">Your answer</summary>
          <p className="mt-3 whitespace-pre-line leading-7 text-body">{r.answer}</p>
          <div className="mt-3"><CopyButton text={r.answer} label="Copy your answer" /></div>
        </details>
      )}
    </div>
  );
}
