"use client";

import { useEffect, useRef } from "react";

/** Moves focus to a screen that has just replaced another one, so keyboard and screen reader users start there. */
export function useFocusOnMount(on = true) {
  const ref = useRef(null);
  useEffect(() => {
    if (!on || !ref.current) return;
    ref.current.focus({ preventScroll: true });
    // In a one-column layout the result can start below the fold.
    ref.current.scrollIntoView({ block: "start" });
  }, [on]);
  return ref;
}
