import Link from "next/link";

const proof = [
  { k: "Shipped", v: "A live SaaS, built in a team of five", href: "/work/memoir-project" },
  { k: "Built solo", v: "A multi-tenant RAG system with 560+ tests", href: "/work/documind" },
  { k: "Client work", v: "An internet provider, a law firm, online brands", href: "/about#clients" },
  { k: "Available", v: "Backend and AI roles, and contract projects", href: "/contact" },
];

/**
 * Four checkable facts straight under the hero, so a recruiter or client gets
 * the answer to "what has this person actually done?" before scrolling.
 */
export function ProofBar() {
  return (
    <section aria-label="In short" className="border-t border-bone/10 bg-ink text-bone">
      <ul className="wrap grid sm:grid-cols-2 lg:grid-cols-4">
        {proof.map((p, i) => (
          <li key={p.k} className={`border-bone/10 ${i > 0 ? "border-t sm:border-t-0" : ""} ${i % 2 === 1 ? "sm:border-l" : ""} ${i === 2 ? "lg:border-l" : ""} ${i >= 2 ? "sm:border-t lg:border-t-0" : ""}`}>
            <Link href={p.href} className={`group flex h-full flex-col gap-3 py-8 ${i === 0 ? "sm:pr-6" : i === 2 ? "sm:pr-6 lg:px-6" : "sm:px-6"}`}>
              <span className="flex items-center justify-between text-[13px] text-ash">
                {p.k}
                <span aria-hidden className="translate-x-0 opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100">→</span>
              </span>
              <span className="text-[19px] leading-snug tracking-[-0.01em]">{p.v}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
