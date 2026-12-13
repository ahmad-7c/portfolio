import { Reveal } from "./Reveal";

const steps = [
  { t: "Listen", d: "Talk to the people doing the work today, and watch the process before touching code.", get: "A one-page problem brief" },
  { t: "Find the cost", d: "Name the step that loses the most time or money, in numbers where I can get them.", get: "What fixing it is worth" },
  { t: "Propose", d: "The cheapest design that stays reliable, with build and running costs stated up front.", get: "A fixed-price proposal" },
  { t: "Build", d: "Spec first, small pull requests, tests. AI coding agents under my review; money, security and tenant code written by hand.", get: "Working software in small steps" },
  { t: "Hand over", d: "Documentation, written decision records, and a setup someone else can run.", get: "No lock-in to me" },
];

export function HowIWork() {
  return (
    <section id="how" className="bg-ink py-24 text-bone md:py-32">
      <div className="wrap">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
          <Reveal as="h2" className="display text-[clamp(44px,5vw,64px)]">How I work</Reveal>
          <p className="max-w-sm text-[15px] leading-relaxed text-ash">
            The same five steps for a job, a contract or a client project. Each one ends with
            something you can hold me to.
          </p>
        </div>
        <ol className="grid gap-px border border-bone/15 bg-bone/15 md:grid-cols-5">
          {steps.map((s, i) => (
            <Reveal as="li" key={s.t} delay={i * 0.06} className="flex flex-col bg-ink px-6 pb-7 pt-7">
              <span className="font-mono text-[12px] text-ash">{String(i + 1).padStart(2, "0")}</span>
              <div className="display mt-6 text-[30px] leading-none">{s.t}</div>
              <p className="mb-6 mt-4 text-[15px] leading-relaxed text-mist">{s.d}</p>
              <div className="mt-auto border-t border-bone/15 pt-4 text-[14px]">
                <span className="text-ash">You get · </span>
                {s.get}
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
