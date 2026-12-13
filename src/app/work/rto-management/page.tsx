import type { Metadata } from "next";
import { CaseTitle, Glance, Kicker, Lessons, Meta, NextCase, SectionHead } from "@/components/case/kit";
import { Gallery } from "@/components/screens/Gallery";
import { codShots } from "@/components/screens/shots";
import { OrderJourney, SavingsCalculator } from "@/components/case/cod";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "RTO Management",
  description: "Cutting returned parcels for brands selling online in Pakistan: confirm before shipping, rescue failed deliveries, reconcile courier payouts.",
};

const SLUG = "rto-management";

const leaks = [
  { n: "Fake or impulse orders", p: "The brand packs and ships, the buyer refuses at the door, and the brand pays courier fees both ways plus packaging.", fix: "WhatsApp confirmation before shipping. No reply, no shipment.", v: "PKR 300–500+ per parcel" },
  { n: "Deliveries that could be saved", p: "The buyer wasn't home, the address was wrong, or they forgot. Nobody follows up, so the parcel goes back.", fix: "A reminder before the rider arrives; reschedule or fix the address after a failed attempt.", v: "The sale, plus the return fee" },
  { n: "Cash that goes missing", p: "The courier marks it delivered, but the payout comes days later, in bulk, with deductions. Few brands check every parcel.", fix: "Every delivered parcel matched to a payout line and a bank deposit.", v: "Short payouts caught and claimed" },
];

const decisions = [
  { d: "Stack", c: "Next.js and TypeScript only, on Vercel", w: "One language for UI and API; the fastest path to an MVP", s: "Decided" },
  { d: "Where to compete", c: "Cash reconciliation, not confirmation", w: "Confirmation is a commodity. Matching payouts to parcels is painful and poorly served", s: "Proposed" },
  { d: "Business model", c: "Done-for-you service for 3–5 brands, then a product", w: "Confirmation apps sell for $5–20 a month. A service proves value and shows what to automate", s: "Proposed" },
  { d: "First courier", c: "PostEx only, behind a CourierAdapter interface", w: "Carries about 7 in 10 COD parcels and exposes settlement status. Leopards and TCS later", s: "Proposed" },
  { d: "Order model", c: "Two state machines: delivery and money", w: "A parcel can be delivered while its cash is still missing", s: "Proposed" },
  { d: "Messaging logic", c: "A fixed workflow with Confirm and Cancel buttons, not an AI agent", w: "Predictable, cheap and auditable. An LLM only labels free-text Roman Urdu replies; unclear ones go to a person", s: "Proposed" },
  { d: "Background work", c: "Durable jobs (Vercel Workflows or Inngest)", w: "Reminders, timeouts and courier polling outlive a single request", s: "Proposed" },
  { d: "Webhooks", c: "Return 200 at once, store the raw event, process async, dedupe by event ID", w: "Meta and couriers resend events", s: "Proposed" },
  { d: "Templates", c: "Strictly transactional (utility category)", w: "Marketing templates cost several times more per message", s: "Proposed" },
];

const rivals = [
  { p: "Confirmify", d: "WhatsApp COD confirmation, order tagging", price: "From $9.99/mo" },
  { p: "VeriOrders", d: "Confirmation, courier booking, failed-delivery follow-up, per-store trust score", price: "Growth $19/mo" },
  { p: "WASP", d: "WhatsApp confirm or cancel, auto-cancel on no reply", price: "From $5/mo" },
  { p: "Robo Call Pakistan", d: "Automated Urdu and English confirmation calls", price: "Not checked" },
  { p: "TrackKaro", d: "Tracking across 7+ Pakistani couriers, COD status", price: "Not checked" },
];

const risks = [
  "WhatsApp costs: since 1 October 2026 Meta charges for utility messages even inside the 24-hour window. Model cost per order before pricing.",
  "If Meta reclassifies a confirmation template as marketing, the cost per message jumps.",
  "Pakistani courier APIs are fragmented and go down without warning: retries plus manual CSV upload as a fallback.",
  "If many buyers block or report the sender number, Meta restricts it.",
  "A cross-brand risk score needs explicit consent in every brand's contract.",
];

