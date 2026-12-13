// Concept screens for RTO Management (proposal stage). Sample brand and orders.

const V = "#5b4bff";

function Shell({ active, children }: { active: string; children: React.ReactNode }) {
  const nav = ["Orders", "Confirmations", "Reconcile", "Couriers", "Reports"];
  return (
    <div className="grid h-[640px] grid-cols-[200px_1fr] bg-[#f7f7fb] text-[#16151d]">
      <aside className="flex flex-col border-r border-black/5 bg-white p-5">
        <div className="flex items-center gap-2 text-[15px] font-bold">
          <span className="size-3 rounded-[3px]" style={{ background: V }} aria-hidden />
          Returns desk
        </div>
        <nav className="mt-8 grid gap-1 text-[13px]">
          {nav.map((n) => (
            <span key={n} className={`rounded-lg px-3 py-2 ${n === active ? "font-semibold" : "text-black/55"}`} style={n === active ? { background: "#efedff", color: V } : undefined}>
              {n}
            </span>
          ))}
        </nav>
        <div className="mt-auto rounded-lg bg-[#f7f7fb] p-3 text-[11px] text-black/55">
          Brand: <b className="text-black">Sample lawn studio</b>
          <br />
          Courier: PostEx
        </div>
      </aside>
      <main className="overflow-hidden p-7">{children}</main>
    </div>
  );
}

const D: Record<string, string> = {
  Held: "bg-[#fff4e0] text-[#a66300]",
  Confirmed: "bg-[#efedff] text-[#5b4bff]",
  "Out for delivery": "bg-[#e6f4ff] text-[#1f6fb2]",
  Delivered: "bg-[#e7f7ec] text-[#1e7a3d]",
  Refused: "bg-[#fdecea] text-[#b42318]",
};
const M: Record<string, string> = {
  "Not due": "text-black/40",
  "With courier": "text-[#a66300]",
  "Short Rs 120": "font-bold text-[#b42318]",
  "In bank": "text-[#1e7a3d]",
};

const orders = [
  { id: "4821", c: "Ayesha R. · Lahore", amt: "4,500", d: "Delivered", m: "Short Rs 120" },
  { id: "4822", c: "Hina S. · Multan", amt: "3,200", d: "Held", m: "Not due" },
  { id: "4823", c: "Sana K. · Karachi", amt: "6,800", d: "Out for delivery", m: "Not due" },
  { id: "4824", c: "Mehwish A. · Pindi", amt: "2,900", d: "Delivered", m: "With courier" },
  { id: "4825", c: "Unknown · Quetta", amt: "5,100", d: "Refused", m: "Not due" },
  { id: "4826", c: "Fatima Z. · Faisalabad", amt: "3,750", d: "Delivered", m: "In bank" },
];

