'use client';
import Link from 'next/link';
import { Mail, Clock, ArrowLeft, HelpCircle, ShieldCheck, Headphones, AlertCircle } from 'lucide-react';

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-[#FCF9F2] py-12 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto space-y-8 bg-white p-8 md:p-12 rounded-3xl border border-[#EBE3D5] shadow-sm text-slate-800">
        <Link href="/" className="inline-flex items-center gap-2 text-sm font-bold text-amber-600 hover:text-amber-700 transition-colors">
          <ArrowLeft size={16} /> Back to Home
        </Link>
        
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-100 text-amber-800 rounded-full text-xs font-bold uppercase">
            <HelpCircle size={14} className="text-amber-600" /> Student & Educator Support
          </div>
          <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight">Contact IELTS Master Support</h1>
          <p className="text-lg text-slate-600 leading-relaxed">
            Have questions regarding your AI band score evaluations, practice exam questions, account security, or institutional partnerships? Our dedicated support team is available to assist test-takers worldwide.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-4 pt-2">
          <div className="flex items-start gap-4 p-5 bg-[#FAF6EE] rounded-2xl border border-[#EBE3D5]">
            <div className="w-12 h-12 bg-amber-100 text-amber-600 rounded-xl flex items-center justify-center shrink-0">
              <Mail size={24} />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Email Inquiries</p>
              <p className="font-bold text-slate-900 text-base">support@ielts-master.com</p>
              <p className="text-xs text-slate-600 mt-1">General help, AI scoring inquiries & feedback</p>
            </div>
          </div>
          
          <div className="flex items-start gap-4 p-5 bg-[#FAF6EE] rounded-2xl border border-[#EBE3D5]">
            <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center shrink-0">
              <Clock size={24} />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Support Hours & SLA</p>
              <p className="font-bold text-slate-900 text-base">Monday – Friday: 9am – 6pm IST</p>
              <p className="text-xs text-slate-600 mt-1">Typical response time within 12 to 24 business hours</p>
            </div>
          </div>
        </div>

        <div className="space-y-4 pt-6 border-t border-slate-100">
          <h3 className="text-2xl font-bold text-slate-900">Technical Troubleshooting & Assistance</h3>
          <div className="grid md:grid-cols-2 gap-4 text-sm text-slate-700">
            <div className="p-4 rounded-xl bg-[#FAF6EE] border border-[#EBE3D5] space-y-2">
              <p className="font-bold text-slate-900 flex items-center gap-2">
                <Headphones size={16} className="text-amber-600" /> Microphone & Audio Issues
              </p>
              <p className="text-xs leading-relaxed text-slate-600">
                If the live AI Speaking test cannot access your microphone, ensure browser permissions for <em>https://ielts-master-5fzm.onrender.com</em> are set to <strong>Allow</strong> in your browser settings (Chrome, Edge, Firefox, or Safari).
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#FAF6EE] border border-[#EBE3D5] space-y-2">
              <p className="font-bold text-slate-900 flex items-center gap-2">
                <ShieldCheck size={16} className="text-emerald-600" /> Account & Progress Syncing
              </p>
              <p className="text-xs leading-relaxed text-slate-600">
                Your practice test scores, essay submissions, and leaderboard XP automatically sync to your user account upon completing each test module. If you experience latency, clear your browser cache.
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-4 pt-4 border-t border-slate-100">
          <h3 className="text-xl font-bold text-slate-900">Frequently Asked Inquiries</h3>
          <div className="space-y-3 text-sm text-slate-700">
            <p><strong>Are all IELTS Master practice exams free?</strong><br />Yes, all tests, flashcards, AI essay grading, and speaking evaluations are permanently free for all registered and guest users.</p>
            <p><strong>How accurate is the AI examiner scoring?</strong><br />Our evaluation models are strictly calibrated against Cambridge band descriptors and correlate within ±0.5 bands of official examiner marks.</p>
            <p><strong>Can I submit custom essay prompts?</strong><br />Yes, you can practice both pre-loaded Cambridge prompts or paste your own custom Task 1 and Task 2 prompts for instant rubric scoring.</p>
          </div>
        </div>

        <div className="pt-6 border-t border-slate-100 flex flex-wrap justify-between items-center text-sm gap-4">
          <Link href="/" className="text-amber-600 hover:text-amber-700 font-bold">Back to Home</Link>
          <div className="flex gap-4 font-medium text-slate-500">
            <Link href="/privacy" className="hover:text-slate-800">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-slate-800">Terms of Service</Link>
            <Link href="/refund" className="hover:text-slate-800">Refund Policy</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
