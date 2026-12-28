import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import AdBanner from '@/components/AdBanner';

// Shared layout for long-form IELTS guide articles so every guide looks native
// and consistent. Pass the eyebrow/title/intro and the article body as children.
export default function GuideShell({
  eyebrow,
  eyebrowIcon: Icon,
  title,
  intro,
  backHref = '/practice',
  backLabel = 'Back to Practice',
  ctaHref = '/practice',
  ctaLabel = 'Start a Free Practice Test',
  nextHref = '/guides',
  nextLabel = 'More IELTS Guides',
  children,
}) {
  return (
    <div className="min-h-screen bg-[#FCF9F2] py-12 px-4 sm:px-6 text-slate-800">
      <article className="max-w-4xl mx-auto space-y-8 bg-white p-8 md:p-12 rounded-3xl border border-[#EBE3D5] shadow-sm">
        <Link href={backHref} className="inline-flex items-center gap-2 text-sm font-bold text-amber-600 hover:text-amber-700">
          <ArrowLeft size={16} /> {backLabel}
        </Link>

        <header className="space-y-4">
          {eyebrow && (
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-100 text-amber-800 rounded-full text-xs font-bold uppercase tracking-wide">
              {Icon && <Icon size={14} className="text-amber-600" />} {eyebrow}
            </div>
          )}
          <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight">{title}</h1>
          {intro && <p className="text-lg text-slate-600 leading-relaxed">{intro}</p>}
        </header>

        <div className="my-6">
          <AdBanner />
        </div>

        <div className="guide-body space-y-6 pt-4 border-t border-slate-100 leading-relaxed">
          {children}
        </div>

        <div className="pt-6 flex flex-wrap gap-3 justify-between items-center border-t border-slate-100">
          <Link href={ctaHref} className="inline-flex items-center gap-2 px-5 py-2.5 bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold rounded-xl text-sm transition-all">
            {ctaLabel} <ArrowRight size={16} />
          </Link>
          <Link href={nextHref} className="text-sm font-semibold text-slate-600 hover:text-slate-900">
            {nextLabel} →
          </Link>
        </div>
      </article>
    </div>
  );
}

// Small presentational helpers for consistent article sections.
export function GSection({ title, children }) {
  return (
    <section className="space-y-3">
      <h2 className="text-2xl font-bold text-slate-900">{title}</h2>
      {children}
    </section>
  );
}

export function GCard({ title, children }) {
  return (
    <div className="p-5 rounded-2xl bg-[#FAF6EE] border border-[#EBE3D5] space-y-2">
      {title && <h3 className="font-bold text-slate-900 text-base">{title}</h3>}
      <div className="text-sm text-slate-600 leading-relaxed space-y-2">{children}</div>
    </div>
  );
}
