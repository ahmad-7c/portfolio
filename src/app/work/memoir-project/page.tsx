import type { Metadata } from "next";
import { CaseTitle, Glance, Kicker, Insight, Lessons, Meta, NextCase, SectionHead } from "@/components/case/kit";
import { Gallery } from "@/components/screens/Gallery";
import { memoirShots } from "@/components/screens/shots";
import { Reveal } from "@/components/Reveal";
import { CountUp } from "@/components/CountUp";

export const metadata: Metadata = {
  title: "The Memoir Project",
  description: "A live SaaS: one owner invites family and friends with a link, everyone adds memories, and AI arranges them into a biography.",
};

const SLUG = "memoir-project";

const risks = [
  { risk: "Family members need access without sharing one password.", fix: "Owner-managed invitations with JWT tokens and a secure password setup flow." },
  { risk: "Uploads abandoned halfway leave junk files and broken records.", fix: "Signed-URL uploads, with the database record written first so leftovers can be found and cleaned up." },
  { risk: "Long transcriptions freeze the app for everyone else.", fix: "AssemblyAI transcription moved to Celery and Redis background workers." },
  { risk: "A correction overwrites what someone actually said.", fix: "Original and corrected transcripts stored separately." },
  { risk: "An AI agent saves a chapter against the wrong source.", fix: "Chapter and source IDs validated before any generated text is saved." },
  { risk: "A published book gets changed by mistake.", fix: "Immutability enforced twice: in the service layer and by a database trigger." },
];

const flow = [
  { who: "Browser", what: "Asks to upload a voice note", why: "Sends only the type and size. No file yet." },
  { who: "API", what: "Writes a pending record", why: "The database knows about the file before storage does." },
  { who: "API", what: "Returns a signed URL", why: "Short-lived, valid for this one file." },
  { who: "Storage", what: "Receives the file directly", why: "Large files never pass through the API." },
  { who: "Worker", what: "Transcribes it, marks it ready", why: "Runs in the background and retries on failure." },
];

const steps = [
  { n: "Spec", d: "Agree what done means before writing code" },
  { n: "Branch", d: "One feature per branch" },
  { n: "Pull request", d: "Small changes, with tests" },
  { n: "Review", d: "Every change read by another engineer" },
  { n: "Deploy", d: "Docker on AWS Lightsail, frontend on Vercel" },
];

const sources = [
  { k: "Voice notes", d: "Grandparents talking, recorded on a phone" },
  { k: "Photos", d: "Albums, scanned prints, captions" },
  { k: "Written memories", d: "Short stories from different relatives" },
];

