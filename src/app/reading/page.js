import Link from "next/link";
import SkillHub from "@/components/SkillHub";
import { pageMetadata } from "@/lib/site";
import { COUNTS } from "@/lib/exams";

export const metadata = pageMetadata({
  title: "IELTS Reading Practice Tests with Answers",
  description: `${COUNTS.reading} free IELTS Academic Reading practice tests. Each has 3 passages, 40 questions, a timer, answers with explanations and an estimated band.`,
  path: "/reading",
});

export default function ReadingPage() {
  return (
    <SkillHub skill="reading" label="Reading" title="IELTS Reading practice tests" lead="Each test has 3 passages and 40 questions, like IELTS Academic Reading. You see every answer with an explanation and an estimated band as soon as you submit.">
      <h2>How to spend your 60 minutes</h2>
      <p>There is no extra time to copy answers in Reading, on paper or on computer. The passages usually get harder, so do not split the hour equally.</p>
      <ul>
        <li><strong>Passage 1:</strong> about 17 minutes. Often factual. Collect easy marks and move on.</li>
        <li><strong>Passage 2:</strong> about 20 minutes. Often about work, science or education, with matching tasks.</li>
        <li><strong>Passage 3:</strong> about 23 minutes. Longer sentences and opinions. Keep your best attention for it.</li>
      </ul>
      <h2>True, False and Not Given</h2>
      <p>This question type costs people more marks than any other. Decide with the text only, never with what you already know.</p>
      <ul>
        <li><strong>True:</strong> the passage says the same thing in other words.</li>
        <li><strong>False:</strong> the passage says something that makes the statement impossible.</li>
        <li><strong>Not Given:</strong> the passage does not answer the question, even if the topic is mentioned.</li>
      </ul>
      <p>A quick check: if you cannot point to the exact sentence that proves it wrong, it is Not Given.</p>
      <h2>What score do you need?</h2>
      <p>In Academic Reading, about 30 correct answers out of 40 is band 7 and about 35 is band 8. The <Link href="/guides/band-score-chart">band score chart</Link> has the full table. These tests follow the Academic format. General Training uses different texts and a stricter table.</p>
    </SkillHub>
  );
}
