"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Script from "next/script";
import { readConsent } from "@/lib/consent";
import { ADSENSE_CLIENT, GA_ID, pageMayShowAds } from "@/lib/ads";

const ALL = ["ad_storage", "ad_user_data", "ad_personalization", "analytics_storage"];

function gtag() {
  window.dataLayer = window.dataLayer || [];
  // gtag.js reads the arguments object itself, not an array.
  // eslint-disable-next-line prefer-rest-params
  window.dataLayer.push(arguments);
}

function deleteGoogleCookies() {
  const host = window.location.hostname;
  for (const part of document.cookie.split("; ")) {
    const name = part.split("=")[0];
    if (!/^(_ga|_gid|_gat|__gads|__gpi|__eoi|_gcl)/.test(name)) continue;
    for (const domain of ["", `; domain=${host}`, `; domain=.${host}`]) {
      document.cookie = `${name}=; path=/; max-age=0${domain}`;
    }
  }
}

/**
 * Loads Google Analytics and AdSense only after the visitor accepts. Nothing is
 * requested from Google before that, so a refusal means no Google cookies.
 */
export default function GoogleTags() {
  const pathname = usePathname();
  const [accepted, setAccepted] = useState(false);

  useEffect(() => {
    const allow = () => {
      gtag("consent", "default", Object.fromEntries(ALL.map((k) => [k, "granted"])));
      gtag("js", new Date());
      gtag("config", GA_ID);
      setAccepted(true);
    };
    let on = readConsent() === "all";
    if (on) allow();
    const change = (e) => {
      if (e.detail === "all" && !on) {
        on = true;
        allow();
      } else if (e.detail !== "all" && on) {
        deleteGoogleCookies();
        window.location.reload(); // scripts already running can only be stopped this way
      }
    };
    window.addEventListener("consent:change", change);
    return () => window.removeEventListener("consent:change", change);
  }, []);

  // An ad script that is already running stays alive through in-app links. Load
  // tests and sign-in pages afresh so no ad can appear on them.
  useEffect(() => {
    if (!pageMayShowAds(pathname) && document.querySelector('script[src*="adsbygoogle.js"]')) window.location.reload();
  }, [pathname]);

  if (!accepted) return null;
  return (
    <>
      <Script id="ga4" src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="lazyOnload" />
      {pageMayShowAds(pathname) && (
        <Script
          id="adsense"
          async
          src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`}
          crossOrigin="anonymous"
          strategy="lazyOnload"
        />
      )}
    </>
  );
}
