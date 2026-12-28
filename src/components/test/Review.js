"use client";

import { useState } from "react";
import { useFocusOnMount } from "@/lib/client/useFocusOnMount";
import { Cross, Tick } from "@/components/icons";

/** Marked answers for reading and listening. Used after a test and in history. */
export default function Review({ band, correct, total, detail = [], fresh = false, children }) {
  const heading = useFocusOnMount(fresh);
  const [onlyWrong, setOnlyWrong] = useState(correct < total);
  const shown = onlyWrong ? detail.filter((d) => !d.isCorrect) : detail;
  return (
    <div className="space-y-5">
      <section className="warm-card p-6 sm:p-8">
        <h2 ref={heading} tabIndex={-1} className="text-sm font-semibold text-body outline-none">Estimated band<span className="sr-only"> {band}</span></h2>
        <p className="type-score mt-1 text-6xl">{band ? Number(band).toFixed(1) : "0"}</p>
        <p className="mt-2 text-body">{correct} of {total} correct</p>
        <p className="mt-1 max-w-prose text-sm text-muted">Based on typical IELTS conversions. In a real exam the same raw score can move by half a band.</p>
        {children && <div className="mt-5 flex flex-wrap gap-3">{children}</div>}
      </section>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="type-h2">Your answers</h2>
        <div role="group" aria-label="Filter answers" className="flex gap-1">
          <button type="button" aria-pressed={onlyWrong} onClick={() => setOnlyWrong(true)} className={`chip ${onlyWrong ? "chip-on" : ""}`}>To review ({total - correct})</button>
          <button type="button" aria-pressed={!onlyWrong} onClick={() => setOnlyWrong(false)} className={`chip ${onlyWrong ? "" : "chip-on"}`}>All ({total})</button>
        </div>
      </div>
      {shown.length === 0 && <p className="warm-card p-6 text-body">Nothing to review here. Every answer was correct.</p>}
      <ol className="space-y-3">
        {shown.map((d) => (
          <li key={d.id} className="warm-card p-4 sm:p-5">
            <p className="font-semibold text-ink"><span className="question-number">{d.number ?? d.questionId}</span> {d.questionText}</p>
            <p className={`mt-2 flex items-start gap-1.5 text-sm font-semibold ${d.isCorrect ? "text-good" : "text-bad"}`}>
              {d.isCorrect ? <Tick size={17} className="mt-0.5 shrink-0" aria-hidden="true" /> : <Cross size={17} className="mt-0.5 shrink-0" aria-hidden="true" />}
              <span>{d.isCorrect ? "Correct" : "Your answer"}: {d.userAnswer && d.userAnswer !== "\uFFFD" ? d.userAnswer : "no answer"}</span>
            </p>
            {!d.isCorrect && <p className="mt-1 pl-6 text-sm text-body">Correct answer: <strong>{d.correctAnswer}</strong></p>}
            {d.explanation && <p className="mt-2 pl-6 text-sm text-body">{d.explanation}</p>}
          </li>
        ))}
      </ol>
    </div>
  );
}