const metrics = [
  { m: "RTO rate", h: "Returned parcels ÷ shipped parcels" },
  { m: "Confirmation rate", h: "Confirmed orders ÷ COD orders received" },
  { m: "Orders held before shipping", h: "Cancelled or unconfirmed orders not shipped" },
  { m: "Deliveries rescued", h: "Failed attempts that ended delivered after follow-up" },
  { m: "Cash discrepancies found", h: "Count and PKR value of short or late payouts" },
  { m: "Time to settlement", h: "Days from delivery to cash in the bank" },
];

export default function CodPage() {
  return (
    <>
      <section className="grid min-h-[max(100svh,800px)] md:grid-cols-2">
        <div className="flex flex-col bg-ink px-[clamp(20px,4.4vw,64px)] pb-14 pt-32 text-bone">
          <CaseTitle slug={SLUG} title={<>RTO <em>Management</em></>} sub="Client · brands selling online · Pakistan, 2026" />
          <p className="mt-auto max-w-xl pt-16 text-[clamp(18px,1.5vw,21px)] leading-relaxed text-mist">
            Every parcel that comes back costs a brand twice: courier fees both ways, packaging, and
            stock stuck in transit. Most returns start before the parcel ships, or end at a door where
            nobody was expecting it. And when parcels are delivered, the courier&apos;s payout is rarely
            checked line by line.
          </p>
        </div>
        <div className="flex flex-col bg-bone px-[clamp(20px,4.4vw,64px)] pb-14 pt-16 md:pt-32">
          <div className="label text-stone">The proposed service, in three steps</div>
          <Reveal delay={0.15} className="mt-auto grid gap-2">
            {["Confirm", "Rescue", "Reconcile"].map((w, i) => (
              <div key={w} className={`flex items-center justify-between rounded-full px-7 py-5 ${i === 2 ? "bg-ember text-ink" : "bg-ink text-bone"}`}>
                <span className="display text-[36px] leading-none">{w}</span>
                <span className="text-[14px] opacity-75">{["before it ships", "before it fails", "until it's banked"][i]}</span>
              </div>
            ))}
          </Reveal>
          <p className="mt-6 text-[15px] text-stone">Proposal, with a pilot planned for 3–5 brands.</p>
        </div>
      </section>

      <Glance
        items={[
          { k: "The problem", v: "Returned parcels cost brands both ways", d: "Fake or impulse orders, failed deliveries, and courier payouts nobody checks line by line." },
          { k: "The idea", v: "Confirm, rescue, reconcile", d: "WhatsApp confirmation before shipping, follow-up before a delivery fails, every rupee matched to the bank." },
          { k: "Where it wins", v: "Reconciliation, where competitors are thin", d: "Confirmation apps are crowded. Matching payouts to parcels is painful and poorly served.", hot: true },
          { k: "What I delivered", v: "Market research and a solution proposal", d: "Competitors and prices, cost per order, architecture and a pilot plan." },
        ]}
        jump={[
          { id: "screens", label: "Screens" },
          { id: "leaks", label: "Three leaks" },
          { id: "journey", label: "Order journey" },
          { id: "savings", label: "Savings" },
          { id: "decisions", label: "Decisions" },
          { id: "risks", label: "Risks" },
        ]}
      />

      <section id="screens" className="bg-white py-24">
        <div className="wrap">
          <SectionHead n={1} kicker="Concept" title={<>What a brand would <em>see</em></>} note="Concept screens for the proposal. Sample brand and orders." />
          <Gallery shots={codShots} tone="light" note="Concept · sample data" />
        </div>
      </section>

      <div className="wrap pt-10">
        <Meta
          items={[
            { k: "Client", v: "Brands selling online in Pakistan, mostly cash on delivery" },
            { k: "My role", v: "Research, product strategy, architecture" },
            { k: "Planned stack", v: "Next.js · TypeScript · Postgres · durable jobs" },
            { k: "Delivered", v: "Research, proposal, pilot plan" },
          ]}
        />
      </div>

      <section id="leaks" className="py-28">
        <div className="wrap">
          <SectionHead n={2} kicker="The problem" title={<>Three places brands <em>lose money</em></>} note="Returned parcels are the biggest hidden cost of selling with cash on delivery (DHL Pakistan)." />
          <div className="grid gap-5 lg:grid-cols-3">
            {leaks.map((l, i) => (
              <Reveal key={l.n} delay={i * 0.08} className="flex flex-col overflow-hidden rounded-lg border border-ink/15">
                <div className="bg-ink p-7 text-bone">
                  <div className="display text-[32px] leading-tight">{l.n}</div>
                  <p className="mt-4 leading-relaxed text-mist">{l.p}</p>
                </div>
                <div className="flex flex-1 flex-col bg-white p-7">
                  <div className="label mb-1.5 text-stone">The fix</div>
                  <p className="leading-relaxed">{l.fix}</p>
                  <div className="mt-auto pt-6 text-lg font-medium">{l.v}</div>
                </div>
              </Reveal>
            ))}
          </div>
          <p className="mt-6 text-[15px] text-stone">Today most small brands handle this by hand: calls from a personal phone, and courier payout sheets matched in Excel.</p>
        </div>
      </section>

      <section id="journey" className="bg-ink py-28 text-bone">
        <div className="wrap">
          <SectionHead tone="dark" n={3} kicker="Try it" title={<>Delivered isn&apos;t <em>paid</em></>} note="Two state machines, side by side. Step through one order and watch the gap open." />
          <OrderJourney />
        </div>
      </section>

      <section id="savings" className="py-28">
        <div className="wrap">
          <SectionHead n={4} kicker="Illustrative" title="What a brand could save" note="Savings = (refusals prevented + deliveries rescued) × cost per return + short payouts recovered." />
          <SavingsCalculator />
        </div>
      </section>

      <section className="bg-ink py-28 text-bone">
        <div className="wrap grid gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
          <div>
            <Kicker n={5} tone="dark">Architecture</Kicker>
            <h2 className="display text-[clamp(40px,4.4vw,60px)] leading-[1.02]">Architecture</h2>
            <p className="mt-6 text-lg leading-relaxed text-mist">
              One Next.js and TypeScript app on Vercel, Postgres for state, and a durable job runner for
              anything that waits. The courier sits behind one adapter interface, so new couriers
              don&apos;t touch the workflow.
            </p>
            <p className="mt-5 text-lg leading-relaxed text-mist">
              The LLM never writes to customers. It only labels free-text replies, and anything unclear
              goes to a person.
            </p>
          </div>
          <Reveal className="grid gap-2 font-mono text-[13px]">
            {[
              ["Store webhook", "order in"],
              ["Workflow engine", "confirm · remind · hold · timeout"],
              ["WhatsApp Cloud API", "utility templates, button replies"],
              ["Reply classifier", "Roman Urdu → fixed intents, else human"],
              ["CourierAdapter", "PostEx first, Leopards and TCS later"],
              ["Reconciler", "parcel ↔ payout line ↔ bank deposit"],
              ["Dashboard", "every order, every rupee, live"],
            ].map(([a, b], i) => (
              <div key={a} className={`flex flex-wrap items-center justify-between gap-2 rounded-md border px-4 py-3 ${i === 5 ? "border-ember bg-ember/10" : "border-bone/15"}`}>
                <span className="text-bone">{a}</span>
                <span className="text-ash">{b}</span>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section id="decisions" className="py-28">
        <div className="wrap">
          <SectionHead n={6} kicker="Decisions" title="Decisions and trade-offs" note="One decision is made. The rest are recommendations to confirm during the pilot." />
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] border-collapse text-left">
              <thead>
                <tr className="label border-b border-ink text-stone">
                  <th className="py-3 pr-6 font-normal">Decision</th>
                  <th className="py-3 pr-6 font-normal">Choice</th>
                  <th className="py-3 pr-6 font-normal">Why</th>
                  <th className="py-3 font-normal">Status</th>
                </tr>
              </thead>
              <tbody>
                {decisions.map((d) => (
                  <tr key={d.d} className="border-b border-ink/15 align-top">
                    <td className="py-5 pr-6 font-medium">{d.d}</td>
                    <td className="py-5 pr-6">{d.c}</td>
                    <td className="py-5 pr-6 text-smoke">{d.w}</td>
                    <td className="py-5">
                      <span className={`rounded-full px-3 py-1 text-[13px] ${d.s === "Decided" ? "bg-ink text-bone" : "border border-ink/25 text-stone"}`}>{d.s}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="bg-ink py-28 text-bone">
        <div className="wrap grid gap-16 lg:grid-cols-2">
          <div>
            <Kicker n={7} tone="dark">Market</Kicker>
            <h2 className="display text-[clamp(40px,4.4vw,60px)] leading-[1.02]">Confirmation is <em>crowded</em></h2>
            <ul className="mt-8 border-t border-bone/15">
              {rivals.map((r) => (
                <li key={r.p} className="grid gap-1 border-b border-bone/15 py-4 sm:grid-cols-[150px_minmax(0,1fr)_110px] sm:gap-5">
                  <span className="font-medium">{r.p}</span>
                  <span className="text-mist">{r.d}</span>
                  <span className="text-ash sm:text-right">{r.price}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="display text-[clamp(40px,4.4vw,60px)] leading-[1.02]">Where this <em>wins</em></h2>
            <div className="mt-8 grid gap-3">
              {[
                { t: "Cash reconciliation", d: "Every delivered parcel matched to a payout line and a bank deposit, with short payouts flagged." },
                { t: "A cross-brand risk score", d: "Fake orders tend to come from a small group of repeat offenders, so a shared score improves with every brand added." },
                { t: "Done for you", d: "Urdu-speaking callers plus software, for brands that don't want another tool to run." },
              ].map((w, i) => (
                <Reveal key={w.t} delay={i * 0.08} className={`rounded-lg p-6 ${i === 0 ? "bg-bone text-ink" : "border border-bone/15"}`}>
                  <div className="display text-[28px]">{w.t}</div>
                  <p className={`mt-2 leading-relaxed ${i === 0 ? "text-smoke" : "text-mist"}`}>{w.d}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-28">
        <div className="wrap grid gap-16 lg:grid-cols-2">
          <div>
            <Kicker n={8}>Risks</Kicker>
            <h2 id="risks" className="display text-[clamp(40px,4.4vw,60px)] leading-[1.02]">Risks I flagged</h2>
            <ul className="mt-8 grid gap-4">
              {risks.map((r) => (
                <li key={r} className="flex gap-4 border-t border-ink/15 pt-4 text-lg leading-relaxed text-smoke">
                  <span className="mt-2.5 size-2 shrink-0 rounded-full bg-ember" aria-hidden />
                  {r}
                </li>
              ))}
            </ul>
            <div className="mt-10 rounded-lg bg-ink p-6 text-bone">
              <div className="label mb-3 text-ash">Still open</div>
              <p className="leading-relaxed">What proves cash was received: the courier API, a payout PDF, or the bank statement?</p>
              <p className="mt-3 leading-relaxed">Who makes the phone calls in the service model, and at what cost per order?</p>
            </div>
          </div>
          <div>
            <h2 className="display text-[clamp(40px,4.4vw,60px)] leading-[1.02]">How the pilot will be <em>judged</em></h2>
            <p className="mt-6 text-lg text-smoke">Measured before and after, for the same brand.</p>
            <ul className="mt-8 border-t border-ink/15">
              {metrics.map((m) => (
                <li key={m.m} className="grid gap-1 border-b border-ink/15 py-4 sm:grid-cols-[220px_minmax(0,1fr)] sm:gap-6">
                  <span className="font-medium">{m.m}</span>
                  <span className="text-smoke">{m.h}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="wrap mt-24">
          <SectionHead title="What the research taught me" />
          <Lessons
            items={[
              "Find where the market is crowded, then compete next to it. Confirmation is solved; reconciliation isn't.",
              "Model money and delivery separately. The interesting bugs live in the gap between them.",
              "Keep the LLM away from customers. Let it classify, and let a workflow decide.",
              "Price only after modelling the per-message cost. Platform pricing can change the business.",
            ]}
          />
        </div>
      </section>

      <NextCase slug={SLUG} />
    </>
  );
}
