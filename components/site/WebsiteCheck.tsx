"use client";
import { useId, useRef, useState } from "react";
import Link from "next/link";
import { AUDIT, checkQuestions, checkVerdicts } from "@/lib/offer";
import { FoxDetective } from "./art";
import Arrow from "./Arrow";

/**
 * The free 2-minute website check. Six questions, one per screen, scored in the
 * browser. Nothing is sent unless the visitor chooses to leave an email, which
 * goes to the Netlify form "website-check" (definition in public/netlify-forms.html).
 */
export function scoreCheck(answers: number[]) {
  let score = 0;
  const losses = checkQuestions.map((q, i) => {
    const best = Math.max(...q.options.map(([, p]) => p));
    const got = answers[i] >= 0 ? q.options[answers[i]][1] : 0;
    score += got;
    return { q, loss: best - got };
  });
  const gaps = losses
    .filter((l) => l.loss > 0)
    .sort((a, b) => b.loss - a.loss)
    .slice(0, 3)
    .map((l) => l.q);
  const verdict = checkVerdicts.find((v) => score >= v.min)!.text;
  return { score, gaps, verdict };
}

export default function WebsiteCheck({ onClose }: { onClose?: () => void }) {
  const uid = useId();
  const total = checkQuestions.length;
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<number[]>(() => checkQuestions.map(() => -1));
  const [mail, setMail] = useState<"idle" | "sending" | "done" | "error">("idle");
  const heading = useRef<HTMLHeadingElement>(null);
  const done = step >= total;

  const go = (n: number) => {
    setStep(n);
    requestAnimationFrame(() => heading.current?.focus({ preventScroll: true }));
  };

  if (done) {
    const { score, gaps, verdict } = scoreCheck(answers);
    const send = async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      const data = new FormData(e.currentTarget);
      if (data.get("bot-field")) return;
      setMail("sending");
      try {
        const res = await fetch("/netlify-forms.html", {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: new URLSearchParams(data as unknown as URLSearchParams).toString(),
        });
        setMail(res.ok ? "done" : "error");
      } catch {
        setMail("error");
      }
    };
    return (
      <div className="wcheck">
        <div className="wcheck__result">
          <FoxDetective className="wcheck__fox" />
          <div>
            <h2 className="h3 wcheck__title" ref={heading} tabIndex={-1}>
              Your score: <span className="wcheck__score">{score}</span> out of 100
            </h2>
            <p className="hand wcheck__verdict">{verdict}</p>
          </div>
        </div>
        {gaps.length > 0 ? (
          <>
            <h3 className="wcheck__sub">Your {gaps.length === 1 ? "biggest gap" : `${gaps.length} biggest gaps`}</h3>
            <ol className="wcheck__gaps clean-list">
              {gaps.map((g) => (
                <li key={g.id}>
                  <strong>{g.gap}.</strong> <span>{g.tip}</span>
                </li>
              ))}
            </ol>
          </>
        ) : (
          <p>No big gaps. Nice work. The free audit can still find the small ones.</p>
        )}

        {mail === "done" ? (
          <p className="form-success" role="status">
            Sent. Abe will email your full report within 2 business days.
          </p>
        ) : (
          <form
            name="website-check"
            method="POST"
            action="/netlify-forms.html"
            data-netlify="true"
            netlify-honeypot="bot-field"
            className="wcheck__mail"
            onSubmit={send}
          >
            <input type="hidden" name="form-name" value="website-check" />
            <input type="hidden" name="score" value={score} />
            <input
              type="hidden"
              name="answers"
              value={checkQuestions.map((q, i) => `${q.id}: ${answers[i] >= 0 ? q.options[answers[i]][0] : "-"}`).join("; ")}
            />
            <div style={{ display: "none" }} aria-hidden="true">
              <label htmlFor={`${uid}-bot`}>Leave this empty</label>
              <input id={`${uid}-bot`} name="bot-field" tabIndex={-1} autoComplete="off" />
            </div>
            <div className="field">
              <label htmlFor={`${uid}-email`}>
                Want the full report from Abe? <span className="muted">(optional)</span>
              </label>
              <input id={`${uid}-email`} name="email" type="email" required autoComplete="email" inputMode="email" placeholder="you@yourbusiness.com" />
            </div>
            <div aria-live="polite">
              {mail === "error" && <p className="form-status">That didn’t send. Please try again in a moment.</p>}
            </div>
            <button type="submit" className="btn btn--navy" disabled={mail === "sending"}>
              {mail === "sending" ? "Sending…" : "Send me the full report"}
            </button>
          </form>
        )}

        <div className="btn-row" style={{ marginTop: "1.4rem" }}>
          <Link className="btn" href={AUDIT.href} onClick={onClose}>
            {AUDIT.label} <Arrow />
          </Link>
          <button
            type="button"
            className="btn btn--ghost"
            onClick={() => {
              setAnswers(checkQuestions.map(() => -1));
              setMail("idle");
              go(0);
            }}
          >
            Start again
          </button>
        </div>
      </div>
    );
  }

  const q = checkQuestions[step];
  const picked = answers[step];
  return (
    <div className="wcheck">
      <div
        className="demo-progress"
        role="progressbar"
        aria-label="Website check progress"
        aria-valuemin={1}
        aria-valuemax={total}
        aria-valuenow={step + 1}
        aria-valuetext={`Question ${step + 1} of ${total}`}
      >
        <span style={{ width: `${((step + 1) / total) * 100}%` }} />
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (picked >= 0) go(step + 1);
        }}
      >
        <fieldset className="wcheck__q">
          <legend>
            <span className="hand wcheck__count">
              Question {step + 1} of {total}
            </span>
            <span className="h3 wcheck__question" ref={heading} tabIndex={-1} role="heading" aria-level={2}>
              {q.q}
            </span>
          </legend>
          <div className="tool__options wcheck__options">
            {q.options.map(([label], i) => (
              <label key={label}>
                <input
                  type="radio"
                  name={`${uid}-${q.id}`}
                  checked={picked === i}
                  onChange={() => setAnswers((a) => a.map((v, j) => (j === step ? i : v)))}
                />
                <span>{label}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <div className="demo-controls">
          <button type="button" className="btn btn--ghost" onClick={() => go(step - 1)} disabled={step === 0}>
            Back
          </button>
          <button type="submit" className="btn btn--navy" disabled={picked < 0}>
            {step === total - 1 ? "See my score" : "Next"}
          </button>
        </div>
      </form>
    </div>
  );
}
