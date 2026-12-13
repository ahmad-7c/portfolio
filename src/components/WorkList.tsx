import { cases } from "@/content/cases";
import { CaseThumb } from "./screens/shots";
import { WorkCards } from "./WorkCards";

// Flat backdrop behind each card's screen, taken from that product's own palette.
const accent: Record<string, string> = {
  "memoir-project": "#e8ddd0",
  documind: "#2a1d14",
  "isp-ledger": "#d9e4df",
  chamber: "#1b2540",
  "rto-management": "#e2e0ef",
};

export function WorkList({ withFilters = false }: { withFilters?: boolean }) {
  const items = cases.map((c, i) => ({ ...c, n: i + 1, accent: accent[c.slug], thumb: <CaseThumb slug={c.slug} /> }));
  return <WorkCards items={items} withFilters={withFilters} />;
}
