import Link from 'next/link';
import { BookOpen, BarChart3, PenTool, Mic, Headphones, Sparkles, ArrowRight } from 'lucide-react';
import { pageMetadata } from '@/lib/site';
import AdBanner from '@/components/AdBanner';

export const metadata = pageMetadata({
  title: 'IELTS Guides: Free Tips for Reading, Writing, Listening & Speaking',
  description:
    'Free, in-depth IELTS guides written to help you reach Band 7+: band score conversion, Writing Task 1 and 2, Speaking Parts 1–3, Listening strategy and essential vocabulary.',
  path: '/guides',
});

const GUIDES = [
  { href: '/guides/band-score-chart', icon: BarChart3, tag: 'Scoring', title: 'IELTS Band Score Chart', desc: 'How your raw score out of 40 converts to a band in Reading and Listening, and how your overall band is calculated.' },
  { href: '/guides/writing-task-1', icon: PenTool, tag: 'Writing', title: 'Writing Task 1 (Academic)', desc: 'A reliable 4-paragraph structure for describing graphs, charts, maps and processes, plus trend language.' },
  { href: '/guides/writing-task-2', icon: PenTool, tag: 'Writing', title: 'Writing Task 2 Essays', desc: 'The exact 4-paragraph essay blueprint used by Band 8+ candidates, with model paragraph structure.' },
  { href: '/guides/speaking-part-1-3', icon: Mic, tag: 'Speaking', title: 'Speaking Part 1 & 3', desc: 'Common questions and model Band 8 answers for the interview and the discussion.' },
  { href: '/guides/speaking-cue-cards', icon: Mic, tag: 'Speaking', title: 'Speaking Cue Cards (Part 2)', desc: 'A 2-minute answer framework for the long turn, with useful phrases and model answers.' },
  { href: '/guides/listening-tips', icon: Headphones, tag: 'Listening', title: 'Listening Tips', desc: 'The four sections, every question type, and 12 practical tips to score Band 8 or higher.' },
  { href: '/guides/vocabulary', icon: Sparkles, tag: 'Vocabulary', title: 'Vocabulary & Collocations', desc: 'High-value, topic-based collocations for Band 7–9, with example sentences you can reuse.' },
];

export default function GuidesIndex() {
  return (
    <div className="min-h-screen bg-[#FCF9F2] py-12 px-4 sm:px-6 text-slate-800">
      <div className="max-w-5xl mx-auto space-y-8">
        <header className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-100 border border-amber-200 text-amber-800 rounded-full text-xs font-bold uppercase tracking-wider">
            <BookOpen size={16} className="text-amber-600" /> Free IELTS Guides
          </div>
          <h1 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight">IELTS Guides &amp; Strategy</h1>
          <p className="text-lg text-slate-600 leading-relaxed">
            In-depth, exam-focused guides for every skill — written to take you from understanding the test to scoring
            Band 7 and above. All free, no sign-up required.
          </p>
        </header>

        <div className="my-4"><AdBanner /></div>

        <div className="grid sm:grid-cols-2 gap-5">
          {GUIDES.map(({ href, icon: Icon, tag, title, desc }) => (
            <Link
              key={href}
              href={href}
              className="group bg-white p-6 rounded-3xl border border-[#EBE3D5] shadow-sm hover:border-amber-400 hover:-translate-y-0.5 transition-all space-y-3"
            >
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 bg-amber-100 text-amber-700 rounded-2xl flex items-center justify-center">
                  <Icon size={20} />
                </span>
                <span className="text-[11px] font-bold uppercase tracking-wide text-amber-700">{tag}</span>
              </div>
              <h2 className="text-xl font-bold text-slate-900">{title}</h2>
              <p className="text-sm text-slate-600 leading-relaxed">{desc}</p>
              <span className="inline-flex items-center gap-1 text-amber-600 font-bold text-sm group-hover:gap-2 transition-all">
                Read guide <ArrowRight size={15} />
              </span>
            </Link>
          ))}
        </div>

        <div className="bg-white p-8 rounded-3xl border border-[#EBE3D5] text-center space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">Ready to put it into practice?</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Reading a guide is step one. The real gains come from timed practice with instant feedback — take a free test
            and see your band today.
          </p>
          <Link href="/practice" className="inline-flex items-center gap-2 px-6 py-3 bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold rounded-2xl transition-all">
            Start a Free Practice Test <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </div>
  );
}
