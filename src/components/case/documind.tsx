"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

const demos = {
  answer: {
    q: "What is the notice period in the lease?",
    a: "Either side can end the lease with 60 days' written notice, sent to the address in clause 2.",
    cites: ["[1] lease_2024.pdf · page 4", "[2] addendum.pdf · page 1"],
    gate: "Top rerank score 0.81 · above threshold · answer",
  },
  refuse: {
    q: "What's our parental leave policy?",
    a: "I don't know. None of your organisation's documents cover parental leave.",
    cites: [],
    gate: "Top rerank score 0.12 · below threshold · LLM skipped",
  },
} as const;

type Key = keyof typeof demos;

export function AnswerDemo() {
  const [key, setKey] = useState<Key>("answer");
  const [shown, setShown] = useState(0);
  const d = demos[key];

  useEffect(() => {
    const id = setInterval(() => {
      setShown((n) => {
        if (n >= d.a.length) {
          clearInterval(id);
          return n;
        }
        return n + 2;
      });
    }, 22);
    return () => clearInterval(id);
  }, [key, d.a.length]);

  const done = shown >= d.a.length;

  return (
    <div className="w-full max-w-[520px] rounded-2xl border border-bone/10 bg-graphite p-6 text-bone">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <span className="text-[13px] text-ash">DocuMind · Acme Corp workspace</span>
        <div className="flex rounded-full border border-bone/15 p-1 text-[13px]" role="group" aria-label="Choose a question">
          {(["answer", "refuse"] as Key[]).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => {
                if (k === key) return;
                setShown(0);
                setKey(k);
              }}
              aria-pressed={key === k}
              className={`rounded-full px-3 py-1.5 transition-colors ${key === k ? "bg-bone text-ink" : "text-ash hover:text-bone"}`}
            >
              {k === "answer" ? "In the docs" : "Not in the docs"}
            </button>
          ))}
        </div>
      </div>
      <div className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-sm bg-white/10 px-4 py-2.5 text-[15px]">{d.q}</div>
      <p className="mt-5 min-h-[78px] text-[17px] leading-relaxed" aria-live="polite">
        {d.a.slice(0, shown)}
        {!done && <span className="anim-caret ml-0.5 inline-block h-[18px] w-0.5 translate-y-[3px] bg-ember" />}
      </p>
      <div className="mt-4 flex min-h-[30px] flex-wrap gap-2">
        <AnimatePresence>
          {done &&
            d.cites.map((c, i) => (
              <motion.span
                key={c}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.12 }}
                className="rounded-md bg-ember/15 px-2.5 py-1.5 text-[13px] text-[#ffb3a3]"
              >
                {c}
              </motion.span>
            ))}
        </AnimatePresence>
      </div>
      <div className="mt-5 border-t border-bone/10 pt-4 font-mono text-[12px] text-ash">{d.gate}</div>
      <p className="mt-2 text-[12px] text-ash">Sample workspace and documents</p>
    </div>
  );
}

const lanes = [
  {
    name: "Ingestion · runs in a Celery worker",
    steps: [
      { t: "Upload", d: "The API saves the file and returns at once. A 500-document upload never blocks a web request." },
      { t: "Parse", d: "Text is extracted from the PDF, with repeated headers and footers removed." },
      { t: "Chunk", d: "Small child chunks for precise search, linked to larger parent chunks that give the LLM enough context." },
      { t: "Embed", d: "Child chunks are embedded and stored in pgvector, each carrying its org_id." },
    ],
  },
  {
    name: "A question · streamed back over SSE",
    steps: [
      { t: "Rewrite", d: "Follow-up questions are rewritten to stand alone, using the conversation so far." },
      { t: "Hybrid search", d: "Vector search and PostgreSQL full-text search run side by side, both filtered by org_id." },
      { t: "Fuse + rerank", d: "Reciprocal Rank Fusion merges the two lists, then a cross-encoder reranks the top results." },
      { t: "Gate", d: "If the best score is below a threshold calibrated on the golden set, the answer is “I don't know” and the LLM is never called." },
      { t: "Generate", d: "A grounded prompt, streamed token by token. Citation markers that don't point to a real chunk are dropped." },
    ],
  },
];

export function Pipeline() {
  const [active, setActive] = useState("1-3");
  const [li, si] = active.split("-").map(Number);
  const step = lanes[li].steps[si];

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
      <div className="grid gap-8">
        {lanes.map((lane, l) => (
          <div key={lane.name}>
            <div className="label mb-3 text-ash">{lane.name}</div>
            <div className="flex flex-wrap items-center gap-2">
              {lane.steps.map((s, i) => {
                const id = `${l}-${i}`;
                const on = id === active;
                return (
                  <div key={s.t} className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setActive(id)}
                      onMouseEnter={() => setActive(id)}
                      aria-pressed={on}
                      className={`h-12 rounded-full border px-5 text-[15px] transition-colors duration-300 ${
                        on ? "border-bone bg-bone text-ink" : s.t === "Gate" ? "border-ember/70 text-bone hover:border-ember" : "border-bone/20 hover:border-bone/60"
                      }`}
                    >
                      {s.t}
                    </button>
                    {i < lane.steps.length - 1 && <span className="text-ash" aria-hidden>→</span>}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
      <div className="rounded-lg border border-bone/15 p-6" aria-live="polite">
        <div className="display mb-3 text-[32px]">{step.t}</div>
        <p className="leading-relaxed text-mist">{step.d}</p>
      </div>
    </div>
  );
}
