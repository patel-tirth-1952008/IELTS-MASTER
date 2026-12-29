import Link from "next/link";
import TextPage from "@/components/TextPage";
import { pageMetadata, SITE } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Terms of Use",
  description: "The rules for using IELTS Master: accounts, fair use of AI marking, your own work, and the limits of estimated band scores.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <TextPage title="Terms of use" updated="29 December 2026">
      <p>By using this site you agree to these terms. If you do not agree, please do not use it.</p>
      <h2>1. What this site is</h2>
      <p>IELTS Master is an independent practice site run by {SITE.owner} in India. It is not affiliated with, approved or endorsed by the British Council, IDP IELTS or Cambridge University Press &amp; Assessment, who own the IELTS trade mark. Only an official test centre can give you an IELTS result.</p>
      <h2>2. Scores are estimates</h2>
      <p>All bands and comments here are for practice. They may be wrong and may differ from your real result. Do not rely on them for a university, job or visa decision.</p>
      <h2>3. Your account</h2>
      <ul>
        <li>You must be 18 or older to create an account, and give your real date of birth when we ask. Anyone can use the reading and listening tests without one.</li>
        <li>Use your own email address and keep your password private.</li>
        <li>You can delete your account at any time on your <Link href="/account">account page</Link>. That permanently deletes your scores and answers.</li>
      </ul>
      <h2>4. Fair use</h2>
      <p>Please do not copy the tests in bulk, use bots, try to break or overload the site, get around the daily limits on AI marking, or send illegal or abusive content. We may suspend an account that does.</p>
      <h2>5. Who owns what</h2>
      <p>What you write or say stays yours. You allow us to store and process it so we can mark it and show it to you. The site and its original practice material belong to IELTS Master. You may use them for your own study.</p>
      <h2>6. No guarantee</h2>
      <p>The site is free and provided as it is. It may contain mistakes or be unavailable. As far as the law allows, we are not responsible for losses that come from using it. Nothing here limits rights that the law gives you as a consumer.</p>
      <h2>7. Changes and law</h2>
      <p>We may update these terms and will change the date above when we do. Indian law applies, together with any consumer rights you have in the country where you live.</p>
      <p>Questions? Use the <Link href="/contact">contact page</Link>.</p>
    </TextPage>
  );
}
