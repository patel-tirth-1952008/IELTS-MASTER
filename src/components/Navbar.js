"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Cross, Menu } from "@/components/icons";
import { useUser } from "@/components/UserProvider";
import { useToast } from "@/components/Toast";
import ThemeToggle from "@/components/ThemeToggle";
import Logo from "@/components/Logo";

const MAIN = [
  ["/reading", "Reading"], ["/listening", "Listening"], ["/writing", "Writing"],
  ["/speaking", "Speaking"], ["/mock-test", "Mini mocks"], ["/guides", "Guides"],
];
const MORE = [["/vocab", "Vocabulary"], ["/grammar", "Grammar"]];

export default function Navbar() {
  const { authenticated, signOut } = useUser();
  const { showToast } = useToast();
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const button = useRef(null);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  async function handleSignOut() {
    await signOut();
    setOpen(false);
    showToast("You are signed out.", "success");
    router.push("/");
  }

  const item = ([href, label], block = false) => {
    const current = pathname === href || pathname.startsWith(`${href}/`);
    return (
      <Link key={href} href={href} aria-current={current ? "page" : undefined}
        className={`rounded-md font-semibold ${block ? "px-3 py-3" : "px-2.5 py-2 text-[0.95rem]"} ${current ? "text-brand underline decoration-2 underline-offset-8" : "text-body hover:text-ink"}`}>
        {label}
      </Link>
    );
  };

  // Guests see the same buttons in the server HTML, so nothing pops in.
  const account = authenticated ? (
    <>
      <Link href="/dashboard" className="btn-secondary !px-4">Dashboard</Link>
      <button type="button" onClick={handleSignOut} className="btn-secondary !px-4">Sign out</button>
    </>
  ) : (
    <>
      <Link href="/login" className="btn-secondary !px-4">Sign in</Link>
      <Link href="/register" className="btn-primary !px-4">Join free</Link>
    </>
  );

  return (
    <header className="no-print sticky top-0 z-40 border-b border-line bg-page">
      <div className="page-wrap flex h-16 items-center justify-between gap-3">
        <Logo />
        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">{MAIN.map((l) => item(l))}</nav>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <div className="hidden items-center gap-2 lg:flex">{account}</div>
          <button ref={button} type="button" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen((o) => !o)} className="flex h-11 w-11 items-center justify-center rounded-lg text-ink hover:bg-tint lg:hidden">
            {open ? <Cross size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
          </button>
        </div>
      </div>
      {open && (
        <div id="mobile-menu" className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-line bg-page lg:hidden">
          <nav aria-label="Main" className="page-wrap grid grid-cols-2 py-2">{[...MAIN, ...MORE].map((l) => item(l, true))}</nav>
          <div className="page-wrap grid grid-cols-2 gap-2 border-t border-line py-4">{account}</div>
        </div>
      )}
    </header>
  );
}
