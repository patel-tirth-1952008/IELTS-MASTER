import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { breadcrumbJsonLd } from "@/lib/site";

export default function Breadcrumbs({ trail = [] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-4 text-sm">
      <JsonLd data={breadcrumbJsonLd(trail)} />
      <ol className="flex flex-wrap items-center gap-x-2">
        <li><Link href="/" className="inline-block py-1 hover:text-brand hover:underline">Home</Link></li>
        {trail.map((t, i) => (
          <li key={t.label} className="flex items-center gap-2">
            <span aria-hidden="true" className="text-muted">/</span>
            {t.href && i < trail.length - 1
              ? <Link href={t.href} className="inline-block py-1 hover:text-brand hover:underline">{t.label}</Link>
              : <span aria-current="page" className="text-ink">{t.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
