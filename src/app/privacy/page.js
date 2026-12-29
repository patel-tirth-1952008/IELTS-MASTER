import Link from "next/link";
import TextPage from "@/components/TextPage";
import ContactEmail from "@/components/ContactEmail";
import CookieSettingsButton from "@/components/CookieSettingsButton";
import { pageMetadata, SITE } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description: "What IELTS Master stores about you, why, which companies help us run the site, how long we keep data, and how to see or delete it.",
  path: "/privacy",
});

const Out = ({ href, children }) => <a href={href} rel="noopener noreferrer" target="_blank">{children}</a>;

export default function PrivacyPage() {
  return (
    <TextPage title="Privacy policy" updated="29 December 2026">
      <p>The short version: you can practise reading and listening without telling us who you are. If you create an account, we store your scores and answers so you can see your progress. You can delete all of it yourself.</p>

      <h2>Who is responsible</h2>
      <p>IELTS Master is an independent website run by {SITE.owner} in India. He is responsible for the personal data described here. For privacy questions and complaints, <ContactEmail />. We reply within 30 days.</p>

      <h2>What we store and why</h2>
      <ul>
        <li><strong>Account:</strong> name, email, target band and a scrambled (hashed) password, to run your account. At sign-up we also ask your date of birth, only to check that you are 18 or over. We do not store it.</li>
        <li><strong>Practice:</strong> your answers, essays, speaking transcripts and scores, to mark them and show your progress.</li>
        <li><strong>Security:</strong> IP address and sign-in attempts, to stop abuse.</li>
        <li><strong>Messages</strong> you send through the contact form, to reply to you.</li>
      </ul>
      <p>We do not store your voice. Your browser turns speech into text. Some browsers, such as Chrome, send the sound to their own maker to do this.</p>
      <p>Unfinished answers are saved in your browser only, not on our server.</p>

      <h2>AI marking</h2>
      <p>When you ask for a band on writing or speaking, your text and the question go to Groq, Inc. in the United States. We do not send your name or email. Groq says it may keep requests for up to 30 days to check reliability and abuse. Please do not write private facts about yourself or others in an answer.</p>

      <h2>Companies that help us</h2>
      <ul>
        <li>Render: hosts the site</li>
        <li>Neon: hosts the database</li>
        <li>Google Gmail or Resend: sends sign-in and password emails</li>
        <li>Upstash: counts requests to stop abuse</li>
        <li>Groq: AI marking</li>
        <li>Google Analytics and Google AdSense: only if you accept cookies</li>
      </ul>
      <p>These companies may process data outside your country, including in the United States.</p>

      <h2>Ads and analytics</h2>
      <p>If you accept, third-party vendors, including Google, use cookies to serve ads based on your earlier visits to this website or other websites. Google&apos;s advertising cookies let Google and its partners serve ads to you based on your visits here and elsewhere on the internet.</p>
      <p>You can turn off personalised ads in <Out href="https://www.google.com/settings/ads">Google Ads Settings</Out> or at <Out href="https://www.aboutads.info/choices/">aboutads.info</Out>. Google explains how it uses data from sites like this one <Out href="https://policies.google.com/technologies/partner-sites">on this page</Out>.</p>
      <p>You can change your choice here at any time: <CookieSettingsButton />.</p>

      <h2>Legal reasons</h2>
      <p>We use your data to provide the account you asked for, to keep the site secure (a legitimate interest), and, for analytics and ads, only with your consent. Withdrawing consent is as easy as giving it.</p>

      <h2>How long we keep it</h2>
      <ul>
        <li>Account, answers and scores: until you delete your account.</li>
        <li>Sign-in records: 90 days.</li>
        <li>One-time codes: 7 days.</li>
        <li>Contact messages: 12 months.</li>
      </ul>

      <h2>Your rights</h2>
      <p>On your <Link href="/account">account page</Link> you can correct your details, download everything we hold about you, and permanently delete your account. You can also ask us to do this, withdraw consent, name someone to act for you, or complain. If you are not satisfied, you can go to the Data Protection Board of India or, in the EU and UK, to your local data protection authority.</p>

      <h2>If there is a data leak</h2>
      <p>If personal data we hold is leaked, we will tell the people affected and the Data Protection Board of India without delay. We will say what happened, what it may mean for you, what we are doing and what you can do.</p>

      <h2>Age</h2>
      <p>Accounts are for people aged 18 or over. If you are younger, sign-up stops and we keep none of the details you typed. You can still use the reading and listening tests. Please reject the optional cookies, so that Google does not track you or show you personalised ads. If you think a younger person has an account, tell us and we will delete it.</p>

      <h2>Changes</h2>
      <p>If we change this policy we will update the date above. If the change affects your cookie choice, we will ask you again.</p>
    </TextPage>
  );
}
