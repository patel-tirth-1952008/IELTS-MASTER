"use client";

import { useEffect, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";

/** A thin bar while the next page loads. */
export default function NavigationLoader() {
  const pathname = usePathname();
  const search = useSearchParams();
  const [loading, setLoading] = useState(false);

  useEffect(() => setLoading(false), [pathname, search]);
  useEffect(() => {
    const onClick = (e) => {
      if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const a = e.target.closest?.("a");
      if (!a?.href || a.target || a.hasAttribute("download")) return;
      const url = new URL(a.href);
      if (url.origin === window.location.origin && url.pathname + url.search !== window.location.pathname + window.location.search) setLoading(true);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  if (!loading) return null;
  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-1 bg-tint" role="progressbar" aria-label="Loading page">
      <div className="h-full w-2/3 animate-pulse bg-amber-500" />
    </div>
  );
}
