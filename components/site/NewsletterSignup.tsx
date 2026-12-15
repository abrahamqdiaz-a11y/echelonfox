"use client";
import { useId, useState } from "react";
import Link from "next/link";
import { EnvelopeArt } from "./art";

/**
 * Field Notes signup. When NEXT_PUBLIC_NEWSLETTER_CAMPAIGN_ID is set, subscribers
 * go into the Supabase campaign through /api/subscribe (which sends the first
 * email). Otherwise the signup is stored as a Netlify form named "newsletter".
 */
const CAMPAIGN = process.env.NEXT_PUBLIC_NEWSLETTER_CAMPAIGN_ID ?? "";

export function NewsletterForm({ cta = "Send me Field Notes" }: { cta?: string }) {
  const uid = useId();
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    if (data.get("bot-field")) return;
    setStatus("sending");
    try {
      const res = CAMPAIGN
        ? await fetch("/api/subscribe", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email: data.get("email"), first_name: data.get("first_name"), campaign_id: CAMPAIGN }),
          })
        : await fetch("/netlify-forms.html", {
            method: "POST",
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
            body: new URLSearchParams(data as unknown as URLSearchParams).toString(),
          });
      setStatus(res.ok ? "done" : "error");
    } catch {
      setStatus("error");
    }
  };

  if (status === "done") {
    return (
      <div className="form-success" role="status">
        <p className="big">You’re on the list.</p>
        <p style={{ margin: 0 }}>The next Field Notes will find its way to your inbox. Unsubscribe any time with one click.</p>
      </div>
    );
  }

  return (
    <form name="newsletter" method="POST" action="/netlify-forms.html" data-netlify="true" netlify-honeypot="bot-field" className="newsletter-form" onSubmit={submit}>
      <input type="hidden" name="form-name" value="newsletter" />
      <div style={{ display: "none" }} aria-hidden="true">
        <label htmlFor={`${uid}-bot`}>Leave this empty</label>
        <input id={`${uid}-bot`} name="bot-field" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="newsletter-form__row">
        <div className="field">
          <label htmlFor={`${uid}-name`}>First name</label>
          <input id={`${uid}-name`} name="first_name" autoComplete="given-name" />
        </div>
        <div className="field">
          <label htmlFor={`${uid}-email`}>
            Email <span className="muted">(required)</span>
          </label>
          <input id={`${uid}-email`} name="email" type="email" required autoComplete="email" inputMode="email" />
        </div>
      </div>
      <div aria-live="polite">
        {status === "error" && <p className="form-status">That didn’t go through. Please try again in a moment.</p>}
      </div>
      <div className="btn-row">
        <button type="submit" className="btn btn--cream" disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : cta}
        </button>
      </div>
      <p className="fine">
        One useful email at a time. No spam, unsubscribe whenever you like. See our <Link href="/privacy">privacy policy</Link>.
      </p>
    </form>
  );
}

export default function NewsletterSignup() {
  return (
    <section className="newsletter on-dark" aria-labelledby="newsletter-title">
      <div className="container newsletter__inner">
        <div>
          <EnvelopeArt className="envelope-art" />
          <p className="eyebrow eyebrow--light" style={{ marginTop: "1rem" }}>
            Field Notes, the newsletter
          </p>
          <h2 className="h2" id="newsletter-title">
            Marketing tips from the trail, now and then.
          </h2>
          <p className="lead">
            Short, practical notes on getting more leads, better emails and clearer words. Written by humans, with the
            occasional fox fact.
          </p>
        </div>
        <NewsletterForm />
      </div>
    </section>
  );
}
