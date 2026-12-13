"use client";

import { useLayoutEffect, useRef } from "react";

/**
 * Renders children at a fixed design width and scales them down to fit the
 * container, so a mock screen reads like a screenshot at any viewport size.
 */
export function Fit({ width, children, className = "" }: { width: number; children: React.ReactNode; className?: string }) {
  const outer = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);

  // Scale is written straight to the DOM before paint, so a newly shown screen
  // never flashes at full size or blank.
  useLayoutEffect(() => {
    const o = outer.current;
    const i = inner.current;
    if (!o || !i) return;
    const measure = () => {
      const s = Math.min(1, o.clientWidth / width);
      i.style.transform = `scale(${s})`;
      o.style.height = `${i.offsetHeight * s}px`;
      o.style.opacity = "1";
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(o);
    ro.observe(i);
    return () => ro.disconnect();
  }, [width]);

  return (
    <div ref={outer} className={`relative mx-auto w-full overflow-hidden ${className}`} style={{ maxWidth: width, opacity: 0 }}>
      <div ref={inner} style={{ width, transformOrigin: "top left" }}>
        {children}
      </div>
    </div>
  );
}

/**
 * A quiet app window: a thin top bar with the address, no fake window buttons.
 * Pass no url and the bar is left out, so the screen reads like a clean crop.
 */
export function Browser({
  url,
  children,
  dark = false,
}: {
  url?: string;
  children: React.ReactNode;
  dark?: boolean;
}) {
  return (
    <div
      className={`overflow-hidden rounded-[10px] border ${
        dark ? "border-white/10 bg-[#0a0a0a]" : "border-black/10 bg-white"
      } shadow-[0_1px_2px_rgb(0_0_0/0.06),0_24px_48px_-28px_rgb(0_0_0/0.35)]`}
    >
      {url && (
        <div className={`flex h-8 items-center border-b px-4 text-[11px] ${dark ? "border-white/10 bg-[#111] text-white/40" : "border-black/[0.06] bg-[#fafaf9] text-black/40"}`}>
          {url}
        </div>
      )}
      {children}
    </div>
  );
}

/** A plain handset outline. No notch, no fake clock. */
export function Phone({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <div className="mx-auto w-[320px] rounded-[40px] border border-black/15 bg-[#1a1a1a] p-[7px] shadow-[0_24px_48px_-28px_rgb(0_0_0/0.45)]">
      <div className={`relative h-[640px] overflow-hidden rounded-[33px] pt-7 ${dark ? "bg-[#0b0b0c] text-white" : "bg-white text-[#141414]"}`}>
        {children}
      </div>
    </div>
  );
}
