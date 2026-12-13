import type { Metadata } from "next";
import { CaseTag, Glance, Lessons, Meta, NextCase, SectionHead } from "@/components/case/kit";
import { Gallery } from "@/components/screens/Gallery";
import { documindShots } from "@/components/screens/shots";
import { AnswerDemo, Pipeline } from "@/components/case/documind";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "DocuMind",
  description: "A multi-tenant RAG platform built from scratch: hybrid search, reranking, a calibrated confidence gate and evaluation.",
};

const SLUG = "documind";

const needs = [
  { k: "Isolation", p: "Company A must never see Company B's data.", s: "org_id comes from the signed JWT, never the request body. Every tenant row carries it, every query filters on it, and tests prove it." },
  { k: "Scale", p: "Uploading 500 documents can't block a web request.", s: "Uploads return at once. A Celery worker parses, chunks and embeds in the background." },
  { k: "Trust", p: "LLMs make things up.", s: "Answers are grounded in retrieved text and cited. Weak retrieval means “I don't know”, not a guess." },
  { k: "Cost", p: "Every query costs money.", s: "Per-org rate limits, a daily budget guard, an answer cache, and usage logging." },
];

const adrs = [
  { d: "One shared database, separated by org_id", w: "Simpler to run than a database per tenant. Isolation is enforced in code and proven in tests." },
  { d: "org_id copied onto chunk rows", w: "No join on the hot search path. The tenant filter sits right next to the vector search." },
  { d: "pgvector, not Qdrant, for v1", w: "One less system to operate, and enough at this scale." },
  { d: "Parent-child chunking", w: "Small chunks find the right passage. Parent chunks give the LLM the context around it." },
  { d: "SSE, not WebSockets", w: "Answers flow one way. The database session isn't held open while streaming." },
  { d: "Cache keyed by org and index version", w: "No org can be served another org's answer, and re-indexing invalidates stale ones." },
  { d: "Token in an httpOnly cookie", w: "Behind a Next.js BFF, JavaScript can't read it, so an XSS bug can't steal it." },
  { d: "A plain role column", w: "A permissions table would be YAGNI for v1. Easy to grow later." },
];

const bugs = [
  { title: "Every AI call failed with a DNS error", cause: "The API and worker containers sat on an internal-only Docker network, so they couldn't reach Gemini or Cohere.", fix: "Give the containers that call AI providers a network with outbound access." },
  { title: "The app downloaded files at runtime", cause: "tiktoken fetched its vocabulary file the first time it ran, inside a container that shouldn't need the internet.", fix: "Bake the file into the Docker image at build time." },
  { title: "Retryable failures weren't retried", cause: "A broad “permanent error” handler was caught before the more specific “transient error” class.", fix: "Catch the specific transient error first, so it gets retried." },
  { title: "Every deploy rolled itself back", cause: "The CI smoke test called a route that didn't exist, so the health check always failed.", fix: "Point the smoke test at a real route. The rollback itself was doing its job." },
  { title: "A rate-limit test failed now and then", cause: "Not a race condition: the token bucket refilled between two assertions.", fix: "Make the test independent of refill timing." },
  { title: "HTTPS requests just timed out", cause: "The server was created IPv6-only, and the firewall allowed HTTPS for IPv6 only.", fix: "Serve and allow HTTPS over IPv4 as well." },
];

