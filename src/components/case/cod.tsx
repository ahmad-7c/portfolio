"use client";

import { useState } from "react";
import { motion } from "motion/react";

const delivery = ["Received", "Confirming", "Confirmed", "Booked", "Out for delivery", "Delivered"];
const money = ["Not due", "With courier", "In payout", "Matched to bank"];

const events = [
  { d: 0, m: 0, log: "COD order placed on the brand's store." },
  { d: 1, m: 0, log: "WhatsApp confirmation sent. No reply means the order is held, not shipped." },
  { d: 2, m: 0, log: "Buyer taps Confirm. Only now is it worth packing." },
  { d: 3, m: 0, log: "Booked with PostEx through the courier adapter." },
  { d: 4, m: 0, log: "Reminder sent before the rider arrives, with a reschedule option." },
  { d: 5, m: 1, log: "Courier marks it delivered. The cash is still with the courier.", gap: true },
  { d: 5, m: 2, log: "Bulk payout arrives days later, with deductions. This parcel is Rs 120 short.", gap: true, short: true },
  { d: 5, m: 3, log: "Matched against the bank deposit. Short payout flagged and claimed." },
];

function Lane({ name, states, at, gap }: { name: string; states: string[]; at: number; gap?: boolean }) {
  return (
    <div>
      <div className="mb-3 flex items-center justify-between">
        <span className="label text-ash">{name}</span>
        {gap && <span className="rounded-full border border-ember/70 px-3 py-1 text-[12px] text-[#ffb3a3]">The gap we sell</span>}
      </div>
      <div className="relative px-12">
        <div className="absolute left-12 right-12 top-[11px] h-0.5 bg-bone/15" aria-hidden>
          <motion.div
            className={`h-full ${gap ? "bg-ember" : "bg-bone"}`}
            animate={{ width: `${(at / (states.length - 1)) * 100}%` }}
            transition={{ duration: 0.6, ease: [0.2, 0.7, 0.1, 1] }}
          />
        </div>
        <ol className="relative flex justify-between">
          {states.map((s, i) => (
            <li key={s} className="flex w-0 flex-col items-center">
              <span
                className={`size-6 rounded-full border-2 transition-colors duration-500 ${
                  i < at ? "border-bone bg-bone" : i === at ? (gap ? "border-ember bg-ember" : "border-bone bg-ink") : "border-bone/25 bg-ink"
                }`}
                aria-hidden
              />
              <span className={`mt-3 w-24 text-center text-[13px] leading-tight ${i === at ? "text-bone" : "text-ash"}`}>
                {s}
                {i === at && <span className="sr-only"> (current)</span>}
              </span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

export function OrderJourney() {
  const [step, setStep] = useState(0);
  const e = events[step];
  return (
    <div className="rounded-xl border border-bone/15 bg-graphite p-6 md:p-8">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="text-lg font-medium">Order 4821 · lawn suit · Rs 4,500</div>
          <div className="text-[13px] text-ash">Sample order</div>
        </div>
        <div className="flex gap-2">
          <button type="button" onClick={() => setStep(0)} className="h-11 rounded-full border border-bone/20 px-5 text-[14px] hover:border-bone/60">Restart</button>
          <button
            type="button"
            onClick={() => setStep(Math.min(step + 1, events.length - 1))}
            disabled={step === events.length - 1}
            className="h-11 rounded-full bg-bone px-5 text-[14px] font-semibold text-ink disabled:opacity-40"
          >
            Next event →
          </button>
        </div>
      </div>
      <div className="grid gap-12 overflow-x-auto pb-2">
        <div className="min-w-[560px]"><Lane name="Delivery" states={delivery} at={e.d} /></div>
        <div className="min-w-[560px]"><Lane name="Money" states={money} at={e.m} gap={e.gap} /></div>
      </div>
      <motion.p
        key={step}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        className={`mt-8 rounded-lg px-5 py-4 text-[17px] leading-relaxed ${e.short ? "bg-ember text-ink" : "bg-white/5 text-mist"}`}
        aria-live="polite"
      >
        <span className="mr-2 font-mono text-[13px] opacity-70">{step + 1}/{events.length}</span>
        {e.log}
      </motion.p>
    </div>
  );
}

function Slider({ id, label, value, min, max, step, onChange, fmt }: {
  id: string; label: string; value: number; min: number; max: number; step: number; onChange: (n: number) => void; fmt: (n: number) => string;
}) {
  return (
    <div>
      <div className="mb-2 flex justify-between text-[15px]">
        <label htmlFor={id} className="text-smoke">{label}</label>
        <span className="font-medium">{fmt(value)}</span>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="h-11 w-full accent-[var(--color-ink)]"
      />
    </div>
  );
}

export function SavingsCalculator() {
  const [orders, setOrders] = useState(1000);
  const [pct, setPct] = useState(5);
  const [cost, setCost] = useState(400);
  const prevented = Math.round((orders * pct) / 100);
  const saved = prevented * cost;
  const pkr = (n: number) => `PKR ${n.toLocaleString("en-US")}`;
  return (
    <div className="grid gap-10 rounded-xl border border-ink/15 bg-white p-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:p-8">
      <div className="grid gap-6">
        <Slider id="orders" label="COD orders a month" value={orders} min={200} max={5000} step={100} onChange={setOrders} fmt={(n) => n.toLocaleString("en-US")} />
        <Slider id="pct" label="Refusals stopped before shipping" value={pct} min={1} max={15} step={1} onChange={setPct} fmt={(n) => `${n}%`} />
        <Slider id="cost" label="Cost of one refused parcel" value={cost} min={300} max={600} step={25} onChange={setCost} fmt={pkr} />
      </div>
      <div className="flex flex-col justify-between rounded-lg bg-ink p-7 text-bone">
        <div>
          <div className="label text-ash">Saved a month, from refusals alone</div>
          <div className="display mt-3 text-[clamp(52px,5.4vw,80px)] leading-none" aria-live="polite">{pkr(saved)}</div>
          <p className="mt-4 text-mist">{prevented.toLocaleString("en-US")} parcels that never ship × {pkr(cost)} in two-way courier fees and packaging.</p>
        </div>
        <p className="mt-8 text-[13px] leading-relaxed text-ash">
          Illustrative only. Rescued deliveries and recovered short payouts come on top. Real pilot
          numbers will replace this.
        </p>
      </div>
    </div>
  );
}
