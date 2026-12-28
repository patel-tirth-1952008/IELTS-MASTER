"use client";

import { useState } from "react";
import { apiPost } from "@/lib/client/api";

const EMPTY = { name: "", email: "", subject: "", message: "", website: "" };

export default function ContactForm() {
  const [form, setForm] = useState(EMPTY);
  const [state, setState] = useState({ busy: false, error: "", done: "" });
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  async function submit(e) {
    e.preventDefault();
    setState({ busy: true, error: "", done: "" });
    try {
      const { message } = await apiPost("/api/contact", form);
      setForm(EMPTY);
      setState({ busy: false, error: "", done: message });
    } catch (err) {
      setState({ busy: false, error: err.message, done: "" });
    }
  }

  if (state.done) return <p role="status" className="notice-good">{state.done}</p>;
  return (
    <form onSubmit={submit} className="warm-card space-y-4 p-5 sm:p-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <div><label className="warm-label" htmlFor="c-name">Name</label><input id="c-name" className="warm-input" autoComplete="name" required maxLength={80} value={form.name} onChange={set("name")} /></div>
        <div><label className="warm-label" htmlFor="c-email">Email</label><input id="c-email" type="email" className="warm-input" autoComplete="email" required maxLength={254} value={form.email} onChange={set("email")} /></div>
      </div>
      <div><label className="warm-label" htmlFor="c-subject">Subject (optional)</label><input id="c-subject" className="warm-input" maxLength={120} value={form.subject} onChange={set("subject")} /></div>
      <div className="hidden" aria-hidden="true"><label>Leave empty<input tabIndex={-1} autoComplete="off" value={form.website} onChange={set("website")} /></label></div>
      <div><label className="warm-label" htmlFor="c-message">Message</label><textarea id="c-message" className="warm-input min-h-[140px]" required minLength={10} maxLength={4000} value={form.message} onChange={set("message")} /></div>
      <p className="text-sm text-muted">We use your name and email only to reply, and delete messages after 12 months.</p>
      {state.error && <p role="alert" className="notice-error">{state.error}</p>}
      <button className="btn-primary" disabled={state.busy}>{state.busy ? "Sending" : "Send message"}</button>
    </form>
  );
}
