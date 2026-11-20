import Sidebar from "@/components/Sidebar";
import Breadcrumbs from "@/components/Breadcrumbs";
import ExamListFilter from "@/components/ExamListFilter";
import { getExamsByType } from "@/data/sampleExams";
import { pageMetadata } from "@/lib/site";
import { Mic, Award, MessageSquare, CheckCircle2, Sparkles, Volume2 } from "lucide-react";
import Link from "next/link";
import AdBanner from "@/components/AdBanner";

export const metadata = pageMetadata({
  title: "IELTS Speaking Practice & AI Fluency Assessment — Free Cue Cards",
  description:
    "Practise real IELTS speaking cue cards with live microphone recording, instant transcript analysis, lexical feedback, and pronunciation assessment.",
  path: "/speaking",
  keywords: ["ielts speaking cue cards", "ielts speaking part 2", "ielts speaking test practice", "speaking band score ai", "band 8 speaking tips"],
});

export const revalidate = 3600;

export default function SpeakingPage() {
  const exams = getExamsByType("speaking");
  return (
    <div className="min-h-screen bg-[#FCF9F2]">
      <main id="main" className="page-wrap flex gap-6 py-10">
        <Sidebar active="/speaking" />
        <div className="min-w-0 flex-1 space-y-8">
          <div>
            <Breadcrumbs trail={[{ label: "Speaking" }]} />
            <h1 className="type-h1 mt-2">IELTS Speaking Practice & Voice Evaluation</h1>
            <p className="type-lead mt-1">
              Record answers to Part 1, Part 2 cue cards, and Part 3 abstract questions for immediate AI fluency scoring.
            </p>
          </div>

          <div className="my-4">
            <AdBanner />
          </div>

          {/* Test Selector */}
          <div className="rounded-2xl border border-[#EBE3D5] bg-white p-6 shadow-sm">
            <h2 className="text-xl font-bold text-slate-900 mb-4">Select a Speaking Cue Card Topic</h2>
            <ExamListFilter exams={exams} practicePath="/practice/speaking" />
          </div>

          {/* Comprehensive Educational Guide */}
          <div className="space-y-6 rounded-3xl border border-[#EBE3D5] bg-white p-8 shadow-sm">
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-600 bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
                Interview Breakdown
              </span>
              <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900">
                IELTS Speaking Test: Part 1, 2, and 3 Guide
              </h2>
              <p className="text-slate-600 leading-relaxed text-sm md:text-base">
                The IELTS Speaking test is a 11–14 minute face-to-face or video call interview with a certified examiner. It evaluates your natural spoken English proficiency across three distinct stages:
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-3 pt-2">
              <div className="p-5 rounded-2xl bg-[#FAF6EE] border border-[#EBE3D5] space-y-2">
                <div className="flex items-center gap-2 text-slate-900 font-bold">
                  <MessageSquare size={18} className="text-amber-600" /> Part 1: Intro (4-5 Mins)
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Questions regarding familiar topics such as your hometown, work, studies, hobbies, music, and daily routine. Aim for 2–3 sentence answers per question; avoid one-word answers.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-[#FAF6EE] border border-[#EBE3D5] space-y-2">
                <div className="flex items-center gap-2 text-slate-900 font-bold">
                  <Mic size={18} className="text-amber-600" /> Part 2: Cue Card (3-4 Mins)
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  You are given a task card with 1 minute of preparation time to write notes, followed by speaking continuously for up to 2 full minutes on the topic without examiner interruption.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-[#FAF6EE] border border-[#EBE3D5] space-y-2">
                <div className="flex items-center gap-2 text-slate-900 font-bold">
                  <Sparkles size={18} className="text-amber-600" /> Part 3: Discussion (4-5 Mins)
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  In-depth abstract discussion connected to Part 2 themes. Focuses on social trends, hypothetical scenarios, comparing past vs present, and evaluating future policy impacts.
                </p>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-amber-50 border border-amber-200 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="font-bold text-slate-900 text-sm">Need Part 2 Cue Card Frameworks?</p>
                <p className="text-xs text-slate-600">Learn the PPF (Past-Present-Future) method for uninterrupted 2-minute speaking.</p>
              </div>
              <Link href="/guides/speaking-cue-cards" className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs rounded-xl transition-all">
                Read Speaking Cue Card Guide →
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
