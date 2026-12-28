import Link from "next/link";
import AdBanner from "@/components/AdBanner";
import Breadcrumbs from "@/components/Breadcrumbs";
import { COUNTS } from "@/lib/exams";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "IELTS Practice: Choose a Skill",
  description: "Choose free IELTS practice by skill and by the time you have: reading, listening, writing, speaking, mini mock tests, vocabulary and grammar.",
  path: "/practice",
});

const ROWS = [
  ["/reading", "Reading test", "60 min", `${COUNTS.reading} tests. Three passages, 40 questions, answers explained.`],
  ["/listening", "Listening test", "30 min", `${COUNTS.listening} tests. Four sections, 40 questions, transcript included.`],
  ["/writing", "Writing test", "60 min", `${COUNTS.writing} tests. Task 1 and Task 2 with AI feedback. Needs a free account.`],
  ["/speaking", "Speaking test", "15 min", `${COUNTS.speaking} tests. Questions and cue cards with AI feedback. Needs a free account.`],
  ["/mock-test", "Mini mock test", "90 min", `${COUNTS.mocks} sets. All four skills with shorter texts.`],
  ["/vocab", "Vocabulary cards", "10 min", "Useful academic words with examples."],
  ["/grammar", "Grammar practice", "10 min", "Short questions on the structures IELTS rewards."],
];

export default function PracticePage() {
  return (
    <div className="page-wrap py-8 sm:py-10">
      <Breadcrumbs trail={[{ label: "Practice" }]} />
      <h1 className="type-h1">What do you want to practise?</h1>
      <p className="type-lead mt-2 max-w-3xl">Not sure? Start with a reading test. It needs no microphone, no account, and it shows your level in an hour.</p>
      <ul className="mt-8 divide-y divide-line border-y border-line">
        {ROWS.map(([href, name, time, text]) => (
          <li key={href}>
            <Link href={href} className="group grid gap-x-6 gap-y-1 py-5 sm:grid-cols-[13rem_1fr_auto] sm:items-baseline">
              <span className="text-lg font-bold text-ink group-hover:text-brand group-hover:underline">{name}</span>
              <span>{text}</span>
              <span className="text-sm text-muted">{time}</span>
            </Link>
          </li>
        ))}
      </ul>
      <AdBanner />
    </div>
  );
}
