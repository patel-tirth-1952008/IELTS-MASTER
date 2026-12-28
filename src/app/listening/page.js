import Link from "next/link";
import SkillHub from "@/components/SkillHub";
import { pageMetadata } from "@/lib/site";
import { COUNTS } from "@/lib/exams";

export const metadata = pageMetadata({
  title: "IELTS Listening Practice Tests with Transcripts",
  description: `${COUNTS.listening} free IELTS-style Listening practice tests. 4 sections and 40 questions each, with transcripts, answers and an estimated band.`,
  path: "/listening",
});

export default function ListeningPage() {
  return (
    <SkillHub skill="listening" label="Listening" title="IELTS Listening practice tests" lead="Four sections and 40 gap-fill questions per test. Your browser reads the audio aloud, so you can change the voice and speed. The transcript stays hidden until you want it.">
      <h2>What happens in each section</h2>
      <ul>
        <li><strong>Section 1:</strong> two people arrange something ordinary, such as a room or a booking. Expect names, numbers and dates.</li>
        <li><strong>Section 2:</strong> one person gives practical information, such as a tour or an introduction for volunteers.</li>
        <li><strong>Section 3:</strong> students and a tutor discuss a project. Listen for who agrees and who changes their mind.</li>
        <li><strong>Section 4:</strong> a short lecture. There is no pause in the middle, so read all the questions first.</li>
      </ul>
      <h2>Three habits that save marks</h2>
      <ul>
        <li><strong>Read ahead.</strong> Before each section, decide what kind of word fits each gap: a name, a number, a noun.</li>
        <li><strong>Wait for the correction.</strong> Speakers often say &quot;Wednesday, no, sorry, Thursday&quot;. The second answer is the right one.</li>
        <li><strong>Keep to the word limit.</strong> If it says no more than two words, three words score nothing.</li>
      </ul>
      <p>On paper you get 10 minutes at the end to copy your answers. On computer you get about 2 minutes to check them. Read the <Link href="/guides/listening-tips">listening guide</Link> for every question type.</p>
      <h2>About the audio here</h2>
      <p>These tests use your browser&apos;s built-in voice, not recordings of actors. That is good for training your ear on numbers, spelling and detail. Before your exam, also listen to real speakers with different accents.</p>
    </SkillHub>
  );
}
