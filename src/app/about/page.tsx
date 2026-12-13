import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { HowIWork } from "@/components/HowIWork";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "About",
  description: "Ahmed Ali, Python backend and AI engineer in Wah Cantt, Pakistan: stack, experience, client work and how he works.",
};

// Core tools first in each row; they're set darker than the rest.
const stack: { k: string; core: string[]; also: string[] }[] = [
  { k: "Languages", core: ["Python", "SQL"], also: ["TypeScript"] },
  { k: "Backend", core: ["FastAPI", "SQLAlchemy 2.0", "Pydantic"], also: ["Alembic", "JWT and OAuth2", "Async", "SSE"] },
  { k: "Data", core: ["PostgreSQL", "Redis"], also: ["Celery", "pgvector", "Row-level security"] },
  { k: "AI and search", core: ["RAG pipelines", "Hybrid search", "Evaluation"], also: ["Reranking", "RRF", "Gemini", "Groq", "Cohere"] },
  { k: "Infrastructure", core: ["Docker", "GitHub Actions"], also: ["Caddy", "AWS Lightsail", "Vercel"] },
  { k: "Frontend", core: ["Next.js", "React"], also: ["Tailwind", "HTMX", "Jinja"] },
  { k: "Practice", core: ["pytest", "Code review"], also: ["Integration tests", "ERDs", "Decision records", "Specs before code"] },
];

const phases = [
  { t: "Research", d: "Competitor analysis, customer requirements, and where the product could win." },
  { t: "Design", d: "Schema design, the ERD, and API contracts agreed before code." },
  { t: "Build", d: "FastAPI services, signed uploads, Celery workers, and checks on AI-written chapters." },
  { t: "Review and ship", d: "Pull requests reviewed by the team, Docker deployment, five delivery cycles." },
];

type Client = {
  slug: string;
  name: string;
  who: string;
  heard: string;
  proposed: string;
  cost: string;
  delivered: string;
  stands: string;
};

const clients: Client[] = [
  {
    slug: "isp-ledger",
    name: "Home-internet provider",
    who: "Wah Cantt · possibly 20,000+ customers",
    heard: "Payments lived in paper registers. Online payments arrived as WhatsApp screenshots with no name, so staff couldn't tell who had paid.",
    proposed: "Customers find their bill by mobile number, pay into the owner's existing JazzCash, Easypaisa or bank account, and type only the transaction ID. Staff verify it; the database refuses a reused ID.",
    cost: "No payment gateway and no compliance work. One small server, and server-rendered pages instead of a separate frontend, which roughly halves the build.",
    delivered: "Spec, ERD, ten decision records, screen designs",
    stands: "Design complete; the owner paused before the build",
  },
  {
    slug: "chamber",
    name: "Law firm",
    who: "Islamabad · 110 lawyers",
    heard: "After each hearing the next date travelled court to junior to partner to diary by phone. Dates were noted late, noted wrong or lost, and clients heard last.",
    proposed: "The associate records the outcome from their phone in about 30 seconds, the client gets a WhatsApp update in one tap, and partners see what is slipping.",
    cost: "Free wa.me links instead of the paid WhatsApp API, no extra infrastructure, and a fixed price: PKR 250,000 to build, PKR 35,000 a month to run.",
    delivered: "Research, security design, working MVP demo",
    stands: "The firm is deciding on a pilot",
  },
  {
    slug: "rto-management",
    name: "Brands selling online",
    who: "Pakistan · RTO management",
    heard: "Parcels refused at the door cost courier fees both ways. Courier payouts arrive days later, in bulk, with deductions nobody checks parcel by parcel.",
    proposed: "Confirm each order on WhatsApp before it ships, follow up before a delivery fails, and match every delivered parcel to a payout line and a bank deposit.",
    cost: "A done-for-you pilot with 3–5 brands before building a product, a fixed workflow instead of an AI agent, and message costs modelled per order before pricing.",
    delivered: "Market research, competitor pricing, architecture, pilot plan",
    stands: "Proposal ready for a pilot",
  },
];

const education = [
  { when: "Now", what: "FCS Computer Science, second year", where: "The Scholars College, Wah Cantt" },
  { when: "Now", what: "Forward Deployed Engineer programme (FDE 102)", where: "Panaversity · enrolled" },
  { when: "2024–2026", what: "Software development", where: "PIAIC and Panaversity" },
];

