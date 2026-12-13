import type { Metadata } from "next";
import { CaseTitle, Decisions, Glance, Kicker, Lessons, Meta, NextCase, SectionHead, type Decision } from "@/components/case/kit";
import { Gallery } from "@/components/screens/Gallery";
import { chamberShots } from "@/components/screens/shots";
import { OutcomeRecorder } from "@/components/case/chamber";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Chamber",
  description: "A hearing diary and client-update system for Pakistani law firms.",
};

const SLUG = "chamber";

const relay = [
  { who: "Court", note: "Date announced" },
  { who: "Junior", note: "Calls or WhatsApps", drop: "noted late" },
  { who: "Partner", note: "Writes it down", drop: "noted wrong" },
  { who: "Diary", note: "If it gets there", drop: "lost" },
  { who: "Client", note: "Last to know" },
];

const features = [
  { f: "Today board", d: "Every hearing in the firm, by court, with the associate appearing." },
  { f: "30-second outcome", d: "The associate records the result and next date from their phone, in court." },
  { f: "Client update", d: "One-tap WhatsApp message in Urdu, Roman Urdu or English." },
  { f: "Partner oversight", d: "Alerts for no next date, outcome not recorded, or client not updated. Workload per associate." },
  { f: "Strike day", d: "Adjourns all of that day's hearings in one step and lists the clients to tell." },
  { f: "Reminders", d: "Evening and morning hearing lists, a 6 pm nudge for unsaved outcomes, calendar sync." },
  { f: "Fee payment link", d: "The client pays into the firm's account and uploads the TID; staff verify by hand." },
];

const leftOut = ["Document management", "Billing", "Limitation tracking", "Conflict checks", "Client portal", "Automatic WhatsApp", "Cause-list scraping", "AI"];

const decisions: Decision[] = [
  { title: "wa.me links, not the Cloud API", not: "WhatsApp Cloud API from day one", yes: "Prefilled wa.me links sent from the firm's own phone", why: "Free, no Meta approval, and messages come from a number clients already trust. Meta's per-message pricing from October 2026 made the API an optional later upgrade." },
  { title: "The next date is derived", not: "A next_date column on the case", yes: "A case's next date is its single scheduled hearing, enforced by a database rule", why: "One source of truth, so dates can't go out of sync." },
  { title: "Saving can never fail silently", not: "Optimistic saves that assume success", yes: "One transaction per write, double-submit protection, confirmation read back from the database, a red NOT SAVED banner on failure", why: "One lost date sends a lawyer back to paper for good." },
  { title: "Host in the EU", not: "The nearest region, in the Gulf", yes: "EU hosting, with a design that stays portable", why: "After the March 2026 strikes on AWS's UAE region, and in case Pakistan's data protection bill later requires local hosting." },
  { title: "No Redis, no queues", not: "A typical stack with a cache and a job queue", yes: "FastAPI, PostgreSQL and Next.js; even rate limiting uses Postgres", why: "The scale is small. Fewer moving parts means fewer ways to lose a date." },
  { title: "Discovery before building", not: "Start coding from assumptions", yes: "Research first, then the client meeting, then code", why: "Social media gave almost no evidence. Assumptions were treated as hypotheses to test with the client." },
];

const security = [
  { l: "Firm isolation", d: "Each firm's data walled off twice: in application code and with Postgres row-level security." },
  { l: "Per-firm encryption", d: "Sensitive fields encrypted with a key unique to each firm. A stolen database shows scrambled text." },
  { l: "Two-factor login", d: "Password plus an authenticator app. No SMS codes: SIM-swap fraud is common in Pakistan." },
  { l: "Least access", d: "Associates see only their own cases." },
  { l: "Tamper-evident log", d: "Every change recorded in an audit log that shows if it's been altered." },
  { l: "Tested backups", d: "Encrypted, kept at a second provider, and test-restored every month." },
];

