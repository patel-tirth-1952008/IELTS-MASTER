import Sidebar from "@/components/Sidebar";
import Breadcrumbs from "@/components/Breadcrumbs";
import ExamListFilter from "@/components/ExamListFilter";
import { getExamsByType } from "@/data/sampleExams";
import { pageMetadata } from "@/lib/site";
import { PenTool, CheckCircle2, ShieldCheck, Sparkles, Award, FileText } from "lucide-react";
import Link from "next/link";
import AdBanner from "@/components/AdBanner";

export const metadata = pageMetadata({
  title: "IELTS Writing Practice with Instant AI Feedback (Task 1 & 2)",
  description:
    "Practise IELTS Academic & General Writing Task 1 and Task 2. Get immediate band score predictions across Task Achievement, Coherence, Lexical Resource, and Grammar.",
  path: "/writing",
  keywords: ["ielts writing task 2", "ielts writing task 1", "ielts essay feedback", "ai ielts scoring", "band 8 essay template"],
});

export const revalidate = 3600;

export default function WritingPage() {
  const exams = getExamsByType("writing");
  return (
    <div className="min-h-screen bg-[#FCF9F2]">
      <main id="main" className="page-wrap flex gap-6 py-10">
        <Sidebar active="/writing" />
        <div className="min-w-0 flex-1 space-y-8">
          <div>
            <Breadcrumbs trail={[{ label: "Writing" }]} />
            <h1 className="type-h1 mt-2">IELTS Writing Practice & AI Evaluation</h1>
            <p className="type-lead mt-1">
              Submit Task 1 reports and Task 2 essays for real-time scoring against official Cambridge band descriptors.
            </p>
          </div>

          <div className="my-4">
            <AdBanner />
          </div>

          {/* Test Selector */}
          <div className="rounded-2xl border border-[#EBE3D5] bg-white p-6 shadow-sm">
            <h2 className="text-xl font-bold text-slate-900 mb-4">Choose an Essay or Report Prompt</h2>
            <ExamListFilter exams={exams} practicePath="/practice/writing" />
          </div>

          {/* Comprehensive Educational Guide */}
          <div className="space-y-6 rounded-3xl border border-[#EBE3D5] bg-white p-8 shadow-sm">
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-600 bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
                Official Scoring Criteria
              </span>
              <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900">
                Understanding the 4 IELTS Writing Assessment Pillars
              </h2>
              <p className="text-slate-600 leading-relaxed text-sm md:text-base">
                Both Task 1 and Task 2 are evaluated by certified examiners (and our AI evaluation engine) across four equally weighted criteria (25% each):
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2 pt-2">
              <div className="p-5 rounded-2xl bg-[#FAF6EE] border border-[#EBE3D5] space-y-2">
                <div className="flex items-center gap-2 text-slate-900 font-bold">
                  <FileText size={18} className="text-amber-600" /> Task Achievement / Response (25%)
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Did you address every part of the prompt? In Task 1, this requires highlighting all key trends and overviews. In Task 2, you must maintain a clear, well-supported position throughout all paragraphs with a minimum of 250 words.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-[#FAF6EE] border border-[#EBE3D5] space-y-2">
                <div className="flex items-center gap-2 text-slate-900 font-bold">
                  <Sparkles size={18} className="text-amber-600" /> Coherence & Cohesion (25%)
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Is your writing logically structured with one central topic per paragraph? Band 7+ essays use seamless referencing pronouns and natural linking devices rather than repetitive, mechanical connectors.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-[#FAF6EE] border border-[#EBE3D5] space-y-2">
                <div className="flex items-center gap-2 text-slate-900 font-bold">
                  <Award size={18} className="text-amber-600" /> Lexical Resource (25%)
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Measures your vocabulary range and precision. You need topic-specific academic collocations, natural idiomatic expressions, and precise spelling. Avoid overusing complex words in incorrect grammatical contexts.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-[#FAF6EE] border border-[#EBE3D5] space-y-2">
                <div className="flex items-center gap-2 text-slate-900 font-bold">
                  <PenTool size={18} className="text-amber-600" /> Grammatical Range & Accuracy (25%)
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Demonstrates your ability to write complex sentences (conditionals, relative clauses, passive voice, inversions) with high accuracy and error-free punctuation.
                </p>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-amber-50 border border-amber-200 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="font-bold text-slate-900 text-sm">Looking for step-by-step essay templates?</p>
                <p className="text-xs text-slate-600">Read our dedicated 4-paragraph Band 8 Task 2 essay structure guide.</p>
              </div>
              <Link href="/guides/writing-task-2" className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs rounded-xl transition-all">
                Read Writing Task 2 Guide →
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
