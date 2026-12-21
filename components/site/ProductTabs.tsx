"use client";
import { useId, useRef, useState } from "react";

type Tab = { id: string; label: string; pastel: string };

/**
 * Accessible tabs for the homepage product showcase.
 * The panels are rendered on the server and passed in, so every panel's copy is
 * in the HTML. All panels share one grid cell, so switching tabs never changes
 * the height of the section.
 */
export default function ProductTabs({ tabs, panels, label }: { tabs: Tab[]; panels: React.ReactNode[]; label: string }) {
  const [active, setActive] = useState(0);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const base = useId();

  const select = (i: number, focus = false) => {
    const next = (i + tabs.length) % tabs.length;
    setActive(next);
    if (focus) buttons.current[next]?.focus();
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, i: number) => {
    const moves: Record<string, number> = {
      ArrowRight: i + 1,
      ArrowDown: i + 1,
      ArrowLeft: i - 1,
      ArrowUp: i - 1,
      Home: 0,
      End: tabs.length - 1,
    };
    if (!(e.key in moves)) return;
    e.preventDefault();
    select(moves[e.key], true);
  };

  return (
    <div className="showcase">
      <div className="showcase__tabs" role="tablist" aria-label={label}>
        {tabs.map((t, i) => (
          <button
            key={t.id}
            ref={(el) => {
              buttons.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`${base}-tab-${t.id}`}
            aria-selected={i === active}
            aria-controls={`${base}-panel-${t.id}`}
            tabIndex={i === active ? 0 : -1}
            className="showcase__tab"
            data-pastel={t.pastel}
            onClick={() => select(i)}
            onKeyDown={(e) => onKeyDown(e, i)}
          >
            <span className="dot" aria-hidden="true" />
            {t.label}
          </button>
        ))}
      </div>
      <div className="showcase__stage">
        {panels.map((panel, i) => (
          <div
            key={tabs[i].id}
            role="tabpanel"
            id={`${base}-panel-${tabs[i].id}`}
            aria-labelledby={`${base}-tab-${tabs[i].id}`}
            className="showcase__panel"
            data-active={i === active}
            data-pastel={tabs[i].pastel}
            inert={i !== active}
          >
            {panel}
          </div>
        ))}
      </div>
    </div>
  );
}