export default function MemoirPage() {
  return (
    <>
      {/* Split opening: the title and what families send (dark), what they get back (light). */}
      <section className="grid min-h-[max(100svh,780px)] md:grid-cols-2">
        <div className="flex flex-col bg-ink px-[clamp(20px,4.4vw,64px)] pb-14 pt-32 text-bone">
          <CaseTitle slug={SLUG} title={<>The Memoir <em>Project</em></>} sub="Live SaaS · Eynvision Labs · Jul–Oct 2026" />
          <p className="mt-8 max-w-md text-[clamp(18px,1.5vw,21px)] leading-relaxed text-mist">
            One person invites everyone who knew someone. They add memories by voice, text or photo,
            and AI arranges them into a biography the family approves.
          </p>
          <div className="label mt-auto pt-14 text-ash">What families send</div>
          <ul className="mt-4 grid gap-3">
            {sources.map((s, i) => (
              <Reveal as="li" key={s.k} delay={0.1 + i * 0.08} className="flex items-baseline justify-between gap-6 border-b border-bone/15 pb-3">
                <span className="display text-[clamp(28px,2.8vw,40px)]">{s.k}</span>
                <span className="max-w-[220px] text-right text-[14px] text-ash">{s.d}</span>
              </Reveal>
            ))}
          </ul>
        </div>
        <div className="flex flex-col bg-bone px-[clamp(20px,4.4vw,64px)] pb-14 pt-16 md:pt-32">
          <div className="label text-stone">What they get back</div>
          <Reveal delay={0.15} className="mx-auto my-auto w-full max-w-[300px] py-10">
            <div className="relative aspect-[3/4] rounded-r-md rounded-l-sm bg-ink p-8 text-bone shadow-[18px_24px_0_-6px_var(--color-sand)]">
              <div className="absolute inset-y-0 left-3 w-px bg-bone/20" aria-hidden />
              <div className="label text-ash">A family biography</div>
              <div className="display mt-6 text-[38px] leading-[1.02]">The years on <em>Mall Road</em></div>
              <div className="absolute bottom-8 left-8 right-8 flex items-center justify-between text-[12px] text-ash">
                <span>12 chapters</span>
                <span>Published</span>
              </div>
            </div>
            <p className="label mt-5 text-center text-stone">Sample title</p>
          </Reveal>
          <a href="https://thememoirproject.com" className="inline-flex items-center gap-2 self-start border-b border-ink pb-1 font-medium">
            thememoirproject.com <span aria-hidden>↗</span>
          </a>
        </div>
      </section>

      <Glance
        items={[
          { k: "The problem", v: "A life's stories are scattered across a whole family", d: "Voice notes, photos and memories sit on many phones, and the people who hold them won't always be here to ask." },
          { k: "The product", v: "One owner, one invite link, one book", d: "The owner invites family and friends. Everyone adds memories. AI arranges them into a biography the owner approves." },
          { k: "My part", v: "Backend engineer (Python), plus UI/UX", d: "Uploads, background transcription, invitations and the checks around AI-written chapters.", hot: true },
          { k: "Proof", v: "Live, and open to visit", d: "thememoirproject.com. Built in a team of five over five delivery cycles." },
        ]}
        jump={[
          { id: "screens", label: "Screens" },
          { id: "risks", label: "Risks and systems" },
          { id: "upload", label: "Upload flow" },
          { id: "team", label: "How we shipped" },
          { id: "lessons", label: "Lessons" },
        ]}
      />

      <section id="screens" className="bg-white py-24">
        <div className="wrap">
          <SectionHead n={1} kicker="The product" title={<>From one invite to a <em>finished book</em></>} note="Screens redrawn in the live product's style, with a sample family." />
          <Gallery shots={memoirShots} tone="light" note="Sample family" />
        </div>
      </section>

      <div className="wrap pt-10">
        <Meta
          items={[
            { k: "Company", v: "Eynvision Labs" },
            { k: "My role", v: "Backend engineer (Python), plus UI/UX design" },
            { k: "Team and time", v: "Five people · Jul–Oct 2026, five delivery cycles" },
            { k: "Stack", v: "FastAPI · PostgreSQL · Celery · Redis · Next.js" },
          ]}
        />
        <div className="mt-6 flex flex-wrap gap-3">
          <a href="https://thememoirproject.com" className="inline-flex h-12 items-center gap-2 rounded-full bg-ink px-6 font-medium text-bone">
            Visit the live product <span aria-hidden>↗</span>
          </a>
          <span className="inline-flex h-12 items-center text-[14px] text-stone">Certificate of completion, Eynvision Labs · EVL-C01-001</span>
        </div>
      </div>

      <Insight>
        A memoir holds a family&apos;s history. Losing it, mixing it up or changing it after it&apos;s
        published would break their <em>trust</em>, so every feature started from that risk.
      </Insight>

      <section id="risks" className="pb-28">
        <div className="wrap">
          <SectionHead n={2} kicker="Engineering" title={<>What could go wrong, and what <em>stops it</em></>} note="Each row pairs a risk to a family with the system that handles it." />
          <div className="grid gap-2.5">
            {risks.map((r, i) => (
              <Reveal key={r.risk} delay={i * 0.05} className="grid overflow-hidden rounded-lg md:grid-cols-2">
                <div className="flex gap-4 bg-ink p-7 text-bone">
                  <span className="mt-1.5 size-4 shrink-0 rounded-full border border-bone/60" aria-hidden />
                  <div>
                    <div className="label mb-1 text-ash">Risk</div>
                    <p className="text-[19px] leading-snug">{r.risk}</p>
                  </div>
                </div>
                <div className="flex gap-4 border border-ink/10 bg-white p-7 md:border-l-0">
                  <span className="mt-1.5 size-4 shrink-0 rounded-full bg-[linear-gradient(90deg,var(--color-ember)_50%,transparent_50%)] ring-1 ring-ember" aria-hidden />
                  <div>
                    <div className="label mb-1 text-stone">What I built</div>
                    <p className="text-[19px] leading-snug">{r.fix}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="upload" className="bg-ink py-28 text-bone">
        <div className="wrap">
          <SectionHead n={3} kicker="Upload flow" tone="dark" title="How an upload stays safe" note="Database first, then storage, then the worker. Nothing is left half-done." />
          <ol className="grid gap-3.5 md:grid-cols-5">
            {flow.map((f, i) => (
              <Reveal as="li" key={f.what} delay={i * 0.09} className="relative rounded-lg border border-bone/15 p-6">
                <div className="mb-5 flex items-center gap-2.5 text-[13px] text-ash">
                  <span className={`size-2 rounded-full ${i === flow.length - 1 ? "bg-ember" : "bg-bone"}`} aria-hidden />
                  {f.who}
                </div>
                <div className="text-lg leading-snug">{f.what}</div>
                <div className="mt-2.5 text-[15px] leading-relaxed text-ash">{f.why}</div>
                {i < flow.length - 1 && (
                  <span className="absolute -right-3 top-1/2 hidden -translate-y-1/2 text-ash md:block" aria-hidden>→</span>
                )}
              </Reveal>
            ))}
          </ol>
          <Reveal className="mt-6 flex items-start gap-4 rounded-lg bg-bone p-6 text-ink">
            <span className="mt-1.5 size-2.5 shrink-0 rounded-full bg-ember" aria-hidden />
            <p className="text-[17px] leading-relaxed">
              Because the record exists before the file, a cleanup job can find anything still marked
              pending after a time limit and remove it. No orphaned files, no broken records.
            </p>
          </Reveal>
        </div>
      </section>

      <section id="team" className="py-28">
        <div className="wrap grid gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
          <div>
            <Kicker n={4}>Team</Kicker>
            <h2 className="display text-[clamp(40px,4vw,56px)] leading-[1.02]">How five people shipped</h2>
            <p className="mt-5 text-lg leading-relaxed text-smoke">
              Every feature went the same way through GitHub, across five delivery cycles.
            </p>
          </div>
          <ol className="grid gap-y-8 sm:grid-cols-5">
            {steps.map((s, i) => (
              <Reveal as="li" key={s.n} delay={i * 0.06} className="border-t-2 border-ink pr-4 pt-5">
                <div className="display mb-2 text-[28px] italic">{s.n}</div>
                <p className="text-[15px] leading-relaxed text-smoke">{s.d}</p>
              </Reveal>
            ))}
          </ol>
        </div>

        <div className="wrap mt-24 grid gap-px overflow-hidden rounded-lg bg-ink/15 md:grid-cols-3">
          {[
            { v: "5", k: "delivery cycles, from spec to merged pull request" },
            { v: "23", k: "issues I found in code review" },
            { v: "1", k: "of them an authentication bypass, caught before release" },
          ].map((m, i) => (
            <Reveal key={m.k} delay={i * 0.08} className="bg-bone p-8">
              <div className="display text-[clamp(72px,8vw,120px)] leading-none"><CountUp to={Number(m.v)} /></div>
              <p className="mt-3 max-w-[260px] text-lg leading-snug text-smoke">{m.k}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="lessons" className="pb-28">
        <div className="wrap">
          <SectionHead n={5} kicker="Lessons" title="What I took away" />
          <Lessons
            items={[
              "Start from what a mistake would cost the user. The data model follows from that.",
              "Rules that protect people belong in the database too, not only in application code.",
              "Slow work belongs in a worker. A user should never wait on a third-party API.",
              "Reviewing other people's code is engineering work. One review caught a security hole.",
            ]}
          />
        </div>
      </section>

      <NextCase slug={SLUG} />
    </>
  );
}
