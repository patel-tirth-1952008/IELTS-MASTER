"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import AuthCard from "@/components/auth/AuthCard";
import { Field, PasswordField, CodeField, Submit } from "@/components/auth/fields";
import { scorePassword } from "@/components/PasswordMeter";
import { apiPost } from "@/lib/client/api";

export default function ResetPasswordPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    try {
      setEmail(sessionStorage.getItem("reset_email") ?? "");
    } catch {
      /* typed by hand */
    }
  }, []);

  async function submit(e) {
    e.preventDefault();
    if (!scorePassword(password, { email }).ok) {
      setError("Please choose a stronger password. The list under the field shows what is missing.");
      return;
    }
    setBusy(true);
    setError("");
    try {
      await apiPost("/api/auth/reset-password", { email, code, password });
      try {
        sessionStorage.removeItem("reset_email");
      } catch {
        /* nothing stored */
      }
      router.push("/login?reset=done");
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  }

  return (
    <AuthCard title="Choose a new password" intro="If an account exists for your email, a 6-digit code is on its way. It works for 20 minutes." error={error}
      footer={<p>No code? <Link href="/forgot-password" className="link">Send another one</Link></p>}>
      <form onSubmit={submit} className="space-y-4">
        <Field id="email" label="Email" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
        <CodeField id="code" value={code} onChange={setCode} />
        <PasswordField id="password" label="New password" isNew value={password} email={email} onChange={setPassword} />
        <Submit busy={busy}>Save new password</Submit>
        <p className="text-sm text-muted">This signs you out on every device.</p>
      </form>
    </AuthCard>
  );
}
