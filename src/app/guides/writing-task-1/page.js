import { PenTool } from 'lucide-react';
import { pageMetadata } from '@/lib/site';
import GuideShell, { GSection, GCard } from '@/components/GuideShell';

export const metadata = pageMetadata({
  title: 'IELTS Writing Task 1 Academic Guide: Describe Graphs, Charts & Processes',
  description:
    'Learn the exact structure for IELTS Academic Writing Task 1: how to write the introduction, overview and detail paragraphs, the best language for describing trends, and the mistakes that cap your band.',
  path: '/guides/writing-task-1',
  type: 'article',
});

export default function WritingTask1Guide() {
  return (
    <GuideShell
      eyebrow="Writing Task 1 · Academic"
      eyebrowIcon={PenTool}
      title="IELTS Writing Task 1: How to Describe Any Graph or Chart"
      intro="In Academic Task 1 you get 20 minutes to describe a graph, table, chart, map or process in at least 150 words. You are not asked for an opinion — you report and compare what the data shows. This guide gives you a reliable four-paragraph structure and the exact language examiners reward."
      backHref="/writing"
      backLabel="Back to Writing Practice"
      ctaHref="/practice/writing"
      ctaLabel="Practise Writing with AI Feedback"
      nextHref="/guides/writing-task-2"
      nextLabel="Writing Task 2 Guide"
    >
      <GSection title="The 4-paragraph structure that works for every chart">
        <GCard title="Paragraph 1 — Introduction (1 sentence)">
          <p>
            Paraphrase the question statement: change the wording but keep the meaning. State what the visual shows, the
            units, and the time period. Example: <em>“The line graph illustrates how much electricity was produced from
            four sources in Germany between 2000 and 2020, measured in terawatt-hours.”</em>
          </p>
        </GCard>
        <GCard title="Paragraph 2 — Overview (2 sentences, no numbers)">
          <p>
            This is the single most important paragraph for your band. Describe the <strong>2–3 biggest, most general
            trends</strong> — the highest and lowest values, the overall direction, the biggest change — without any
            specific figures. Start it with <em>“Overall, …”</em>. You cannot reach Band 6 without a clear overview.
          </p>
        </GCard>
        <GCard title="Paragraphs 3 &amp; 4 — Detail (with data)">
          <p>
            Group the data logically and support each point with specific figures. One paragraph per logical group — for
            example, rising categories in one paragraph and falling ones in the next, or two time periods. Compare numbers
            rather than listing them one by one.
          </p>
        </GCard>
      </GSection>

      <GSection title="Language for describing trends">
        <div className="grid sm:grid-cols-2 gap-4">
          <GCard title="Going up">
            <p>rise, increase, climb, surge, grow, jump, rocket, soar; <em>a rise, an upward trend, growth</em></p>
          </GCard>
          <GCard title="Going down">
            <p>fall, decrease, decline, drop, dip, plummet, slump; <em>a fall, a downward trend, a reduction</em></p>
          </GCard>
          <GCard title="No big change">
            <p>remain stable, stay constant, level off, plateau, hold steady, fluctuate around</p>
          </GCard>
          <GCard title="Degree &amp; speed">
            <p>
              <strong>Big:</strong> sharply, dramatically, significantly, considerably. <strong>Small:</strong> slightly,
              gradually, marginally, steadily.
            </p>
          </GCard>
        </div>
        <p>
          Use the <strong>verb + adverb</strong> pattern (“sales <em>rose sharply</em>”) and the equivalent
          <strong> adjective + noun</strong> pattern (“there was <em>a sharp rise</em> in sales”). Varying between the two
          lifts your Lexical Resource and Grammatical Range scores.
        </p>
      </GSection>

      <GSection title="Special cases">
        <GCard title="Maps (describe change over time or location)">
          <p>
            Use the passive and prepositions of place: <em>was built, was replaced by, was demolished, was converted into;
            to the north of, adjacent to, on the outskirts of</em>.
          </p>
        </GCard>
        <GCard title="Processes (describe the stages)">
          <p>
            Use sequencing words and the passive: <em>first, next, subsequently, following this, finally; the material is
            heated, the mixture is poured</em>. Count the stages in your overview.
          </p>
        </GCard>
      </GSection>

      <GSection title="Common mistakes that cap your band">
        <GCard>
          <ul className="list-disc pl-4 space-y-1">
            <li><strong>No overview</strong> — the fastest way to stay stuck at Band 5.</li>
            <li><strong>Giving your opinion</strong> — Task 1 is factual; save opinions for Task 2.</li>
            <li><strong>Listing every number</strong> instead of comparing and grouping.</li>
            <li><strong>Copying words</strong> straight from the question instead of paraphrasing.</li>
            <li><strong>Writing under 150 words</strong> — this is penalised. Aim for 160–190.</li>
            <li><strong>Wrong tenses</strong> — match the time frame of the data (past, present or future).</li>
          </ul>
        </GCard>
      </GSection>

      <GSection title="Timing plan (20 minutes)">
        <p>
          Spend ~3 minutes analysing and planning, ~15 minutes writing, and ~2 minutes checking tenses, singular/plural and
          spelling. Then move on — Task 2 carries more marks, so never let Task 1 eat into it.
        </p>
      </GSection>
    </GuideShell>
  );
}
