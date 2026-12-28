"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useUser } from "@/components/UserProvider";

/** Client gate for account pages. The data itself is protected by the API. */
export default function RequireUser({ children }) {
  const { ready, authenticated, offline, refresh } = useUser();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (ready && !authenticated && !offline) router.replace(`/login?from=${encodeURIComponent(pathname + window.location.search)}`);
  }, [ready, authenticated, offline, router, pathname]);

  if (offline) {
    return (
      <div className="page-wrap max-w-lg py-16">
        <h1 className="type-h1">We could not reach the server</h1>
        <p className="mt-2">It may be waking up. This can take up to a minute.</p>
        <button type="button" onClick={refresh} className="btn-primary mt-5">Try again</button>
      </div>
    );
  }
  if (!authenticated) {
    return (
      <div className="page-wrap space-y-4 py-10" role="status" aria-label="Loading">
        <div className="skeleton h-10 w-64" /><div className="skeleton h-32" /><div className="skeleton h-64" />
      </div>
    );
  }
  return children;
}
