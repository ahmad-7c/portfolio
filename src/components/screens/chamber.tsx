// Chamber screens, drawn from the MVP's feature list. Sample cases and names.

const NAVY = "#14213d";
const GOLD = "#c9a24a";

function Shell({ active, children }: { active: string; children: React.ReactNode }) {
  const nav = ["Today", "Cases", "Diary", "Associates", "Clients", "Payments"];
  return (
    <div className="grid h-[640px] grid-cols-[200px_1fr] bg-[#f5f5f2] text-[#141821]">
      <aside className="flex flex-col p-5 text-white" style={{ background: NAVY }}>
        <div className="flex items-center gap-2 font-serif text-[20px]">
          <span className="size-2.5 rotate-45" style={{ background: GOLD }} aria-hidden />
          Chamber
        </div>
        <nav className="mt-8 grid gap-1 text-[13px]">
          {nav.map((n) => (
            <span key={n} className={`rounded-md px-3 py-2 ${n === active ? "bg-white/10 font-semibold" : "text-white/55"}`}>{n}</span>
          ))}
        </nav>
        <div className="mt-auto text-[11px] text-white/50">
          Partner view<br />
          <span className="text-white/80">Sample firm · Islamabad</span>
        </div>
      </aside>
      <main className="overflow-hidden p-7">{children}</main>
    </div>
  );
}

