import Link from "next/link";
import SkillHub from "@/components/SkillHub";
import { pageMetadata } from "@/lib/site";
import { COUNTS } from "@/lib/exams";

export const metadata = pageMetadata({
  title: "IELTS Speaking Practice: Cue Cards and Questions",
  description: `${COUNTS.speaking} free IELTS Speaking practice tests with Part 1 questions, Part 2 cue cards and Part 3 discussion, plus AI feedback on what you say.`,
  path: "/speaking",
});

export default function SpeakingPage() {
  return (
    <SkillHub skill="speaking" label="Speaking" title="IELTS Speaking practice" lead="Answer Part 1, 2 and 3 questions out loud. Your browser turns your speech into text, and the AI comments on fluency, vocabulary and grammar.">
      <h2>The three parts</h2>
      <ul>
        <li><strong>Part 1, 4 to 5 minutes:</strong> familiar topics such as home, work and hobbies. Give two or three sentences, not one word.</li>
        <li><strong>Part 2, 3 to 4 minutes:</strong> a cue card. You get one minute to make notes and then speak for up to two minutes.</li>
        <li><strong>Part 3, 4 to 5 minutes:</strong> a discussion that builds on Part 2. Give a reason and an example each time.</li>
      </ul>
      <h2>What the AI can and cannot tell you</h2>
      <p>It reads a transcript of your answer. It can judge whether you develop ideas, repeat words or make grammar mistakes. It cannot hear you, so it does not score pronunciation, which is a quarter of the real speaking band. Record yourself or speak with a teacher for that.</p>
      <p>Your voice is not sent to us or stored by us. Some browsers, such as Chrome, use their own online service to turn speech into text.</p>
      <p>For the long turn, read the <Link href="/guides/speaking-cue-cards">cue card guide</Link>. For the questions, read the <Link href="/guides/speaking-part-1-3">Part 1 and 3 guide</Link>.</p>
    </SkillHub>
  );
}
