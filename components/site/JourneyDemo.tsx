"use client";
import { useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { AUDIT, demoSteps, type DemoBubble, type DemoStep } from "@/lib/offer";
import Arrow from "./Arrow";

/**
 * A scripted, front-end-only walk through the customer journey. There is no AI,
 * no backend and nothing is collected: every message is written in lib/offer.ts.
 * Without JavaScript, every step is shown stacked.
 */
const noop = () => () => {};
const useHydrated = () => useSyncExternalStore(noop, () => true, () => false);

function Bubble({ b }: { b: DemoBubble }) {
  if (b.kind === "note") return <p className="demo-note">{b.text}</p>;
  if (b.kind === "card")
    return (
      <div className="demo-card">
        <p className="demo-card__title">{b.title}</p>
        <dl>
          {b.rows.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    );
  if (b.kind === "sms")
    return (
      <div className="demo-bubble demo-bubble--sms">
        <span className="demo-bubble__from">{b.from}</span>
        {b.text}
      </div>
    );
  return (
    <div className={`demo-bubble demo-bubble--${b.kind}`}>
      <span className="sr-only">{b.kind === "bot" ? "AI chat: " : "Customer: "}</span>
      {b.text}
    </div>
  );
}

function Phone({ step }: { step: DemoStep }) {
  return (
    <div className="demo-phone">
      <div className="demo-phone__bar" aria-hidden="true">
        <span>{step.time}</span>
        <span className="demo-phone__notch" />
        <span>●●●</span>
      </div>
      <p className="demo-phone__screen">{step.screen}</p>
      <div className="demo-phone__body">
        {step.bubbles.map((b, i) => (
          <Bubble key={i} b={b} />
        ))}
      </div>
    </div>
  );
}

function StepText({ step, index, headingRef }: { step: DemoStep; index: number; headingRef?: React.Ref<HTMLHeadingElement> }) {
  return (
    <div className="demo-step__text">
      <span className="hand">
        Step {index + 1} of {demoSteps.length} · {step.time}
      </span>
      <h3 ref={headingRef} tabIndex={headingRef ? -1 : undefined}>
        {step.title}
      </h3>
      <p>{step.caption}</p>
    </div>
  );
}

export default function JourneyDemo() {
  const hydrated = useHydrated();
  const [i, setI] = useState(0);
  const heading = useRef<HTMLHeadingElement>(null);
  const last = demoSteps.length - 1;
  const go = (n: number) => {
    setI(Math.max(0, Math.min(last, n)));
    // Keep keyboard and screen-reader users on the new step's heading.
    requestAnimationFrame(() => heading.current?.focus({ preventScroll: true }));
  };

  const end = (
    <div className="demo-end">
      <p>
        <strong>That’s the whole journey.</strong> Want to see where your own customers go?
      </p>
      <Link className="btn" href={AUDIT.href}>
        {AUDIT.label} <Arrow />
      </Link>
    </div>
  );

  if (!hydrated) {
    return (
      <div className="demo">
        <ol className="demo-stack clean-list">
          {demoSteps.map((s, n) => (
            <li key={s.title} className="demo-step">
              <StepText step={s} index={n} />
              <Phone step={s} />
            </li>
          ))}
        </ol>
        {end}
      </div>
    );
  }

  const step = demoSteps[i];
  const pct = Math.round(((i + 1) / demoSteps.length) * 100);
  return (
    <div className="demo">
      <div
        className="demo-progress"
        role="progressbar"
        aria-label="Demo progress"
        aria-valuemin={1}
        aria-valuemax={demoSteps.length}
        aria-valuenow={i + 1}
        aria-valuetext={`Step ${i + 1} of ${demoSteps.length}`}
      >
        <span style={{ width: `${pct}%` }} />
      </div>
      <div className="demo-step" aria-live="polite">
        <StepText step={step} index={i} headingRef={heading} />
        <Phone step={step} />
      </div>
      <div className="demo-controls">
        <button type="button" className="btn btn--ghost" onClick={() => go(i - 1)} disabled={i === 0}>
          Back
        </button>
        <span className="demo-controls__count" aria-hidden="true">
          {i + 1} / {demoSteps.length}
        </span>
        {i < last ? (
          <button type="button" className="btn btn--navy" onClick={() => go(i + 1)}>
            Next
          </button>
        ) : (
          <button type="button" className="btn btn--ghost" onClick={() => go(0)}>
            Start again
          </button>
        )}
      </div>
      {i === last && end}
    </div>
  );
}
