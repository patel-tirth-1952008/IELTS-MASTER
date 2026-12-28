"use client";

import Link from "next/link";
import RequireUser from "@/components/RequireUser";
import ProgressChart from "@/components/ProgressChart";
import { useUser } from "@/components/UserProvider";
import { describeExam } from "@/lib/labels";

const SKILLS = [["reading", "Reading"], ["listening", "Listening"], ["writing", "Writing"], ["speaking", "Speaking"]];
const date = (d) => new Date(d).toLocaleDateString(undefined, { day: "numeric", month: "short" });

function Dashboard() {
  const { user, stats, recent } = useUser();
  const target = user.targetBand ?? 7;
  const bands = SKILLS.map(([key, name]) => ({ key, name, band: stats?.[`${key}Avg`] ?? null }));
  const tried = bands.filter((b) => b.band !== null);
  const untried = bands.find((b) => b.band === null);
  const weakest = tried.length ? tried.reduce((a, b) => (b.band < a.band ? b : a)) : null;
  const next = !tried.length ? bands[0] : untried ?? weakest;

  return (
    <div className="page-wrap py-8 sm:py-10">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <h1 className="type-h1">Hello, {user.name?.split(" ")[0] ?? "there"}</h1>
        <Link href="/account" className="link">Account and privacy</Link>
      </div>

      <section className="warm-card mt-6 p-5 sm:p-7">
        <h2 className="type-h3">
          {!tried.length ? "Start with a reading test" : untried ? `You have not tried ${untried.name.toLowerCase()} yet` : `${weakest.name} is your lowest band`}
        </h2>
        <p className="mt-1">
          {!tried.length
            ? "It takes up to an hour and shows your level. Your bands will appear here."
            : untried
              ? "Try all four skills once, so you know where to spend your time."
              : `You average ${weakest.band.toFixed(1)}. Raising your lowest skill is usually the quickest way to a higher overall band.`}
        </p>
        <Link href={`/${next.key}`} className="btn-primary mt-4">Practise {next.name.toLowerCase()}</Link>
      </section>

      <section className="mt-8">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="type-h2">Your average bands</h2>
          <p className="text-sm">Goal <strong className="text-ink">{target}</strong>{stats?.studyStreak > 1 ? `. ${stats.studyStreak} days in a row` : ""}</p>
        </div>
        <dl className="mt-3 divide-y divide-line border-y border-line">
          {bands.map((b) => (
            <div key={b.key} className="grid grid-cols-[6.5rem_1fr_3.5rem] items-center gap-4 py-3">
              <dt className="font-bold text-ink">{b.name}</dt>
              <dd className="relative h-2.5 rounded-full bg-tint" aria-hidden="true">
                <span className="absolute inset-y-0 left-0 rounded-full bg-amber-500" style={{ width: `${((b.band ?? 0) / 9) * 100}%` }} />
                <span className="absolute -inset-y-1 w-0.5 bg-ink" style={{ left: `${(target / 9) * 100}%` }} />
              </dd>
              <dd className="type-score text-right text-xl">{b.band !== null ? b.band.toFixed(1) : <span className="text-sm font-normal text-muted">None</span>}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-2 text-sm text-muted">The upright line marks your goal.{tried.length === 4 ? ` Your estimated overall band is ${stats.averageBand?.toFixed(1)}.` : ""}</p>
      </section>

      <div className="mt-10 grid gap-10 lg:grid-cols-2">
        <section className="min-w-0">
          <h2 className="type-h2">Recent tests</h2>
          {recent.length === 0 ? (
            <div className="mt-3 rounded-lg border border-dashed border-line p-6">
              <p className="font-bold text-ink">Nothing here yet</p>
              <p className="mt-1">Every test you finish while signed in is saved here with its answers.</p>
              <Link href="/practice" className="btn-secondary mt-4">Choose a test</Link>
            </div>
          ) : (
            <ul className="mt-3 divide-y divide-line border-y border-line">
              {recent.map((r) => (
                <li key={r.id}>
                  <Link href={`/results?id=${r.id}`} className="group flex items-baseline gap-4 py-3">
                    <span className="min-w-0 flex-1 font-bold text-ink group-hover:text-brand group-hover:underline">{describeExam(r.examType, r.examId).name}</span>
                    <span className="text-sm text-muted">{date(r.createdAt)}</span>
                    <span className="font-bold tabular-nums text-ink">Band {r.bandScore ?? "none"}</span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>
        <section className="min-w-0">
          <h2 className="type-h2">Your last bands</h2>
          <ProgressChart recent={recent} target={target} />
        </section>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  return <RequireUser><Dashboard /></RequireUser>;
}
