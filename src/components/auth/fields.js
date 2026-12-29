"use client";

import { useState } from "react";
import { Eye, EyeOff, Spinner } from "@/components/icons";
import PasswordMeter from "@/components/PasswordMeter";

export function Field({ id, label, hint, ...props }) {
  return (
    <div>
      <label className="warm-label" htmlFor={id}>{label}</label>
      <input id={id} className="warm-input" aria-describedby={hint ? `${id}-hint` : undefined} {...props} />
      {hint && <p id={`${id}-hint`} className="mt-1 text-sm text-muted">{hint}</p>}
    </div>
  );
}

export function PasswordField({ id, label = "Password", value, onChange, isNew = false, email = "", name = "" }) {
  const [show, setShow] = useState(false);
  const Icon = show ? EyeOff : Eye;
  return (
    <div>
      <label className="warm-label" htmlFor={id}>{label}</label>
      <div className="relative">
        <input id={id} type={show ? "text" : "password"} className="warm-input pr-14" autoComplete={isNew ? "new-password" : "current-password"} required maxLength={72} value={value} onChange={(e) => onChange(e.target.value)} />
        <button type="button" onClick={() => setShow((s) => !s)} aria-label={show ? "Hide password" : "Show password"} aria-pressed={show} className="absolute inset-y-0 right-0 flex w-12 items-center justify-center rounded-lg text-muted hover:text-ink">
          <Icon size={20} aria-hidden="true" />
        </button>
      </div>
      {isNew && <PasswordMeter password={value} email={email} name={name} />}
    </div>
  );
}

/** Three plain boxes: quicker than a calendar for a date many years ago. */
export function BirthDateField({ value, onChange }) {
  const part = (key, label, width, max) => (
    <div>
      <label className="block text-sm text-body" htmlFor={`birth-${key}`}>{label}</label>
      <input id={`birth-${key}`} className={`warm-input ${width}`} inputMode="numeric" autoComplete={`bday-${key}`} maxLength={max} required value={value[key]} onChange={(e) => onChange({ ...value, [key]: e.target.value.replace(/\D/g, "") })} />
    </div>
  );
  return (
    <fieldset aria-describedby="birth-hint">
      <legend className="warm-label">Date of birth</legend>
      <div className="flex gap-3">
        {part("day", "Day", "w-20", 2)}
        {part("month", "Month", "w-20", 2)}
        {part("year", "Year", "w-28", 4)}
      </div>
      <p id="birth-hint" className="mt-1 text-sm text-muted">For example, 27 3 2004. We check it once and do not save it.</p>
    </fieldset>
  );
}

export const CodeField = ({ id, label = "6-digit code", value, onChange }) => (
  <Field id={id} label={label} inputMode="numeric" autoFocus autoComplete="one-time-code" pattern="\d{6}" maxLength={6} required value={value} onChange={(e) => onChange(e.target.value.replace(/\D/g, ""))} />
);

export const Submit = ({ busy, children }) => (
  <button type="submit" disabled={busy} className="btn-primary w-full">
    {busy && <Spinner size={18} className="animate-spin" aria-hidden="true" />} {children}
  </button>
);
