"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useUser } from "@/components/UserProvider";
import { apiGet } from "@/lib/client/api";
import { overallBand } from "@/lib/bands";

const INFO = {
  listening: ["Listening", "40 questions"],
  reading: ["Reading", "40 questions"],
  writing: ["Writing", "2 tasks"],
  speaking: ["Speaking", "3 parts"],
};

export default function MockProgress({ sections }) {
  const { ready, authenticated } = useUser();
  const [done, setDone] = useState({});
  const ids = sections.map((s) => s.id).join(",");

  useEffect(() => {
    if (!authenticated) return;
    apiGet(`/api/submissions?examId=${ids}`)
      .then((d) => setDone(Object.fromEntries(d.submissions.map((s) => [s.examId, s]))))
      .catch(() => {});
  }, [authenticated, ids]);

  const bands = sections.map((s) => done[s.id]?.section?.band);
  const count = bands.filter((b) => b != null).length;
  return (
    <>
      <ol className="mt-8 divide-y divide-line border-y border-line">
        {sections.map((s) => {
          const result = done[s.id];
          return (
            <li key={s.id} className="flex items-center gap-4 py-4">
              <div className="min-w-0 flex-1">
                <h2 className="font-bold text-ink">{INFO[s.skill][0]}</h2>
                <p className="text-sm">{INFO[s.skill][1]}. {s.topics.join(" · ")}</p>
              </div>
              {result && <Link href={`/results?id=${result.id}`} className="link shrink-0 text-sm">{result.section?.band != null ? `Band ${result.section.band}` : `${result.section?.done} of ${result.section?.of} marked`}</Link>}
              <Link href={s.href} className={`${result?.section?.band != null ? "btn-secondary" : "btn-primary"} shrink-0`}>{!result ? "Start" : result.section?.band != null ? "Again" : "Continue"}<span className="sr-only"> {INFO[s.skill][0]}</span></Link>
            </li>
          );
        })}
      </ol>
      {count > 0 && (
        <p className="notice mt-6">
          {count === 4
            ? <>Your estimated overall band is <strong>{overallBand(bands).toFixed(1)}</strong>.</>
            : <>{count} of 4 sections done. Your overall band appears when all four are finished.</>}
        </p>
      )}
      {ready && !authenticated && (
        <p className="notice mt-6"><Link href="/register" className="link">Create a free account</Link> to see all four bands together here.</p>
      )}
    </>
  );
}
