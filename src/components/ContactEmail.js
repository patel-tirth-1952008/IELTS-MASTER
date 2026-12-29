import Link from "next/link";
import { SITE } from "@/lib/site";

export default function ContactEmail() {
  return <>write to <a href={`mailto:${SITE.contactEmail}`}>{SITE.contactEmail}</a> or use the <Link href="/contact">contact form</Link></>;
}
