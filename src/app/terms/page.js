'use client';
import Link from 'next/link';
import { ArrowLeft, Scale } from 'lucide-react';

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-[#FCF9F2] py-12 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto space-y-8 bg-white p-8 md:p-12 rounded-3xl border border-[#EBE3D5] shadow-sm">
        <Link href="/" className="inline-flex items-center gap-2 text-sm font-bold text-amber-600 hover:text-amber-700 transition-colors">
          <ArrowLeft size={16} /> Back to Home
        </Link>
        
        <div className="border-b border-slate-100 pb-6">
          <div className="flex items-center gap-3 text-amber-600 mb-2">
            <Scale size={28} />
            <span className="font-bold uppercase tracking-wider text-xs">User Terms & Conditions</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900">Terms of Service</h1>
          <p className="text-slate-500 text-sm mt-2">Effective Date: May 2026</p>
        </div>

        <div className="space-y-6 text-slate-700 leading-relaxed text-sm md:text-base">
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">1. Acceptance of Terms</h2>
            <p>
              By accessing and using IELTS Master, you agree to be bound by these Terms of Service. If you do not agree with any part of these terms, you may not use our practice tools or services.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">2. Educational Use Disclaimer</h2>
            <p>
              IELTS Master is an independent practice platform designed for educational purposes only. IELTS® is a registered trademark of the University of Cambridge ESOL, the British Council, and IDP Education Australia. IELTS Master is not affiliated with or endorsed by Cambridge Assessment English, the British Council, or IDP.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">3. User Conduct & Fair Practice</h2>
            <p>
              Users agree not to misuse the platform, attempt unauthorized API access, upload malicious content, or scrape educational materials without written permission.
            </p>
          </section>
        </div>

        <div className="pt-6 border-t border-slate-100 flex justify-between items-center text-sm">
          <Link href="/" className="text-amber-600 hover:text-amber-700 font-bold">Back to Home</Link>
          <Link href="/privacy" className="text-slate-500 hover:text-slate-800 font-semibold">Privacy Policy</Link>
        </div>
      </div>
    </div>
  );
}
