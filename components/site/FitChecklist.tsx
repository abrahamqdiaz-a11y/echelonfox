"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { BOOK_CALL } from "@/lib/site";
import { FoxTrotting } from "./art";

const items = [
  { title: "You run a business that already sells", body: "Customers exist and like you. You want more of them, more often." },
  { title: "Marketing keeps landing on your desk", body: "And it loses to everything else that’s urgent." },
  { title: "You’d rather have a team than a tool", body: "People who do the work, not another login." },
  { title: "You want it done properly, not loudly", body: "Steady, honest work over flashy promises." },
  { title: "You can spare half an hour a week", body: "To answer questions and nod at plans." },
  { title: "A flat monthly fee suits your budget", body: "With software and ad spend paid on top." },
  { title: "You like plain English", body: "Reports you can read on your phone, in a queue." },
];

const TRAIL = "M20 150 C 90 150, 100 62, 180 80 S 300 164, 382 48";
const verdicts = [
  { min: 0, title: "Not yet. That’s fine!", body: "Tick whatever sounds like you and watch the fox." },
  { min: 1, title: "Sniffing around…", body: "A start. Keep going, there’s no wrong answer." },
  { min: 3, title: "Picking up the scent.", body: "There’s something here. A short call would tell us both a lot." },
  { min: 5, title: "Looking like a good fit.", body: "Most of this sounds like the folks we work best with." },
  { min: 7, title: "Great fit. Hello, friend!", body: "Every box ticked. Let’s have that chat." },
];

export default function FitChecklist() {
  const [checked, setChecked] = useState<boolean[]>(() => items.map(() => false));
  const [pos, setPos] = useState({ x: 20 / 400, y: 150 / 190 });
  const [hop, setHop] = useState(0);
  const path = useRef<SVGPathElement>(null);
  const count = checked.filter(Boolean).length;
  const verdict = [...verdicts].reverse().find((v) => count >= v.min)!;

  useEffect(() => {
    const p = path.current;
    if (!p || typeof p.getTotalLength !== "function") return;
    const len = p.getTotalLength();
    const pt = p.getPointAtLength((len * count) / items.length);
    setPos({ x: pt.x / 400, y: pt.y / 190 });
  }, [count]);

  const toggle = (i: number) => {
    setChecked((c) => c.map((v, j) => (j === i ? !v : v)));
    setHop((h) => h + 1);
  };

  return (
    <div className="fit">
      <fieldset style={{ border: 0, margin: 0, padding: 0, minWidth: 0 }}>
        <legend className="sr-only">Tick everything that sounds like you</legend>
        <ul className="checklist">
          {items.map((item, i) => (
            <li key={item.title}>
              <label className="check">
                <input type="checkbox" checked={checked[i]} onChange={() => toggle(i)} />
                <span className="check__box" aria-hidden="true">
                  <svg viewBox="0 0 30 30">
                    <path pathLength={1} d="M6 16 C 9 18, 11 21, 13 24 C 16 16, 21 9, 28 2" />
                  </svg>
                </span>
                <span className="check__text">
                  <strong>{item.title}</strong>
                  <span>{item.body}</span>
                </span>
              </label>
            </li>
          ))}
        </ul>
      </fieldset>
      <div className="fit__trail-wrap">
        <div className="trail-card">
          <div className="trail">
            <svg className="trail__path" viewBox="0 0 400 190" preserveAspectRatio="none" aria-hidden="true" focusable="false">
              <path d={TRAIL} fill="none" stroke="#e3d5b8" strokeWidth="16" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
              <path ref={path} d={TRAIL} fill="none" stroke="#14213d" strokeWidth="3" strokeDasharray="3 10" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
              <g fill="#4f6b3a">
                <path d="M360 48 l10 -30 l10 30 z" />
                <path d="M30 120 l8 -22 l8 22 z" opacity="0.6" />
                <path d="M240 168 l9 -26 l9 26 z" opacity="0.6" />
              </g>
              <path d="M382 48 V12 l18 6 l-18 6" fill="#e8692c" stroke="#14213d" strokeWidth="2" vectorEffect="non-scaling-stroke" />
            </svg>
            <div
              className={`trail__fox${hop ? " is-hopping" : ""}`}
              key={hop}
              style={{ left: `${pos.x * 100}%`, top: `${pos.y * 100}%` }}
            >
              <FoxTrotting />
            </div>
          </div>
          <div className="trail__labels" aria-hidden="true">
            <span>Not yet</span>
            <span>Great fit</span>
          </div>
          <div className="trail__verdict" aria-live="polite">
            <strong>{verdict.title}</strong>
            <span className="muted">
              {count} of {items.length} ticked. {verdict.body}
            </span>
          </div>
          <div className="btn-row" style={{ marginTop: "1.2rem" }}>
            <Link className="btn" href={BOOK_CALL.href}>
              {count >= 5 ? "Great, book a call" : BOOK_CALL.label}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
