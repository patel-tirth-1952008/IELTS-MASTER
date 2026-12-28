import Link from "next/link";
import { SITE } from "@/lib/site";

/** The owner's email if one is set, otherwise the contact form. */
export default function ContactEmail() {
  return SITE.contactEmail
    ? <a href={`mailto:${SITE.contactEmail}`}>{SITE.contactEmail}</a>
    : <Link href="/contact">contact form</Link>;
}
