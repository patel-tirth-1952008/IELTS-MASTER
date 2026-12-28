"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import RequireUser from "@/components/RequireUser";
import Review from "@/components/test/Review";
import AiResult from "@/components/test/AiResult";
import { apiGet } from "@/lib/client/api";
import { describeExam } from "@/lib/labels";

function Result() {
  const id = useSearchParams().get("id");
  const [sub, setSub] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!id) return setError("No result was chosen.");
    apiGet(`/api/submissions/${encodeURIComponent(id)}`).then((d) => setSub(d.submission)).catch((e) => setError(e.message));
    return undefined;
  }, [id]);

  if (error) {
    return (
      <div className="page-wrap max-w-lg py-16">
        <h1 className="type-h1">We could not open that result</h1>
        <p className="mt-2">{error}</p>
        <Link href="/dashboard" className="btn-primary mt-5">Go to your dashboard</Link>
      </div>
    );
  }
  if (!sub) return <div className="page-wrap space-y-4 py-10" role="status" aria-label="Loading"><div className="skeleton h-10 w-64" /><div className="skeleton h-48" /></div>;

  const { name, href } = describeExam(sub.examType, sub.examId);
  const a = sub.answers ?? {};
  const again = <Link href={href} className="btn-secondary">Take it again</Link>;
  return (
    <div className="page-wrap max-w-4xl py-8 sm:py-10">
      <Breadcrumbs trail={[{ label: "Dashboard", href: "/dashboard" }, { label: name }]} />
      <h1 className="type-h1">{name}</h1>
      <p className="mt-1 text-muted">{new Date(sub.createdAt).toLocaleString(undefined, { dateStyle: "long", timeStyle: "short" })}</p>
      <div className="mt-6">
        {Array.isArray(a.detail)
          ? <Review band={sub.bandScore} correct={a.correct ?? sub.score ?? 0} total={a.total ?? a.detail.length} detail={a.detail}>{again}</Review>
          : (
            <>
              {a.question && <p className="warm-card mb-5 whitespace-pre-line p-5 font-bold text-ink">{a.question}</p>}
              <AiResult kind={String(sub.examType).toLowerCase()} result={{ ...a, band: sub.bandScore, feedback: a.feedback ?? sub.feedback }}>{again}</AiResult>
            </>
          )}
      </div>
    </div>
  );
}

export default function ResultsPage() {
  return <Suspense fallback={null}><RequireUser><Result /></RequireUser></Suspense>;
}
