import type { Metadata } from "next";
import { CaseTitle, Decisions, Glance, Insight, Kicker, Lessons, Meta, NextCase, SectionHead, type Decision } from "@/components/case/kit";
import { SearchDemo } from "@/components/case/isp";
import { Gallery } from "@/components/screens/Gallery";
import { ispShots } from "@/components/screens/shots";
import { Reveal } from "@/components/Reveal";
import { Fit, Phone } from "@/components/screens/frames";
import { IspPay } from "@/components/screens/isp";

export const metadata: Metadata = {
  title: "ISP Ledger",
  description: "Billing and payment matching for a local internet provider: every rupee attached to exactly one customer.",
};

const SLUG = "isp-ledger";

const register = [
  { n: "Ali R.", a: "St 1F", amt: "2,500", ok: true },
  { n: "Usman B.", a: "St 1F", amt: "2,500", ok: true },
  { n: "?", a: "screenshot, no name", amt: "2,500", ok: false },
  { n: "Sana K.", a: "Tariqabad", amt: "3,000", ok: true },
  { n: "?", a: "“paid on WhatsApp”", amt: "2,000", ok: false },
  { n: "Hina M.", a: "Basti", amt: "", ok: false },
];

const savings = [
  { s: "Staff time", h: "Finding a customer and recording a payment drops from paging through registers to one search and one click." },
  { s: "Lost payments", h: "The customer's identity is attached to the payment by design. No detective work." },
  { s: "Fraud and mistakes", h: "Reused or fake transaction IDs are blocked automatically, and nothing can be deleted." },
  { s: "Uncollected money", h: "An unpaid list by area, with one-click WhatsApp reminders." },
  { s: "The owner's view", h: "One screen: collected, outstanding, and who has owed for two months or more." },
];

const decisions: Decision[] = [
  { title: "Never touch the money", not: "A payment gateway and its compliance work before day one", yes: "Customers pay into accounts the owner already has; the system records claims that staff verify", why: "No payment-compliance burden, and it works from the first day." },
  { title: "Derive the balance", not: "A balance column updated on every payment", yes: "Balance is always bills minus approved payments", why: "It can't drift out of sync, and every number traces back to its rows." },
  { title: "Nothing is deleted", not: "Edit and delete buttons for mistakes", yes: "Voids and adjustments with a written reason, in an append-only audit log", why: "Money records people can trust, including the owner checking on staff." },
  { title: "Privacy by design", not: "Look up your bill by address", yes: "Look up by registered mobile number, masked details, rate-limited, no CNIC", why: "Addresses are guessable. Strangers shouldn't be able to see who owes what." },
  { title: "Sessions, not JWT", not: "Stateless tokens that live until they expire", yes: "Server-side sessions; the owner is created from the server's command line", why: "A fired staff member is logged out instantly, and there's no public signup to attack." },
  { title: "Boring stack, on purpose", not: "Next.js on Vercel plus a separate API", yes: "FastAPI, Jinja and HTMX, and PostgreSQL on one VPS", why: "Half the work, the server was needed anyway, and Vercel's free plan doesn't allow commercial use." },
];

const phases = [
  { p: "Pilot", d: "One area first, to prove matching and verification with real staff and real data." },
  { p: "Phase 1.5", d: "Auto-match payments against account statements, to cut the manual checking." },
  { p: "Phase 2", d: "Payment gateway integration, once volume justifies the cost and compliance." },
];

const process = ["Discovery as a customer", "Mock-ups in the client's branding", "Outreach: the owner called back within minutes", "Pricing research", "MVP spec, architecture, ERD and 10 ADRs", "CLAUDE.md and milestone prompts for a coding agent"];

