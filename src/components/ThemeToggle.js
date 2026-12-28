"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "@/components/icons";

export default function ThemeToggle() {
  const [dark, setDark] = useState(false);
  useEffect(() => setDark(document.documentElement.classList.contains("dark")), []);
  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("ielts_theme", next ? "dark" : "light");
    } catch {
      /* the theme still applies to this visit */
    }
  };
  const Icon = dark ? Sun : Moon;
  return (
    <button type="button" onClick={toggle} aria-label={dark ? "Use light theme" : "Use dark theme"} className="flex h-11 w-11 items-center justify-center rounded-lg text-body hover:bg-tint">
      <Icon size={20} aria-hidden="true" />
    </button>
  );
}
