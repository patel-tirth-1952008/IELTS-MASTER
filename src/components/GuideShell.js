import Link from "next/link";
import AdBanner from "@/components/AdBanner";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import { articleJsonLd } from "@/lib/site";
import { GUIDES } from "@/data/guides";

/** Layout of one guide: article, then where to practise it. */
export default function GuideShell({ path, title, intro, ctaHref, ctaLabel, children }) {
  const i = GUIDES.findIndex((g) => g.href === path);
  const more = [GUIDES[(i + 1) % GUIDES.length], GUIDES[(i + 2) % GUIDES.length]];
  return (
    <article className="page-wrap max-w-3xl py-8 sm:py-10">
      <JsonLd data={articleJsonLd({ title, description: GUIDES[i].description, path })} />
      <Breadcrumbs trail={[{ label: "Guides", href: "/guides" }, { label: GUIDES[i].title }]} />
      <h1 className="type-h1">{title}</h1>
      <p className="type-lead mt-3">{intro}</p>
      <div className="prose-page mt-8">{children}</div>
      <AdBanner />
      <section className="mt-12 rounded-lg bg-brand-soft p-5 sm:p-6">
        <h2 className="type-h3">Now use it</h2>
        <p className="mt-1">You remember a guide best when you practise it the same day.</p>
        <Link href={ctaHref} className="btn-primary mt-4">{ctaLabel}</Link>
      </section>
      <nav aria-label="More guides" className="mt-8">
        <h2 className="font-bold text-ink">Read next</h2>
        <ul className="mt-1">{more.map((g) => <li key={g.href}><Link href={g.href} className="link inline-block py-1">{g.title}</Link></li>)}</ul>
      </nav>
    </article>
  );
}

export const GSection = ({ title, children }) => (
  <section>
    <h2 className="type-h2 mt-10">{title}</h2>
    <div className="prose-page mt-3">{children}</div>
  </section>
);

export const GCard = ({ title, children }) => (
  <div className="prose-page border-l-0 border-t border-line pt-4">
    {title && <h3 className="font-bold text-ink">{title}</h3>}
    <div className="prose-page !mt-1">{children}</div>
  </div>
);
