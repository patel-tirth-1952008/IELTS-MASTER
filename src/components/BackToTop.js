"use client";

import { useEffect, useState } from "react";
import { Up } from "@/components/icons";

export default function BackToTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 1200);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  if (!visible) return null;
  return (
    <button type="button" onClick={() => window.scrollTo({ top: 0 })} aria-label="Back to top" className="no-print fixed bottom-5 right-4 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-line bg-card text-ink hover:border-brand">
      <Up size={20} aria-hidden="true" />
    </button>
  );
}