export default function DocuMindPage() {
  return (
    <div className="bg-ink text-bone">
      <section className="relative overflow-hidden bg-[linear-gradient(rgba(242,240,235,.035)_1px,transparent_1px),linear-gradient(90deg,rgba(242,240,235,.035)_1px,transparent_1px)] bg-[size:72px_72px]">
        <div className="wrap grid min-h-[max(100svh,800px)] items-center gap-14 pb-20 pt-32 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
          <div>
            <CaseTag slug={SLUG} tone="dark" />
            <h1 className="display mt-10 text-[clamp(72px,9vw,140px)] leading-[0.9]">
              Docu<em>Mind</em>
            </h1>
            <p className="mt-8 max-w-[560px] text-[clamp(19px,1.6vw,22px)] leading-relaxed text-mist">
              A multi-tenant RAG platform. Each company uploads its documents, and its people get
              answers built only from those documents, with citations. When the documents don&apos;t
              say, it says so.
            </p>
            <p className="mt-6 max-w-[560px] text-[15px] leading-relaxed text-ash">
              Built without LangChain or LlamaIndex, so every step from search to citation is
              visible, measured and tested.
            </p>
          </div>
          <Reveal delay={0.2} className="flex justify-center lg:justify-end">
            <AnswerDemo />
          </Reveal>
        </div>
      </section>

      <Glance
        tone="dark"
        items={[
          { k: "The problem", v: "Chatbots make things up about your own documents", d: "A business needs answers it can check, kept apart from every other company's data." },
          { k: "What I built", v: "Multi-tenant RAG from scratch", d: "Hybrid search, reranking and a confidence gate that says “I don't know”. No LangChain." },
          { k: "Proof", v: "100% recall at 0.80 precision", d: "On a 24-case run. 40-question golden set, 560+ tests.", hot: true },
          { k: "Built", v: "Solo, end to end", d: "Data model, retrieval, evaluation, tests, Docker and CI. Every decision written down." },
        ]}
        jump={[
          { id: "screens", label: "Screens" },
          { id: "needs", label: "Four needs" },
          { id: "pipeline", label: "Pipeline" },
          { id: "measured", label: "Evaluation" },
          { id: "decisions", label: "Decisions" },
          { id: "debug", label: "Debug journal" },
        ]}
      />

      <section id="screens" className="py-24">
        <div className="wrap">
          <SectionHead tone="dark" n={1} kicker="The product" title={<>Three screens that carry the <em>whole idea</em></>} note="From the DocuMind UI design, with a sample company." />
          <Gallery shots={documindShots} note="Sample data" />
        </div>
      </section>

      <div className="wrap">
        <Meta
          tone="dark"
          items={[
            { k: "Role", v: "Solo: design, decisions, build, testing" },
            { k: "Backend", v: "FastAPI · PostgreSQL + pgvector · Celery · Redis" },
            { k: "AI", v: "Gemini embeddings and generation · Cohere rerank" },
            { k: "Quality", v: "560+ tests · golden-set evaluation · CI" },
          ]}
        />
      </div>

      <section id="needs" className="py-28">
        <div className="wrap">
          <SectionHead tone="dark" n={2} kicker="Requirements" title={<>Four needs a business has that a <em>demo</em> ignores</>} />
          <div className="grid gap-px overflow-hidden rounded-lg bg-bone/15 md:grid-cols-2">
            {needs.map((n, i) => (
              <Reveal key={n.k} delay={(i % 2) * 0.08} className="bg-ink p-8">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="display text-[44px]">{n.k}</h3>
                  <span className="text-[13px] text-ash">Need</span>
                </div>
                <p className="mt-2 text-lg text-mist">{n.p}</p>
                <div className="my-6 h-px bg-bone/10" />
                <p className="leading-relaxed">{n.s}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="pipeline" className="pb-28">
        <div className="wrap">
          <SectionHead tone="dark" n={3} kicker="How it works" title="The pipeline" note="Hover or tap a step. The gate is the part that keeps answers honest." />
          <Pipeline />
        </div>
      </section>

      <section id="measured" className="bg-bone py-28 text-ink">
        <div className="wrap">
          <SectionHead n={4} kicker="Evaluation" title={<>How I know it <em>works</em></>} note="Retrieval and generation are scored separately, with an LLM judge, on a versioned golden set." />
          <div className="grid gap-px overflow-hidden rounded-lg bg-ink/15 md:grid-cols-3">
            {[
              { v: "100%", k: "recall at 0.80 precision for the confidence gate, on a 24-case evaluation run" },
              { v: "40", k: "questions in the golden set, including near-misses built to fool the gate" },
              { v: "560+", k: "pytest tests, about 9,900 lines, with provider fakes and real-Postgres integration tests" },
            ].map((m, i) => (
              <Reveal key={m.v} delay={i * 0.08} className="bg-bone p-8">
                <div className="display text-[clamp(72px,7.6vw,116px)] leading-none">{m.v}</div>
                <p className="mt-3 text-lg leading-snug text-smoke">{m.k}</p>
              </Reveal>
            ))}
          </div>
          <p className="mt-6 max-w-3xl text-[15px] leading-relaxed text-stone">
            The threshold was chosen from those scores, not by feel. A cross-encoder scores relevance,
            not sufficiency, so near-miss questions are the hard cases and are tracked on their own.
          </p>
        </div>
      </section>

      <section id="decisions" className="py-28">
        <div className="wrap">
          <SectionHead tone="dark" n={5} kicker="Architecture" title="Decisions, written down" note="Highlights from the architecture decision records." />
          <ul className="border-t border-bone/15">
            {adrs.map((a, i) => (
              <Reveal as="li" key={a.d} delay={(i % 4) * 0.04} className="grid gap-2 border-b border-bone/15 py-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] md:gap-10">
                <span className="text-xl">{a.d}</span>
                <span className="leading-relaxed text-ash">{a.w}</span>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section id="debug" className="pb-28">
        <div className="wrap">
          <SectionHead tone="dark" n={6} kicker="Debugging" title={<>The debug <em>journal</em></>} note="Real problems from building it and setting up its server. Symptom, cause, fix." />
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {bugs.map((b, i) => (
              <Reveal key={b.title} delay={(i % 3) * 0.07} className="rounded-lg border border-bone/15 bg-graphite p-6 font-mono text-[13px] leading-relaxed">
                <div className="mb-4 flex gap-1.5" aria-hidden>
                  <span className="size-2.5 rounded-full bg-ember" />
                  <span className="size-2.5 rounded-full bg-bone/25" />
                  <span className="size-2.5 rounded-full bg-bone/25" />
                </div>
                <p className="mb-4 font-sans text-[19px] leading-snug text-bone">{b.title}</p>
                <p className="text-ash"><span className="text-ember">cause</span> {b.cause}</p>
                <p className="mt-3 text-mist"><span className="text-bone">fix</span> {b.fix}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-bone/15 py-28">
        <div className="wrap grid gap-14 lg:grid-cols-2">
          <div>
            <h2 className="display text-[clamp(40px,4vw,56px)] leading-[1.02]">Set up like production</h2>
            <ul className="mt-8 grid gap-3 text-lg text-mist">
              <li>Docker Compose on one AWS Lightsail server, Sydney region (used for testing)</li>
              <li>Caddy for automatic HTTPS on a free DuckDNS domain</li>
              <li>GitHub Actions: tests, SHA-tagged images, automatic rollback on a failed health check</li>
              <li>Containers run as a non-root user; secrets live only on the server</li>
              <li>Next.js frontend talking to the API through a BFF</li>
            </ul>
            <p className="mt-6 text-[15px] text-ash">Tested on a server during the build. Not running publicly right now.</p>
          </div>
          <div>
            <h2 className="display text-[clamp(40px,4vw,56px)] leading-[1.02]">Engineer first, agent second</h2>
            <p className="mt-8 text-lg leading-relaxed text-mist">
              I made the design decisions and directed Claude Code with a CLAUDE.md of non-negotiable
              rules, phase playbooks written as skills, and separate reviewer subagents. Every phase
              stopped at a checkpoint for my review before the next began.
            </p>
          </div>
        </div>
        <div className="wrap mt-20">
          <Lessons
            tone="dark"
            items={[
              "Isolation is a property you test, not a filter you remember to add.",
              "The cheapest LLM call is the one the confidence gate skips.",
              "Most production bugs were in networking and configuration, not in the AI.",
              "Write the decision down when you make it. It's the best interview prep there is.",
            ]}
          />
        </div>
      </section>

      <NextCase slug={SLUG} />
    </div>
  );
}
