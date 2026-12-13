import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { caseNumber, cases, nextCase } from "@/content/cases";

type Tone = "light" | "dark";

export function CaseTag({ slug, tone = "light" }: { slug: string; tone?: Tone }) {
  return (
    <div className={`label flex flex-wrap items-center gap-x-6 gap-y-2 ${tone === "dark" ? "text-ash" : "text-stone"}`}>
      <Link href="/work" className="hover:underline">← All work</Link>
      <span>Case study {caseNumber(slug)} of {cases.length}</span>
    </div>
  );
}

const cols: Record<number, string> = { 3: "lg:grid-cols-3", 4: "lg:grid-cols-4", 5: "lg:grid-cols-5" };

export function Meta({ items, tone = "light" }: { items: { k: string; v: string }[]; tone?: Tone }) {
  const line = tone === "dark" ? "border-bone/15" : "border-ink/15";
  const muted = tone === "dark" ? "text-ash" : "text-stone";
  return (
    <dl className={`grid grid-cols-2 border-y ${cols[items.length] ?? "lg:grid-cols-4"} ${line}`}>
      {items.map((m) => (
        <div key={m.k} className="py-6 pr-6">
          <dt className={`label mb-1.5 ${muted}`}>{m.k}</dt>
          <dd className="text-[17px] leading-snug">{m.v}</dd>
        </div>
      ))}
    </dl>
  );
}

export function SectionHead({
  title,
  note,
  tone = "light",
  n,
  kicker,
}: {
  title: React.ReactNode;
  note?: string;
  tone?: Tone;
  n?: number;
  kicker?: string;
}) {
  return (
    <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
      <div>
        {n !== undefined && kicker && <Kicker n={n} tone={tone}>{kicker}</Kicker>}
        <Reveal as="h2" className="display max-w-3xl text-[clamp(40px,4.6vw,64px)]">{title}</Reveal>
      </div>
      {note && <p className={`max-w-sm text-[15px] ${tone === "dark" ? "text-ash" : "text-stone"}`}>{note}</p>}
    </div>
  );
}

export function Insight({ label = "The insight", children }: { label?: string; children: React.ReactNode }) {
  return (
    <section className="py-28 md:py-36">
      <div className="wrap grid gap-6 md:grid-cols-[220px_minmax(0,1fr)] md:gap-8">
        <div className="pt-3 text-sm font-medium">{label}</div>
        <Reveal as="p" className="display text-[clamp(36px,4.4vw,62px)] leading-[1.08]">{children}</Reveal>
      </div>
    </section>
  );
}

export type Decision = { title: string; not: string; yes: string; why: string };

export function Decisions({ items, tone = "dark" }: { items: Decision[]; tone?: Tone }) {
  const dark = tone === "dark";
  return (
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
      {items.map((d, i) => (
        <Reveal
          key={d.title}
          delay={(i % 3) * 0.07}
          className={`rounded-md border p-7 transition-transform duration-500 hover:-translate-y-1.5 ${
            dark ? "border-bone/15" : "border-ink/15 bg-white"
          }`}
        >
          <h3 className="display mb-7 text-[30px] leading-[1.1]">{d.title}</h3>
          <div className={`label mb-1.5 ${dark ? "text-ash" : "text-stone"}`}>Weighed</div>
          <p className={`mb-5 leading-relaxed line-through decoration-ember ${dark ? "text-mist" : "text-smoke"}`}>{d.not}</p>
          <div className={`label mb-1.5 ${dark ? "text-ash" : "text-stone"}`}>Chose</div>
          <p className="mb-5 leading-relaxed">{d.yes}</p>
          <div className={`label mb-1.5 ${dark ? "text-ash" : "text-stone"}`}>Because</div>
          <p className={`leading-relaxed ${dark ? "text-mist" : "text-smoke"}`}>{d.why}</p>
        </Reveal>
      ))}
    </div>
  );
}

export function Lessons({ items, tone = "light" }: { items: string[]; tone?: Tone }) {
  return (
    <ol className="grid gap-x-8 md:grid-cols-2">
      {items.map((l, i) => (
        <Reveal
          as="li"
          key={l}
          delay={(i % 2) * 0.06}
          className={`flex gap-5 border-t py-6 text-lg leading-relaxed ${tone === "dark" ? "border-bone/15" : "border-ink/15"}`}
        >
          <span className="display text-[28px] italic leading-none text-ember">{i + 1}</span>
          <span>{l}</span>
        </Reveal>
      ))}
    </ol>
  );
}