export default function ChamberPage() {
  return (
    <>
      <section className="bg-ink text-bone">
        <div className="wrap flex min-h-[max(100svh,800px)] flex-col pb-16 pt-32">
          <CaseTitle slug={SLUG} title={<>Cham<em>ber</em></>} sub="Client · a 110-lawyer firm in Islamabad · 2026" />
          <div className="mt-12 grid flex-1 items-end gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
            <div>
              <p className="max-w-xl text-[clamp(19px,1.6vw,22px)] leading-relaxed text-mist">
                After every hearing, the next date is saved in 30 seconds from a phone, the client is
                updated on WhatsApp in one tap, and partners see what&apos;s slipping across the firm.
              </p>
            </div>
            <div>
              <div className="label mb-5 text-ash">Today, the next date travels by phone</div>
              <ol className="grid gap-2">
                {relay.map((r, i) => (
                  <Reveal as="li" key={r.who} delay={0.2 + i * 0.12} className="grid grid-cols-[110px_minmax(0,1fr)_auto] items-center gap-4 border-b border-bone/15 pb-3">
                    <span className="display text-[30px]">{r.who}</span>
                    <span className="text-[15px] text-ash">{r.note}</span>
                    {r.drop ? (
                      <span className="rounded-full border border-ember/60 px-3 py-1 text-[12px] text-[#ffb3a3]">{r.drop}</span>
                    ) : <span />}
                  </Reveal>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      <Glance
        items={[
          { k: "The problem", v: "The next hearing date travels by phone", d: "Court to junior to partner to diary to client: noted late, noted wrong, or lost." },
          { k: "What I built", v: "A 30-second outcome, one-tap client update", d: "Today board, partner alerts, strike day, reminders. Deliberately small.", hot: true },
          { k: "What I delivered", v: "Research, security design and a working MVP", d: "Shown to the firm in a demo, with a fixed price for build and running." },
          { k: "Security", v: "Row-level security and per-firm encryption", d: "Two-factor login, tamper-evident audit log, tested backups." },
        ]}
        jump={[
          { id: "screens", label: "Screens" },
          { id: "evidence", label: "Evidence" },
          { id: "try", label: "Try it" },
          { id: "security", label: "Security" },
          { id: "decisions", label: "Decisions" },
          { id: "pricing", label: "Pricing" },
        ]}
      />

      <section id="screens" className="bg-white py-24">
        <div className="wrap">
          <SectionHead n={1} kicker="The product" title={<>What the firm <em>sees</em></>} note="Screens from the MVP's feature set. Sample cases and names." />
          <Gallery shots={chamberShots} tone="light" note="Sample cases" />
        </div>
      </section>

      <div className="wrap pt-10">
        <Meta
          items={[
            { k: "Client", v: "A 110-lawyer firm in Islamabad" },
            { k: "My role", v: "Research, product, security design, build" },
            { k: "Stack", v: "FastAPI · PostgreSQL with RLS · Next.js" },
            { k: "Delivered", v: "Research, MVP demo, fixed-price proposal" },
          ]}
        />
      </div>

      <section id="evidence" className="py-28">
        <div className="wrap">
          <SectionHead n={2} kicker="Research" title={<>The hearing is the unit of <em>work</em></>} note="Evidence from judges' remarks, research and app reviews, not guesses." />
          <div className="grid gap-px overflow-hidden rounded-lg bg-ink/15 md:grid-cols-3">
            <Reveal className="bg-bone p-8">
              <div className="display text-[clamp(64px,7vw,104px)] leading-none">9 in 10</div>
              <p className="mt-4 text-lg leading-snug text-smoke">adjournments caused by lawyers, according to a Federal Constitutional Court judge in May 2026. Bar strikes wipe out whole days.</p>
            </Reveal>
            <Reveal delay={0.08} className="bg-bone p-8">
              <div className="flex items-end gap-4">
                <div className="display text-[clamp(64px,7vw,104px)] leading-none">2.0</div>
                <div className="pb-3 text-2xl text-stone">vs 4.8</div>
              </div>
              <p className="mt-4 text-lg leading-snug text-smoke">Litigants&apos; satisfaction with lawyers against what they expected, out of 5: the worst gap in a PIDE survey. Adjournments are &ldquo;routinely not reported&rdquo; to clients.</p>
            </Reveal>
            <Reveal delay={0.16} className="bg-bone p-8">
              <div className="display text-[clamp(64px,7vw,104px)] leading-none">12</div>
              <p className="mt-4 text-lg leading-snug text-smoke">or so free Pakistani diary apps already exist. Their reviews complain the next date fails to save. The gap is reliability and the client loop, not features.</p>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="try" className="pb-28">
        <div className="wrap">
          <SectionHead n={3} kicker="Try it" title={<>Thirty seconds, <em>in court</em></>} note="Try it: record an outcome, then update the client." />
          <OutcomeRecorder />
        </div>
      </section>

      <section className="bg-ink py-28 text-bone">
        <div className="wrap grid gap-14 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <div>
            <Kicker n={4} tone="dark">Scope</Kicker>
            <h2 className="display text-[clamp(40px,4.4vw,60px)] leading-[1.02]">Seven features, <em>nothing more</em></h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-mist">Each one removes a step where a date gets lost. Everything else waits until the pilot shows it&apos;s needed.</p>
          </div>
          <div>
            <ul className="border-t border-bone/15">
              {features.map((f) => (
                <li key={f.f} className="grid gap-1 border-b border-bone/15 py-4 sm:grid-cols-[170px_minmax(0,1fr)] sm:gap-6">
                  <span className="font-medium">{f.f}</span>
                  <span className="text-mist">{f.d}</span>
                </li>
              ))}
            </ul>
            <div className="mt-10">
              <div className="label mb-3 text-ash">Deliberately left out of the MVP</div>
              <ul className="flex flex-wrap gap-2">
                {leftOut.map((l) => (
                  <li key={l} className="rounded-full border border-bone/15 px-3 py-1.5 text-[14px] text-ash line-through decoration-ember">{l}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="security" className="py-28">
        <div className="wrap">
          <SectionHead n={5} kicker="Security" title={<>Security in layers, never &ldquo;100% <em>secure</em>&rdquo;</>} />
          <ol className="grid gap-2">
            {security.map((s, i) => (
              <Reveal as="li" key={s.l} delay={i * 0.05}>
                <div
                  className="grid gap-2 rounded-lg bg-ink p-6 text-bone md:grid-cols-[240px_minmax(0,1fr)] md:gap-8"
                  style={{ marginInline: `${i * 1.6}%` }}
                >
                  <span className="display text-[28px]">{s.l}</span>
                  <span className="leading-relaxed text-mist">{s.d}</span>
                </div>
              </Reveal>
            ))}
          </ol>
          <div className="mt-20">
            <h3 className="display text-[clamp(32px,3.4vw,44px)] leading-tight">The payment page assumes <em>fraud</em></h3>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {[
                "A screenshot never marks anything paid. A person checks it against the bank statement.",
                "A transaction ID can be used only once.",
                "Changing the firm's bank account needs a second partner's approval, or a 24-hour delay plus email alerts, so nobody can quietly swap the account number.",
              ].map((t) => (
                <p key={t} className="border-t border-ink/15 pt-4 text-lg leading-relaxed text-smoke">{t}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="decisions" className="bg-ink py-28 text-bone">
        <div className="wrap">
          <SectionHead tone="dark" n={6} kicker="Architecture" title="Key decisions" />
          <Decisions items={decisions} />
        </div>
      </section>

      <section id="pricing" className="py-28">
        <div className="wrap grid gap-14 lg:grid-cols-2">
          <div>
            <Kicker n={7}>Pricing</Kicker>
            <h2 className="display text-[clamp(40px,4.4vw,60px)] leading-[1.02]">Transparent <em>pricing</em></h2>
            <div className="mt-8 grid gap-px overflow-hidden rounded-lg bg-ink/15">
              {[
                { k: "Build", v: "PKR 250,000", n: "40% upfront, 60% at go-live" },
                { k: "Running", v: "PKR 35,000 / month", n: "Hosting, backups, security and support" },
                { k: "First year", v: "PKR 635,000", n: "Build plus twelve months" },
              ].map((p) => (
                <div key={p.k} className="grid grid-cols-[120px_minmax(0,1fr)] items-baseline gap-4 bg-bone p-6">
                  <span className="text-stone">{p.k}</span>
                  <div>
                    <div className="text-2xl font-medium tracking-tight">{p.v}</div>
                    <div className="mt-1 text-smoke">{p.n}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h2 className="display text-[clamp(40px,4.4vw,60px)] leading-[1.02]">How it was built</h2>
            <p className="mt-8 text-lg leading-relaxed text-smoke">
              AI-assisted, engineer-led. Written specs (SPEC, SECURITY, API, FRONTEND), a CLAUDE.md of
              rules for the coding agent, tests written first, and every change reviewed before merging.
            </p>
            <p className="mt-5 text-lg leading-relaxed text-smoke">
              The data models, encryption, tenant isolation and next-date logic were written by hand and
              reviewed. The agent built the screens and the surrounding pieces.
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-ink/10 py-28">
        <div className="wrap grid gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
          <div>
            <h2 className="display text-[clamp(40px,4.4vw,60px)] leading-[1.02]">Outcome</h2>
            <div className="mt-8 rounded-lg border border-ink/15 p-7">
              <div className="label text-stone">Where it stands</div>
              <p className="mt-2 text-2xl">The firm is deciding on a pilot.</p>
              <p className="mt-3 leading-relaxed text-smoke">
                Expected savings: partner time, fewer missed dates, fewer &ldquo;agli tareekh kab
                hai?&rdquo; calls, and same-day updates for overseas clients. They&apos;ll be measured in a
                pilot before any number goes here.
              </p>
            </div>
          </div>
          <Lessons
            items={[
              "Lawyers judge a tool by trust. One lost date sends them back to paper.",
              "The biggest pains weren't visible online. They only show up when you sit with the client.",
              "A demo deadline forces hard choices. Show what works, and say honestly what's planned.",
            ]}
          />
        </div>
      </section>

      <NextCase slug={SLUG} />
    </>
  );
}
