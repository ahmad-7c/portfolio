// Concept screens for ISP Ledger. Design complete, not built yet. Sample data.

const G = "#0e7c66";

function Shell({ active, role, children }: { active: string; role: string; children: React.ReactNode }) {
  const nav = ["Dashboard", "Payments", "Customers", "Areas", "Reports", "Audit log"];
  return (
    <div className="grid h-[640px] grid-cols-[210px_1fr] bg-[#f6f7f6] text-[#111a17]">
      <aside className="flex flex-col bg-[#0d1f1a] p-5 text-white">
        <div className="flex items-center gap-2 text-[15px] font-bold">
          <span className="size-3 rounded-[3px]" style={{ background: G }} aria-hidden />
          ISP Ledger
        </div>
        <nav className="mt-8 grid gap-1 text-[13px]">
          {nav.map((n) => (
            <span key={n} className={`flex items-center justify-between rounded-lg px-3 py-2 ${n === active ? "bg-white/10 font-semibold" : "text-white/55"}`}>
              {n}
              {n === "Payments" && <span className="rounded-full bg-[#f5b942] px-1.5 text-[10px] font-bold text-black">7</span>}
            </span>
          ))}
        </nav>
        <div className="mt-auto border-t border-white/10 pt-4 text-[11px] text-white/50">
          <div className="text-[12px] text-white/85">{role}</div>
          Main office
        </div>
      </aside>
      <main className="overflow-hidden p-7">{children}</main>
    </div>
  );
}

function Kpi({ k, v, d, warn }: { k: string; v: string; d: string; warn?: boolean }) {
  return (
    <div className={`rounded-md border bg-white p-4 ${warn ? "border-[#f5b942]" : "border-black/5"}`}>
      <div className="text-[11px] font-semibold text-black/50">{k}</div>
      <div className="mt-1 text-[24px] font-bold tracking-tight">{v}</div>
      <div className={`text-[11px] font-semibold ${warn ? "text-[#b7791f]" : "text-black/45"}`}>{d}</div>
    </div>
  );
}

const areas = [
  { a: "Lalarukh", p: 92 },
  { a: "Tariqabad", p: 86 },
  { a: "Basti", p: 71 },
  { a: "Other areas", p: 58 },
];

