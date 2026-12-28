import Link from "next/link";
import AdBanner from "@/components/AdBanner";
import Breadcrumbs from "@/components/Breadcrumbs";
import { mocks } from "@/lib/exams";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Mini IELTS Mock Tests: All Four Skills",
  description: "10 free mini IELTS mock tests. Practise listening, reading, writing and speaking in one go, with shorter texts, and get one estimated overall band.",
  path: "/mock-test",
});

export default function MockTestsPage() {
  return (
    <div className="page-wrap py-8 sm:py-10">
      <Breadcrumbs trail={[{ label: "Mini mock tests" }]} />
      <h1 className="type-h1">Mini mock tests</h1>
      <p className="type-lead mt-2 max-w-3xl">All four skills in one set, with one estimated overall band at the end. The question count is the same as in the real test, but the texts and recordings are much shorter, so a set takes about 90 minutes.</p>
      <ul className="mt-8 divide-y divide-line border-y border-line">
        {mocks.map((m) => (
          <li key={m.id}>
            <Link href={`/mock-test/${m.id}`} className="group block py-4 sm:flex sm:items-baseline sm:gap-6">
              <span className="block w-44 shrink-0 font-bold text-ink group-hover:text-brand group-hover:underline">{m.title}</span>
              <span className="text-[0.95rem]">{m.sections.find((s) => s.skill === "reading").topics.join(" · ")}</span>
            </Link>
          </li>
        ))}
      </ul>
      <AdBanner />
      <section className="prose-page mt-12 max-w-3xl">
        <h2>How the overall band works</h2>
        <p>Your overall band is the average of the four skills, rounded to the nearest half band. An average of 6.25 becomes 6.5 and an average of 6.75 becomes 7.</p>
        <h2>When to use a mini mock</h2>
        <p>Use one to practise switching between skills and to find your weakest one. For reading and listening at real length, take the full <Link href="/reading">reading tests</Link> and <Link href="/listening">listening tests</Link>.</p>
      </section>
    </div>
  );
}
