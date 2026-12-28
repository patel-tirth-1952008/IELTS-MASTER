"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { apiGet, apiPost } from "@/lib/client/api";

const GUEST = { authenticated: false, user: null, stats: null, recent: [] };
const UserContext = createContext(null);

/** Who is signed in, their averages and last tests. One request per visit. */
export function UserProvider({ children }) {
  const [state, setState] = useState({ ...GUEST, ready: false, offline: false });

  const refresh = useCallback(async () => {
    try {
      const data = await apiGet("/api/stats");
      setState({ ...GUEST, ...data, ready: true, offline: false });
    } catch {
      setState((s) => ({ ...s, ready: true, offline: true }));
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const setUser = useCallback((user) => setState((s) => ({ ...s, user, authenticated: Boolean(user), ready: true, offline: false })), []);
  const applyStats = useCallback((stats) => {
    setState((s) => ({ ...s, stats }));
    refresh();
  }, [refresh]);
  const signOut = useCallback(async (all = false) => {
    await apiPost("/api/auth/logout", { all });
    window.location.assign("/"); // a fresh page, so nothing personal stays on screen
  }, []);

  const value = useMemo(() => ({ ...state, refresh, setUser, applyStats, signOut }), [state, refresh, setUser, applyStats, signOut]);
  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
}

export function useUser() {
  const ctx = useContext(UserContext);
  if (!ctx) throw new Error("useUser must be used inside <UserProvider>");
  return ctx;
}
