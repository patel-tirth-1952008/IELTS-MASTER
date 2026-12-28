import { Mic } from 'lucide-react';
import { pageMetadata } from '@/lib/site';
import GuideShell, { GSection, GCard } from '@/components/GuideShell';

export const metadata = pageMetadata({
  title: 'IELTS Speaking Part 1 & Part 3 Guide: Common Questions & Band 8 Answers',
  description:
    'How to answer IELTS Speaking Part 1 and Part 3 confidently: the structure examiners want, common topics and questions, useful phrases, and model Band 8 answers you can learn from.',
  path: '/guides/speaking-part-1-3',
  type: 'article',
});

export default function SpeakingPart13Guide() {
  return (
    <GuideShell
      eyebrow="Speaking · Parts 1 & 3"
      eyebrowIcon={Mic}
      title="IELTS Speaking Part 1 & Part 3: Questions and Band 8 Answers"
      intro="The Speaking test has three parts. Part 1 is a short interview about familiar topics; Part 3 is a deeper discussion linked to your Part 2 topic. This guide shows how to structure answers in both, with real question examples and model responses that hit Band 8."
      backHref="/speaking"
      backLabel="Back to Speaking Practice"
      ctaHref="/practice/speaking"
      ctaLabel="Practise Speaking with AI Feedback"
      nextHref="/guides/speaking-cue-cards"
      nextLabel="Part 2 Cue Cards Guide"
    >
      <GSection title="Part 1: short, natural, extended answers">
        <p>
          Part 1 lasts 4–5 minutes. The examiner asks about familiar topics: home, work or study, hobbies, food, weather,
          technology. The trap is answering in one word. Use the <strong>Answer → Reason → Example</strong> pattern to give
          two or three sentences — long enough to show range, short enough to stay natural.
        </p>
        <GCard title="Example — “Do you enjoy cooking?”">
          <p>
            <em>“Not as much as I probably should, to be honest. I usually cook simple meals on weekdays because I’m short
            on time, but at the weekend I like experimenting with new recipes — last Sunday I tried making Thai curry from
            scratch and it actually turned out really well.”</em>
          </p>
        </GCard>
        <p className="text-sm text-slate-600">
          Notice the natural fillers (<em>“to be honest”</em>), the reason (<em>“short on time”</em>) and the specific
          example. That combination is what pushes Fluency and Lexical Resource up.
        </p>
      </GSection>

      <GSection title="Common Part 1 topics and questions">
        <div className="grid sm:grid-cols-2 gap-4">
          <GCard title="Work / Study">
            <ul className="list-disc pl-4 space-y-1">
              <li>What do you do? Why did you choose it?</li>
              <li>What do you like most about your job/course?</li>
              <li>Would you like to change anything about it?</li>
            </ul>
          </GCard>
          <GCard title="Hometown / Home">
            <ul className="list-disc pl-4 space-y-1">
              <li>Where are you from? Do you like living there?</li>
              <li>What’s your home like?</li>
              <li>Is there much to do in your area?</li>
            </ul>
          </GCard>
          <GCard title="Free time / Hobbies">
            <ul className="list-disc pl-4 space-y-1">
              <li>What do you do to relax?</li>
              <li>Did you have a hobby as a child?</li>
              <li>Do you prefer indoor or outdoor activities?</li>
            </ul>
          </GCard>
          <GCard title="Technology / Daily life">
            <ul className="list-disc pl-4 space-y-1">
              <li>How often do you use your phone?</li>
              <li>What apps do you find most useful?</li>
              <li>Has technology changed how you study?</li>
            </ul>
          </GCard>
        </div>
      </GSection>

      <GSection title="Part 3: discuss, don’t just describe">
        <p>
          Part 3 lasts 4–5 minutes and asks abstract, opinion-based questions connected to your Part 2 topic. Examiners
          want <strong>developed, balanced answers</strong>. Use a clear structure:
        </p>
        <GCard title="The P-E-E-L framework">
          <p>
            <strong>Point</strong> — state your view. <strong>Explain</strong> — give the reasoning. <strong>Example</strong>
            — support it with a real or hypothetical case. <strong>Link</strong> — acknowledge the other side or a wider
            implication. This naturally produces a 30–45 second answer.
          </p>
        </GCard>
        <GCard title="Example — “Do you think technology makes people less social?”">
          <p>
            <em>“I’d say it’s a double-edged sword. On one hand, people do spend more time on screens than talking face to
            face, which can weaken real relationships. On the other hand, technology lets families stay in touch across
            continents — my cousin in Canada video-calls my grandparents every week, which simply wasn’t possible before.
            So rather than making us less social, I think it’s changed the <em>way</em> we’re social.”</em>
          </p>
        </GCard>
      </GSection>

      <GSection title="Phrases that raise your band">
        <div className="grid sm:grid-cols-2 gap-4">
          <GCard title="Giving opinions">
            <p>I’d argue that…, It seems to me that…, From my perspective…, I’m inclined to think…</p>
          </GCard>
          <GCard title="Balancing / contrasting">
            <p>On the other hand…, That said…, Having said that…, There’s a case to be made that…</p>
          </GCard>
          <GCard title="Speculating">
            <p>It could well be that…, I suppose…, Presumably…, In the long run…</p>
          </GCard>
          <GCard title="Buying thinking time (naturally)">
            <p>That’s an interesting question…, I’ve never really thought about it, but…, Let me think for a second.</p>
          </GCard>
        </div>
        <p className="text-sm text-slate-600">
          Avoid memorised, over-formal phrases — examiners are trained to spot them and they lower your score. Aim for
          natural, spoken English, not an essay read aloud.
        </p>
      </GSection>

      <GSection title="Three habits that cost marks">
        <GCard>
          <ul className="list-disc pl-4 space-y-1">
            <li><strong>One-word answers</strong> — always add a reason or example.</li>
            <li><strong>Memorised scripts</strong> — they break your fluency when the question shifts.</li>
            <li><strong>Correcting yourself constantly</strong> — minor slips are fine; keep the flow going.</li>
          </ul>
        </GCard>
      </GSection>
    </GuideShell>
  );
}
