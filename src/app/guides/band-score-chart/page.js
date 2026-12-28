import { BarChart3 } from 'lucide-react';
import { pageMetadata } from '@/lib/site';
import GuideShell, { GSection, GCard } from '@/components/GuideShell';

export const metadata = pageMetadata({
  title: 'IELTS Band Score Chart: Raw Score to Band Conversion (Reading & Listening)',
  description:
    'IELTS band score chart for 2026: how your raw score out of 40 converts to a band in Academic Reading, General Reading and Listening, plus how Writing, Speaking and your overall band are calculated.',
  path: '/guides/band-score-chart',
  type: 'article',
});

function Table({ head, rows }) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-[#EBE3D5]">
      <table className="w-full min-w-[320px] text-sm">
        <thead>
          <tr className="bg-[#FAF6EE] text-slate-800">
            {head.map((h) => (
              <th key={h} className="text-left font-bold px-4 py-2.5 border-b border-[#EBE3D5]">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className={i % 2 ? 'bg-white' : 'bg-[#FCFBF7]'}>
              {r.map((c, j) => (
                <td key={j} className={`px-4 py-2 border-b border-slate-100 ${j === 1 ? 'font-bold text-amber-700' : 'text-slate-700'}`}>{c}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function BandScoreChartGuide() {
  return (
    <GuideShell
      eyebrow="Scoring Explained"
      eyebrowIcon={BarChart3}
      title="IELTS Band Score Chart: How Raw Scores Become Bands"
      intro="Reading and Listening are each marked out of 40 raw points, which are then converted to a band on the 9-point IELTS scale. This guide gives you the raw-score conversion for Academic Reading, General Training Reading and Listening, and explains exactly how your Writing, Speaking and overall band are worked out."
      backHref="/practice"
      backLabel="Back to Practice"
      ctaHref="/practice/reading"
      ctaLabel="Take a Free Reading Test"
      nextHref="/guides/listening-tips"
      nextLabel="Listening Tips Guide"
    >
      <GSection title="How IELTS scoring works in one minute">
        <p>
          IELTS reports a band from <strong>1 to 9</strong> (in half-band steps) for each of the four skills — Listening,
          Reading, Writing and Speaking — plus one <strong>Overall Band Score</strong>. Listening and Reading are objective:
          you earn one raw mark per correct answer out of 40, and that raw total is mapped to a band. Writing and Speaking
          are judged by a certified examiner against four equally-weighted criteria. There is <strong>no penalty for wrong
          answers</strong>, so you should answer every question.
        </p>
      </GSection>

      <GSection title="Academic Reading: raw score → band">
        <p>Approximate conversion for the Academic Reading paper (40 questions):</p>
        <Table
          head={['Raw score / 40', 'Band']}
          rows={[
            ['39–40', '9.0'], ['37–38', '8.5'], ['35–36', '8.0'], ['33–34', '7.5'],
            ['30–32', '7.0'], ['27–29', '6.5'], ['23–26', '6.0'], ['19–22', '5.5'],
            ['15–18', '5.0'], ['13–14', '4.5'], ['10–12', '4.0'],
          ]}
        />
        <p className="text-xs text-slate-500">
          Note the jumps near the top: moving from Band 7 to Band 8 needs only about five more correct answers, so the last
          few marks are the most valuable. Conversions are approximate and vary slightly between test versions.
        </p>
      </GSection>

      <GSection title="General Training Reading: raw score → band">
        <p>
          General Training Reading is scaled more strictly than Academic because the texts are easier, so you need more
          correct answers for the same band:
        </p>
        <Table
          head={['Raw score / 40', 'Band']}
          rows={[
            ['40', '9.0'], ['39', '8.5'], ['37–38', '8.0'], ['36', '7.5'],
            ['34–35', '7.0'], ['32–33', '6.5'], ['30–31', '6.0'], ['27–29', '5.5'],
            ['23–26', '5.0'], ['19–22', '4.5'], ['15–18', '4.0'],
          ]}
        />
      </GSection>

      <GSection title="Listening: raw score → band">
        <p>The Listening test is the same for Academic and General Training candidates (40 questions):</p>
        <Table
          head={['Raw score / 40', 'Band']}
          rows={[
            ['39–40', '9.0'], ['37–38', '8.5'], ['35–36', '8.0'], ['32–34', '7.5'],
            ['30–31', '7.0'], ['26–29', '6.5'], ['23–25', '6.0'], ['18–22', '5.5'],
            ['16–17', '5.0'], ['13–15', '4.5'], ['11–12', '4.0'],
          ]}
        />
        <p className="text-xs text-slate-500">
          Spelling and grammar count in Listening: a correct word spelled wrong, or a wrong singular/plural, is marked
          wrong. Always transfer answers carefully.
        </p>
      </GSection>

      <GSection title="Writing and Speaking: the four criteria">
        <p>
          Writing and Speaking are each scored on four criteria, weighted equally (25% each). Your skill band is the average
          of the four, which is why one weak area drags the whole score down.
        </p>
        <div className="grid sm:grid-cols-2 gap-4">
          <GCard title="Writing criteria">
            <ul className="list-disc pl-4 space-y-1">
              <li>Task Achievement / Task Response</li>
              <li>Coherence &amp; Cohesion</li>
              <li>Lexical Resource (vocabulary)</li>
              <li>Grammatical Range &amp; Accuracy</li>
            </ul>
          </GCard>
          <GCard title="Speaking criteria">
            <ul className="list-disc pl-4 space-y-1">
              <li>Fluency &amp; Coherence</li>
              <li>Lexical Resource (vocabulary)</li>
              <li>Grammatical Range &amp; Accuracy</li>
              <li>Pronunciation</li>
            </ul>
          </GCard>
        </div>
        <p>
          In Writing, Task 2 is worth roughly twice as much as Task 1 in the final writing band, so never leave Task 2
          unfinished to perfect Task 1.
        </p>
      </GSection>

      <GSection title="How your overall band is calculated">
        <p>
          Your Overall Band Score is the <strong>average of the four skill bands, rounded to the nearest whole or half
          band</strong>. The rounding rule: an average ending in <strong>.25 rounds up to the next half</strong>, and
          <strong> .75 rounds up to the next whole</strong> band.
        </p>
        <GCard title="Worked example">
          <p>
            Listening 6.5, Reading 6.5, Writing 5.0, Speaking 7.0 → total 25.0 ÷ 4 = <strong>6.25</strong>, which rounds up
            to an Overall Band of <strong>6.5</strong>. If Writing had been 6.0, the average would be 6.5 exactly.
          </p>
        </GCard>
      </GSection>

      <GSection title="What band do you need?">
        <p>
          Most undergraduate and postgraduate universities ask for an overall <strong>6.0–7.0</strong> with no individual
          band below 5.5 or 6.0. Professional registration (for example nurses and doctors) and some immigration routes
          often require <strong>7.0+</strong>, sometimes with a higher Speaking or Writing minimum. Always check the exact
          requirement for your specific course, employer or visa — the per-skill minimum matters as much as the overall.
        </p>
      </GSection>

      <GSection title="Frequently asked questions">
        <GCard title="Is there negative marking in IELTS?">
          <p>No. You lose nothing for a wrong answer, so never leave a blank — make your best guess on every question.</p>
        </GCard>
        <GCard title="Can I get a half band like 6.5 in Reading?">
          <p>
            Yes for your overall band and for Writing/Speaking. Reading and Listening bands themselves land on specific raw
            ranges, but your overall score can be any half band.
          </p>
        </GCard>
        <GCard title="How accurate is this chart?">
          <p>
            IELTS does not publish a single fixed table and the exact boundaries vary slightly per test version to keep
            difficulty fair. Use this as a close working guide, not a guarantee.
          </p>
        </GCard>
      </GSection>
    </GuideShell>
  );
}
