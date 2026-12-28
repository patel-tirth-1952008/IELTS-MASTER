import { Sparkles } from 'lucide-react';
import { pageMetadata } from '@/lib/site';
import GuideShell, { GSection, GCard } from '@/components/GuideShell';

export const metadata = pageMetadata({
  title: 'Essential IELTS Vocabulary & Collocations for Band 7–9 (by Topic)',
  description:
    'A topic-by-topic list of high-value IELTS vocabulary and collocations for education, environment, technology, health and crime — with example sentences you can use in Writing Task 2 and Speaking Part 3.',
  path: '/guides/vocabulary',
  type: 'article',
});

function WordList({ items }) {
  return (
    <ul className="space-y-2">
      {items.map(([phrase, meaning]) => (
        <li key={phrase} className="text-sm">
          <span className="font-bold text-slate-900">{phrase}</span>
          <span className="text-slate-600"> — {meaning}</span>
        </li>
      ))}
    </ul>
  );
}

export default function VocabularyGuide() {
  return (
    <GuideShell
      eyebrow="Vocabulary · Band 7–9"
      eyebrowIcon={Sparkles}
      title="Essential IELTS Vocabulary & Collocations by Topic"
      intro="Band 7+ vocabulary isn't about rare, showy words — it's about using the right collocations (words that naturally go together) accurately and in context. Below are high-value phrases for the topics that come up most in Writing Task 2 and Speaking Part 3, each with how to use it."
      backHref="/vocab"
      backLabel="Back to Vocab Flashcards"
      ctaHref="/vocab"
      ctaLabel="Practise with Vocab Flashcards"
      nextHref="/guides/writing-task-2"
      nextLabel="Writing Task 2 Guide"
    >
      <GSection title="How to actually raise your Lexical Resource score">
        <p>
          Examiners reward <strong>precision and natural collocation</strong>, not length or obscurity. One well-placed
          phrase like <em>“tackle a problem”</em> beats a misused rare word like <em>“extirpate”</em>. Learn words in
          <strong> chunks</strong> (verb + noun, adjective + noun), always with an example sentence, and reuse them in your
          own practice until they feel automatic.
        </p>
      </GSection>

      <GSection title="Education">
        <GCard>
          <WordList items={[
            ['to pursue a degree', 'to study for a qualification: “Many students pursue a degree abroad for better opportunities.”'],
            ['to acquire knowledge / skills', 'to gain them: “Internships help students acquire practical skills.”'],
            ['a well-rounded education', 'balanced, covering many areas'],
            ['to bridge the gap', 'to reduce a difference: “Scholarships help bridge the gap between rich and poor students.”'],
            ['rote learning', 'memorising without understanding'],
            ['to foster creativity', 'to encourage it to develop'],
          ]} />
        </GCard>
      </GSection>

      <GSection title="Environment">
        <GCard>
          <WordList items={[
            ['to curb emissions', 'to reduce pollution: “Governments must curb emissions to meet climate targets.”'],
            ['carbon footprint', 'the amount of CO₂ a person or activity produces'],
            ['renewable energy', 'energy from sources like wind and solar'],
            ['to deplete natural resources', 'to use them up'],
            ['environmentally friendly / sustainable', 'not harmful to the planet'],
            ['to raise awareness', 'to make people more conscious of an issue'],
          ]} />
        </GCard>
      </GSection>

      <GSection title="Technology">
        <GCard>
          <WordList items={[
            ['to revolutionise an industry', 'to change it completely: “Smartphones revolutionised how we communicate.”'],
            ['to automate tasks', 'to let machines do them'],
            ['digital literacy', 'the ability to use technology effectively'],
            ['to be glued to a screen', 'to spend too much time on devices (informal, good for Speaking)'],
            ['data privacy', 'protecting personal information'],
            ['a double-edged sword', 'something with both benefits and drawbacks'],
          ]} />
        </GCard>
      </GSection>

      <GSection title="Health">
        <GCard>
          <WordList items={[
            ['to lead a sedentary lifestyle', 'to sit a lot and move little'],
            ['to adopt healthy habits', 'to start doing healthy things'],
            ['a balanced diet', 'eating a healthy variety of food'],
            ['preventive healthcare', 'stopping illness before it starts'],
            ['mental wellbeing', 'psychological health'],
            ['to put a strain on the healthcare system', 'to overload it'],
          ]} />
        </GCard>
      </GSection>

      <GSection title="Crime & society">
        <GCard>
          <WordList items={[
            ['to deter crime', 'to discourage it: “Harsher penalties may deter crime.”'],
            ['to rehabilitate offenders', 'to help criminals return to normal life'],
            ['the root causes of crime', 'the underlying reasons, e.g. poverty'],
            ['to impose a penalty / sentence', 'to officially give a punishment'],
            ['law-abiding citizens', 'people who obey the law'],
            ['to tackle an issue', 'to deal with a problem effectively'],
          ]} />
        </GCard>
      </GSection>

      <GSection title="Linking phrases that work in any essay">
        <div className="grid sm:grid-cols-2 gap-4">
          <GCard title="Adding ideas">
            <p>Moreover, Furthermore, In addition, What is more, Coupled with this</p>
          </GCard>
          <GCard title="Contrasting">
            <p>However, Nevertheless, On the other hand, Despite this, Conversely</p>
          </GCard>
          <GCard title="Cause &amp; effect">
            <p>As a result, Consequently, This leads to, Owing to, Therefore</p>
          </GCard>
          <GCard title="Giving examples">
            <p>For instance, To illustrate, A case in point is, Take … as an example</p>
          </GCard>
        </div>
      </GSection>

      <GSection title="A warning about ‘band 9 word lists’">
        <p>
          Don’t memorise long lists of rare synonyms and force them in — misused advanced words <em>lower</em> your score.
          Pick a handful of accurate collocations per topic, learn them with example sentences, and practise using them in
          real answers. Accuracy and natural use beat variety every time.
        </p>
      </GSection>
    </GuideShell>
  );
}
