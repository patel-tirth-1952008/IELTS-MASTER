import Sidebar from "@/components/Sidebar";
import Breadcrumbs from "@/components/Breadcrumbs";
import ExamListFilter from "@/components/ExamListFilter";
import { getExamsByType } from "@/data/sampleExams";
import { pageMetadata } from "@/lib/site";
import { BookOpen, Target, CheckCircle2, Clock, Zap, Award } from "lucide-react";
import AdBanner from "@/components/AdBanner";

export const metadata = pageMetadata({
  title: "IELTS Reading Practice Tests — Academic & General Free",
  description:
    "Free IELTS reading practice with timed passages, True/False/Not Given drills, matching headings, and comprehensive answer keys with paragraph references.",
  path: "/reading",
  keywords: ["ielts reading practice", "ielts academic reading", "true false not given ielts", "ielts reading tips", "band 9 ielts reading"],
});

export const revalidate = 3600;

export default function ReadingPage() {
  const exams = getExamsByType("reading");
  return (
    <div className="min-h-screen bg-[#FCF9F2]">
      <main id="main" className="page-wrap flex gap-6 py-10">
        <Sidebar active="/reading" />
        <div className="min-w-0 flex-1 space-y-8">
          <div>
            <Breadcrumbs trail={[{ label: "Reading" }]} />
            <h1 className="type-h1 mt-2">IELTS Reading Practice Tests</h1>
            <p className="type-lead mt-1">
              Timed academic and general training passages with instant band conversion and paragraph-by-paragraph answer rationales.
            </p>
          </div>

          <div className="my-4">
            <AdBanner />
          </div>

          {/* Test Selector */}
          <div className="rounded-2xl border border-[#EBE3D5] bg-white p-6 shadow-sm">
            <h2 className="text-xl font-bold text-slate-900 mb-4">Select a Reading Practice Module</h2>
            <ExamListFilter exams={exams} practicePath="/practice/reading" />
          </div>

          {/* Comprehensive Educational Guide */}
          <div className="space-y-6 rounded-3xl border border-[#EBE3D5] bg-white p-8 shadow-sm">
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-600 bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
                Mastering the Reading Module
              </span>
              <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900">
                IELTS Reading Test Blueprint & Time Management
              </h2>
              <p className="text-slate-600 leading-relaxed text-sm md:text-base">
                The IELTS Academic Reading test consists of 3 long passages containing 40 total questions to be completed in 60 minutes. Unlike the Listening module, there is no extra time given at the end to transfer answers to your sheet.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-3 pt-2">
              <div className="p-5 rounded-2xl bg-[#FAF6EE] border border-[#EBE3D5] space-y-2">
                <div className="flex items-center gap-2 text-slate-900 font-bold">
                  <Target size={18} className="text-amber-600" /> Passage 1 (15-17 Mins)
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Usually descriptive or factual in nature. Focuses on straightforward information retrieval, diagram labeling, and short-answer gap fills. Finish this section quickly to bank time for Passage 3.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-[#FAF6EE] border border-[#EBE3D5] space-y-2">
                <div className="flex items-center gap-2 text-slate-900 font-bold">
                  <Clock size={18} className="text-amber-600" /> Passage 2 (20 Mins)
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Often focuses on a scientific, environmental, or technological topic. Frequently tests matching headings, matching information with paragraphs, and summary completion with synonyms.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-[#FAF6EE] border border-[#EBE3D5] space-y-2">
                <div className="flex items-center gap-2 text-slate-900 font-bold">
                  <Award size={18} className="text-amber-600" /> Passage 3 (23-25 Mins)
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Contains dense, discursive, and analytical academic prose featuring complex sentence structures and abstract viewpoints. Prominently features Yes/No/Not Given and multiple-choice questions.
                </p>
              </div>
            </div>

            <div className="space-y-4 pt-4 border-t border-slate-100">
              <h3 className="text-xl font-bold text-slate-900">How to Solve True / False / Not Given Questions Accurately</h3>
              <div className="grid md:grid-cols-3 gap-4 text-xs">
                <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 space-y-1">
                  <p className="font-bold text-emerald-900 text-sm">TRUE</p>
                  <p className="text-emerald-800">The text directly expresses the exact same meaning as the statement using synonyms or paraphrased grammar.</p>
                </div>
                <div className="p-4 rounded-xl bg-red-50 border border-red-200 space-y-1">
                  <p className="font-bold text-red-900 text-sm">FALSE</p>
                  <p className="text-red-800">The text directly contradicts the statement (i.e. makes it impossible for the statement to be true).</p>
                </div>
                <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 space-y-1">
                  <p className="font-bold text-amber-900 text-sm">NOT GIVEN</p>
                  <p className="text-amber-800">The passage does not state whether the statement is true or false. Never assume based on external knowledge.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