function Row({ k, children }: { k: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-1 border-t border-ink/15 py-4 sm:grid-cols-[170px_minmax(0,1fr)] sm:gap-6">
      <dt className="text-[14px] text-stone">{k}</dt>
      <dd className="leading-relaxed">{children}</dd>
    </div>
  );
}

export default function AboutPage() {
  return (
    <>
      {/* Intro */}
      <section className="pb-20 pt-40">
        <div className="wrap grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal className="label mb-7 text-stone">About</Reveal>
            <Reveal as="h2" delay={0.05} className="display text-[clamp(48px,6vw,88px)] leading-[1.0]">
              A backend engineer who starts with the <em>problem</em>.
            </Reveal>
            <Reveal delay={0.1} className="mt-10 max-w-[620px] space-y-5 text-lg leading-relaxed text-smoke">
              <p>
                I&apos;m Ahmed, a Python backend and AI engineer in Wah Cantt, Pakistan. I build APIs,
                data models and background systems with FastAPI and PostgreSQL, and add AI only where
                it earns its place.
              </p>
              <p>
                I&apos;ve shipped a live SaaS in a team, built a RAG system alone, and worked directly with
                an internet provider, a law firm and online brands: understanding the problem in their
                words, and proposing something they could afford to run.
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.15} className="lg:col-span-4 lg:col-start-9">
            {/* Portrait: cropped only, never retouched. The fade covers the shirt, not the face. */}
            <figure className="relative overflow-hidden rounded-sm bg-[#0a0a0a]">
              <Image
                src="/about/ahmed-ali.jpg"
                width={640}
                height={800}
                alt="Ahmed Ali"
                priority
                sizes="(min-width: 1024px) 30vw, 100vw"
                className="h-auto w-full"
              />
              <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-[30%] bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/70 to-transparent" />
              <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 text-bone">
                <span>
                  <span className="block text-[17px] font-medium tracking-[-0.01em]">Ahmed Ali</span>
                  <span className="block text-[13px] text-ash">Backend and AI engineer</span>
                </span>
                <span className="text-[13px] text-ash">Wah Cantt, PK</span>
              </figcaption>
            </figure>
            <dl className="mt-6 text-[15px]">
              {[
                ["Based in", site.location],
                ["Open to", "Backend, AI and forward deployed roles; contract projects"],
                ["Email", site.email],
              ].map(([k, v]) => (
                <div key={k} className="grid grid-cols-[96px_minmax(0,1fr)] gap-3 border-t border-ink/15 py-3">
                  <dt className="text-stone">{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      {/* Stack at a glance */}
      <section id="stack" className="pb-28">
        <div className="wrap">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <h2 className="display text-[clamp(40px,4.4vw,60px)] leading-[1.02]">Stack</h2>
            <p className="text-[15px] text-stone">
              <span className="font-medium text-ink">Darker</span> = what I use daily ·{" "}
              <span className="text-stone">lighter</span> = used in shipped or tested work
            </p>
          </div>
          <dl className="border-b border-ink/15">
            {stack.map((s) => (
              <div key={s.k} className="grid gap-2 border-t border-ink/15 py-4 md:grid-cols-[220px_minmax(0,1fr)] md:gap-8">
                <dt className="text-[14px] text-stone">{s.k}</dt>
                <dd className="flex flex-wrap gap-x-5 gap-y-1 text-[17px]">
                  {s.core.map((x) => <span key={x} className="font-medium">{x}</span>)}
                  {s.also.map((x) => <span key={x} className="text-stone">{x}</span>)}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="bg-ink py-28 text-bone">
        <div className="wrap">
          <h2 className="display mb-12 text-[clamp(40px,4.4vw,60px)] leading-[1.02]">Experience</h2>
          <div className="grid gap-12 border-t border-bone/15 pt-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.6fr)]">
            <div>
              <div className="text-[14px] text-ash">Jul–Oct 2026 · remote</div>
              <h3 className="mt-3 text-[28px] font-medium leading-tight tracking-[-0.02em]">Backend Engineer (Python)</h3>
              <p className="mt-2 text-lg text-mist">Eynvision Labs · Engineering Simulation, Cohort 01</p>
              <p className="mt-6 max-w-md leading-relaxed text-mist">
                Took a real SaaS product from research to production in a team of five:{" "}
                <a href="https://thememoirproject.com" className="text-bone underline decoration-bone/30 underline-offset-4 hover:decoration-bone">
                  The Memoir Project
                </a>
                , now live.
              </p>
              <div className="mt-8 grid gap-px overflow-hidden rounded-md bg-bone/15 sm:grid-cols-2">
                <div className="bg-ink p-5">
                  <div className="display text-[44px] leading-none">23</div>
                  <p className="mt-2 text-[14px] leading-snug text-ash">issues I found in code review, one an authentication bypass</p>
                </div>
                <div className="bg-ink p-5">
                  <div className="display text-[44px] leading-none">5</div>
                  <p className="mt-2 text-[14px] leading-snug text-ash">delivery cycles, spec to merged pull request</p>
                </div>
              </div>
              <p className="mt-6 text-[13px] text-ash">Certificate of completion EVL-C01-001 · issued 13 Oct 2026</p>
            </div>
            <div>
              <ol className="grid gap-px overflow-hidden rounded-md bg-bone/15 sm:grid-cols-2">
                {phases.map((p, i) => (
                  <Reveal as="li" key={p.t} delay={i * 0.06} className="bg-graphite p-6">
                    <span className="font-mono text-[12px] text-ash">{String(i + 1).padStart(2, "0")}</span>
                    <div className="mt-4 text-[20px] font-medium tracking-[-0.01em]">{p.t}</div>
                    <p className="mt-2 leading-relaxed text-mist">{p.d}</p>
                  </Reveal>
                ))}
              </ol>
              <Link href="/work/memoir-project" className="mt-6 inline-flex items-center gap-2 border-b border-bone/40 pb-1 font-medium hover:border-bone">
                Read the case study <span aria-hidden>→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Client work */}
      <section id="clients" className="py-28">
        <div className="wrap">
          <div className="mb-12 grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-end">
            <h2 className="display text-[clamp(40px,4.4vw,60px)] leading-[1.02]">Client work</h2>
            <p className="max-w-xl text-lg leading-relaxed text-smoke">
              Real businesses and real conversations. Not every engagement reached a build, and each
              page says how far it went. The method stays the same: listen, find the costly step, and
              propose the cheapest fix that holds up.
            </p>
          </div>
          <div className="grid gap-5 lg:grid-cols-2">
            {clients.map((c, i) => (
              <Reveal
                key={c.slug}
                delay={(i % 2) * 0.06}
                className={`flex flex-col rounded-md border border-ink/15 bg-white p-7 md:p-9 ${i === 0 ? "lg:col-span-2" : ""}`}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <h3 className="display text-[clamp(32px,3vw,44px)] leading-none">{c.name}</h3>
                  <span className="text-[14px] text-stone">{c.who}</span>
                </div>
                <dl className={`mt-8 ${i === 0 ? "lg:grid lg:grid-cols-2 lg:gap-x-12" : ""}`}>
                  <Row k="What I heard">{c.heard}</Row>
                  <Row k="What I proposed">{c.proposed}</Row>
                  <Row k="Why it's affordable">{c.cost}</Row>
                  <Row k="Delivered">
                    {c.delivered}
                    <span className="block text-stone">{c.stands}</span>
                  </Row>
                </dl>
                <Link href={`/work/${c.slug}`} className="mt-6 inline-flex items-center gap-2 self-start border-b border-ink pb-1 font-medium">
                  Full case study <span aria-hidden>→</span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <HowIWork />

      {/* Education */}
      <section className="py-28">
        <div className="wrap">
          <h2 className="display mb-8 text-[clamp(40px,4.4vw,60px)] leading-[1.02]">Education</h2>
          <ul className="border-t border-ink/15">
            {education.map((t) => (
              <li key={t.what} className="grid gap-2 border-b border-ink/15 py-6 md:grid-cols-[200px_minmax(0,1fr)_minmax(0,1fr)] md:gap-8">
                <span className="text-stone">{t.when}</span>
                <span className="text-lg font-medium">{t.what}</span>
                <span className="text-smoke">{t.where}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
