import Link from "next/link";
import AdBanner from "@/components/AdBanner";
import Breadcrumbs from "@/components/Breadcrumbs";
import { GUIDES } from "@/data/guides";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "IELTS Guides for Every Part of the Test",
  description: "Free IELTS guides in plain English: band score chart, Writing Task 1 and 2, Speaking cue cards, Listening habits and useful vocabulary.",
  path: "/guides",
});

export default function GuidesPage() {
  return (
    <div className="page-wrap py-8 sm:py-10">
      <Breadcrumbs trail={[{ label: "Guides" }]} />
      <h1 className="type-h1">IELTS guides</h1>
      <p className="type-lead mt-2 max-w-3xl">Read one guide, then take a test and use it. Start with the band score chart if you are not sure what score to aim for.</p>
      <ul className="mt-8 divide-y divide-line border-y border-line">
        {GUIDES.map((g) => (
          <li key={g.href}>
            <Link href={g.href} className="group grid gap-x-6 gap-y-1 py-5 sm:grid-cols-[16rem_1fr] sm:items-baseline">
              <span className="text-lg font-bold text-ink group-hover:text-brand group-hover:underline">{g.title}</span>
              <span>{g.description}</span>
            </Link>
          </li>
        ))}
      </ul>
      <AdBanner />
    </div>
  );
}
