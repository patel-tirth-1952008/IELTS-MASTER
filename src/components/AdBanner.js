"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { readConsent } from "@/lib/consent";
import { ADSENSE_CLIENT, pageMayShowAds } from "@/lib/ads";

const SLOT = process.env.NEXT_PUBLIC_ADSENSE_DEFAULT_SLOT || "";

/**
 * One AdSense unit. Renders nothing until there is a slot ID, consent and a
 * page where ads are allowed. Without a slot ID, AdSense Auto ads do the work.
 */
export default function AdBanner({ slot = SLOT }) {
  const pathname = usePathname();
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (!slot || !pageMayShowAds(pathname)) return undefined;
    const update = () => setShow(readConsent() === "all");
    update();
    window.addEventListener("consent:change", update);
    return () => window.removeEventListener("consent:change", update);
  }, [slot, pathname]);

  useEffect(() => {
    if (!show) return;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      /* no fill */
    }
  }, [show]);

  if (!show) return null;
  return (
    <aside aria-label="Advertisement" className="my-8 min-h-[120px]">
      <p className="mb-1 text-xs text-muted">Advertisement</p>
      <ins className="adsbygoogle block w-full" data-ad-client={ADSENSE_CLIENT} data-ad-slot={slot} data-ad-format="auto" data-full-width-responsive="true" />
    </aside>
  );
}
