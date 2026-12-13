"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const pairs = [
  {
    label: "Internet provider",
    problem: "Every payment written in paper registers. Online payments arrived with no name attached.",
    system: "Customers pay from home, and every payment lands on the right account.",
  },
  {
    label: "Law firm",
    problem: "Next hearing dates passed by phone, noted late, and clients told last.",
    system: "The next date saved in 30 seconds. The client told on WhatsApp in one tap.",
  },
  {
    label: "Document AI",
    problem: "Chatbots that make things up about your company's documents.",
    system: "Answers with citations from your own files, or an honest “I don't know”.",
  },
];

type Mode = "dark" | "light" | "shared";

// The same layout is rendered three times (dark layer, light layer, blended
// overlay). Parts that don't belong to a render stay in place with
// visibility:hidden, so all three line up exactly at every screen size.
function Content({ mode }: { mode: Mode }) {
  const mine = (owner: Mode) => (owner === mode ? "" : "invisible");
  return (
    <div className="wrap flex min-h-full flex-col pb-10 pt-28">
      <div className={`label font-medium ${mine(mode === "shared" ? "dark" : mode)}`}>
        {mode === "light" ? "The system" : "The problem"}
      </div>

      <h1
        className={`display mt-4 whitespace-nowrap text-[clamp(84px,19vw,288px)] leading-[0.92] tracking-[-0.03em] ${mine("shared")}`}
      >
        Ahmed <em>Ali</em>
      </h1>
      <div className={`mt-6 max-w-[620px] md:mt-8 ${mine("shared")}`}>
        <p className="text-[clamp(22px,2.2vw,30px)] font-medium tracking-[-0.02em]">
          Backend and AI engineer
        </p>
        <p className="mt-3 text-lg leading-relaxed opacity-80">
          Python, FastAPI and PostgreSQL, with AI where it earns its place. I understand the
          problem first, then build the simplest system that holds up in daily use.
        </p>
      </div>
      <div className={`mt-8 flex flex-wrap gap-3 ${mine("shared")}`}>
        <Link
          href="/work"
          className="pointer-events-auto inline-flex h-13 items-center gap-2.5 rounded-full bg-bone px-7 font-medium text-ink transition-transform duration-300 hover:-translate-y-0.5"
        >
          View case studies <span aria-hidden>→</span>
        </Link>
        <Link
          href="/contact"
          className="pointer-events-auto inline-flex h-13 items-center rounded-full border border-current px-7 font-medium transition-transform duration-300 hover:-translate-y-0.5"
        >
          Get in touch
        </Link>
      </div>

      <div className="min-h-10 flex-1" />

      <div
        className={`grid gap-6 border-t pt-6 md:grid-cols-3 md:gap-8 ${
          mode === "light" ? "border-ink/20" : mode === "dark" ? "border-bone/20" : "invisible"
        }`}
      >
        {pairs.map((p) => (
          <div key={p.label}>
            <div className={`label mb-2 ${mode === "light" ? "text-stone" : "text-ash"}`}>{p.label}</div>
            <div className="grid text-[17px] leading-snug tracking-[-0.01em] md:text-[19px]">
              <span className={`[grid-area:1/1] ${mode === "dark" ? "" : "invisible"}`}>{p.problem}</span>
              <span className={`[grid-area:1/1] ${mode === "light" ? "" : "invisible"}`}>{p.system}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function DualityHero() {
  const [split, setSplit] = useState(100);
  const [intro, setIntro] = useState(true);
  const [auto, setAuto] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Touch screens have no cursor to drag the split, and a mid-screen split
    // cuts stacked text in half. So they sweep between the two full states
    // until the visitor drags.
    const touch = window.matchMedia("(pointer: coarse), (max-width: 767px)").matches;
    const a = setTimeout(() => setSplit(touch ? 96 : 54), 350);
    const b = setTimeout(() => {
      setIntro(false);
      if (touch) setAuto(true);
    }, 1900);
    return () => {
      clearTimeout(a);
      clearTimeout(b);
    };
  }, []);

  useEffect(() => {
    if (!auto) return;
    const id = setInterval(() => setSplit((v) => (v > 50 ? 4 : 96)), 4200);
    return () => clearInterval(id);
  }, [auto]);

  const clamp = (v: number) => Math.max(6, Math.min(94, Math.round(v)));

  function onPointerMove(e: React.PointerEvent) {
    if (intro || !ref.current) return;
    if (e.pointerType !== "mouse" && e.buttons === 0) return;
    setAuto(false);
    const r = ref.current.getBoundingClientRect();
    setSplit(clamp(((e.clientX - r.left) / r.width) * 100));
  }

  const ease = intro || auto ? "1.5s var(--ease-in-out-expo)" : "0.4s var(--ease-out-expo)";
  const chipShift = split > 80 ? "calc(-100% - 10px)" : split < 20 ? "10px" : "-50%";

  return (
    <section
      ref={ref}
      onPointerMove={onPointerMove}
      onPointerDown={onPointerMove}
      aria-label="Introduction"
      className="relative isolate min-h-[max(100svh,820px)] cursor-ew-resize touch-pan-y select-none overflow-hidden bg-bone text-ink"
    >
      <div aria-hidden className="absolute inset-0 bg-bone text-ink">
        <Content mode="light" />
      </div>
      <div
        aria-hidden
        className="absolute inset-0 bg-ink text-bone"
        style={{ clipPath: `inset(0 ${100 - split}% 0 0)`, transition: `clip-path ${ease}` }}
      >
        <Content mode="dark" />
      </div>

      {/* Shared parts, drawn once and inverted against whatever is behind them. */}
      <div className="pointer-events-none relative min-h-[max(100svh,820px)] text-bone mix-blend-difference">
        <Content mode="shared" />
      </div>

      <p className="sr-only">
        Problems I have worked on, and the systems built for them:{" "}
        {pairs.map((p) => `${p.label}: ${p.problem} ${p.system}`).join(" ")}
      </p>

      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 w-0.5 bg-ember"
        style={{ left: `calc(${split}% - 1px)`, transition: `left ${ease}` }}
      >
        <div className="absolute left-0 top-[46%]" style={{ transform: `translateX(${chipShift})`, transition: `transform ${ease}` }}>
          <div className="anim-nudge flex h-10 items-center gap-2 whitespace-nowrap rounded-full bg-ember px-4 text-[13px] font-semibold text-ink">
            <span>←</span>problem · system<span>→</span>
          </div>
        </div>
      </div>

      <label className="sr-only" htmlFor="split">
        Move between the problem and the system
      </label>
      <input
        id="split"
        type="range"
        min={6}
        max={94}
        value={split}
        onChange={(e) => {
          setIntro(false);
          setAuto(false);
          setSplit(clamp(Number(e.target.value)));
        }}
        className="peer sr-only"
      />
      <div className="pointer-events-none absolute inset-0 hidden ring-2 ring-inset ring-ember peer-focus-visible:block" />
    </section>
  );
}
