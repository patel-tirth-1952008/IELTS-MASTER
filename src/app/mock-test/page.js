'use client';
import Link from 'next/link';
import { ArrowLeft, Clock, Award, CheckCircle2, ShieldCheck, Zap, Headphones, BookOpen, PenTool, Mic } from 'lucide-react';
import AdBanner from '@/components/AdBanner';

export default function MockTestLandingPage() {
  return (
    <div className="min-h-screen bg-[#FCF9F2] py-12 px-4 sm:px-6 text-slate-800">
      <div className="max-w-4xl mx-auto space-y-8 bg-white p-8 md:p-12 rounded-3xl border border-[#EBE3D5] shadow-sm">
        <Link href="/" className="inline-flex items-center gap-2 text-sm font-bold text-amber-600 hover:text-amber-700">
          <ArrowLeft size={16} /> Back to Home
        </Link>
        
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-100 text-amber-800 rounded-full text-xs font-bold uppercase">
            <Zap size={14} className="text-amber-600" /> Full Exam Simulation
          </div>
          <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight">Full-Length IELTS Mock Tests</h1>
          <p className="text-lg text-slate-600 leading-relaxed">
            Experience complete, timed IELTS mock examinations matching the exact format, difficulty, and timing of the real British Council and IDP exams.
          </p>
        </div>

        <div className="my-6">
          <AdBanner />
        </div>

        <div className="grid md:grid-cols-2 gap-6 pt-4">
          <div className="p-6 rounded-2xl bg-[#FAF6EE] border border-[#EBE3D5] space-y-3">
            <div className="flex items-center gap-3">
              <Clock className="text-amber-600" size={24} />
              <h3 className="font-bold text-xl text-slate-900">Standard Test Timing</h3>
            </div>
            <p className="text-slate-600 text-sm leading-relaxed">
              Complete all four sections in one sitting: Listening (30 mins + 10 mins transfer), Reading (60 mins), Writing (60 mins), and Speaking (11-14 mins).
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#FAF6EE] border border-[#EBE3D5] space-y-3">
            <div className="flex items-center gap-3">
              <Award className="text-emerald-600" size={24} />
              <h3 className="font-bold text-xl text-slate-900">Official Cambridge Rubrics</h3>
            </div>
            <p className="text-slate-600 text-sm leading-relaxed">
              Receive immediate AI scoring for your essays and recorded speaking responses with granular feedback on Task Response, Cohesion, Lexical Resource, and Grammar.
            </p>
          </div>
        </div>

        <div className="space-y-6 pt-6 border-t border-slate-100">
          <h2 className="text-2xl font-bold text-slate-900">Test Section Breakdown & Strategy</h2>
          
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl border border-[#EBE3D5] bg-[#FAF6EE] space-y-2">
              <p className="font-bold text-slate-900 flex items-center gap-2 text-sm">
                <Headphones size={16} className="text-amber-600" /> Listening (40 Questions)
              </p>
              <p className="text-xs text-slate-600 leading-relaxed">
                4 audio recordings played only once. Question types include note completion, multiple choice, diagram labeling, and matching information.
              </p>
            </div>

            <div className="p-4 rounded-xl border border-[#EBE3D5] bg-[#FAF6EE] space-y-2">
              <p className="font-bold text-slate-900 flex items-center gap-2 text-sm">
                <BookOpen size={16} className="text-emerald-600" /> Reading (3 Passages)
              </p>
              <p className="text-xs text-slate-600 leading-relaxed">
                40 questions testing skimming, scanning, True/False/Not Given, matching headings, and sentence completion with strict 60-minute time limits.
              </p>
            </div>

            <div className="p-4 rounded-xl border border-[#EBE3D5] bg-[#FAF6EE] space-y-2">
              <p className="font-bold text-slate-900 flex items-center gap-2 text-sm">
                <PenTool size={16} className="text-sky-600" /> Writing (Task 1 & Task 2)
              </p>
              <p className="text-xs text-slate-600 leading-relaxed">
                Task 1 (150 words reporting on graphs, charts, or maps) and Task 2 (250-word formal discursive essay on a contemporary social issue).
              </p>
            </div>

            <div className="p-4 rounded-xl border border-[#EBE3D5] bg-[#FAF6EE] space-y-2">
              <p className="font-bold text-slate-900 flex items-center gap-2 text-sm">
                <Mic size={16} className="text-purple-600" /> Speaking (Parts 1-3)
              </p>
              <p className="text-xs text-slate-600 leading-relaxed">
                Real-time voice recordings evaluated on Fluency & Coherence, Lexical Resource, Grammatical Range & Accuracy, and Pronunciation clarity.
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-4 pt-4 border-t border-slate-100">
          <h3 className="text-xl font-bold text-slate-900">Exam Instructions & Recommendations</h3>
          <ul className="space-y-2 text-slate-700 text-sm list-disc pl-5">
            <li>Ensure you are seated in a quiet room with minimal background noise and distractions.</li>
            <li>Connect over-ear headphones to hear multi-accent audio files clearly with maximum acoustic fidelity.</li>
            <li>Do not refresh your browser during test progression to preserve timers and active input answers.</li>
          </ul>
        </div>

        <div className="pt-6 flex flex-wrap gap-4 items-center justify-between border-t border-slate-100">
          <Link href="/reading" className="px-6 py-3 bg-amber-500 hover:bg-amber-600 text-slate-900 font-extrabold rounded-xl shadow-md transition-all">
            Start Free Practice Test Now
          </Link>
          <div className="flex gap-4 text-sm font-semibold text-slate-500">
            <Link href="/privacy" className="hover:text-slate-800">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-slate-800">Terms of Service</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
