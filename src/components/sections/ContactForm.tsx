"use client";

import { FormEvent, useEffect, useState } from "react";
import { services } from "@/content/services";
import { track } from "@/lib/analytics";

const field = "mt-2 w-full rounded-md border border-ink/30 bg-paper px-4 py-3 text-base font-normal focus:border-brand";

const intents = [["job", "A job opportunity"], ["project", "A project"], ["other", "Something else"]];
const messageLabel: Record<string, string> = { job: "About the role", project: "About your project" };

export function ContactForm() {
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");
  const [intent, setIntent] = useState("");

  // ?intent=job|project preselects the first field; read on the client so the page stays static
  useEffect(() => {
    const wanted = new URLSearchParams(window.location.search).get("intent");
    if (intents.some(([id]) => id === wanted)) setIntent(wanted!);
  }, []);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    setState("sending");
    setError("");
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(body.error || "Your message could not be sent. Please try again.");
      setState("sent");
      track("contact_submit", { intent });
    } catch (err) {
      setError(err instanceof TypeError ? "Check your connection and try again." : (err as Error).message);
      setState("idle");
    }
  }

  if (state === "sent")
    return <div role="status" className="h-fit rounded-xl border border-rule bg-card p-8"><h2 className="font-display text-3xl font-bold">Message sent.</h2><p className="mt-3 text-soft">Thank you. I will reply to the email address you gave.</p></div>;

  return (
    <form onSubmit={submit} className="relative grid h-fit gap-5 rounded-xl border border-rule bg-card p-6 sm:grid-cols-2 sm:p-8">
      <label className="text-sm font-semibold sm:col-span-2">I am contacting you about
        <select name="intent" required value={intent} onChange={(e) => setIntent(e.target.value)} className={field}>
          <option value="" disabled>Choose one</option>
          {intents.map(([id, label]) => <option key={id} value={id}>{label}</option>)}
        </select>
      </label>
      <label className="text-sm font-semibold">Name<input name="name" required minLength={2} maxLength={100} autoComplete="name" className={field} /></label>
      <label className="text-sm font-semibold">Email<input name="email" type="email" required maxLength={200} autoComplete="email" className={field} /></label>
      {intent === "job" && (
        <>
          <label className="text-sm font-semibold">Company<input name="company" maxLength={120} autoComplete="organization" className={field} /></label>
          <label className="text-sm font-semibold">Role<input name="role" maxLength={120} className={field} /></label>
        </>
      )}
      {intent === "project" && (
        <>
          <label className="text-sm font-semibold">Service<select name="service" className={field}><option value="">Not sure yet</option>{services.map((s) => <option key={s.slug}>{s.name}</option>)}</select></label>
          <label className="text-sm font-semibold">Budget (optional)<input name="budget" maxLength={80} className={field} /></label>
        </>
      )}
      <label className="text-sm font-semibold sm:col-span-2">{messageLabel[intent] ?? "Your message"}<textarea name="message" required minLength={20} maxLength={2000} rows={6} className={field} /></label>
      <div aria-hidden className="hidden"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      <p role="alert" className="text-sm font-semibold text-red-700 empty:hidden sm:col-span-2">{error}</p>
      <button type="submit" disabled={state === "sending"} className="min-h-12 rounded-md bg-brand px-6 font-semibold text-ink hover:bg-ink hover:text-white disabled:opacity-60 sm:col-span-2">{state === "sending" ? "Sending…" : "Send message"}</button>
    </form>
  );
}
