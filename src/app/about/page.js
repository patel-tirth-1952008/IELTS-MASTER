'use client';
import Link from 'next/link';
import { Cpu, BookOpen, ArrowLeft } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#FCF9F2] py-12 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto space-y-8 bg-white p-8 md:p-12 rounded-3xl border border-[#EBE3D5] shadow-sm">
        <Link href="/" className="inline-flex items-center gap-2 text-sm font-bold text-amber-600 hover:text-amber-700 transition-colors">
          <ArrowLeft size={16} /> Back to Home
        </Link>
        
        <div className="space-y-4">
          <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight">About IELTS Master</h1>
          <p className="text-lg text-slate-600 leading-relaxed">
            IELTS Master is a free, comprehensive online preparation platform designed to help students and working professionals worldwide achieve their target band scores in the International English Language Testing System (IELTS).
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 pt-4">
          <div className="p-6 rounded-2xl bg-[#FAF6EE] border border-[#EBE3D5] space-y-3">
            <div className="w-10 h-10 bg-amber-100 text-amber-600 rounded-xl flex items-center justify-center font-bold">
              <Cpu size={20} />
            </div>
            <h3 className="font-bold text-xl text-slate-900">AI-Powered Evaluation</h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              Our instant evaluation engines analyze Writing and Speaking submissions against official Cambridge IELTS rubrics, assessing Lexical Resource, Coherence, Task Achievement, and Grammar.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#FAF6EE] border border-[#EBE3D5] space-y-3">
            <div className="w-10 h-10 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center font-bold">
              <BookOpen size={20} />
            </div>
            <h3 className="font-bold text-xl text-slate-900">Full Practice Suite</h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              Access authentic test modules for Reading, Listening, Writing Task 1 & 2, and Speaking Parts 1-3 built to match exact exam conditions.
            </p>
          </div>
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
