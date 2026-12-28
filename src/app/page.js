import Link from "next/link";
import AdBanner from "@/components/AdBanner";
import JsonLd from "@/components/JsonLd";
import TryQuestion from "@/components/TryQuestion";
import { COUNTS } from "@/lib/exams";
import { pageMetadata, siteJsonLd } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Free IELTS Practice Tests with Answers | IELTS Master",
  description: `${COUNTS.practice} free IELTS Academic practice tests for reading, listening, writing and speaking. Check your answers and get an estimated band straight away.`,
  path: "/",
  absolute: true,
});

const SKILLS = [
  ["/reading", "Reading", COUNTS.reading, "3 passages and 40 questions each. Every answer comes with an explanation."],
  ["/listening", "Listening", COUNTS.listening, "4 sections and 40 questions each. Your browser reads the audio at the speed you choose."],
  ["/writing", "Writing", COUNTS.writing, "A chart and an essay each. AI corrects phrases from your own text."],
  ["/speaking", "Speaking", COUNTS.speaking, "Parts 1, 2 and 3. Speak out loud and get comments on what you said."],
];

const MISTAKES = [
  ["Learning essays by heart", "Examiners recognise memorised essays, and they rarely answer the question that was asked. Learn a structure, not sentences."],
  ["Missing the plural", "If the answer is \"books\" and you write \"book\", you lose the mark. Check the grammar around every gap."],
  ["Forcing rare words", "A simple word used correctly scores better than an impressive word used wrongly."],
];

const FAQ = [
  ["Is it really free?", "Yes. There is nothing to buy and we never ask for a card. The site is paid for by ads, if you allow them."],
  ["Do I need an account?", "Not for reading and listening. You need a free account for AI feedback on writing and speaking, and to save your scores."],
  ["How accurate is the AI band?", "It is an estimate for practice. The AI looks at the public IELTS criteria, but it can differ from a real examiner. Use it to find what to fix, not to predict your result."],
  ["Is this Academic or General Training?", "Academic. Listening and Speaking are the same in both versions, so those tests are useful for General Training too."],
  ["How many correct answers do I need for band 7?", "About 30 out of 40 in both Academic Reading and Listening. The exact number changes slightly from test to test."],
  ["How long is an IELTS result valid?", "Most universities and visa offices accept a result for two years after the test date. Check the rule of the place you are applying to."],
];

export default function Home() {
  return (
    <>
      <JsonLd data={siteJsonLd()} />
      <div className="page-wrap grid gap-10 py-10 sm:py-16 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-14">
        <div>
          <h1 className="type-hero">Take an IELTS practice test now. See your band when you finish.</h1>
          <p className="type-lead mt-5 max-w-xl">{COUNTS.practice} free Academic practice tests with answers and explanations. Start without an account.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/reading/test-1" className="btn-primary">Start a reading test</Link>
            <Link href="/practice" className="btn-secondary">Choose another skill</Link>
          </div>
        </div>
        <TryQuestion />
      </div>

      <section className="page-wrap py-8">
        <h2 className="type-h2">Pick a skill</h2>
        <ul className="mt-4 divide-y divide-line border-y border-line">
          {SKILLS.map(([href, name, count, text]) => (
            <li key={href}>
              <Link href={href} className="group grid gap-x-6 gap-y-1 py-5 sm:grid-cols-[11rem_1fr_auto] sm:items-baseline">
                <span className="text-xl font-bold text-ink group-hover:text-brand group-hover:underline">{name}</span>
                <span>{text}</span>
                <span className="text-sm font-bold text-brand">{count} tests</span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-4">Short on time? Do a <Link href="/mock-test" className="link">mini mock test</Link> with all four skills in about 90 minutes.</p>
      </section>

      <div className="page-wrap"><AdBanner /></div>

      <section className="mt-8 border-y border-line bg-tint">
        <div className="page-wrap grid gap-8 py-12 lg:grid-cols-[1fr_1.2fr] lg:gap-14">
          <div>
            <h2 className="type-h2">Feedback on your own sentences</h2>
            <p className="mt-3">A band alone does not tell you what to fix. After each essay you get four scores, corrections taken from your text, and three things to work on next.</p>
            <Link href="/writing/test-1" className="btn-secondary mt-5">Write an answer</Link>
          </div>
          <figure className="warm-card p-5 sm:p-6">
            <figcaption className="text-sm text-muted">Example of a correction</figcaption>
            <p className="mt-3 text-bad"><del>Nowadays, technology make our life more easier.</del></p>
            <p className="mt-1 font-bold text-good">Technology makes our lives easier.</p>
            <p className="mt-3 text-[0.95rem]">&quot;Technology&quot; is singular, so the verb needs an s. &quot;Easier&quot; is already comparative, so &quot;more&quot; is not needed. Starting with &quot;nowadays&quot; adds nothing.</p>
          </figure>
        </div>
      </section>

      <section className="page-wrap grid gap-10 py-12 lg:grid-cols-2 lg:gap-14">
        <div>
          <h2 className="type-h2">Academic or General Training?</h2>
          <p className="mt-3"><strong className="text-ink">Academic</strong> is for university and professional registration. Reading has three long passages, and Writing Task 1 describes a chart, table, map or process.</p>
          <p className="mt-3"><strong className="text-ink">General Training</strong> is for work and migration. Reading uses notices, adverts and workplace texts, and Writing Task 1 is a letter.</p>
          <p className="mt-3">Listening, Speaking and Writing Task 2 work the same way in both. Ask the university or visa office which one it wants before you book.</p>
        </div>
        <div>
          <h2 className="type-h2">Three mistakes that cost marks</h2>
          <dl className="mt-3 space-y-4">
            {MISTAKES.map(([t, d]) => (
              <div key={t}><dt className="font-bold text-ink">{t}</dt><dd className="mt-0.5">{d}</dd></div>
            ))}
          </dl>
        </div>
      </section>

      <section className="page-wrap pb-4">
        <h2 className="type-h2">Questions people ask</h2>
        <div className="mt-4 max-w-4xl divide-y divide-line border-y border-line">
          {FAQ.map(([q, a]) => (
            <details key={q} className="group py-4">
              <summary className="cursor-pointer font-bold text-ink hover:text-brand">{q}</summary>
              <p className="mt-2 max-w-prose">{a}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
