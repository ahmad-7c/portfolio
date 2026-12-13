import Link from "next/link";
import { DualityHero } from "@/components/DualityHero";
import { WorkList } from "@/components/WorkList";
import { Reveal } from "@/components/Reveal";
import { ProofBar } from "@/components/ProofBar";

export default function Home() {
  return (
    <>
      <DualityHero />
      <ProofBar />

      <section className="py-24 md:py-32">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal className="label mb-7 text-stone">About</Reveal>
            <Reveal as="h2" delay={0.05} className="display text-[clamp(44px,5.6vw,80px)] leading-[1.02]">
              I start where a problem costs people <em>time</em> or <em>money</em>.
            </Reveal>
          </div>
          <Reveal delay={0.12} className="self-end lg:col-span-4 lg:col-start-9">
            <p className="text-lg leading-relaxed text-smoke">
              I&apos;m a Python backend and AI engineer in Wah Cantt, Pakistan, working remotely. Before
              I write code, I talk to the people who have the problem, find the step that costs them
              most, and price the simplest fix that will hold up. Then I build it, with tests.
            </p>
            <Link href="/about" className="mt-6 inline-flex items-center gap-2 border-b border-ink pb-1 font-medium">
              Experience, stack and how I work <span aria-hidden>→</span>
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="bg-ink pb-24 pt-24 text-bone md:pt-32">
        <div className="wrap mb-14 flex flex-wrap items-end justify-between gap-6">
          <Reveal as="h2" className="display text-[clamp(56px,9vw,132px)] leading-[0.92]">
            Selected <em>work</em>
          </Reveal>
          <p className="max-w-sm text-[15px] leading-relaxed text-ash">
            Two products and three client problems. Each case opens with a short summary and the
            screens, then the engineering decisions behind them.
          </p>
        </div>
        <WorkList />
      </section>
    </>
  );
}
