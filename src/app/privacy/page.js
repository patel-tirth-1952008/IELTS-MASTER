import Link from 'next/link';
import { ArrowLeft, ShieldCheck } from 'lucide-react';
import { pageMetadata } from '@/lib/site';

export const metadata = pageMetadata({
  title: 'Privacy Policy',
  description:
    'How IELTS Master collects, uses and protects your data: account details, practice responses and anonymous usage analytics. Read our full privacy policy.',
  path: '/privacy',
});

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-[#FCF9F2] py-12 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto space-y-8 bg-white p-8 md:p-12 rounded-3xl border border-[#EBE3D5] shadow-sm">
        <Link href="/" className="inline-flex items-center gap-2 text-sm font-bold text-amber-600 hover:text-amber-700 transition-colors">
          <ArrowLeft size={16} /> Back to Home
        </Link>
        
        <div className="border-b border-slate-100 pb-6">
          <div className="flex items-center gap-3 text-emerald-600 mb-2">
            <ShieldCheck size={28} />
            <span className="font-bold uppercase tracking-wider text-xs">Privacy & Data Security</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900">Privacy Policy</h1>
          <p className="text-slate-500 text-sm mt-2">Last Updated: May 2026</p>
        </div>

        <div className="space-y-6 text-slate-700 leading-relaxed text-sm md:text-base">
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">1. Information We Collect</h2>
            <p>
              When you use IELTS Master, we collect information you provide directly to us when creating an account, completing practice modules, or requesting support. This includes your email address, practice test responses, and performance metrics.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">2. Google AdSense & Third-Party Advertising</h2>
            <p>
              This website uses <strong>Google AdSense</strong> (Publisher ID: <code>ca-pub-1383528877741193</code>), a third-party advertising service provided by Google LLC. Google uses cookies to serve ads based on user visits to this site and other websites on the internet.
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Third-party vendors, including Google, use cookies to serve ads based on a user's prior visits to our website or other websites.</li>
              <li>Google's use of advertising cookies enables it and its partners to serve ads to users based on their visit to our sites and/or other sites on the Internet.</li>
              <li>Users may opt out of personalized advertising by visiting <a href="https://www.google.com/settings/ads" target="_blank" rel="noopener noreferrer" className="text-amber-600 underline">Google Ads Settings</a>.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">3. Cookies & Tracking Technologies</h2>
            <p>
              We use cookies and similar web technologies to keep you authenticated, remember your progress, and analyze web traffic using Google Analytics (ID: G-EBVQCSVX20). You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">4. How We Protect Your Data</h2>
            <p>
              We implement industry-standard security safeguards including encrypted data transmission (HTTPS/TLS) and secure database storage to prevent unauthorized access or disclosure of your personal information.
            </p>
          </section>
        </div>

        <div className="pt-6 border-t border-slate-100 flex justify-between items-center text-sm">
          <Link href="/" className="text-amber-600 hover:text-amber-700 font-bold">Back to Home</Link>
          <Link href="/terms" className="text-slate-500 hover:text-slate-800 font-semibold">Terms of Service</Link>
        </div>
      </div>
    </div>
  );
}
