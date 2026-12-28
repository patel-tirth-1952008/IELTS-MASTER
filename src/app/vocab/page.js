import Link from "next/link";
import AdBanner from "@/components/AdBanner";
import Breadcrumbs from "@/components/Breadcrumbs";
import VocabCards from "@/components/VocabCards";
import { VOCAB } from "@/data/vocab";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "IELTS Vocabulary Cards: Academic Words",
  description: `${VOCAB.length} useful academic words for IELTS with simple meanings, example sentences and audio. Mark the words you know and practise the rest.`,
  path: "/vocab",
});

export default function VocabPage() {
  return (
    <div className="page-wrap max-w-3xl py-8 sm:py-10">
      <Breadcrumbs trail={[{ label: "Vocabulary" }]} />
      <h1 className="type-h1">Vocabulary cards</h1>
      <p className="type-lead mb-6 mt-2">Say what the word means before you look. Words you know leave the pile.</p>
      <VocabCards />
      <AdBanner />
      <section className="prose-page mt-12">
        <h2>All {VOCAB.length} words</h2>
        <p>Learn a word with its sentence, not alone. For whole phrases by topic, read the <Link href="/guides/vocabulary">vocabulary guide</Link>.</p>
        <dl className="divide-y divide-line border-y border-line">
          {[...VOCAB].sort((a, b) => a.word.localeCompare(b.word)).map((v) => (
            <div key={v.word} className="py-3 sm:grid sm:grid-cols-[11rem_1fr] sm:gap-4">
              <dt><strong className="text-ink">{v.word}</strong> <span className="text-sm text-muted">{v.pos}</span></dt>
              <dd>{v.meaning}. <span className="text-muted">{v.example}</span></dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
