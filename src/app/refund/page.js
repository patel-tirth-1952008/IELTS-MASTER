import Link from "next/link";
import TextPage from "@/components/TextPage";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Refunds",
  description: "IELTS Master is free and sells nothing, so there is nothing to refund. What to do if someone charged you using our name.",
  path: "/refund",
});

export default function RefundPage() {
  return (
    <TextPage title="Refunds" updated="28 December 2026">
      <p>IELTS Master is free. We sell nothing and never ask for card details, so there is nothing to refund.</p>
      <h2>If someone charged you using our name</h2>
      <p>It was not us. Contact your bank first and ask it to stop or reverse the payment. Then <Link href="/contact">tell us what happened</Link> so we can warn others.</p>
      <h2>Fees for the real test</h2>
      <p>IELTS test fees are paid to your test centre, usually the British Council or IDP. Only the test centre can change, cancel or refund a booking.</p>
    </TextPage>
  );
}
