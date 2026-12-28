"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import AuthCard from "@/components/auth/AuthCard";
import { Field, Submit } from "@/components/auth/fields";
import { apiPost } from "@/lib/client/api";

export default function ForgotPasswordPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      await apiPost("/api/auth/forgot-password", { email });
      try {
        sessionStorage.setItem("reset_email", email); // kept out of the URL on purpose
      } catch {
        /* they can type it again */
      }
      router.push("/reset-password");
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  }

  return (
    <AuthCard title="Reset your password" intro="We will email you a 6-digit code." error={error} footer={<Link href="/login" className="link">Back to sign in</Link>}>
      <form onSubmit={submit} className="space-y-4">
        <Field id="email" label="Email" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
        <Submit busy={busy}>Send the code</Submit>
      </form>
    </AuthCard>
  );
}
