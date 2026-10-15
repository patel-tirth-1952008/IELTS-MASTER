"use client";
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { apiGet } from "@/lib/client/api";
import { CheckCircle2, XCircle, Loader2, ArrowLeft } from "lucide-react";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";

export default function ResultsPage() {
  const searchParams = useSearchParams();
  const id = searchParams.get('id');
  const [sub, setSub] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    apiGet(`/api/submissions/${id}`).then(res => {
      setSub(res.submission);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="min-h-screen flex items-center justify-center bg-[#FCF9F2]"><Loader2 className="animate-spin text-emerald-600" size={40} /></div>;
  if (!sub) return <div className="min-h-screen bg-[#FCF9F2] flex items-center justify-center"><p className="type-h3">Submission not found.</p></div>;

  const type = (sub.examType || "").toLowerCase();
  const returnUrl = `/practice/${type}?exam=${sub.examId}`;

  return (
    <div className="min-h-screen bg-[#FCF9F2] py-10">
      <div className="max-w-4xl mx-auto page-wrap space-y-6">
        <Breadcrumbs trail={[{ label: type.charAt(0).toUpperCase() + type.slice(1), href: `/${type}` }, { label: "Exam Results" }]} />
        
        <Link href={returnUrl} className="inline-flex items-center gap-2 text-slate-500 hover:text-slate-800 transition-colors mb-4 font-medium">
          <ArrowLeft size={16} /> Back to Exam
        </Link>

        <div className="warm-card p-10 text-center border-t-4 border-t-emerald-500">
          <p className="text-sm font-bold uppercase tracking-widest text-slate-500">Official Band Score</p>
          <p className="text-7xl font-black tracking-tight text-slate-900 mt-4 mb-2">{sub.bandScore}</p>
          {sub.answers?.total && (
            <p className="text-lg text-slate-600 font-medium">{sub.answers.correct} out of {sub.answers.total} correct</p>
          )}
        </div>

        {sub.feedback && (
          <div className="warm-card p-8">
            <h3 className="type-h3 mb-4 flex items-center gap-2"><CheckCircle2 className="text-emerald-500" /> Examiner Feedback</h3>
            <div className="prose prose-slate max-w-none whitespace-pre-wrap text-slate-700 leading-relaxed">
              {sub.feedback}
            </div>
          </div>
        )}

        {sub.answers?.detail && (
          <div className="space-y-4">
            <h3 className="type-h3 border-b border-[#EBE3D5] pb-3 mt-8">Question Breakdown</h3>
            {sub.answers.detail.map((d, i) => (
              <div key={d.id || i} className="warm-card p-6 shadow-sm hover:shadow-md transition-shadow">
                <p className="font-semibold text-slate-900 text-lg">Q{d.questionId}. {d.questionText}</p>
                <div className="mt-4 flex flex-wrap items-center gap-4 text-sm bg-slate-50 p-4 rounded-xl">
                  {d.isCorrect ? (
                    <span className="flex items-center gap-2 font-bold text-emerald-600 text-base">
                      <CheckCircle2 size={20} /> Correct � {d.correctAnswer}
                    </span>
                  ) : (
                    <div className="flex flex-col gap-2 w-full">
                      <span className="flex items-center gap-2 font-bold text-red-500 text-base">
                        <XCircle size={20} /> You Answered: {d.userAnswer || '�'}
                      </span>
                      <span className="text-slate-600 font-medium ml-7">Correct Answer: {d.correctAnswer}</span>
                    </div>
                  )}
                </div>
                {d.explanation && (
                  <div className="mt-4 text-sm text-slate-600 bg-white p-4 rounded-lg border border-slate-200 shadow-sm leading-relaxed">
                    <span className="font-bold text-slate-800">Explanation:</span> {d.explanation}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
