import Link from 'next/link';
import { ArrowLeft, Cookie, ShieldCheck } from 'lucide-react';
import { pageMetadata } from '@/lib/site';

export const metadata = pageMetadata({
  title: 'Cookie Policy',
  description:
    'Which cookies IELTS Master uses — one essential sign-in cookie and optional anonymous analytics — and how to control your consent.',
  path: '/cookies',
});

export default function CookiesPage() {
  return (
    <div className="min-h-screen bg-[#FCF9F2] py-12 px-4 sm:px-6 text-slate-800">
      <div className="max-w-4xl mx-auto space-y-8 bg-white p-8 md:p-12 rounded-3xl border border-[#EBE3D5] shadow-sm">
        <Link href="/" className="inline-flex items-center gap-2 text-sm font-bold text-amber-600 hover:text-amber-700">
          <ArrowLeft size={16} /> Back to Home
        </Link>
        
        <div className="border-b border-slate-100 pb-6">
          <div className="flex items-center gap-3 text-amber-600 mb-2">
            <Cookie size={28} />
            <span className="font-bold uppercase tracking-wider text-xs">Compliance & Tracking</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900">Cookie Policy</h1>
          <p className="text-slate-500 text-sm mt-2">Effective Date: May 2026</p>
        </div>

        <div className="space-y-6 text-slate-700 leading-relaxed text-sm md:text-base">
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">1. What Are Cookies?</h2>
            <p>
              Cookies are small text files placed on your device by websites you visit. They are widely used to make websites work efficiently, provide personalized features, and deliver analytical and advertising information to site owners.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">2. Google AdSense & Advertising Cookies</h2>
            <p>
              IELTS Master uses <strong>Google AdSense</strong> (Publisher ID: <code>pub-1383528877741193</code>). Google and its third-party advertising partners use cookies to serve relevant advertisements based on your visits to this website and other websites across the web.
            </p>
            <p>
              You can opt out of personalized Google advertising at any time by visiting <a href="https://www.google.com/settings/ads" target="_blank" rel="noopener noreferrer" className="text-amber-600 underline">Google Ads Settings</a>.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">3. Analytics & Performance Cookies</h2>
            <p>
              We use Google Analytics (Property ID: <code>G-EBVQCSVX20</code>) to understand how visitors interact with our test modules, which pages are most popular, and how navigation can be improved. These cookies collect aggregated, anonymized data.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">4. How to Manage Cookies</h2>
            <p>
              You can control and manage cookies through your web browser settings. Please note that disabling essential cookies may impact your ability to log in or save practice test progress.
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
