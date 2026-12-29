import TextPage from "@/components/TextPage";
import ContactForm from "@/components/ContactForm";
import { pageMetadata, SITE } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Contact Us",
  description: "Report a wrong answer, ask about your account or privacy, or suggest something for IELTS Master.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <TextPage title="Contact us">
      <p>Found a wrong answer? Tell us the test and question number. We usually reply within a few days.</p>
      <p>IELTS Master is run by {SITE.owner} in India. You can also write to <a href={`mailto:${SITE.contactEmail}`}>{SITE.contactEmail}</a>.</p>
      <ContactForm />
      <h2>Quick fixes</h2>
      <h3>The microphone does not work</h3>
      <p>Allow the microphone for this site in your browser settings, then reload. Speech to text works in Chrome, Edge and Safari. In other browsers you can type your answer.</p>
      <h3>There is no sound in Listening</h3>
      <p>Check that the tab is not muted and choose another voice in the player. If your device has no English voice, open the transcript.</p>
      <h3>The first page is slow</h3>
      <p>The server sleeps when nobody uses it and can take up to a minute to wake. After that, pages are fast.</p>
    </TextPage>
  );
}
