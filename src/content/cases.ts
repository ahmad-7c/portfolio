export type CaseCategory = "client" | "product";

export type CaseSummary = {
  slug: string;
  title: string;
  /** What kind of work it is, and for whom. */
  kind: string;
  when: string;
  /** What I did on it. Shown instead of a status, which says little on its own. */
  scope: string;
  line: string;
  tags: string[];
  category: CaseCategory;
};

// Order: the live team product first, then the solo AI build, then client work.
export const cases: CaseSummary[] = [
  {
    slug: "memoir-project",
    title: "The Memoir Project",
    kind: "Live SaaS · Eynvision Labs",
    when: "Jul–Oct 2026",
    scope: "Backend engineer in a team of five",
    line: "A family invites everyone who knew someone, and gets back a biography built from their own words.",
    tags: ["FastAPI", "PostgreSQL", "Celery", "Signed uploads", "Multi-agent AI"],
    category: "product",
  },
  {
    slug: "documind",
    title: "DocuMind",
    kind: "AI system · personal build",
    when: "2026",
    scope: "Solo, from design to tested system",
    line: "Answers from a company's own documents, with citations, or a plain “I don't know”.",
    tags: ["RAG from scratch", "pgvector", "Reranking", "Evaluation", "560+ tests"],
    category: "product",
  },
  {
    slug: "isp-ledger",
    title: "ISP Ledger",
    kind: "Client · home-internet provider",
    when: "Wah Cantt · 2026",
    scope: "Discovery, system design, data model",
    line: "Customers pay the way they already do, and every rupee lands on the right account.",
    tags: ["FastAPI", "HTMX", "PostgreSQL", "Audit log"],
    category: "client",
  },
  {
    slug: "chamber",
    title: "Chamber",
    kind: "Client · law firm",
    when: "Islamabad · 2026",
    scope: "Discovery, security design, MVP",
    line: "The next hearing date saved in 30 seconds, and the client told in one tap.",
    tags: ["FastAPI", "Row-level security", "Per-firm encryption", "Next.js"],
    category: "client",
  },
  {
    slug: "rto-management",
    title: "RTO Management",
    kind: "Client · brands selling online",
    when: "Pakistan · 2026",
    scope: "Market research, solution design",
    line: "Fewer parcels sent back, and every delivered parcel paid for by the courier.",
    tags: ["Next.js", "State machines", "WhatsApp", "Durable jobs"],
    category: "client",
  },
];

export function nextCase(slug: string) {
  const i = cases.findIndex((c) => c.slug === slug);
  return cases[(i + 1) % cases.length];
}

export function caseNumber(slug: string) {
  return cases.findIndex((c) => c.slug === slug) + 1;
}