export default function IspLedgerPage() {
  return (
    <>
      <section className="grid min-h-[max(100svh,800px)] md:grid-cols-2">
        <div className="flex flex-col bg-ink px-[clamp(20px,4.4vw,64px)] pb-14 pt-32 text-bone">
          <CaseTitle slug={SLUG} title={<>ISP <em>Ledger</em></>} sub="Client · home-internet provider · Wah Cantt, 2026" />
          <div className="label mt-12 text-ash">Before · the paper register</div>
          <Reveal delay={0.1} className="mt-4 rounded-sm bg-[#f4efe3] p-6 font-serif text-[#2b2a26] shadow-[0_30px_60px_-30px_rgba(0,0,0,.7)] [background-image:repeating-linear-gradient(transparent_0_35px,rgba(43,42,38,.14)_35px_36px)]">
            <div className="mb-2 flex justify-between text-[14px] italic text-[#6b675d]"><span>December</span><span>Rs</span></div>
            {register.map((r, i) => (
              <div key={i} className="grid h-9 grid-cols-[1fr_1.4fr_60px] items-center gap-2 text-[18px]">
                <span className={r.ok ? "" : "text-[#b3361c]"}>{r.n}</span>
                <span className={`truncate text-[15px] ${r.ok ? "text-[#6b675d]" : "italic text-[#b3361c]"}`}>{r.a}</span>
                <span className="text-right">{r.amt || "—"}</span>
              </div>
            ))}
          </Reveal>
          <p className="mt-6 max-w-md leading-relaxed text-mist">
            Customers and payments lived in paper registers. An earlier try at online payments failed:
            screenshots arrived on WhatsApp with no name, address or package.
          </p>
        </div>
        <div className="flex flex-col bg-bone px-[clamp(20px,4.4vw,64px)] pb-14 pt-16 md:pt-32">
          <div className="label text-stone">After · the customer pays from home</div>
          <Reveal delay={0.15} className="my-auto w-full py-10">
            <Fit width={340}>
              <div className="px-2.5 py-1">
                <Phone><IspPay /></Phone>
              </div>
            </Fit>
          </Reveal>
          <p className="max-w-lg text-lg leading-relaxed text-smoke">
            Billing and payment matching for a provider that may serve 20,000+ homes (not yet
            confirmed). The customer says who they are first, so every payment arrives already
            attached to the right account.
          </p>
        </div>
      </section>

      <Glance
        items={[
          { k: "The problem", v: "Payments arrived with no name attached", d: "Paper registers, and screenshots on WhatsApp with no name, address or package." },
          { k: "The idea", v: "Match the payment before it arrives", d: "The customer identifies themselves first, then types only the transaction ID. Staff just verify.", hot: true },
          { k: "What I delivered", v: "Spec, data model and ten decision records", d: "Ready to build. The owner chose to wait before starting." },
          { k: "Cost to run", v: "One small server, no payment gateway", d: "Customers pay into accounts the owner already has, so there are no gateway fees or compliance work." },
        ]}
        jump={[
          { id: "screens", label: "Screens" },
          { id: "rules", label: "Money rules" },
          { id: "decisions", label: "Decisions" },
          { id: "search", label: "Search" },
          { id: "outcome", label: "Outcome" },
        ]}
      />

      <section id="screens" className="bg-white py-24">
        <div className="wrap">
          <SectionHead n={1} kicker="The design" title={<>One payment, seen by <em>three people</em></>} note="Concept screens from the design, with sample customers." />
          <Gallery shots={ispShots} tone="light" note="Concept · sample data" />
        </div>
      </section>

      <div className="wrap pt-6">
        <Meta
          items={[
            { k: "Client", v: "Home-internet provider, Wah Cantt" },
            { k: "My role", v: "Discovery, product design, architecture" },
            { k: "Stack", v: "FastAPI · Jinja + HTMX · PostgreSQL · one VPS" },
            { k: "Delivered", v: "Spec, ERD, ten ADRs, screen designs" },
          ]}
        />
      </div>

      <Insight>
        The core problem wasn&apos;t &ldquo;no website&rdquo;. It was that payments couldn&apos;t be matched
        to customers. <em>Every rupee</em> had to attach to exactly one customer.
      </Insight>


      <section id="rules" className="bg-ink py-28 text-bone">
        <div className="wrap grid gap-14 lg:grid-cols-2">
          <div>
            <Kicker n={2} tone="dark">Money rules</Kicker>
            <h2 className="display text-[clamp(40px,4.4vw,60px)] leading-[1.02]">The database enforces the <em>money rules</em></h2>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-mist">
              Rules about money shouldn&apos;t depend on every developer remembering them. They live
              in PostgreSQL, where no code path can skip them.
            </p>
            <ul className="mt-8 grid gap-4 text-lg">
              <li className="flex gap-3"><span className="text-ember">—</span>One bill per customer per month</li>
              <li className="flex gap-3"><span className="text-ember">—</span>A transaction ID can never be reused</li>
              <li className="flex gap-3"><span className="text-ember">—</span>Approval only succeeds while the payment is still pending</li>
              <li className="flex gap-3"><span className="text-ember">—</span>The balance is computed, never stored</li>
            </ul>
          </div>
          <Reveal className="overflow-x-auto rounded-lg border border-bone/15 bg-graphite p-6 font-mono text-[13px] leading-[1.75] text-mist">
            <pre>{`-- one bill per customer per month
ALTER TABLE bills
  ADD UNIQUE (customer_id, period);

-- a transaction ID works once
ALTER TABLE payments
  ADD UNIQUE (provider, txn_id);

-- two staff click at once: only one wins
UPDATE payments
   SET status = 'approved', approved_by = :staff
 WHERE id = :id AND status = 'pending';

-- balance is derived, so it can't drift
SELECT SUM(b.amount) - COALESCE(SUM(p.amount), 0)
  FROM bills b
  LEFT JOIN payments p
    ON p.customer_id = b.customer_id
   AND p.status = 'approved'
 WHERE b.customer_id = :id;`}</pre>
            <p className="mt-4 font-sans text-[12px] text-ash">Simplified sketch of the design, not production code</p>
          </Reveal>
        </div>
      </section>

      <section className="py-28">
        <div className="wrap">
          <SectionHead n={3} kicker="Expected value" title="What the client saves" note="Expected savings from the design. No pilot numbers yet." />
          <ul className="border-t border-ink/15">
            {savings.map((s, i) => (
              <Reveal as="li" key={s.s} delay={i * 0.04} className="grid gap-2 border-b border-ink/15 py-6 md:grid-cols-[260px_minmax(0,1fr)] md:gap-10">
                <span className="display text-[30px]">{s.s}</span>
                <span className="text-lg leading-relaxed text-smoke">{s.h}</span>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section id="decisions" className="bg-ink py-28 text-bone">
        <div className="wrap">
          <SectionHead tone="dark" n={4} kicker="Architecture" title="Key decisions" note="Six of the ten architecture decision records." />
          <Decisions items={decisions} />
        </div>
      </section>

      <section id="search" className="py-28">
        <div className="wrap grid gap-14 lg:grid-cols-2">
          <div>
            <Kicker n={5}>Search</Kicker>
            <h2 className="display text-[clamp(40px,4.4vw,60px)] leading-[1.02]">Plain search was the <em>right tool</em></h2>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-smoke">
              Staff typing &ldquo;70 1f&rdquo; must find &ldquo;1F 70&rdquo;. That&apos;s a word-order
              problem, not a meaning problem. Normalised text search with typo tolerance is the right
              tool; embeddings would be the wrong one.
            </p>
          </div>
          <div className="text-bone"><SearchDemo /></div>
        </div>
      </section>

      <section className="border-t border-ink/10 py-28">
        <div className="wrap">
          <SectionHead n={6} kicker="Scale" title={<>Re-estimating scale <em>changed the plan</em></>} note="At 20,000+ customers the database is never the bottleneck. People are." />
          <div className="grid gap-4">
            {[
              { k: "Database load", v: "Not the bottleneck", w: 6, c: "bg-ink/30" },
              { k: "Manual verification", v: "About 10 staff-hours a day", w: 72, c: "bg-ember" },
              { k: "Initial data entry", v: "About 500 hours, once", w: 100, c: "bg-ink" },
            ].map((b, i) => (
              <Reveal key={b.k} delay={i * 0.08} className="grid items-center gap-3 md:grid-cols-[220px_minmax(0,1fr)_260px]">
                <span className="text-lg">{b.k}</span>
                <div className="h-4 overflow-hidden rounded-full bg-sand">
                  <div className={`h-full rounded-full ${b.c}`} style={{ width: `${b.w}%` }} />
                </div>
                <span className="text-smoke">{b.v}</span>
              </Reveal>
            ))}
          </div>
          <p className="mt-3 text-sm text-stone">Bars show relative effort, not exact scale</p>
          <ol className="mt-16 grid gap-px overflow-hidden rounded-lg bg-ink/15 md:grid-cols-3">
            {phases.map((p, i) => (
              <Reveal as="li" key={p.p} delay={i * 0.08} className={`p-8 ${i === 0 ? "bg-ink text-bone" : "bg-bone"}`}>
                <div className="display text-[40px] italic">{p.p}</div>
                <p className={`mt-3 text-lg leading-relaxed ${i === 0 ? "text-mist" : "text-smoke"}`}>{p.d}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-ink py-28 text-bone">
        <div className="wrap grid gap-16 lg:grid-cols-2">
          <div>
            <h2 className="display text-[clamp(40px,4.4vw,60px)] leading-[1.02]">Process</h2>
            <ol className="mt-8 border-l border-bone/20">
              {process.map((p, i) => (
                <Reveal as="li" key={p} delay={i * 0.05} className="relative pb-6 pl-8 text-lg last:pb-0">
                  <span className={`absolute -left-[5px] top-2 size-2.5 rounded-full ${i === process.length - 1 ? "bg-ember" : "bg-bone"}`} aria-hidden />
                  {p}
                </Reveal>
              ))}
            </ol>
            <p className="mt-8 max-w-md leading-relaxed text-ash">
              Building with a coding agent meant: plan first, small diffs, and a human review of every
              line that touches money or security.
            </p>
          </div>
          <div>
            <span id="outcome" />
            <h2 className="display text-[clamp(40px,4.4vw,60px)] leading-[1.02]">Outcome</h2>
            <div className="mt-8 rounded-lg border border-bone/15 p-7">
              <div className="label text-ash">Where it stands</div>
              <p className="mt-2 text-2xl">Design complete. The owner paused before the build.</p>
              <p className="mt-3 italic text-mist">&ldquo;I&apos;ll tell you when I need it.&rdquo;</p>
            </div>
            <p className="mt-6 leading-relaxed text-ash">
              The design is reusable: the same system fits any small internet provider.
            </p>
          </div>
        </div>
        <div className="wrap mt-20">
          <Lessons
            tone="dark"
            items={[
              "Interest isn't commitment. Ask for a date, a scope and a person responsible before building.",
              "The hard problems in small-business software are correctness, trust and data migration, not scale.",
              "Price on the value you create, not on what the software costs to run.",
              "Design products that can be reused. Every small internet provider has this problem.",
            ]}
          />
        </div>
      </section>

      <NextCase slug={SLUG} />
    </>
  );
}
