import Link from "next/link";
import SkillHub from "@/components/SkillHub";
import { pageMetadata } from "@/lib/site";
import { COUNTS } from "@/lib/exams";

export const metadata = pageMetadata({
  title: "IELTS Writing Practice with AI Feedback",
  description: `${COUNTS.writing} free IELTS Academic Writing tests with charts for Task 1, essay questions for Task 2, sample answers, and AI feedback with an estimated band.`,
  path: "/writing",
});

export default function WritingPage() {
  return (
    <SkillHub skill="writing" label="Writing" title="IELTS Writing practice with AI feedback" lead="Write a Task 1 report and a Task 2 essay. The AI gives an estimated band for each of the four public criteria, corrects phrases from your own text and tells you what to work on next.">
      <h2>How writing is marked</h2>
      <p>In the real test, trained examiners mark both tasks on four criteria. Each counts for a quarter of the task.</p>
      <ul>
        <li><strong>Task achievement or response:</strong> did you answer everything that was asked? Task 1 needs a clear overview. Task 2 needs a clear position.</li>
        <li><strong>Coherence and cohesion:</strong> one main idea per paragraph, in an order the reader can follow.</li>
        <li><strong>Lexical resource:</strong> precise words used correctly. A rare word in the wrong place lowers this score.</li>
        <li><strong>Grammatical range and accuracy:</strong> a mix of sentence types, with few mistakes.</li>
      </ul>
      <p>Task 2 counts twice as much as Task 1, so give it 40 of your 60 minutes.</p>
      <h2>Use the feedback well</h2>
      <p>Pick one point from the feedback, rewrite the same answer and send it again. Fixing one habit in three essays helps more than writing three new essays with the same mistake.</p>
      <p>For structure, read the <Link href="/guides/writing-task-1">Task 1 guide</Link> and the <Link href="/guides/writing-task-2">Task 2 guide</Link>. AI feedback needs a free account.</p>
    </SkillHub>
  );
}
