import Link from "next/link";
import TextPage from "@/components/TextPage";
import { COUNTS } from "@/lib/exams";
import { pageMetadata, SITE } from "@/lib/site";

export const metadata = pageMetadata({
  title: "About the Site and How Scoring Works",
  description: "Who IELTS Master is for, where the practice tests come from, how the estimated bands are worked out, and what the AI feedback cannot do.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <TextPage title="About IELTS Master">
      <p>IELTS preparation can cost more than the test itself. IELTS Master is an independent site, run by {SITE.owner} in India, that gives you practice tests and feedback for free.</p>
      <h2>What you can do here</h2>
      <ul>
        <li>Take {COUNTS.reading} reading and {COUNTS.listening} listening tests, 40 questions each, without an account.</li>
        <li>Get AI feedback on {COUNTS.writing} writing tests and {COUNTS.speaking} speaking tests with a free account.</li>
        <li>Save your scores and see which skill needs the most work.</li>
      </ul>
      <h2>Where the tests come from</h2>
      <p>The passages, questions and tasks are written for this site, partly with the help of AI. They follow the format of IELTS Academic, but they are not past papers. Figures in charts are invented for practice. If you find a mistake, please <Link href="/contact">tell us</Link> and we will fix it.</p>
      <h2>How the bands are worked out</h2>
      <p><strong>Reading and listening:</strong> we count your correct answers out of 40 and use a typical IELTS conversion table. The real boundary moves by a mark or two between tests. You can see the table in the <Link href="/guides/band-score-chart">band score chart</Link>.</p>
      <p><strong>Writing:</strong> an AI model reads your answer with the question and any chart, and estimates a band for each of the four public criteria. We average them and round down to a half band.</p>
      <p><strong>Speaking:</strong> the same, using a transcript of what you said. Pronunciation is not marked, because the AI cannot hear you.</p>
      <h2>What the AI cannot do</h2>
      <p>AI feedback is good at finding repeated grammar mistakes, unclear structure and missing parts of an answer. It can also be wrong. Its bands have not been compared with those of certified examiners, so do not use them to decide whether you are ready for an important deadline. Ask a teacher to check at least one essay before you book.</p>
      <h2>How the site is paid for</h2>
      <p>Hosting and AI marking cost money. We cover that with ads from Google, which appear only if you accept them. We do not sell courses, and we do not sell your data.</p>
    </TextPage>
  );
}
