"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import AuthCard from "@/components/auth/AuthCard";
import { BirthDateField, Field, PasswordField, CodeField, Submit } from "@/components/auth/fields";
import { scorePassword } from "@/components/PasswordMeter";
import { useUser } from "@/components/UserProvider";
import { useToast } from "@/components/Toast";
import { apiPost } from "@/lib/client/api";
import { writeConsent } from "@/lib/consent";

const UNDER_AGE = "under_age"; // kept for this tab only
const BANDS = ["5", "5.5", "6", "6.5", "7", "7.5", "8", "8.5", "9"];

export default function RegisterPage() {
  const router = useRouter();
  const { setUser, refresh } = useUser();
  const { showToast } = useToast();
  const [form, setForm] = useState({ name: "", email: "", password: "", targetBand: "7" });
  const [birthDate, setBirthDate] = useState({ day: "", month: "", year: "" });
  const [underAge, setUnderAge] = useState(false);
  const [consent, setConsent] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  useEffect(() => {
    try {
      setUnderAge(sessionStorage.getItem(UNDER_AGE) === "1");
    } catch {
      /* storage is blocked */
    }
  }, []);

  function stopForAge() {
    setForm({ name: "", email: "", password: "", targetBand: "7" });
    setBirthDate({ day: "", month: "", year: "" });
    setUnderAge(true);
    try {
      sessionStorage.setItem(UNDER_AGE, "1");
    } catch {
      /* storage is blocked */
    }
    writeConsent("essential"); // no Google analytics or ads for someone we know is under 18
  }

  function done(user) {
    setUser(user);
    refresh();
    showToast(`Welcome, ${user.name.split(" ")[0]}. Your account is ready.`, "success");
    router.push("/dashboard");
  }

  async function register(e) {
    e.preventDefault();
    setError("");
    if (!scorePassword(form.password, form).ok) {
      setError("Please choose a stronger password. The list under the field shows what is missing.");
      return;
    }
    setBusy(true);
    try {
      const data = await apiPost("/api/auth/register", { ...form, targetBand: Number(form.targetBand), birthDate, consent });
      if (data.requiresVerification) {
        setVerifying(true);
        if (data.delivered) setInfo(data.message);
        else setError(data.message);
      } else done(data.user);
    } catch (err) {
      if (err.data?.code === "UNDER_AGE") stopForAge();
      else setError(err.data?.problems?.join(" ") || err.message);
    } finally {
      setBusy(false);
    }
  }

  async function verify(e) {
    e.preventDefault();
    setBusy(true);
    setError("");
    setInfo("");
    try {
      done((await apiPost("/api/auth/verify-email", { email: form.email, password: form.password, code })).user);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  async function resend() {
    setError("");
    try {
      setInfo((await apiPost("/api/auth/resend-verification", { email: form.email })).message);
    } catch (err) {
      setError(err.message);
    }
  }

  if (underAge) {
    return (
      <AuthCard title="Accounts are for people aged 18 or over" intro="We did not save the details you typed. You can still practise here without an account.">
        <div className="space-y-3">
          <Link href="/reading" className="btn-primary w-full">Practise reading</Link>
          <Link href="/listening" className="btn-secondary w-full">Practise listening</Link>
        </div>
      </AuthCard>
    );
  }

  if (verifying) {
    return (
      <AuthCard title="Check your email" intro={`Enter the 6-digit code we sent to ${form.email}. It can take a minute, and it may be in your spam folder.`} error={error} info={info}
        footer={<button type="button" onClick={() => { setVerifying(false); setInfo(""); setError(""); }} className="link">Use a different email</button>}>
        <form onSubmit={verify} className="space-y-4">
          <CodeField id="code" value={code} onChange={setCode} />
          <Submit busy={busy}>Confirm and continue</Submit>
          <button type="button" onClick={resend} className="link">Send a new code</button>
        </form>
      </AuthCard>
    );
  }

  return (
    <AuthCard title="Create a free account" intro="Save your scores and get AI feedback on writing and speaking. No payment details." error={error}
      footer={<p>Already have an account? <Link href="/login" className="link">Sign in</Link></p>}>
      <form onSubmit={register} className="space-y-4">
        <Field id="name" label="Name" autoComplete="name" required maxLength={80} value={form.name} onChange={set("name")} />
        <Field id="email" label="Email" type="email" autoComplete="email" required maxLength={254} value={form.email} onChange={set("email")} />
        <PasswordField id="password" isNew value={form.password} email={form.email} name={form.name} onChange={(password) => setForm((f) => ({ ...f, password }))} />
        <BirthDateField value={birthDate} onChange={setBirthDate} />
        <div>
          <label className="warm-label" htmlFor="band">Band you need</label>
          <select id="band" className="warm-input" value={form.targetBand} onChange={set("targetBand")}>{BANDS.map((b) => <option key={b}>{b}</option>)}</select>
        </div>
        <label className="flex items-start gap-3 text-sm">
          <input type="checkbox" required checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-1 h-5 w-5 shrink-0 accent-amber-500" />
          <span>
            I agree to the <Link href="/terms" target="_blank" className="link">Terms</Link>. I have read the <Link href="/privacy" target="_blank" className="link">Privacy Policy</Link>, including that my essays and speaking transcripts are sent to an AI provider in the United States to be marked.
          </span>
        </label>
        <Submit busy={busy}>Create account</Submit>
      </form>
    </AuthCard>
  );
}
