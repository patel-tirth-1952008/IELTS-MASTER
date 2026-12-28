"use client";

import { useState } from "react";
import Link from "next/link";

const OPTIONS = ["True", "False", "Not Given"];

/** A real question from Reading Test 1, answered right on the home page. */
export default function TryQuestion() {
  const [picked, setPicked] = useState(null);
  const right = picked === "False";
  return (
    <section aria-labelledby="try-title" className="warm-card p-5 sm:p-7">
      <h2 id="try-title" className="font-bold text-ink">Try one from Reading Test 1</h2>
      <blockquote className="mt-3 border-y border-line py-4 leading-7">
        For decades, scientists believed that sleep was simply a period of rest during which the brain shut down. Modern research, however, has revealed that the sleeping brain is extraordinarily active.
      </blockquote>
      <fieldset className="mt-4">
        <legend className="font-bold text-ink">Scientists have always understood that the brain remains highly active during sleep.</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {OPTIONS.map((o) => (
            <label key={o} className={`option ${picked === o ? "option-on" : ""}`}>
              <input type="radio" name="try" className="sr-only" checked={picked === o} onChange={() => setPicked(o)} />
              {o}
            </label>
          ))}
        </div>
      </fieldset>
      <div aria-live="polite" className="mt-4 min-h-[7.5rem] lg:min-h-[6.5rem] text-[0.95rem]">
        {!picked && <p className="text-muted">Choose an answer to see why it is right or wrong.</p>}
        {picked && (
          <>
            <p className={`font-bold ${right ? "text-good" : "text-bad"}`}>{right ? "Correct." : "Not quite. The answer is False."}</p>
            <p className="mt-1">The passage says scientists believed for decades that the brain shut down. That makes &quot;always understood&quot; impossible, so it is False, not Not Given.</p>
            <Link href="/reading/test-1" className="link mt-2 inline-block">Do the other 39 questions</Link>
          </>
        )}
      </div>
    </section>
  );
}
