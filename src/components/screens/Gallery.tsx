"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

export type Shot = {
  id: string;
  label: string;
  title: string;
  caption: string;
  points?: string[];
  screen: React.ReactNode;
};

/**
 * A product tour: numbered tabs, one big screen, and a short caption saying
 * what to notice. Tabs, arrows and swipe all move between screens.
 */
export function Gallery({ shots, tone = "dark", note }: { shots: Shot[]; tone?: "dark" | "light"; note?: string }) {
  const [i, setI] = useState(0);
  const s = shots[i];
  const dark = tone === "dark";
  const go = (n: number) => setI((n + shots.length) % shots.length);

  return (
    <div>
      <div
        className={`-mx-1 mb-8 flex gap-7 overflow-x-auto border-b px-1 ${dark ? "border-bone/15" : "border-ink/15"}`}
        role="tablist"
        aria-label="Screens"
      >
        {shots.map((x, n) => (
          <button
            key={x.id}
            type="button"
            role="tab"
            aria-selected={n === i}
            onClick={() => setI(n)}
            className={`relative flex h-12 shrink-0 items-center gap-2 text-[14px] transition-colors ${
              n === i ? (dark ? "text-bone" : "text-ink") : dark ? "text-ash hover:text-bone" : "text-stone hover:text-ink"
            }`}
          >
            <span className="font-mono text-[11px] opacity-60">{n + 1}</span>
            {x.label}
            {n === i && (
              <motion.span
                layoutId={`tab-${shots[0].id}`}
                className={`absolute inset-x-0 -bottom-px h-0.5 ${dark ? "bg-bone" : "bg-ink"}`}
                transition={{ type: "spring", stiffness: 500, damping: 40 }}
              />
            )}
          </button>
        ))}
      </div>

      <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_300px]">
        <div className={`relative overflow-hidden rounded-md p-4 sm:p-8 md:p-10 ${dark ? "bg-[#151517]" : "bg-[#e9e6df]"}`}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={s.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, transition: { duration: 0.12 } }}
              transition={{ duration: 0.35, ease: [0.2, 0.7, 0.1, 1] }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.12}
              onDragEnd={(_, info) => {
                if (info.offset.x < -80) go(i + 1);
                if (info.offset.x > 80) go(i - 1);
              }}
              className="touch-pan-y"
            >
              {s.screen}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="lg:sticky lg:top-28" aria-live="polite">
          <div className={`label mb-3 font-mono ${dark ? "text-ash" : "text-stone"}`}>
            {String(i + 1).padStart(2, "0")} / {String(shots.length).padStart(2, "0")}
          </div>
          <h3 className="display text-[clamp(30px,2.8vw,38px)] leading-[1.06]">{s.title}</h3>
          <p className={`mt-4 text-[16px] leading-relaxed ${dark ? "text-mist" : "text-smoke"}`}>{s.caption}</p>
          {s.points && (
            <ul className={`mt-6 border-t ${dark ? "border-bone/15" : "border-ink/15"}`}>
              {s.points.map((p) => (
                <li key={p} className={`border-b py-3 text-[14px] leading-relaxed ${dark ? "border-bone/15 text-bone" : "border-ink/15 text-ink"}`}>
                  {p}
                </li>
              ))}
            </ul>
          )}
          <div className="mt-7 flex items-center gap-2">
            {[
              { d: -1, t: "←", l: "Previous screen" },
              { d: 1, t: "→", l: "Next screen" },
            ].map((b) => (
              <button
                key={b.d}
                type="button"
                onClick={() => go(i + b.d)}
                aria-label={b.l}
                className={`grid size-11 place-items-center rounded-full border transition-colors ${
                  dark ? "border-bone/25 hover:bg-bone hover:text-ink" : "border-ink/25 hover:bg-ink hover:text-bone"
                }`}
              >
                {b.t}
              </button>
            ))}
            {note && <span className={`ml-3 text-[13px] ${dark ? "text-ash" : "text-stone"}`}>{note}</span>}
          </div>
        </div>
      </div>
    </div>
  );
}
