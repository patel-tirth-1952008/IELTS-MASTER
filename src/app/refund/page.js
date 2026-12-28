import Link from 'next/link';
import { ArrowLeft, ShieldCheck, CheckCircle, HelpCircle, FileText, AlertCircle } from 'lucide-react';
import { pageMetadata } from '@/lib/site';

export const metadata = pageMetadata({
  title: 'Refund Policy',
  description:
    'IELTS Master is completely free with no paid plans. Read our refund policy and what to do if you were charged by a third party using our name.',
  path: '/refund',
});

export default function RefundPage() {
  return (
    <div className="min-h-screen bg-[#FCF9F2] py-12 px-4 sm:px-6 text-slate-800">
      <div className="max-w-4xl mx-auto space-y-8 bg-white p-8 md:p-12 rounded-3xl border border-[#EBE3D5] shadow-sm">
        <Link href="/" className="inline-flex items-center gap-2 text-sm font-bold text-amber-600 hover:text-amber-700 transition-colors">
          <ArrowLeft size={16} /> Back to Home
        </Link>
        
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-100 text-emerald-800 rounded-full text-xs font-bold uppercase">
            <ShieldCheck size={14} className="text-emerald-600" /> Consumer Protection
          </div>
          <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight">Refund & Cancellation Policy</h1>
          <p className="text-sm font-medium text-slate-500">Effective Date: April 2025</p>
          <p className="text-slate-600 leading-relaxed text-base">
            At IELTS Master, we are committed to complete transparency regarding our educational platform access, digital learning materials, and payment policies.
          </p>
        </div>

        <div className="space-y-6 text-sm text-slate-700 leading-relaxed border-t border-slate-100 pt-6">
          <section className="space-y-2 p-5 rounded-2xl bg-[#FAF6EE] border border-[#EBE3D5]">
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <CheckCircle size={18} className="text-emerald-600" /> 100% Free Core Educational Platform
            </h2>
            <p className="text-slate-600 text-xs md:text-sm">
              All IELTS reading tests, listening mock audio, speaking cue cards, writing prompts, vocabulary flashcard decks, and AI evaluation tools are provided completely free of charge to all learners worldwide. No credit card or billing details are required to access our core practice library.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-xl font-bold text-slate-900">Optional Premium Digital Services</h2>
            <p>
              In the event that optional premium services (such as 1-on-1 human tutor essay reviews, expedited speaking coaching sessions, or intensive cohort workshops) are introduced:
            </p>
            <ul className="list-disc pl-5 space-y-1 text-slate-600">
              <li><strong>14-Day Satisfaction Guarantee:</strong> You may request a 100% refund within 14 calendar days of purchase if you are unsatisfied with any premium service.</li>
              <li><strong>Unused Service Credits:</strong> Any unused 1-on-1 tutor evaluation credits can be refunded in full at any time upon student request.</li>
              <li><strong>Technical Service Interruptions:</strong> If technical errors prevent the successful delivery of an evaluation, a replacement credit or immediate refund will be issued.</li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="text-xl font-bold text-slate-900">How to Submit a Refund or Dispute Request</h2>
            <p>
              To initiate a refund inquiry, please email our support team at <strong>support@ielts-master.com</strong> with your registered account email, date of transaction, and a brief description of the issue. All requests are reviewed and processed within 2 to 3 business days, with funds returned to the original payment method.
            </p>
          </section>
        </div>

        <div className="pt-6 border-t border-slate-100 flex flex-wrap justify-between items-center text-sm gap-4">
          <Link href="/" className="text-amber-600 hover:text-amber-700 font-bold">Back to Home</Link>
          <div className="flex gap-4 font-medium text-slate-500">
            <Link href="/terms" className="hover:text-slate-800">Terms of Service</Link>
            <Link href="/privacy" className="hover:text-slate-800">Privacy Policy</Link>
            <Link href="/contact" className="hover:text-slate-800">Contact Support</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