function Chip({ t, tone }: { t: string; tone: "warn" | "ok" | "muted" }) {
  const c = tone === "warn" ? "bg-[#fdecea] text-[#b42318]" : tone === "ok" ? "bg-[#e8f5ee] text-[#1b7a46]" : "bg-black/5 text-black/55";
  return <span className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${c}`}>{t}</span>;
}

const board = [
  {
    court: "Islamabad High Court · Court 3",
    rows: [
      { c: "Malik v. Federation", n: "W.P. 1452/2026", a: "S. Ahmed", s: "Outcome not recorded", t: "warn" as const },
      { c: "Raza Textiles v. FBR", n: "C.M. 88/2026", a: "H. Qureshi", s: "Adjourned · 22 Jan · client told", t: "ok" as const },
    ],
  },
  {
    court: "District Courts · Civil Judge 12",
    rows: [
      { c: "Bano v. Bano", n: "Suit 310/2025", a: "S. Ahmed", s: "Client not updated", t: "warn" as const },
      { c: "Shah v. CDA", n: "Suit 77/2026", a: "M. Tariq", s: "No next date", t: "warn" as const },
      { c: "Iqbal v. State", n: "Crl. 19/2026", a: "A. Javed", s: "Arguments heard · 9 Feb", t: "ok" as const },
    ],
  },
];

/** 1. Today board. */
export function ChamberToday() {
  return (
    <Shell active="Today">
      <div className="flex items-end justify-between">
        <div>
          <div className="text-[12px] font-semibold text-black/45">Monday, 12 January</div>
          <h4 className="font-serif text-[30px] leading-tight">Today across the firm</h4>
        </div>
        <div className="flex gap-2">
          {[["38", "hearings"], ["31", "outcomes saved"], ["3", "need you"]].map(([v, k], i) => (
            <div key={k} className={`rounded-lg px-4 py-2 text-right ${i === 2 ? "text-white" : "bg-white"}`} style={i === 2 ? { background: "#b42318" } : undefined}>
              <div className="text-[20px] font-bold leading-none">{v}</div>
              <div className={`text-[11px] ${i === 2 ? "text-white/80" : "text-black/50"}`}>{k}</div>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-5 grid gap-3">
        {board.map((b) => (
          <div key={b.court} className="overflow-hidden rounded-md border border-black/5 bg-white">
            <div className="flex items-center justify-between border-b border-black/5 px-5 py-2.5 text-[12px] font-semibold text-black/55">
              {b.court}
              <span style={{ color: GOLD }}>{b.rows.length} hearings</span>
            </div>
            {b.rows.map((r) => (
              <div key={r.c} className="grid grid-cols-[1.4fr_1fr_0.8fr_auto] items-center gap-4 border-b border-black/5 px-5 py-3 text-[13px] last:border-0">
                <span><b>{r.c}</b><br /><span className="text-[11px] text-black/45">{r.n}</span></span>
                <span className="text-black/60">{r.a}</span>
                <span />
                <Chip t={r.s} tone={r.t} />
              </div>
            ))}
          </div>
        ))}
      </div>
      <div className="mt-3 flex items-center justify-between rounded-md px-5 py-3 text-[13px] text-white" style={{ background: NAVY }}>
        <span className="text-white/70">Showing 5 of 38 · sorted by attention</span>
        <span className="rounded-md px-3 py-1.5 font-semibold text-black" style={{ background: GOLD }}>Mark strike day</span>
      </div>
    </Shell>
  );
}

const team = [
  { n: "S. Ahmed", c: 14, late: 2 },
  { n: "H. Qureshi", c: 9, late: 0 },
  { n: "M. Tariq", c: 11, late: 1 },
  { n: "A. Javed", c: 6, late: 0 },
];

/** 2. Partner oversight. */
export function ChamberOversight() {
  return (
    <Shell active="Associates">
      <h4 className="font-serif text-[30px] leading-tight">What&apos;s slipping</h4>
      <p className="text-[13px] text-black/50">Week of 12 January · all associates</p>
      <div className="mt-5 grid grid-cols-3 gap-3">
        {[
          { k: "No next date", v: "4", d: "cases with nothing scheduled" },
          { k: "Outcome not recorded", v: "7", d: "hearings from today, after 6 pm nudge" },
          { k: "Client not updated", v: "5", d: "outcomes saved, message not sent" },
        ].map((x) => (
          <div key={x.k} className="rounded-md border-l-4 bg-white p-4" style={{ borderColor: "#b42318" }}>
            <div className="text-[12px] font-semibold text-black/55">{x.k}</div>
            <div className="mt-1 text-[30px] font-bold">{x.v}</div>
            <div className="text-[11px] text-black/45">{x.d}</div>
          </div>
        ))}
      </div>
      <div className="mt-4 rounded-md border border-black/5 bg-white p-5">
        <div className="flex items-center justify-between text-[13px] font-bold">
          Workload this week
          <span className="text-[11px] font-semibold text-black/45">hearings · overdue outcomes</span>
        </div>
        <div className="mt-4 grid gap-3">
          {team.map((t) => (
            <div key={t.n} className="grid grid-cols-[110px_1fr_90px] items-center gap-4 text-[13px]">
              <span className="font-semibold">{t.n}</span>
              <span className="h-3 rounded-full bg-black/5">
                <i className="block h-full rounded-full" style={{ width: `${(t.c / 14) * 100}%`, background: NAVY }} />
              </span>
              <span className="text-right">
                {t.c} {t.late > 0 ? <b className="text-[#b42318]">· {t.late} late</b> : <span className="text-black/40">· 0</span>}
              </span>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-4 rounded-md p-4 text-[13px]" style={{ background: "#fbf6ea" }}>
        <b>Shah v. CDA</b> · adjourned 6 times since March · next date 3 Feb
      </div>
    </Shell>
  );
}

/** 3. Associate's phone in court. */
export function ChamberPhone() {
  const list = [
    { c: "Malik v. Federation", court: "IHC · Court 3", t: "Item 14", saved: false },
    { c: "Bano v. Bano", court: "Civil Judge 12", t: "Item 6", saved: true },
    { c: "Shah v. CDA", court: "Civil Judge 12", t: "Item 9", saved: false },
  ];
  return (
    <div className="flex h-[612px] flex-col bg-[#f5f5f2] px-5 pb-6 text-[#141821]">
      <div className="mt-2 text-[12px] text-black/50">Mon 12 Jan · Saad Ahmed</div>
      <div className="font-serif text-[26px]">Today · 3 hearings</div>
      <div className="mt-4 grid gap-3">
        {list.map((h) => (
          <div key={h.c} className="rounded-lg bg-white p-4">
            <div className="flex justify-between text-[11px] font-semibold text-black/45">
              <span>{h.court}</span>
              <span>{h.t}</span>
            </div>
            <div className="mt-1 text-[16px] font-bold">{h.c}</div>
            {h.saved ? (
              <div className="mt-3 rounded-lg bg-[#e8f5ee] px-3 py-2 text-[12px] font-semibold text-[#1b7a46]">Saved · Adjourned to 15 Jan · client told</div>
            ) : (
              <div className="mt-3 rounded-lg py-2.5 text-center text-[13px] font-bold text-white" style={{ background: NAVY }}>Record outcome</div>
            )}
          </div>
        ))}
      </div>
      <div className="mt-auto rounded-md p-3 text-center text-[12px]" style={{ background: "#fbf6ea" }}>
        Tomorrow · 4 hearings · list sent this evening
      </div>
    </div>
  );
}

/** 4. Strike day: adjourn everything in one step. */
export function ChamberStrike() {
  const clients = ["Imran Malik", "Nasreen Bano", "Asif Shah", "Raza Textiles", "Tariq Iqbal"];
  return (
    <Shell active="Today">
      <div className="grid h-full place-items-center">
        <div className="w-[560px] rounded-lg bg-white p-7 shadow-[0_30px_60px_-30px_rgb(0_0_0/0.4)]">
          <div className="text-[12px] font-semibold uppercase tracking-wider" style={{ color: GOLD }}>Strike day</div>
          <h4 className="mt-1 font-serif text-[28px] leading-tight">Adjourn all 14 hearings today?</h4>
          <p className="mt-2 text-[13px] text-black/55">Reason: bar strike. New dates can be added per case later.</p>
          <div className="mt-5 text-[12px] font-semibold text-black/50">Clients to notify (14)</div>
          <div className="mt-2 divide-y divide-black/5 rounded-md border border-black/5">
            {clients.map((c) => (
              <div key={c} className="flex items-center justify-between px-4 py-2.5 text-[13px]">
                {c}
                <span className="rounded-md bg-[#e7f7ec] px-3 py-1 text-[12px] font-semibold text-[#1e7a3d]">WhatsApp</span>
              </div>
            ))}
          </div>
          <div className="mt-5 flex justify-end gap-2 text-[13px] font-bold">
            <span className="rounded-lg border border-black/10 px-4 py-2.5">Cancel</span>
            <span className="rounded-lg px-4 py-2.5 text-white" style={{ background: NAVY }}>Adjourn 14 hearings</span>
          </div>
        </div>
      </div>
    </Shell>
  );
}
