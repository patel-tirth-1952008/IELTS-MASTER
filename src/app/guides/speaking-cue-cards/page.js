import GuideShell, { GSection } from "@/components/GuideShell";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "IELTS Speaking Part 2: Cue Card Guide and Sample",
  description: "How to use your one minute, what to say for two, and a full sample answer to an IELTS Speaking Part 2 cue card, with notes on why it works.",
  path: "/guides/speaking-cue-cards",
  type: "article",
});

export default function CueCardGuide() {
  return (
    <GuideShell path="/guides/speaking-cue-cards" title="IELTS Speaking Part 2: how to talk for two minutes" intro="You get a card, a pencil, one minute to think and up to two minutes to speak. Most people do not run out of English. They run out of things to say." ctaHref="/speaking/test-1" ctaLabel="Try a cue card">
      <GSection title="Use the one minute well">
        <p>Write words, not sentences. You cannot read and speak naturally at the same time. Five or six words are enough.</p>
        <p>Pick the first real memory that fits, even if it is boring. True stories come with details, and details fill two minutes. If you have nothing, change a real story to fit the card. The examiner marks your English, not your life.</p>
      </GSection>
      <GSection title="A simple path through the story">
        <ol>
          <li><strong>Set the scene.</strong> Who, where and when. Two or three sentences.</li>
          <li><strong>Tell what happened.</strong> Use different past tenses: &quot;I was waiting&quot;, &quot;it had already started&quot;, &quot;then I saw&quot;.</li>
          <li><strong>Slow down for one moment.</strong> What did you see, hear or say? This is where good vocabulary appears by itself.</li>
          <li><strong>Say why it mattered.</strong> How did you feel then, and what do you think about it now?</li>
        </ol>
        <p>The points on the card are there to help. You do not have to cover them in order, but answer the last line, which usually begins with &quot;and explain&quot;.</p>
      </GSection>
      <GSection title="A sample answer">
        <p><strong>Card:</strong> Describe a time you helped someone. You should say who you helped, how you helped, why they needed help, and explain how you felt about it.</p>
        <p><strong>Notes:</strong> neighbour, phone, photos, 2 hours, tea, grandson, call</p>
        <div className="warm-card prose-page p-5 sm:p-6">
          <p>I&apos;d like to talk about a time I helped my neighbour, a retired teacher who lives alone on the floor below us. It was about a year ago, during the holidays, when I had a bit of free time.</p>
          <p>She knocked on our door one evening, and she looked quite upset. Her old phone had stopped working, her son had posted her a new one, and she couldn&apos;t find any of her photos. There were pictures of her grandson on that phone, and she thought they had gone for good.</p>
          <p>So I went down and had a look. To be honest, I thought it would take ten minutes, but it took nearly two hours, because she had forgotten her password and we had to recover it first. While we were waiting, she made tea and told me stories about her school, which was actually the nicest part. Then suddenly all the photos started to appear, one after another, and she just went silent. After that I showed her how to make a video call, and she rang her grandson straight away.</p>
          <p>How did I feel? Well, proud, I suppose, but also a little guilty. For me it was a small job, and she had been worrying about it for days without asking. Since then I&apos;ve tried to check on her every week or so. She&apos;s got quite good at video calls now. In fact, she calls me when my phone doesn&apos;t work.</p>
        </div>
      </GSection>
      <GSection title="Why it works">
        <ul>
          <li>It is a small, ordinary story, so the details are easy to find.</li>
          <li>The tenses change for a reason: &quot;had stopped&quot;, &quot;were waiting&quot;, &quot;I&apos;ve tried&quot;.</li>
          <li>Phrases such as &quot;to be honest&quot; and &quot;I suppose&quot; sound natural because there are only a few of them.</li>
          <li>It answers the last line of the card in full.</li>
        </ul>
      </GSection>
      <GSection title="If you get stuck">
        <ul>
          <li><strong>Finished too early?</strong> Compare: &quot;If it happened today, I would...&quot; or &quot;My brother would have done it differently.&quot;</li>
          <li><strong>Forgot a word?</strong> Describe it: &quot;the thing you use to...&quot;. Paraphrasing well helps your vocabulary score.</li>
          <li><strong>Made a mistake?</strong> Correct it once and go on. Do not restart the sentence.</li>
          <li><strong>The examiner stops you?</strong> That is good. It means you have used the full two minutes.</li>
        </ul>
      </GSection>
    </GuideShell>
  );
}
