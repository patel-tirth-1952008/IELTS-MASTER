import Link from "next/link";
import AdBanner from "@/components/AdBanner";
import Breadcrumbs from "@/components/Breadcrumbs";
import ExamList from "@/components/ExamList";
import { listExams } from "@/lib/exams";

/** Landing page of one skill: start button, all tests, then the how-to. */
export default function SkillHub({ skill, label, title, lead, children }) {
  const exams = listExams(skill);
  return (
    <div className="page-wrap py-8 sm:py-10">
      <Breadcrumbs trail={[{ label }]} />
      <h1 className="type-h1">{title}</h1>
      <p className="type-lead mt-2 max-w-3xl">{lead}</p>
      <Link href={exams[0].href} className="btn-primary mt-5">Start {label.toLowerCase()} test 1</Link>
      <section className="mt-10">
        <h2 className="type-h2 mb-4">All {exams.length} {label.toLowerCase()} tests</h2>
        <ExamList exams={exams} />
      </section>
      <AdBanner />
      <section className="prose-page mt-12 max-w-3xl">{children}</section>
    </div>
  );
}
