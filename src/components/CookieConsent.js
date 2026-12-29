"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { readConsent, writeConsent } from "@/lib/consent";

export default function CookieConsent() {
  const [open, setOpen] = useState(false);
  const box = useRef(null);

  useEffect(() => {
    if (!readConsent()) setOpen(true);
    const reopen = () => {
      setOpen(true);
      setTimeout(() => box.current?.focus(), 0);
    };
    const close = () => setOpen(false); // answered here or by another part of the site
    window.addEventListener("consent:open", reopen);
    window.addEventListener("consent:change", close);
    return () => {
      window.removeEventListener("consent:open", reopen);
      window.removeEventListener("consent:change", close);
    };
  }, []);

  if (!open) return null;
  const choose = (level) => {
    writeConsent(level);
  };
  return (
    <section ref={box} tabIndex={-1} aria-label="Cookie choice" className="no-print fixed inset-x-0 bottom-0 z-50 border-t border-line bg-card">
      <div className="page-wrap flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:gap-6">
        <p className="text-sm">
          We need a few cookies to run the site. May Google also set cookies here, to count visits and to show ads, which may be personalised? Ads keep the site free. Please accept only if you are 18 or over.{" "}
          <Link href="/cookies" className="link">Details</Link>
        </p>
        <div className="flex shrink-0 gap-2">
          <button type="button" onClick={() => choose("essential")} className="btn-secondary flex-1 sm:flex-none">Reject</button>
          <button type="button" onClick={() => choose("all")} className="btn-secondary flex-1 sm:flex-none">Accept</button>
        </div>
      </div>
    </section>
  );
}
