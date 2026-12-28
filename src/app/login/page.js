"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import AuthCard from "@/components/auth/AuthCard";
import { Field, PasswordField, CodeField, Submit } from "@/components/auth/fields";
import { useUser } from "@/components/UserProvider";
import { apiPost } from "@/lib/client/api";

const TEXT = {
  login: ["Sign in", null],
  verify: ["Confirm your email", "Enter the 6-digit code we emailed you."],
  twoFactor: ["One more step", "Enter the sign-in code we emailed you."],
};

/** Only pages on this site. Parsed the way the browser will, tabs and all. */
function safePath(p) {
  try {
    const url = new URL(p || "/dashboard", window.location.origin);
    if (url.origin === window.location.origin && !url.pathname.startsWith("//")) return url.pathname + url.search;
  } catch {
    /* not an address */
  }
  return "/dashboard";
}

export default function LoginPage() {
  const router = useRouter();
  const { setUser, refresh } = useUser();
  const [step, setStep] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");
  const [challengeId, setChallengeId] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");

  useEffect(() => {
    if (new URLSearchParams(window.location.search).get("reset") === "done") setInfo("Password updated. Sign in with your new password.");
  }, []);

  function done(user) {
    setUser(user);
    refresh();
    router.push(safePath(new URLSearchParams(window.location.search).get("from")));
  }

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setError("");
    setInfo("");
    try {
      if (step === "login") {
        const data = await apiPost("/api/auth/login", { email, password });
        if (data.requires2FA) {
          setChallengeId(data.challengeId);
          setStep("twoFactor");
        } else done(data.user);
      } else if (step === "verify") {
        done((await apiPost("/api/auth/verify-email", { email, password, code })).user);
      } else {
        done((await apiPost("/api/auth/2fa", { challengeId, code })).user);
      }
    } catch (err) {
      if (err.code === "EMAIL_NOT_VERIFIED") {
        setStep("verify");
        setInfo(err.message);
      } else setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  async function resend() {
    setError("");
    try {
      setInfo((await apiPost("/api/auth/resend-verification", { email })).message);
    } catch (err) {
      setError(err.message);
    }
  }

  const [title, intro] = TEXT[step];
  return (
    <AuthCard title={title} intro={intro} error={error} info={info}
      footer={step === "login"
        ? <p>New here? <Link href="/register" className="link">Create a free account</Link></p>
        : <button type="button" onClick={() => { setStep("login"); setCode(""); setError(""); setInfo(""); }} className="link">Back to sign in</button>}>
      <form onSubmit={submit} className="space-y-4">
        {step === "login" ? (
          <>
            <Field id="email" label="Email" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
            <PasswordField id="password" value={password} onChange={setPassword} />
            <Submit busy={busy}>Sign in</Submit>
            <p><Link href="/forgot-password" className="link">Forgot your password?</Link></p>
          </>
        ) : (
          <>
            <CodeField id="code" value={code} onChange={setCode} />
            <Submit busy={busy}>Continue</Submit>
            {step === "verify" && <button type="button" onClick={resend} className="link">Send a new code</button>}
          </>
        )}
      </form>
    </AuthCard>
  );
}