/** 1. Orders with delivery and money tracked separately. */
export function CodOrders() {
  return (
    <Shell active="Orders">
      <div className="flex items-end justify-between">
        <div>
          <div className="text-[12px] text-black/45">Orders</div>
          <h4 className="text-[22px] font-semibold tracking-tight">5 – 11 January</h4>
        </div>
        <div className="flex gap-2 text-[12px]">
          <span className="w-[200px] rounded-md border border-black/10 bg-white px-3 py-1.5 text-black/40">Search order or phone</span>
          <span className="rounded-md border border-black/10 bg-white px-3 py-1.5">PostEx ▾</span>
        </div>
      </div>
      <div className="mt-5 grid grid-cols-4 gap-3">
        {[
          { k: "Orders received", v: "412" },
          { k: "Confirmed on WhatsApp", v: "78%" },
          { k: "Held (no reply)", v: "41", hot: true },
          { k: "Cash still with couriers", v: "Rs 3.1 lakh" },
        ].map((x) => (
          <div key={x.k} className="rounded-md p-4" style={x.hot ? { background: V, color: "white" } : { background: "white" }}>
            <div className={`text-[11px] font-semibold ${x.hot ? "text-white/75" : "text-black/50"}`}>{x.k}</div>
            <div className="mt-1 text-[24px] font-bold">{x.v}</div>
          </div>
        ))}
      </div>
      <div className="mt-4 overflow-hidden rounded-md border border-black/5 bg-white">
        <div className="grid grid-cols-[70px_1.4fr_80px_1fr_1fr] gap-3 border-b border-black/5 px-5 py-3 text-[11px] font-semibold text-black/45">
          <span>Order</span><span>Customer</span><span>COD</span><span>Delivery</span><span>Money</span>
        </div>
        {orders.map((o) => (
          <div key={o.id} className={`grid grid-cols-[70px_1.4fr_80px_1fr_1fr] items-center gap-3 border-b border-black/5 px-5 py-3 text-[13px] last:border-0 ${o.m.startsWith("Short") ? "bg-[#fff7f6]" : ""}`}>
            <span className="font-mono text-black/55">#{o.id}</span>
            <span>{o.c}</span>
            <span className="font-semibold">{o.amt}</span>
            <span><span className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${D[o.d]}`}>{o.d}</span></span>
            <span className={`text-[12px] ${M[o.m]}`}>{o.m}</span>
          </div>
        ))}
      </div>
    </Shell>
  );
}

/** 2. Reconciliation: payout lines matched to parcels and the bank deposit. */
export function CodReconcile() {
  const lines = [
    { p: "PX-88104", o: "#4826", due: "3,750", got: "3,750", s: "Matched" },
    { p: "PX-88111", o: "#4821", due: "4,500", got: "4,380", s: "Short Rs 120" },
    { p: "PX-88117", o: "#4810", due: "2,400", got: "2,400", s: "Matched" },
    { p: "PX-88120", o: "#4813", due: "5,600", got: "—", s: "Missing from payout" },
    { p: "PX-88126", o: "#4815", due: "3,100", got: "3,100", s: "Matched" },
  ];
  return (
    <Shell active="Reconcile">
      <div className="flex items-end justify-between">
        <div>
          <div className="text-[12px] text-black/45">Reconcile · PostEx</div>
          <h4 className="text-[22px] font-semibold tracking-tight">Payout PX-0109 · 9 January</h4>
        </div>
        <span className="rounded-lg px-4 py-2.5 text-[12px] font-bold text-white" style={{ background: V }}>Claim 2 discrepancies</span>
      </div>
      <div className="mt-5 grid grid-cols-3 gap-3">
        <div className="rounded-md bg-white p-4"><div className="text-[11px] font-semibold text-black/50">Courier says</div><div className="mt-1 text-[22px] font-bold">Rs 1,13,630</div></div>
        <div className="rounded-md bg-white p-4"><div className="text-[11px] font-semibold text-black/50">Bank received</div><div className="mt-1 text-[22px] font-bold">Rs 1,13,630</div><div className="text-[11px] font-semibold text-[#1e7a3d]">Matches deposit, 10 Jan</div></div>
        <div className="rounded-md border-2 border-[#b42318] bg-white p-4"><div className="text-[11px] font-semibold text-black/50">Should have been</div><div className="mt-1 text-[22px] font-bold">Rs 1,19,350</div><div className="text-[11px] font-bold text-[#b42318]">Rs 5,720 not paid</div></div>
      </div>
      <div className="mt-4 overflow-hidden rounded-md border border-black/5 bg-white">
        <div className="grid grid-cols-[1fr_0.7fr_0.8fr_0.8fr_1.2fr] gap-3 border-b border-black/5 px-5 py-3 text-[11px] font-semibold text-black/45">
          <span>Tracking</span><span>Order</span><span className="text-right">Due</span><span className="text-right">Paid</span><span>Result</span>
        </div>
        {lines.map((l) => {
          const bad = l.s !== "Matched";
          return (
            <div key={l.p} className={`grid grid-cols-[1fr_0.7fr_0.8fr_0.8fr_1.2fr] items-center gap-3 border-b border-black/5 px-5 py-3 text-[13px] last:border-0 ${bad ? "bg-[#fff7f6]" : ""}`}>
              <span className="font-mono text-[12px]">{l.p}</span>
              <span className="text-black/55">{l.o}</span>
              <span className="text-right">{l.due}</span>
              <span className="text-right font-semibold">{l.got}</span>
              <span className={`text-[12px] font-semibold ${bad ? "text-[#b42318]" : "text-[#1e7a3d]"}`}>{l.s}</span>
            </div>
          );
        })}
      </div>
    </Shell>
  );
}

/** 3. WhatsApp confirmation before shipping. */
export function CodWhatsApp() {
  return (
    <div className="flex h-[612px] flex-col bg-[#efe7dd]">
      <div className="flex items-center gap-3 bg-[#075e54] px-4 py-3 text-white">
        <span className="grid size-9 place-items-center rounded-full bg-white/20 text-[12px] font-bold">LS</span>
        <div className="text-[14px] font-semibold leading-tight">Sample lawn studio<br /><span className="text-[11px] font-normal text-white/70">Business account</span></div>
      </div>
      <div className="flex flex-1 flex-col gap-2.5 p-3 text-[13px]">
        <div className="max-w-[86%] rounded-lg rounded-tl-none bg-white p-3">
          Assalam o Alaikum Ayesha! Your order <b>#4821</b> (lawn suit, <b>Rs 4,500</b> cash on delivery) is ready.
          Please confirm so we can send it.
          <div className="mt-1 text-right text-[10px] text-black/40">10:02</div>
          <div className="-mx-3 -mb-3 mt-2 grid grid-cols-2 border-t border-black/5 text-center text-[13px] font-semibold text-[#0a7cff]">
            <span className="border-r border-black/5 py-2.5">Confirm</span>
            <span className="py-2.5">Cancel</span>
          </div>
        </div>
        <div className="max-w-[70%] self-end rounded-lg rounded-tr-none bg-[#d9fdd3] p-2.5">
          Confirm
          <div className="text-right text-[10px] text-black/40">10:04</div>
        </div>
        <div className="max-w-[78%] self-end rounded-lg rounded-tr-none bg-[#d9fdd3] p-2.5">
          kal shaam ko bhej dein, subah ghar pe nahi hun
          <div className="text-right text-[10px] text-black/40">10:05</div>
        </div>
        <div className="mx-auto rounded-md bg-white/80 px-3 py-1 text-[11px] text-black/55">
          Tagged: reschedule · assigned to Hira
        </div>
        <div className="max-w-[86%] rounded-lg rounded-tl-none bg-white p-3">
          Shukriya! Your parcel will arrive tomorrow evening. The rider will call before coming.
          <div className="mt-1 text-right text-[10px] text-black/40">10:06</div>
        </div>
      </div>
      <div className="m-3 rounded-full bg-white px-4 py-2.5 text-[13px] text-black/40">Message</div>
    </div>
  );
}
