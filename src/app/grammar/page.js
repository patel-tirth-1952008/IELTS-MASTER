import Link from "next/link";
import AdBanner from "@/components/AdBanner";
import Breadcrumbs from "@/components/Breadcrumbs";
import GrammarQuiz from "@/components/GrammarQuiz";
import { GRAMMAR } from "@/data/grammar";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "IELTS Grammar Practice with Explanations",
  description: `${GRAMMAR.length} short grammar questions on the structures that matter in IELTS Writing and Speaking, each with a clear explanation.`,
  path: "/grammar",
});

export default function GrammarPage() {
  return (
    <div className="page-wrap max-w-3xl py-8 sm:py-10">
      <Breadcrumbs trail={[{ label: "Grammar" }]} />
      <h1 className="type-h1">Grammar practice</h1>
      <p className="type-lead mb-4 mt-2">Grammar is a quarter of your Writing and Speaking band. Choose an answer and see why it is right.</p>
      <GrammarQuiz />
      <AdBanner />
      <section className="prose-page mt-12">
        <h2>Four structures worth mastering</h2>
        <p>You do not need rare grammar for band 7. You need a mix of sentences, most of them without mistakes. These four are useful in almost every answer.</p>
        <ul>
          <li><strong>Mixed conditionals</strong> connect the past with now: &quot;If the city had built more homes, rents would be lower today.&quot;</li>
          <li><strong>The passive</strong> puts the process first, which suits Task 1: &quot;The bottles are washed and crushed.&quot;</li>
          <li><strong>Relative clauses</strong> join two short sentences: &quot;The scheme, which began in 2015, now covers ten cities.&quot;</li>
          <li><strong>Comparisons</strong> are the heart of Task 1: &quot;Twice as many people cycled in 2020 as in 2010.&quot;</li>
        </ul>
        <p>To find your own repeated mistakes, <Link href="/writing">write an answer</Link> and look at the corrections.</p>
      </section>
    </div>
  );
}
