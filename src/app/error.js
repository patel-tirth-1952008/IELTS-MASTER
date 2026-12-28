"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function ErrorPage({ error, reset }) {
  useEffect(() => console.error(error), [error]);
  return (
    <div className="page-wrap max-w-2xl py-16">
      <h1 className="type-h1">Something went wrong</h1>
      <p className="mt-3">This is our mistake, not yours. Unfinished answers are still saved in this browser.</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <button type="button" onClick={reset} className="btn-primary">Try again</button>
        <Link href="/" className="btn-secondary">Go to the home page</Link>
      </div>
    </div>
  );
}
