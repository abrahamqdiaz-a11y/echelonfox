"use client";
import { useId, useState } from "react";
import Link from "next/link";
import Arrow from "./Arrow";
import { FoxDetective } from "./art";
import { SITE } from "@/lib/site";

/**
 * The free audit request. Stored by Netlify Forms as the form named "audit"
 * (definition in public/netlify-forms.html). Netlify only intercepts POSTs to
 * static files, so the form posts to /netlify-forms.html, like the contact form.
 */
export default function AuditForm() {
  const uid = useId();
  const id = (n: string) => `${uid}-${n}`;
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    if (data.get("bot-field")) return;
    setStatus("sending");
    try {
      const res = await fetch("/netlify-forms.html", {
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
      <div className="form-success audit-success" role="status" aria-live="polite">
        <FoxDetective className="audit-success__fox" />
        <div>
          <p className="big">Got it. I’m on the case.</p>
          <p style={{ margin: 0 }}>Abe will send your audit within 2 business days.</p>
          <p className="hand" style={{ margin: "0.6rem 0 0" }}>Foxy, EchelonFox’s AI assistant</p>
        </div>
      </div>
    );
  }

  return (
    <form
      name="audit"
      method="POST"
      action="/netlify-forms.html"
      data-netlify="true"
      netlify-honeypot="bot-field"
      className="form"
      aria-label="Request your free audit"
      onSubmit={submit}
    >
      <input type="hidden" name="form-name" value="audit" />
      <div style={{ display: "none" }} aria-hidden="true">
        <label htmlFor={id("bot")}>Leave this empty</label>
        <input id={id("bot")} name="bot-field" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="form-row">
        <div className="field">
          <label htmlFor={id("name")}>
            Your name <span className="muted">(required)</span>
          </label>
          <input id={id("name")} name="name" required autoComplete="name" />
        </div>
        <div className="field">
          <label htmlFor={id("business")}>
            Business name <span className="muted">(required)</span>
          </label>
          <input id={id("business")} name="business" required autoComplete="organization" />
        </div>
      </div>

      <div className="field">
        <label htmlFor={id("website")}>
          Website <span className="muted">(required)</span>
        </label>
        <input id={id("website")} name="website" required inputMode="url" autoComplete="url" placeholder="yourbusiness.com" />
      </div>

      <div className="form-row">
        <div className="field">
          <label htmlFor={id("email")}>
            Email <span className="muted">(required)</span>
          </label>
          <input id={id("email")} name="email" type="email" required autoComplete="email" inputMode="email" />
        </div>
        <div className="field">
          <label htmlFor={id("phone")}>
            Phone <span className="muted">(optional)</span>
          </label>
          <input id={id("phone")} name="phone" type="tel" autoComplete="tel" inputMode="tel" />
        </div>
      </div>

      <div className="field">
        <label htmlFor={id("headache")}>
          What’s your biggest headache right now? <span className="muted">(optional)</span>
        </label>
        <textarea id={id("headache")} name="headache" rows={4} />
      </div>

      <div aria-live="polite">
        {status === "error" && (
          <p className="form-status">
            <strong style={{ fontWeight: 500 }}>That didn’t send.</strong> Please try again, or email{" "}
            <a className="text-link" href={`mailto:${SITE.email}`}>
              {SITE.email}
            </a>
            .
          </p>
        )}
      </div>

      <button type="submit" className="btn btn--block" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Get your free audit"}
        {status !== "sending" && <Arrow />}
      </button>
      <p className="fine muted" style={{ margin: 0, fontSize: "0.9rem" }}>
        We only use these details to send your audit. See our <Link href="/privacy">privacy policy</Link>.
      </p>
    </form>
  );
}
