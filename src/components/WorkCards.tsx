"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { CaseCategory, CaseSummary } from "@/content/cases";

export type CardItem = CaseSummary & { n: number; thumb: React.ReactNode; accent: string };

const filters: { id: "all" | CaseCategory; label: string }[] = [
  { id: "all", label: "All five" },
  { id: "client", label: "Client work" },
  { id: "product", label: "Products and AI" },
];

export function WorkCards({ items, withFilters = false }: { items: CardItem[]; withFilters?: boolean }) {
  const [filter, setFilter] = useState<"all" | CaseCategory>("all");
  const list = items.filter((c) => filter === "all" || c.category === filter);

  return (
    <div className="wrap">
      {withFilters && (
        <div className="mb-10 flex flex-wrap items-center gap-2" role="group" aria-label="Filter case studies">
          {filters.map((f) => {
            const count = f.id === "all" ? items.length : items.filter((c) => c.category === f.id).length;
            const on = filter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                aria-pressed={on}
                className={`relative flex h-11 items-center gap-2 rounded-full px-5 text-[15px] transition-colors ${
                  on ? "text-ink" : "border border-bone/20 text-bone hover:border-bone/60"
                }`}
              >
                {on && (
                  <motion.span layoutId="filter-pill" className="absolute inset-0 rounded-full bg-bone" transition={{ type: "spring", stiffness: 420, damping: 34 }} />
                )}
                <span className="relative font-medium">{f.label}</span>
                <span className={`relative font-mono text-[12px] ${on ? "text-stone" : "text-ash"}`}>{count}</span>
              </button>
            );
          })}
          <span className="ml-2 text-[14px] text-ash" aria-live="polite">
            Showing {list.length} of {items.length}
          </span>
        </div>
      )}

      <motion.ul layout className="grid gap-5 lg:grid-cols-2">
        <AnimatePresence mode="popLayout" initial={false}>
          {list.map((c, i) => (
            <motion.li
              key={c.slug}
              layout
              initial={{ opacity: 0, scale: 0.94, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.45, ease: [0.2, 0.7, 0.1, 1] }}
              className={i === 0 && list.length % 2 === 1 ? "lg:col-span-2" : ""}
            >
              <Link
                href={`/work/${c.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-md border border-bone/10 bg-graphite transition-colors duration-500 hover:border-bone/30"
              >
                <div className="relative h-[240px] overflow-hidden sm:h-[300px] lg:h-[340px]" style={{ background: c.accent }}>
                  <div className="absolute inset-x-6 top-8 origin-top transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:-translate-y-2 sm:inset-x-10 sm:top-10">
                    <div className="overflow-hidden rounded-[6px] shadow-[0_24px_48px_-24px_rgb(0_0_0/0.5)] ring-1 ring-black/10">{c.thumb}</div>
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-7">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] text-ash">
                    <span className="font-mono text-[12px] text-mist">{String(c.n).padStart(2, "0")}</span>
                    <span>{c.kind}</span>
                    <span aria-hidden>·</span>
                    <span>{c.when}</span>
                  </div>
                  <div className="mt-3 flex items-start justify-between gap-6">
                    <h3 className="display text-[clamp(38px,3.6vw,54px)] leading-none text-bone">{c.title}</h3>
                    <span
                      aria-hidden
                      className="grid size-11 shrink-0 place-items-center rounded-full border border-bone/20 text-lg text-bone transition-all duration-500 group-hover:-rotate-45 group-hover:bg-bone group-hover:text-ink"
                    >
                      →
                    </span>
                  </div>
                  <p className="mb-7 mt-3 max-w-xl text-[17px] leading-relaxed text-mist">{c.line}</p>
                  <div className="mt-auto flex flex-wrap items-end justify-between gap-4 border-t border-bone/10 pt-5">
                    <span className="text-[14px] text-bone">
                      <span className="text-ash">My part · </span>{c.scope}
                    </span>
                    <span className="text-[12px] text-ash">{c.tags.slice(0, 3).join(" · ")}</span>
                  </div>
                </div>
              </Link>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </div>
  );
}
