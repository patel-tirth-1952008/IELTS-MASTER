"use client";

import { useCallback, useEffect, useRef, useState } from "react";

// Keeps unfinished work in this browser, so a reload, a closed tab or a dead
// battery does not lose it. Storage can be blocked; the test works without it.
const KEY = "ielts_draft:";
const MAX_AGE = 14 * 24 * 60 * 60 * 1000;

export function useDraft(id, initial) {
  const [value, setValue] = useState(initial);
  const [restored, setRestored] = useState(false);
  const loaded = useRef(false);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY + id) ?? "null");
      if (saved && Date.now() - saved.at < MAX_AGE) {
        setValue(saved.value);
        setRestored(true);
      }
    } catch {
      /* unreadable draft: start fresh */
    }
    loaded.current = true;
  }, [id]);

  useEffect(() => {
    if (!loaded.current || value === initial) return;
    const t = setTimeout(() => {
      try {
        localStorage.setItem(KEY + id, JSON.stringify({ at: Date.now(), value }));
      } catch {
        /* storage full or blocked */
      }
    }, 400);
    return () => clearTimeout(t);
    // `initial` is a constant from the caller.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, value]);

  const clear = useCallback(() => {
    try {
      localStorage.removeItem(KEY + id);
    } catch {
      /* nothing to clear */
    }
    setRestored(false);
  }, [id]);

  return [value, setValue, { restored, clear }];
}
