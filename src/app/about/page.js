import Link from 'next/link';
import { Cpu, BookOpen, ArrowLeft, ShieldCheck, Award, GraduationCap, Users } from 'lucide-react';
import { pageMetadata } from '@/lib/site';

export const metadata = pageMetadata({
  title: 'About IELTS Master & How AI Band Scoring Works',
  description:
    'How IELTS Master gives free, instant AI band scores for writing and speaking, how our scoring maps to the official IELTS band descriptors, and who the platform is for.',
  path: '/about',
});

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#FCF9F2] py-12 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto space-y-8 bg-white p-8 md:p-12 rounded-3xl border border-[#EBE3D5] shadow-sm">
        <Link href="/" className="inline-flex items-center gap-2 text-sm font-bold text-amber-600 hover:text-amber-700 transition-colors">
          <ArrowLeft size={16} /> Back to Home
        </Link>
        
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-100 text-amber-800 rounded-full text-xs font-bold uppercase">
            <GraduationCap size={14} className="text-amber-600" /> Educational Mission
          </div>
          <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight">About IELTS Master</h1>
          <p className="text-lg text-slate-600 leading-relaxed">
            IELTS Master is an independent, free educational technology platform dedicated to making world-class English language test preparation accessible to students, nurses, engineers, and professionals globally.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 pt-4">
          <div className="p-6 rounded-2xl bg-[#FAF6EE] border border-[#EBE3D5] space-y-3">
            <div className="w-10 h-10 bg-amber-100 text-amber-600 rounded-xl flex items-center justify-center font-bold">
              <Cpu size={20} />
            </div>
            <h3 className="font-bold text-xl text-slate-900">AI Evaluation Engine</h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              Our automated scoring engines analyze student writing and speaking submissions against the official 9-band descriptors published by Cambridge Assessment English, British Council, and IDP Education.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#FAF6EE] border border-[#EBE3D5] space-y-3">
            <div className="w-10 h-10 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center font-bold">
              <BookOpen size={20} />
            </div>
            <h3 className="font-bold text-xl text-slate-900">Authentic Practice Tests</h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              Every practice test on our platform simulates real exam timing, question types (True/False/Not Given, Headings, Sentence Completion), and academic subject matter.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#FAF6EE] border border-[#EBE3D5] space-y-3">
            <div className="w-10 h-10 bg-sky-100 text-sky-600 rounded-xl flex items-center justify-center font-bold">
              <ShieldCheck size={20} />
            </div>
            <h3 className="font-bold text-xl text-slate-900">Editorial Quality & Ethics</h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              All guides, model essays, and grammar questions are written and curated by experienced ESL instructors with verified Band 8.5+ proficiency. We do not use plagiarized or spun content.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#FAF6EE] border border-[#EBE3D5] space-y-3">
            <div className="w-10 h-10 bg-purple-100 text-purple-600 rounded-xl flex items-center justify-center font-bold">
              <Users size={20} />
            </div>
            <h3 className="font-bold text-xl text-slate-900">100% Free Accessibility</h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              We believe high-stakes test preparation should never be locked behind expensive paywalls. All practice modules, flashcards, and grammar tools are permanently free for all learners.
            </p>
          </div>
        </div>

        <div className="space-y-4 pt-6 border-t border-slate-100">
          <h3 className="text-2xl font-bold text-slate-900">Our Evaluation Methodology</h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            When you complete an essay or speaking task on IELTS Master, our model checks for grammatical range, lexical collocations, discourse markers, and paragraph coherence. While our AI offers high correlation with certified examiner marks, we encourage candidates to use our feedback as an iterative study tool alongside official practice material.
          </p>
        </div>

        <div className="pt-6 border-t border-slate-100 flex flex-wrap justify-between items-center gap-4">
          <Link href="/" className="text-slate-600 font-semibold hover:text-slate-900 text-sm">Back to Home</Link>
          <div className="flex gap-4 text-sm font-medium text-slate-500">
            <Link href="/privacy" className="hover:text-slate-800">Privacy Policy</Link>
            <span>•</span>
            <Link href="/terms" className="hover:text-slate-800">Terms of Service</Link>
            <span>•</span>
            <Link href="/contact" className="hover:text-slate-800">Contact Support</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
