"use client";

import Link from "next/link";
import Logo from "@/components/Logo";
import { openCookieSettings } from "@/lib/consent";

const COLUMNS = [
  ["Practise", [["/reading", "Reading tests"], ["/listening", "Listening tests"], ["/writing", "Writing tasks"], ["/speaking", "Speaking questions"], ["/mock-test", "Mini mock tests"]]],
  ["Learn", [["/guides", "All guides"], ["/guides/band-score-chart", "Band score chart"], ["/guides/writing-task-2", "Writing Task 2"], ["/vocab", "Vocabulary cards"], ["/grammar", "Grammar practice"]]],
  ["About", [["/about", "About the site"], ["/contact", "Contact"], ["/privacy", "Privacy"], ["/terms", "Terms"], ["/cookies", "Cookies"], ["/refund", "Refunds"]]],
];

export default function Footer() {
  return (
    <footer className="no-print mt-16 border-t border-line bg-tint">
      <div className="page-wrap py-10">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div className="space-y-3">
            <Logo />
            <p className="max-w-xs text-sm">Free practice for the IELTS Academic test. Scores here are estimates, not official results.</p>
          </div>
          {COLUMNS.map(([title, links]) => (
            <nav key={title} aria-label={title}>
              <h2 className="font-bold text-ink">{title}</h2>
              <ul className="mt-2">
                {links.map(([href, label]) => (
                  <li key={href}><Link href={href} className="inline-block py-1.5 text-sm hover:text-brand hover:underline">{label}</Link></li>
                ))}
                {title === "About" && (
                  <li><button type="button" onClick={openCookieSettings} className="py-1.5 text-sm hover:text-brand hover:underline">Cookie settings</button></li>
                )}
              </ul>
            </nav>
          ))}
        </div>
        <div className="mt-8 border-t border-line pt-6"><p className="max-w-3xl text-sm text-muted">
          IELTS is a registered trade mark of the British Council, IDP IELTS and Cambridge University Press &amp; Assessment. This site is independent and is not affiliated with, approved or endorsed by them.
        </p></div>
      </div>
    </footer>
  );
}
