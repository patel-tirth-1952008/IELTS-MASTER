import Link from 'next/link';
import { ArrowLeft, Mic, Sparkles, CheckCircle2, Clock, BookOpen, Volume2 } from 'lucide-react';
import AdBanner from '@/components/AdBanner';
import { pageMetadata } from '@/lib/site';

export const metadata = pageMetadata({
  title: 'IELTS Speaking Cue Cards: Part 2 Practice & Model Answers',
  description:
    'Practise IELTS Speaking Part 2 with cue cards, a proven 2-minute answer framework, useful phrases and model answers to build fluency and confidence.',
  path: '/guides/speaking-cue-cards',
  type: 'article',
});

export default function SpeakingCueCardsGuide() {
  return (
    <div className="min-h-screen bg-[#FCF9F2] py-12 px-4 sm:px-6 text-slate-800">
      <div className="max-w-4xl mx-auto space-y-8 bg-white p-8 md:p-12 rounded-3xl border border-[#EBE3D5] shadow-sm">
        <Link href="/speaking" className="inline-flex items-center gap-2 text-sm font-bold text-amber-600 hover:text-amber-700">
          <ArrowLeft size={16} /> Back to Speaking Practice
        </Link>
        
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-100 text-amber-800 rounded-full text-xs font-bold uppercase">
            <Mic size={14} className="text-amber-600" /> IELTS Speaking Part 2 Mastery
          </div>
          <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight">How to Score Band 8.0+ on Speaking Cue Cards</h1>
          <p className="text-lg text-slate-600 leading-relaxed">
            IELTS Speaking Part 2 requires you to talk continuously for 2 minutes on a given topic after 1 minute of note-taking preparation. Master the structured PPF method and fluency strategies to excel.
          </p>
        </div>

        <div className="my-6">
          <AdBanner />
        </div>

        <div className="space-y-6 pt-4 border-t border-slate-100">
          <h2 className="text-2xl font-bold text-slate-900">The 1-Minute Note-Taking Framework</h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Never attempt to write full sentences during your 1-minute preparation window. Instead, jot down 4 to 6 key bullet points covering:
          </p>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-[#FAF6EE] border border-[#EBE3D5] space-y-2">
              <p className="font-bold text-slate-900 text-sm">1. Context & Setup (Who, Where, When)</p>
              <p className="text-xs text-slate-600 leading-relaxed">
                Establish the scene clearly with descriptive adjectives and temporal connectors (e.g. <em>&quot;This happened roughly three years ago during my undergraduate freshman semester...&quot;</em>).
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-[#FAF6EE] border border-[#EBE3D5] space-y-2">
              <p className="font-bold text-slate-900 text-sm">2. Core Narrative (What Happened)</p>
              <p className="text-xs text-slate-600 leading-relaxed">
                Describe the main sequence of events using varied past tenses: past continuous, past perfect, and modal verbs of speculation (e.g. <em>&quot;I had been anticipating this event for months...&quot;</em>).
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-[#FAF6EE] border border-[#EBE3D5] space-y-2">
              <p className="font-bold text-slate-900 text-sm">3. Personal Reflection (How You Felt)</p>
              <p className="text-xs text-slate-600 leading-relaxed">
                Incorporate emotional and evaluative vocabulary (e.g. <em>&quot;I felt an overwhelming sense of accomplishment,&quot; &quot;It completely exceeded my expectations&quot;</em>).
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-[#FAF6EE] border border-[#EBE3D5] space-y-2">
              <p className="font-bold text-slate-900 text-sm">4. Future Impact (Why It Matters Today)</p>
              <p className="text-xs text-slate-600 leading-relaxed">
                Conclude by linking the experience to your present outlook or future ambitions to ensure you speak for the full 2 minutes without awkward pauses.
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-4 pt-6 border-t border-slate-100">
          <h3 className="text-xl font-bold text-slate-900">Band 8.0 Idiomatic Expressions for Cue Cards</h3>
          <div className="grid sm:grid-cols-3 gap-3 text-xs">
            <div className="p-3 rounded-xl bg-amber-50 border border-amber-200">
              <p className="font-bold text-slate-900">&quot;Once in a blue moon&quot;</p>
              <p className="text-slate-600 mt-1">To describe rare or unusual events.</p>
            </div>
            <div className="p-3 rounded-xl bg-amber-50 border border-amber-200">
              <p className="font-bold text-slate-900">&quot;Over the moon&quot;</p>
              <p className="text-slate-600 mt-1">To describe intense happiness or satisfaction.</p>
            </div>
            <div className="p-3 rounded-xl bg-amber-50 border border-amber-200">
              <p className="font-bold text-slate-900">&quot;A blessing in disguise&quot;</p>
              <p className="text-slate-600 mt-1">To describe an initially negative event with positive outcomes.</p>
            </div>
          </div>
        </div>

        <div className="pt-6 flex justify-between items-center border-t border-slate-100">
          <Link href="/speaking" className="px-5 py-2.5 bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold rounded-xl text-sm transition-all">
            Practice Real Cue Cards Now →
          </Link>
          <Link href="/guides/writing-task-2" className="text-sm font-semibold text-slate-600 hover:text-slate-900">
            Writing Task 2 Guide →
          </Link>
        </div>
      </div>
    </div>
  );
}
