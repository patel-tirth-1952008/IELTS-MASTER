"use client";

import { useState } from "react";
import { GRAMMAR } from "@/data/grammar";

const TOPICS = ["All", ...Array.from(new Set(GRAMMAR.map((q) => q.topic)))];

/** Answer one, see why straight away. */
export default function GrammarQuiz() {
  const [topic, setTopic] = useState("All");
  const [picked, setPicked] = useState({});
  const shown = GRAMMAR.filter((q) => topic === "All" || q.topic === topic);
  const done = shown.filter((q) => picked[q.id]);
  const right = done.filter((q) => picked[q.id] === q.answer).length;

  return (
    <div>
      <div className="sticky top-16 z-20 flex flex-wrap items-center gap-3 border-b border-line bg-page py-3">
        <label className="flex items-center gap-2 text-sm font-semibold text-ink">Topic
          <select className="warm-input !w-auto" value={topic} onChange={(e) => setTopic(e.target.value)}>{TOPICS.map((t) => <option key={t}>{t}</option>)}</select>
        </label>
        <p className="text-sm" aria-live="polite">{done.length ? `${right} right out of ${done.length} answered` : `${shown.length} questions`}</p>
        {done.length > 0 && <button type="button" onClick={() => setPicked({})} className="chip">Start again</button>}
      </div>
      <ol className="mt-4 space-y-3">
        {shown.map((q, i) => {
          const answer = picked[q.id];
          return (
            <li key={q.id}>
              <div role="group" aria-labelledby={`g-${q.id}`} className="question">
                <p id={`g-${q.id}`} className="font-semibold text-ink"><span className="question-number">{i + 1}</span> {q.question.replace("___", "_____")}</p>
                <div className="flex flex-wrap gap-2 pt-3">
                  {q.options.map((o) => {
                    const state = !answer ? "" : o === q.answer ? "!border-good !bg-good-soft font-bold !text-good" : o === answer ? "!border-bad !bg-bad-soft !text-bad" : "opacity-60";
                    return (
                      <button key={o} type="button" aria-disabled={Boolean(answer)} aria-pressed={answer === o} onClick={() => !answer && setPicked((p) => ({ ...p, [q.id]: o }))} className={`option ${state} ${answer ? "!cursor-default" : ""}`}>
                        {o}
                      </button>
                    );
                  })}
                </div>
              </div>
              <p aria-live="polite" className={answer ? "px-1 pt-2 text-[0.95rem]" : "sr-only"}>
                {answer && <><strong className={answer === q.answer ? "text-good" : "text-bad"}>{answer === q.answer ? "Correct." : `The answer is "${q.answer}".`}</strong> {q.explanation}</>}
              </p>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
