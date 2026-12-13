"use client";

import { Children, useId, useState, type KeyboardEvent, type ReactNode } from "react";

type Tab = { title: string; body: string };

// Three clickable pillars, each showing one of the panels passed as children (same order).
export function TrustTabs({ tabs, children }: { tabs: Tab[]; children: ReactNode }) {
  const [active, setActive] = useState(0);
  const id = useId();
  const panels = Children.toArray(children);

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (active + step + tabs.length) % tabs.length;
    setActive(next);
    document.getElementById(`${id}-tab-${next}`)?.focus();
  };

  return (
    <>
      <div className="pillars" role="tablist" aria-label="How we choose sources">
        {tabs.map((t, i) => (
          <button
            type="button"
            role="tab"
            id={`${id}-tab-${i}`}
            aria-controls={`${id}-panel-${i}`}
            aria-selected={active === i}
            tabIndex={active === i ? 0 : -1}
            className={`pillar${active === i ? " active" : ""}`}
            key={t.title}
            onClick={() => setActive(i)}
            onKeyDown={onKeyDown}
          >
            <h4>{t.title}</h4>
            {t.body}
          </button>
        ))}
      </div>
      {panels.map((panel, i) => (
        <div
          role="tabpanel"
          id={`${id}-panel-${i}`}
          aria-labelledby={`${id}-tab-${i}`}
          hidden={active !== i}
          key={i}
        >
          {panel}
        </div>
      ))}
    </>
  );
}
