'use client';
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { apiGet } from "@/lib/client/api";
import { CheckCircle2, Loader2, ArrowLeft, AlertCircle } from "lucide-react";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import AdBanner from "@/components/AdBanner";

export default function ResultsPage() {
  const searchParams = useSearchParams();
  const id = searchParams ? searchParams.get('id') : null;
  const [sub, setSub] = useState(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    if (!id) {
      setLoading(false);
      setErrorMsg("No submission ID provided. Please select a completed test from your dashboard.");
      return;
    }

    setLoading(true);
    apiGet('/api/submissions/' + id)
      .then(res => {
        if (res && res.submission) {
          setSub(res.submission);
        } else {
          setErrorMsg(res?.error || "Submission not found or permission denied.");
        }
        setLoading(false);
      })
      .catch(err => {
        console.error("Results fetch error:", err);
        setErrorMsg("Unable to load submission. Please ensure you are logged in.");
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#FCF9F2]">
        <Loader2 className="animate-spin text-emerald-600" size={40} />
      </div>
    );
  }

  if (!sub || errorMsg) {
    return (
      <div className="min-h-screen bg-[#FCF9F2] flex items-center justify-center p-4">
        <div className="warm-card p-8 max-w-md text-center space-y-4">
          <div className="w-12 h-12 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center mx-auto">
            <AlertCircle size={28} />
          </div>
          <h2 className="type-h2 text-slate-800">Results Unavailable</h2>
          <p className="text-slate-600 text-sm leading-relaxed">
            {errorMsg || "We could not find the requested test submission."}
          </p>
          <div className="pt-2 flex flex-col gap-2">
            <Link
              href="/dashboard"
              className="w-full py-3 bg-amber-500 hover:bg-amber-600 text-white font-semibold rounded-xl transition-all block text-center"
            >
              Go to Dashboard
            </Link>
            <Link
              href="/practice"
              className="w-full py-3 bg-white border border-[#EBE3D5] text-slate-700 font-semibold rounded-xl hover:bg-slate-50 transition-all block text-center"
            >
              Back to Practice Hub
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const type = (sub.examType || "test").toLowerCase();
  const returnUrl = '/practice/' + type + '?exam=' + (sub.examId || '');

  return (
    <div className="min-h-screen bg-[#FCF9F2] py-10">
      <div className="max-w-4xl mx-auto page-wrap space-y-6 px-4">
        <Breadcrumbs trail={[{ label: type.charAt(0).toUpperCase() + type.slice(1), href: '/practice/' + type }, { label: "Exam Results" }]} />
        
        <Link href={returnUrl} className="inline-flex items-center gap-2 text-slate-500 hover:text-slate-800 transition-colors mb-4 font-medium">
          <ArrowLeft size={16} /> Back to Exam
        </Link>

        <div className="warm-card p-10 text-center border-t-4 border-t-emerald-500">
          <p className="text-sm font-bold uppercase tracking-widest text-slate-500">Official Band Score</p>
          <p className="text-7xl font-black tracking-tight text-slate-900 mt-4 mb-2">{sub.bandScore || sub.score || "N/A"}</p>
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

        <div className="my-6">
          <AdBanner />
        </div>
      </div>
    </div>
  );
}
