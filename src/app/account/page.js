"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import CookieSettingsButton from "@/components/CookieSettingsButton";
import RequireUser from "@/components/RequireUser";
import { Field, PasswordField } from "@/components/auth/fields";
import { useUser } from "@/components/UserProvider";
import { useToast } from "@/components/Toast";
import { apiDelete, apiGet, apiPatch, apiPost } from "@/lib/client/api";

/** A titled form that handles its own busy and error state. */
function Section({ title, intro, submitLabel, danger = false, onSubmit, children }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      await onSubmit();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <section className="border-t border-line py-8">
      <h2 className="type-h2">{title}</h2>
      {intro && <p className="mt-1">{intro}</p>}
      <form onSubmit={submit} className="mt-4 max-w-md space-y-4">
        {children}
        {error && <p role="alert" className="notice-error">{error}</p>}
        <button className={danger ? "btn-danger" : "btn-secondary"} disabled={busy}>{busy ? "One moment" : submitLabel}</button>
      </form>
    </section>
  );
}

function Account() {
  const { user, setUser, signOut } = useUser();
  const { showToast } = useToast();
  const router = useRouter();
  const [name, setName] = useState(user.name ?? "");
  const [band, setBand] = useState(String(user.targetBand ?? 7));
  const [pw, setPw] = useState({ current: "", next: "" });
  const [twoFactorPw, setTwoFactorPw] = useState("");
  const [deletePw, setDeletePw] = useState("");
  const [confirm, setConfirm] = useState("");
  const twoFactor = user.twoFactorEnabled;

  async function download() {
    const data = await apiGet("/api/account");
    const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }));
    const a = Object.assign(document.createElement("a"), { href: url, download: "ielts-master-my-data.json" });
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="page-wrap max-w-3xl py-8 sm:py-10">
      <Breadcrumbs trail={[{ label: "Dashboard", href: "/dashboard" }, { label: "Account" }]} />
      <h1 className="type-h1">Account and privacy</h1>
      <p className="mb-8 mt-2">Signed in as {user.email}</p>

      <Section title="Your details" submitLabel="Save details" onSubmit={async () => {
        setUser((await apiPatch("/api/account", { name, targetBand: Number(band) })).user);
        showToast("Details saved.", "success");
      }}>
        <Field id="a-name" label="Name" required maxLength={80} autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
        <div>
          <label className="warm-label" htmlFor="a-band">Band you need</label>
          <select id="a-band" className="warm-input" value={band} onChange={(e) => setBand(e.target.value)}>
            {["4", "4.5", "5", "5.5", "6", "6.5", "7", "7.5", "8", "8.5", "9"].map((b) => <option key={b}>{b}</option>)}
          </select>
        </div>
      </Section>

      <Section title="Password" intro="Changing it signs out your other devices." submitLabel="Change password" onSubmit={async () => {
        const { message } = await apiPost("/api/auth/change-password", { currentPassword: pw.current, newPassword: pw.next });
        setPw({ current: "", next: "" });
        showToast(message, "success");
      }}>
        <PasswordField id="a-current" label="Current password" value={pw.current} onChange={(current) => setPw((p) => ({ ...p, current }))} />
        <PasswordField id="a-next" label="New password" isNew email={user.email} name={user.name ?? ""} value={pw.next} onChange={(next) => setPw((p) => ({ ...p, next }))} />
      </Section>

      <Section title="Two-step sign-in" intro={twoFactor ? "On. We email you a code each time you sign in." : "Off. When it is on, we email you a code each time you sign in."} submitLabel={twoFactor ? "Turn off" : "Turn on"} onSubmit={async () => {
        setUser((await apiPatch("/api/account", { twoFactorEnabled: !twoFactor, password: twoFactorPw })).user);
        setTwoFactorPw("");
        showToast(twoFactor ? "Two-step sign-in is off." : "Two-step sign-in is on.", "success");
      }}>
        <PasswordField id="a-2fa" label="Your password" value={twoFactorPw} onChange={setTwoFactorPw} />
      </Section>

      <Section title="Your data" intro="Download everything we hold about you: your details, answers and scores." submitLabel="Download my data" onSubmit={download}>
        <p className="text-sm">Ads and analytics: <CookieSettingsButton /></p>
      </Section>

      <Section title="Sign out everywhere" intro="Use this if you signed in on a shared computer." submitLabel="Sign out all devices" onSubmit={async () => {
        await signOut(true);
        router.push("/");
      }} />

      <Section title="Delete account" intro="This permanently deletes your account, scores, essays and speaking transcripts. It cannot be undone." submitLabel="Delete my account" danger onSubmit={async () => {
        if (confirm.trim().toUpperCase() !== "DELETE") throw new Error("Type DELETE to confirm.");
        const { message } = await apiDelete("/api/account", { password: deletePw });
        showToast(message, "success");
        router.replace("/");
        setTimeout(() => setUser(null), 400); // after the page has changed, or it would send us to sign in
      }}>
        <PasswordField id="a-del" label="Your password" value={deletePw} onChange={setDeletePw} />
        <Field id="a-confirm" label="Type DELETE to confirm" required autoComplete="off" value={confirm} onChange={(e) => setConfirm(e.target.value)} />
      </Section>
    </div>
  );
}

export default function AccountPage() {
  return <RequireUser><Account /></RequireUser>;
}
