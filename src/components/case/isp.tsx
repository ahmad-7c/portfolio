"use client";

import { useMemo, useState } from "react";

/* ---------- Search demo: word order and typos, not meaning ---------- */

const people = [
  { id: "ISP-20418", name: "Ali Raza", addr: "House 70, Street 1F, Lalarukh", phone: "0300-1234412" },
  { id: "ISP-11872", name: "Sana Khalid", addr: "House 12, Street 4, Tariqabad", phone: "0321-5550198" },
  { id: "ISP-30155", name: "Usman Butt", addr: "House 7, Street 1F, Lalarukh", phone: "0345-7781203" },
  { id: "ISP-08264", name: "Hina Malik", addr: "House 170, Block B, Basti", phone: "0312-4409921" },
  { id: "ISP-15530", name: "Bilal Ahmed", addr: "House 70, Street 2, Lalazar", phone: "0333-2208815" },
  { id: "ISP-27741", name: "Ayesha Noor", addr: "Flat 3, Street 11, Cantt", phone: "0301-6672034" },
];

const tokens = (s: string) => s.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);

function close(a: string, b: string) {
  if (b.startsWith(a)) return true;
  if (a.length < 4 || Math.abs(a.length - b.length) > 1) return false;
  // one edit away (substitution, insertion or deletion)
  let i = 0, j = 0, edits = 0;
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) { i++; j++; continue; }
    if (++edits > 1) return false;
    if (a.length > b.length) i++;
    else if (a.length < b.length) j++;
    else { i++; j++; }
  }
  return edits + (a.length - i) + (b.length - j) <= 1;
}

export function SearchDemo() {
  const [q, setQ] = useState("70 1f");
  const results = useMemo(() => {
    const qt = tokens(q);
    if (!qt.length) return people;
    return people.filter((p) => {
      const pt = tokens(`${p.name} ${p.addr} ${p.phone} ${p.id}`);
      return qt.every((t) => pt.some((x) => close(t, x)));
    });
  }, [q]);

  return (
    <div className="rounded-xl border border-bone/15 bg-graphite p-6">
      <label htmlFor="isp-search" className="label text-ash">Search customers: try &ldquo;1f 70&rdquo;, &ldquo;lalarukh 7&rdquo; or &ldquo;tariqabd&rdquo;</label>
      <input
        id="isp-search"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        className="mt-3 h-14 w-full rounded-lg border border-bone/20 bg-ink px-4 text-lg text-bone outline-none focus:border-bone"
        autoComplete="off"
      />
      <ul className="mt-4 grid gap-1" aria-live="polite">
        {results.map((p) => (
          <li key={p.id} className="flex flex-wrap justify-between gap-2 border-b border-bone/10 py-3 text-[15px]">
            <span>{p.name}</span>
            <span className="text-ash">{p.addr}</span>
          </li>
        ))}
        {!results.length && <li className="py-3 text-ash">No match. Every word must match a word in the record, allowing one typo.</li>}
      </ul>
      <p className="mt-3 text-[12px] text-ash">Sample customers · the same idea as the real design, in a few lines of code</p>
    </div>
  );
}
