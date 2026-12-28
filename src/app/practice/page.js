import Link from 'next/link';
import { Headphones, BookOpen, PenTool, Mic, Zap, ArrowRight, Clock } from 'lucide-react';
import AdBanner from '@/components/AdBanner';
import { pageMetadata } from '@/lib/site';

export const metadata = pageMetadata({
  title: 'IELTS Practice Tests — Reading, Writing, Listening & Speaking',
  description:
    'Free full-length IELTS practice tests for all four skills with real exam timing, authentic questions and instant AI band feedback. Start practising now.',
  path: '/practice',
});

const MODULES = [
  {
    title: 'Listening Practice',
    desc: '40 audio questions across 4 sections with live transcripts, accents, and instant band scoring.',
    href: '/listening',
    icon: Headphones,
    badge: 'Audio Simulation',
    badgeColor: 'bg-amber-100 text-amber-800 border-amber-200',
    btnText: 'Start Listening Test',
    time: '30 + 10 Mins'
  },
  {
    title: 'Reading Practice',
    desc: 'Academic & General passages: True/False/Not Given, Headings, and Gap Fills with detailed explanations.',
    href: '/reading',
    icon: BookOpen,
    badge: 'Timed Passages',
    badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    btnText: 'Start Reading Test',
    time: '60 Mins'
  },
  {
    title: 'Writing Practice (Task 1 & 2)',
    desc: 'Submit essays and reports for instant AI evaluation across Task Achievement, Coherence, Lexical Resource, and Grammar.',
    href: '/writing',
    icon: PenTool,
    badge: 'AI Rubric Scoring',
    badgeColor: 'bg-sky-100 text-sky-800 border-sky-200',
    btnText: 'Start Writing Practice',
    time: '60 Mins'
  },
  {
    title: 'Speaking Practice',
    desc: 'Record Part 1, Part 2 cue cards, and Part 3 abstract questions for immediate fluency & pronunciation scoring.',
    href: '/speaking',
    icon: Mic,
    badge: 'Voice AI Feedback',
    badgeColor: 'bg-purple-100 text-purple-800 border-purple-200',
    btnText: 'Start Speaking Test',
    time: '11-14 Mins'
  },
  {
    title: 'Full-Length Mock Exam',
    desc: 'Complete all four modules in one realistic, continuous session matching real British Council / IDP test conditions.',
    href: '/mock-test',
    icon: Zap,
    badge: 'Complete Simulation',
    badgeColor: 'bg-red-100 text-red-800 border-red-200',
    btnText: 'Launch Full Mock Test',
    time: '2h 45 Mins'
  }
];

export default function PracticeHubPage() {
  return (
    <div className="min-h-screen bg-[#FCF9F2] py-10 px-4 sm:px-6 text-slate-800">
      <div className="max-w-5xl mx-auto space-y-8">
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-100 border border-amber-200 text-amber-800 rounded-full text-xs font-bold uppercase tracking-wider">
            <Zap size={14} className="text-amber-600" /> Free IELTS Preparation Hub
          </div>
          <h1 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight">
            Choose Your IELTS Practice Module
          </h1>
          <p className="text-slate-600 max-w-2xl mx-auto text-base md:text-lg">
            Select a skill area below to practice authentic questions with automated band conversion and comprehensive answer keys.
          </p>
        </div>

        <AdBanner />

        <div className="grid md:grid-cols-2 gap-6 pt-2">
          {MODULES.map((m) => {
            const Icon = m.icon;
            return (
              <div
                key={m.title}
                className="bg-white rounded-3xl border border-[#EBE3D5] p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 bg-[#FAF6EE] text-amber-600 rounded-2xl border border-[#EBE3D5] flex items-center justify-center">
                      <Icon size={24} />
                    </div>
                    <span className={`text-xs font-bold px-3 py-1 rounded-full border ${m.badgeColor}`}>
                      {m.badge}
                    </span>
                  </div>
                  <h2 className="text-xl font-extrabold text-slate-900">{m.title}</h2>
                  <p className="text-sm text-slate-600 leading-relaxed">{m.desc}</p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-500 flex items-center gap-1">
                    <Clock size={14} /> {m.time}
                  </span>
                  <Link
                    href={m.href}
                    className="px-5 py-2.5 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold rounded-xl text-sm transition-all flex items-center gap-1.5"
                  >
                    {m.btnText} <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}