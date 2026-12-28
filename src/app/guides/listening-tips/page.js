import { Headphones } from 'lucide-react';
import { pageMetadata } from '@/lib/site';
import GuideShell, { GSection, GCard } from '@/components/GuideShell';

export const metadata = pageMetadata({
  title: 'IELTS Listening Guide: Question Types & 12 Tips to Score Band 8+',
  description:
    'Understand the four IELTS Listening sections and every question type, then use 12 practical tips — prediction, keyword tracking, spelling and distractor-spotting — to score Band 8 or higher.',
  path: '/guides/listening-tips',
  type: 'article',
});

export default function ListeningTipsGuide() {
  return (
    <GuideShell
      eyebrow="Listening Strategy"
      eyebrowIcon={Headphones}
      title="IELTS Listening: Question Types and 12 Tips for Band 8+"
      intro="The Listening test is 30 minutes of audio (plus transfer time on paper), split into four sections of increasing difficulty, with 40 questions in total. You hear each recording only once. This guide breaks down the sections, every question type, and the habits that separate Band 6 from Band 8."
      backHref="/listening"
      backLabel="Back to Listening Practice"
      ctaHref="/practice/listening"
      ctaLabel="Take a Free Listening Test"
      nextHref="/guides/band-score-chart"
      nextLabel="Band Score Chart"
    >
      <GSection title="The four sections">
        <GCard title="Section 1 — everyday conversation">
          <p>A dialogue in a social context (e.g. booking a hotel, joining a club). Mostly form-filling: names, dates, prices, phone numbers. The easiest section — aim for full marks here.</p>
        </GCard>
        <GCard title="Section 2 — a monologue on a social topic">
          <p>One speaker (e.g. a tour guide, a talk about local facilities). Often maps, labelling and multiple choice.</p>
        </GCard>
        <GCard title="Section 3 — academic discussion">
          <p>Two to four speakers (e.g. students and a tutor discussing an assignment). Faster, with opinions and multiple choice — the hardest to follow.</p>
        </GCard>
        <GCard title="Section 4 — an academic lecture">
          <p>A single speaker delivering a university-style lecture. Usually note or sentence completion, with no break in the middle. Prediction is key.</p>
        </GCard>
      </GSection>

      <GSection title="The question types">
        <GCard>
          <ul className="list-disc pl-4 space-y-1">
            <li><strong>Form / note / table / flow-chart completion</strong> — write a word or number from the audio.</li>
            <li><strong>Sentence completion</strong> — complete a sentence within a word limit.</li>
            <li><strong>Multiple choice</strong> — one answer from three options, or several from a longer list.</li>
            <li><strong>Matching</strong> — match items to a set of options.</li>
            <li><strong>Map / plan / diagram labelling</strong> — follow directions and locations.</li>
            <li><strong>Short-answer questions</strong> — answer within the stated word limit.</li>
          </ul>
        </GCard>
        <p className="text-sm text-slate-600">
          Always obey the word limit (“NO MORE THAN TWO WORDS AND/OR A NUMBER”). Writing three words makes a correct answer
          wrong.
        </p>
      </GSection>

      <GSection title="12 tips to score Band 8+">
        <div className="grid sm:grid-cols-2 gap-4">
          <GCard title="Before the audio">
            <ol className="list-decimal pl-4 space-y-1">
              <li>Use the preparation time to <strong>read the questions</strong> and underline keywords.</li>
              <li><strong>Predict</strong> the type of answer — a name, number, date, place or noun?</li>
              <li>Note the <strong>word limit</strong> for each question.</li>
              <li>Look at <strong>headings and labels</strong> on maps before the audio starts.</li>
            </ol>
          </GCard>
          <GCard title="While listening">
            <ol className="list-decimal pl-4 space-y-1" start={5}>
              <li>Listen for <strong>paraphrase</strong>, not the exact question words.</li>
              <li>Watch for <strong>distractors</strong> — speakers correct themselves (“actually, make that Tuesday”).</li>
              <li>If you miss one, <strong>let it go</strong> immediately and catch the next.</li>
              <li>Follow <strong>signpost words</strong>: however, but, in fact, finally.</li>
            </ol>
          </GCard>
          <GCard title="Accuracy">
            <ol className="list-decimal pl-4 space-y-1" start={9}>
              <li>Check <strong>singular vs plural</strong> — “book” and “books” are different answers.</li>
              <li>Spell correctly — <strong>wrong spelling = wrong answer</strong>.</li>
            </ol>
          </GCard>
          <GCard title="Transfer &amp; mindset">
            <ol className="list-decimal pl-4 space-y-1" start={11}>
              <li>On paper, use the <strong>10 minutes transfer time</strong> to copy answers carefully.</li>
              <li><strong>Never leave a blank</strong> — guess; there’s no negative marking.</li>
            </ol>
          </GCard>
        </div>
      </GSection>

      <GSection title="How to practise for a real score jump">
        <p>
          Passive listening (podcasts, shows) builds comfort, but it won’t move your band on its own. The fastest gains come
          from <strong>timed, test-style practice</strong> where you answer under exam conditions, then review every mistake:
          was it spelling, a distractor, a missed paraphrase, or losing your place? Patterns in your errors tell you exactly
          what to fix. Do a full section every day for two weeks and track the error type each time.
        </p>
      </GSection>
    </GuideShell>
  );
}
