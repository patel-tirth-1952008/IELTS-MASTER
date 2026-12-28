import GuideShell, { GSection } from "@/components/GuideShell";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "IELTS Writing Task 2 Guide with a Sample Essay",
  description: "How to plan and write an IELTS Task 2 essay in 40 minutes: question types, a four-paragraph structure, a full sample essay and what makes it work.",
  path: "/guides/writing-task-2",
  type: "article",
});

export default function WritingTask2Guide() {
  return (
    <GuideShell path="/guides/writing-task-2" title="IELTS Writing Task 2: plan, structure and a sample essay" intro="You have 40 minutes to write at least 250 words, and this task counts twice as much as Task 1. A clear plan saves more time than fast writing." ctaHref="/writing/test-1" ctaLabel="Write an essay and get feedback">
      <GSection title="First, find out what the question wants">
        <p>Most low bands for Task Response come from answering a slightly different question. Underline the instruction before you plan.</p>
        <ul>
          <li><strong>To what extent do you agree or disagree?</strong> Give your opinion and keep it the same all the way through.</li>
          <li><strong>Discuss both views and give your own opinion.</strong> Explain both sides fairly, and say clearly which one you support.</li>
          <li><strong>Do the advantages outweigh the disadvantages?</strong> Describe both, then decide which side is stronger. A list without a decision is not enough.</li>
          <li><strong>What are the causes, and what can be done?</strong> Answer both parts with about the same amount of detail.</li>
          <li><strong>Two direct questions.</strong> Give each question its own body paragraph.</li>
        </ul>
      </GSection>
      <GSection title="A 40-minute plan">
        <ul>
          <li><strong>5 minutes:</strong> choose a position, two main ideas, and one example for each.</li>
          <li><strong>30 minutes:</strong> write four paragraphs.</li>
          <li><strong>5 minutes:</strong> check verbs, plurals and articles. These are the mistakes you can still fix quickly.</li>
        </ul>
      </GSection>
      <GSection title="The four paragraphs">
        <h3>1. Introduction, about 40 words</h3>
        <p>Say the topic in your own words, then give your answer to the question. Do not promise what the essay will do. Just say what you think.</p>
        <h3>2. First main idea, about 90 words</h3>
        <p>Begin with the idea in one sentence. Explain why it is true. Then give a specific example and say what it shows.</p>
        <h3>3. Second main idea, about 90 words</h3>
        <p>Build it the same way. If the question asks for both sides, the other side goes here.</p>
        <h3>4. Conclusion, about 30 words</h3>
        <p>Repeat your answer in different words. Add nothing new.</p>
      </GSection>
      <GSection title="A sample essay">
        <p><strong>Question:</strong> Some people think that children should start learning a foreign language at primary school rather than at secondary school. Do the advantages of this outweigh the disadvantages?</p>
        <div className="warm-card prose-page p-5 sm:p-6">
          <p>In many countries, children now meet a second language in their first years at school. Although this puts pressure on teachers and timetables, I believe that the benefits are considerably greater than the problems.</p>
          <p>The main drawback is practical. Primary teachers are usually trained to teach every subject, and few of them speak a foreign language well. If lessons are led by someone who is not confident, pupils may learn poor pronunciation that is difficult to correct later. There is also the question of time. Every hour spent on a new language is an hour taken from reading or mathematics, and some children already struggle with these.</p>
          <p>However, these problems can be solved, whereas the opportunity cannot be repeated. Young children copy sounds easily and are rarely embarrassed by mistakes, so they speak much more in class than teenagers do. A child who sings, plays and tells stories in another language for five years reaches secondary school with a good accent and, more importantly, without fear. This matters because confidence is what many adult learners say they lack. Learning about how other people live can also make children more open to classmates from different backgrounds.</p>
          <p>In conclusion, an early start demands better training and careful planning. Nevertheless, because it uses an age at which languages come naturally, its advantages clearly outweigh its disadvantages.</p>
        </div>
      </GSection>
      <GSection title="Why this essay works">
        <ul>
          <li><strong>It answers the question.</strong> The opinion is in the introduction, supported in the third paragraph and repeated at the end.</li>
          <li><strong>Each paragraph has one job.</strong> Problems first, then benefits, with a link between them: &quot;these problems can be solved, whereas the opportunity cannot be repeated&quot;.</li>
          <li><strong>The words are precise, not rare.</strong> &quot;Led by someone who is not confident&quot; is simple and exact.</li>
          <li><strong>Sentence types vary.</strong> It uses conditionals, relative clauses, comparisons and a few short sentences.</li>
        </ul>
      </GSection>
      <GSection title="Mistakes that keep people at band 6">
        <ul>
          <li>Giving three or four ideas with no explanation. Two developed ideas score higher.</li>
          <li>Starting every sentence with a linking word. Use one only when the link is not already clear.</li>
          <li>Inventing statistics. Examiners do not check facts, but a believable everyday example is easier to write well.</li>
          <li>Writing fewer than 250 words, or running out of time before the conclusion.</li>
        </ul>
      </GSection>
    </GuideShell>
  );
}