/** 1. Owner dashboard. */
export function IspDashboard() {
  return (
    <Shell active="Dashboard" role="Owner">
      <div className="flex items-end justify-between">
        <div>
          <div className="text-[12px] text-black/45">Dashboard</div>
          <h4 className="text-[22px] font-semibold tracking-tight">December collections</h4>
        </div>
        <span className="rounded-lg border border-black/10 bg-white px-3 py-2 text-[12px] font-semibold">December ▾</span>
      </div>
      <div className="mt-5 grid grid-cols-4 gap-3">
        <Kpi k="Collected (approved)" v="Rs 18,40,500" d="to 14 Dec" />
        <Kpi k="Bills paid" v="72%" d="5,214 of 7,240" />
        <Kpi k="Pending verification" v="7" d="oldest 2h 10m" warn />
        <Kpi k="Unpaid 60+ days" v="96" d="customers" />
      </div>
      <div className="mt-4 grid grid-cols-[1.3fr_1fr] gap-3">
        <div className="rounded-md border border-black/5 bg-white p-5">
          <div className="text-[13px] font-bold">Paid by area</div>
          <div className="mt-4 grid gap-3">
            {areas.map((r) => (
              <div key={r.a} className="grid grid-cols-[120px_1fr_40px] items-center gap-3 text-[12px]">
                <span className="text-black/65">{r.a}</span>
                <span className="h-2.5 rounded-full bg-black/5"><i className="block h-full rounded-full" style={{ width: `${r.p}%`, background: r.p < 60 ? "#f5b942" : G }} /></span>
                <span className="text-right font-semibold">{r.p}%</span>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-md border border-black/5 bg-white p-5">
          <div className="text-[13px] font-bold">Activity</div>
          <ul className="mt-3 grid gap-3 text-[12px]">
            {[
              ["Staff A approved", "Rs 2,500 · ISP-20418", "2m"],
              ["Customer submitted", "Rs 3,000 · ISP-11872 · Easypaisa", "9m"],
              ["Staff B rejected", "TID not in statement · reason logged", "21m"],
              ["Bills generated", "December · one per customer", "3d"],
            ].map(([a, b, t]) => (
              <li key={a} className="flex gap-3">
                <span className="mt-1 size-2 shrink-0 rounded-full" style={{ background: G }} />
                <span className="flex-1"><b>{a}</b><br /><span className="text-black/50">{b}</span></span>
                <span className="text-black/40">{t}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Shell>
  );
}

const queue = [
  { id: "ISP-20418", name: "Ali R.", area: "Lalarukh", via: "JazzCash", amt: "2,500", tid: "8841 2290 1173", check: "Found in statement", ok: true },
  { id: "ISP-11872", name: "Sana K.", area: "Tariqabad", via: "Easypaisa", amt: "3,000", tid: "5520 0941 7733", check: "Found in statement", ok: true },
  { id: "ISP-30155", name: "Usman B.", area: "Lalarukh", via: "Bank", amt: "2,500", tid: "FT2291 4410", check: "Not in statement yet", ok: false },
  { id: "ISP-08264", name: "Hina M.", area: "Basti", via: "JazzCash", amt: "2,000", tid: "8841 2290 1173", check: "TID already used", ok: false, dup: true },
];

/** 2. Staff verification queue. */
export function IspQueue() {
  return (
    <Shell active="Payments" role="Staff B">
      <div className="flex items-end justify-between">
        <div>
          <div className="text-[12px] text-black/45">Payments</div>
          <h4 className="text-[22px] font-semibold tracking-tight">Pending verification <span className="font-normal text-black/40">7</span></h4>
        </div>
        <div className="flex gap-2 text-[12px]">
          <span className="w-[220px] rounded-md border border-black/10 bg-white px-3 py-1.5 text-black/40">Search name, ID or TID</span>
          <span className="rounded-md border border-black/10 bg-white px-3 py-1.5">All methods ▾</span>
        </div>
      </div>
      <div className="mt-5 overflow-hidden rounded-md border border-black/5 bg-white">
        <div className="grid grid-cols-[1.3fr_0.7fr_1.2fr_1fr_150px] gap-3 border-b border-black/5 px-5 py-3 text-[11px] font-semibold text-black/45">
          <span>Customer</span><span>Amount</span><span>Transaction ID</span><span>Check</span><span />
        </div>
        {queue.map((q, k) => (
          <div key={q.id} className={`grid grid-cols-[1.3fr_0.7fr_1.2fr_1fr_150px] items-center gap-3 border-b border-black/5 px-5 py-4 text-[13px] last:border-0 ${k === 0 ? "bg-[#effaf6]" : q.dup ? "bg-[#fff6f5]" : ""}`}>
            <span><b>{q.name}</b> <span className="text-black/45">· {q.id}</span><br /><span className="text-[11px] text-black/50">{q.area} · {q.via}</span></span>
            <span className="font-bold">Rs {q.amt}</span>
            <span className="font-mono text-[12px]">{q.tid}</span>
            <span className={`w-fit rounded-full px-2 py-0.5 text-[11px] font-semibold ${q.ok ? "bg-[#e3f5ee] text-[#0e7c66]" : q.dup ? "bg-[#fdecea] text-[#b42318]" : "bg-[#fdf3dc] text-[#b7791f]"}`}>{q.check}</span>
            <span className="flex gap-1.5 text-[12px] font-bold">
              {q.dup ? (
                <span className="rounded-md bg-[#fdecea] px-3 py-1.5 text-[#b42318]">Blocked by database</span>
              ) : (
                <>
                  <span className={`rounded-md px-3 py-1.5 ${q.ok ? "text-white" : "text-black/35"}`} style={q.ok ? { background: G } : { background: "#eef0ef" }}>Approve</span>
                  <span className="rounded-md border border-black/10 px-3 py-1.5">Reject</span>
                </>
              )}
            </span>
          </div>
        ))}
      </div>
      <div className="mt-3 flex justify-between text-[12px] text-black/45">
        <span>Showing 4 of 7 · statement imported 14 Dec, 09:12</span>
        <span>1 2 ›</span>
      </div>
    </Shell>
  );
}

/** 3. Customer account: bills and payments, balance derived. */
export function IspLedgerScreen() {
  const rows = [
    { d: "01 Dec", e: "Bill · December · 10 Mbps", c: "2,500", p: "", s: "" },
    { d: "03 Dec", e: "JazzCash · TID 8841 2290 1173", c: "", p: "2,500", s: "Approved by Staff A" },
    { d: "01 Nov", e: "Bill · November · 10 Mbps", c: "2,500", p: "", s: "" },
    { d: "06 Nov", e: "Easypaisa · TID 3310 8820 0451", c: "", p: "2,500", s: "Rejected · not in statement" },
    { d: "07 Nov", e: "Easypaisa · TID 3310 8820 0457", c: "", p: "2,500", s: "Approved by Staff B" },
  ];
  return (
    <Shell active="Customers" role="Owner">
      <div className="flex items-start justify-between rounded-md border border-black/5 bg-white p-5">
        <div className="flex gap-4">
          <span className="grid size-11 place-items-center rounded-full bg-[#eef1f0] text-[13px] font-semibold text-black/60">AR</span>
          <div>
            <div className="text-[18px] font-bold">Ali R. · ISP-20418</div>
            <div className="text-[12px] text-black/55">Lalarukh · 10 Mbps · mobile 0300 •••• 412</div>
          </div>
        </div>
        <div className="text-right">
          <div className="text-[11px] font-semibold text-black/45">Balance</div>
          <div className="text-[26px] font-bold" style={{ color: G }}>Rs 0</div>
        </div>
      </div>
      <div className="mt-4 overflow-hidden rounded-md border border-black/5 bg-white">
        <div className="flex items-center justify-between border-b border-black/5 px-5 py-3">
          <span className="text-[13px] font-bold">Bills and payments</span>
          <span className="text-[12px] text-black/45">Export CSV</span>
        </div>
        <div className="grid grid-cols-[64px_1.5fr_70px_70px_1.2fr] gap-3 px-5 py-2.5 text-[11px] font-semibold text-black/45">
          <span>Date</span><span>Entry</span><span className="text-right">Bill</span><span className="text-right">Paid</span><span>Status</span>
        </div>
        {rows.map((r, k) => {
          const rej = r.s.startsWith("Rejected");
          return (
            <div key={k} className={`grid grid-cols-[64px_1.5fr_70px_70px_1.2fr] gap-3 border-t border-black/5 px-5 py-3 text-[13px] ${rej ? "text-black/40" : ""}`}>
              <span className="text-black/50">{r.d}</span>
              <span>{r.e}</span>
              <span className="text-right">{r.c}</span>
              <span className={`text-right font-semibold ${rej ? "line-through" : ""}`} style={{ color: r.p && !rej ? G : undefined }}>{r.p}</span>
              <span className={`text-[12px] ${rej ? "text-[#b42318]" : "text-black/55"}`}>{r.s}</span>
            </div>
          );
        })}
      </div>

    </Shell>
  );
}

/** 4. Customer pays from their phone: no login, only the transaction ID. */
export function IspPay() {
  return (
    <div className="flex h-[612px] flex-col bg-[#f6f7f6] px-5 pb-6">
      <div className="mt-2 flex items-center justify-between text-[12px] text-black/50"><span>Pay your bill</span><span>4 of 5</span></div>
      <div className="mt-1 flex gap-1" aria-hidden>
        {[1, 2, 3, 4, 5].map((n) => (
          <i key={n} className="h-1 flex-1 rounded-full" style={{ background: n <= 4 ? G : "#dfe3e1" }} />
        ))}
      </div>
      <div className="mt-4 rounded-lg bg-white p-4 text-[13px]">
        <div className="flex justify-between"><span className="text-black/50">Name</span><span>Ali R***</span></div>
        <div className="mt-1.5 flex justify-between"><span className="text-black/50">Area</span><span>Lalarukh</span></div>
        <div className="mt-1.5 flex justify-between font-bold"><span>Due · December</span><span>Rs 2,500</span></div>
      </div>
      <div className="mt-3 rounded-lg p-4 text-white" style={{ background: G }}>
        <div className="text-[12px] text-white/75">Send Rs 2,500 to</div>
        <div className="font-semibold">JazzCash · 0301 •••• 889</div>
      </div>
      <div className="mt-3 rounded-lg bg-white p-4">
        <div className="text-[17px] font-semibold leading-tight">Transaction ID</div>
        <div className="mt-1 text-[12px] text-black/50">From your JazzCash SMS</div>
        <div className="mt-3 rounded-md border-2 px-3 py-3 font-mono text-[18px] tracking-wider" style={{ borderColor: G }}>8841 2290 1173</div>
        <div className="mt-3 rounded-md py-3 text-center text-[14px] font-bold text-white" style={{ background: G }}>Submit</div>
      </div>
      <div className="mt-auto rounded-md bg-[#d9f2e3] p-3 text-[12px] text-[#123524]">
        You&apos;ll get a WhatsApp message when it&apos;s verified.
      </div>
    </div>
  );
}
