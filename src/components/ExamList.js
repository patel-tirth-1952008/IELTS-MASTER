import Link from "next/link";

/** Every test of one skill, with its topics, as plain crawlable links. */
export default function ExamList({ exams }) {
  return (
    <ul className="divide-y divide-line border-y border-line">
      {exams.map((e) => (
        <li key={e.id}>
          <Link href={e.href} className="group flex items-center gap-4 py-4 sm:gap-6">
            <span className="w-24 shrink-0 font-bold text-ink group-hover:text-brand group-hover:underline">{e.title.replace(/^\w+ /, "")}</span>
            <span className="min-w-0 flex-1 text-[0.95rem]">{e.topics.join(" · ")}</span>
            <span className="hidden shrink-0 text-sm text-muted sm:inline">{e.durationMin} min</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
