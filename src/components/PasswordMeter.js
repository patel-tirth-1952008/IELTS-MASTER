"use client";

import { Ring, Tick } from "@/components/icons";

// Mirrors validatePasswordStrength() on the server, which has the final say.
const COMMON = new Set([
  "password", "password1", "password123", "password1234", "12345678", "123456789", "1234567890", "qwerty123",
  "qwertyuiop", "iloveyou", "changeme", "ielts12345", "administrator",
]);

export function scorePassword(password, { email = "", name = "" } = {}) {
  const pw = String(password ?? "");
  const low = pw.toLowerCase();
  const kinds = [/[a-z]/, /[A-Z]/, /\d/, /[^A-Za-z0-9]/].filter((re) => re.test(pw)).length;
  const user = email.split("@")[0].toLowerCase();
  const who = name.trim().toLowerCase();
  const checks = [
    { label: "10 characters or more", ok: pw.length >= 10 },
    { label: "Capital and small letters with a number or symbol, or 16 characters", ok: kinds >= 3 || pw.length >= 16 },
    { label: "Not a common password, your name or your email", ok: pw.length > 0 && !COMMON.has(low) && !(user.length >= 4 && low.includes(user)) && !(who.length >= 4 && low.includes(who)) },
  ];
  return { checks, ok: checks.every((c) => c.ok) };
}

export default function PasswordMeter({ password, email, name }) {
  const { checks } = scorePassword(password, { email, name });
  return (
    <ul className="mt-2 space-y-1 text-sm">
      {checks.map((c) => (
        <li key={c.label} className={`flex items-start gap-2 ${c.ok ? "text-good" : "text-muted"}`}>
          {c.ok ? <Tick size={16} className="mt-0.5 shrink-0" aria-hidden="true" /> : <Ring size={16} className="mt-0.5 shrink-0" aria-hidden="true" />}
          <span>{c.label}<span className="sr-only">{c.ok ? ": done" : ": missing"}</span></span>
        </li>
      ))}
    </ul>
  );
}
