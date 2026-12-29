import TextPage from "@/components/TextPage";
import CookieSettingsButton from "@/components/CookieSettingsButton";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Cookie Policy",
  description: "The cookies and browser storage IELTS Master uses, which ones need your permission, and how to change your choice.",
  path: "/cookies",
});

const ROWS = [
  ["ielts_token", "Keeps you signed in", "7 days", "Always, after you sign in"],
  ["ielts_consent", "Remembers your cookie choice", "1 year", "Always, after you choose"],
  ["ielts_theme, ielts_draft", "Light or dark theme, and unfinished answers. Stored in your browser and never sent to us", "Until you clear them", "Always"],
  ["ielts_vocab_known", "Vocabulary cards you marked as known. Stays in your browser", "Until you clear them", "When you use the cards"],
  ["under_age", "Remembers that sign-up stopped because of age. Stays in that tab", "Until you close the tab", "If you are under 18 at sign-up"],
  ["reset_email", "Fills in your email during a password reset. Stays in that tab", "Until you close the tab", "During a reset"],
  ["_ga, _ga_*", "Google Analytics: counts visits with a random ID", "Up to 2 years", "Only if you accept"],
  ["__gads, __gpi and other Google ad cookies", "Google AdSense: shows, personalises, limits and measures ads", "Up to 2 years", "Only if you accept"],
];

export default function CookiesPage() {
  return (
    <TextPage title="Cookie policy" updated="29 December 2026">
      <p>Google cookies stay off until you accept them. The site works the same if you reject them. You can change your mind at any time: <CookieSettingsButton />.</p>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[620px] text-left text-sm">
          <thead><tr>{["Name", "What it does", "How long", "When it is used"].map((h) => <th key={h} scope="col" className="border-b-2 border-line py-2 pr-4 font-bold text-ink">{h}</th>)}</tr></thead>
          <tbody>{ROWS.map((r) => <tr key={r[0]}>{r.map((c, i) => <td key={c} className={`border-b border-line py-3 pr-4 align-top ${i ? "" : "font-bold text-ink"}`}>{c}</td>)}</tr>)}</tbody>
        </table>
      </div>
      <h2>If you reject after accepting</h2>
      <p>We delete the Google Analytics and ad cookies set on this site and stop loading Google&apos;s scripts. Cookies that Google set on its own domains can be removed in your browser settings.</p>
    </TextPage>
  );
}