export function SampleNote({ tone = "light" }: { tone?: Tone }) {
  return <span className={`text-sm ${tone === "dark" ? "text-ash" : "text-stone"}`}>Screens shown with sample data</span>;
}

export function NextCase({ slug }: { slug: string }) {
  const n = nextCase(slug);
  return (
    <Link href={`/work/${n.slug}`} className="group grid border-t border-ink/10 md:grid-cols-2">
      <div className="flex items-center bg-ink px-[clamp(20px,4.4vw,64px)] py-12 text-ash md:py-0">
        Next case study · {n.kind}
      </div>
      <div className="flex min-h-[200px] items-center justify-between gap-6 bg-bone px-[clamp(20px,4.4vw,64px)] transition-colors duration-500 group-hover:bg-sand">
        <span className="display text-[clamp(40px,4.4vw,60px)]">{n.title}</span>
        <span className="text-4xl transition-transform duration-500 group-hover:translate-x-2" aria-hidden>→</span>
      </div>
    </Link>
  );
}

export type GlanceItem = { k: string; v: string; d?: string; hot?: boolean };

/**
 * The 10-second read, set like a spec sheet: four facts on hairlines. The one
 * fact that matters most is inverted, so the eye lands there first.
 */
export function Glance({
  items,
  jump,
  tone = "light",
}: {
  items: GlanceItem[];
  jump?: { id: string; label: string }[];
  tone?: Tone;
}) {
  const dark = tone === "dark";
  return (
    <section aria-label="Summary" className="py-14">
      <div className="wrap">
        <div className={`grid border-t sm:grid-cols-2 xl:grid-cols-4 ${dark ? "border-bone/20" : "border-ink/20"}`}>
          {items.map((g, i) => (
            <Reveal
              key={g.k}
              delay={i * 0.05}
              className={`flex flex-col px-6 pb-7 pt-6 ${
                g.hot ? (dark ? "bg-bone text-ink" : "bg-ink text-bone") : ""
              } ${i > 0 && !g.hot ? (dark ? "xl:border-l xl:border-bone/15" : "xl:border-l xl:border-ink/15") : ""}`}
            >
              <div className={`label mb-5 ${g.hot ? (dark ? "text-stone" : "text-ash") : dark ? "text-ash" : "text-stone"}`}>{g.k}</div>
              <div className="display text-[clamp(25px,2.1vw,31px)] leading-[1.1]">{g.v}</div>
              {g.d && (
                <p className={`mt-3 text-[15px] leading-relaxed ${g.hot ? (dark ? "text-smoke" : "text-mist") : dark ? "text-ash" : "text-stone"}`}>{g.d}</p>
              )}
            </Reveal>
          ))}
        </div>
        {jump && (
          <nav aria-label="Sections" className={`mt-8 flex flex-wrap gap-x-7 gap-y-2 text-[14px] ${dark ? "text-ash" : "text-stone"}`}>
            {jump.map((j, i) => (
              <a key={j.id} href={`#${j.id}`} className={`transition-colors ${dark ? "hover:text-bone" : "hover:text-ink"}`}>
                <span className="mr-1.5 font-mono text-[11px] opacity-60">{String(i + 1).padStart(2, "0")}</span>
                {j.label}
              </a>
            ))}
          </nav>
        )}
      </div>
    </section>
  );
}

/** Section kicker: a small numbered label so each part of a case reads as a step. */
export function Kicker({ n, children, tone = "light" }: { n: number; children: React.ReactNode; tone?: Tone }) {
  return (
    <div className={`label mb-5 flex items-center gap-3 ${tone === "dark" ? "text-ash" : "text-stone"}`}>
      <span className="font-mono text-[12px]">{String(n).padStart(2, "0")}</span>
      <span className={`h-px w-8 ${tone === "dark" ? "bg-bone/30" : "bg-ink/30"}`} aria-hidden />
      {children}
    </div>
  );
}

/**
 * The title block every case opens with: back link, the case name large in
 * bone on black, and one line on what it is.
 */
export function CaseTitle({ slug, title, sub }: { slug: string; title: React.ReactNode; sub?: string }) {
  return (
    <div>
      <CaseTag slug={slug} tone="dark" />
      <h1 className="display mt-8 text-[clamp(60px,7vw,112px)] leading-[0.92] text-bone">{title}</h1>
      {sub && <p className="mt-5 text-[15px] text-ash">{sub}</p>}
    </div>
  );
}
