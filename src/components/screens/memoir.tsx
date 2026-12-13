// Mock screens of The Memoir Project, drawn in the live product's style
// (white, warm red, dark cloth book). All names and memories are sample data.

const RED = "#cf3c16";

function Avatar({ i, c }: { i: string; c: string }) {
  return (
    <span className="grid size-9 shrink-0 place-items-center rounded-full text-[11px] font-bold text-white" style={{ background: c }}>
      {i}
    </span>
  );
}

function Wave({ n = 34, played = 12, color = RED }: { n?: number; played?: number; color?: string }) {
  return (
    <span className="flex h-6 items-center gap-[2px]" aria-hidden>
      {Array.from({ length: n }, (_, k) => (
        <i
          key={k}
          className="w-[3px] rounded-full"
          style={{ height: `${30 + ((k * 37) % 70)}%`, background: k < played ? color : "#e3ded6" }}
        />
      ))}
    </span>
  );
}

function Play() {
  return (
    <span className="grid size-8 shrink-0 place-items-center rounded-full text-white" style={{ background: RED }} aria-hidden>
      <svg width="10" height="10" viewBox="0 0 10 10" fill="currentColor"><path d="M2 1l7 4-7 4z" /></svg>
    </span>
  );
}

function Logo() {
  return (
    <div className="flex items-center gap-2 text-[15px] font-bold tracking-tight">
      <span className="h-5 w-3.5 rounded-[2px]" style={{ background: RED }} aria-hidden />
      The Memoir Project
    </div>
  );
}

function Shell({ active, children }: { active: string; children: React.ReactNode }) {
  const nav = ["Overview", "Memories", "People", "Timeline", "Chapters", "Book"];
  return (
    <div className="grid h-[640px] grid-cols-[220px_1fr] bg-[#fbfaf8] text-[#1c1c1f]">
      <aside className="flex flex-col border-r border-black/5 bg-white p-5">
        <Logo />
        <div className="mt-7 flex items-center gap-3 rounded-md bg-[#fff4ee] p-3">
          <span className="grid size-10 place-items-center rounded-lg bg-[linear-gradient(135deg,#8a6a4a,#3b2a1c)] text-[13px] font-semibold text-[#f5e6d0]">HE</span>
          <div>
            <div className="text-[13px] font-bold">Harold Ellis</div>
            <div className="text-[11px] text-black/50">1931 – 2019</div>
          </div>
        </div>
        <nav className="mt-6 grid gap-1 text-[13px]">
          {nav.map((n) => (
            <span
              key={n}
              className={`rounded-lg px-3 py-2 ${n === active ? "font-semibold text-white" : "text-black/60"}`}
              style={n === active ? { background: RED } : undefined}
            >
              {n}
            </span>
          ))}
        </nav>
        <div className="mt-auto border-t border-black/5 pt-4 text-[11px] text-black/50">
          <div className="text-[12px] font-semibold text-black/80">Helen Ellis</div>
          Owner · Draft
        </div>
      </aside>
      <main className="overflow-hidden p-8">{children}</main>
    </div>
  );
}

/** 1. The owner starts a memoir. */
export function MemoirStart() {
  return (
    <div className="grid h-[640px] grid-cols-[1.1fr_1fr] bg-white text-[#1c1c1f]">
      <div className="flex flex-col p-10">
        <Logo />
        <div className="mt-8 flex gap-1.5" aria-hidden>
          {[1, 2, 3].map((n) => (
            <i key={n} className="h-1 w-14 rounded-full" style={{ background: n === 1 ? RED : "#eee9e2" }} />
          ))}
        </div>
        <div className="mt-6 text-[12px] font-semibold uppercase tracking-wider" style={{ color: RED }}>Step 1 of 3</div>
        <h4 className="mt-2 text-[30px] font-bold leading-tight tracking-tight">Who is this memoir for?</h4>
        <div className="mt-6 grid grid-cols-[96px_1fr] gap-5">
          <div className="grid aspect-square place-items-center rounded-md border-2 border-dashed border-black/10 bg-[linear-gradient(160deg,#d9c3a5,#7b5a3c)]">
            <span className="rounded-full bg-white/90 px-2 py-0.5 text-[10px] font-semibold">Change</span>
          </div>
          <div className="grid gap-3">
            <label className="grid gap-1 text-[12px] font-semibold text-black/60">
              Full name
              <span className="rounded-lg border border-black/10 px-3 py-2.5 text-[14px] font-medium text-black">Harold Ellis</span>
            </label>
            <div className="grid grid-cols-2 gap-3">
              <span className="rounded-lg border border-black/10 px-3 py-2.5 text-[14px]">Born 1931</span>
              <span className="rounded-lg border border-black/10 px-3 py-2.5 text-[14px]">Died 2019</span>
            </div>
          </div>
        </div>
        <label className="mt-5 grid gap-1 text-[12px] font-semibold text-black/60">
          One thing that should never be forgotten
          <span className="rounded-lg border-2 px-3 py-3 font-serif text-[16px] italic text-black" style={{ borderColor: RED }}>
            He whistled while he cooked, always the same three songs.
          </span>
        </label>
        <div className="mt-5 grid grid-cols-2 gap-2 text-[13px]">
          <span className="rounded-lg border-2 p-3 font-semibold" style={{ borderColor: RED }}>Anyone with the link<br /><span className="text-[11px] font-normal text-black/50">No accounts for family</span></span>
          <span className="rounded-lg border border-black/10 p-3 font-semibold text-black/70">Private<br /><span className="text-[11px] font-normal text-black/50">Invited emails sign in</span></span>
        </div>
        <span className="mt-auto inline-flex h-12 w-fit items-center rounded-lg px-7 text-[14px] font-bold text-white" style={{ background: RED }}>
          Continue to invites →
        </span>
      </div>
      <div className="relative grid place-items-center overflow-hidden bg-[radial-gradient(80%_70%_at_50%_40%,#fff3e6,#f6efe6)]">
        <div className="relative h-[330px] w-[230px] rounded-r-md rounded-l-sm bg-[#1f2430] p-7 text-[#f1e7d6] shadow-[24px_30px_50px_-20px_rgb(0_0_0/0.5)]">
          <div className="absolute inset-y-0 left-2.5 w-px bg-white/15" aria-hidden />
          <div className="font-serif text-[40px] leading-[1.02]">Harold<br />Ellis</div>
          <div className="mt-6 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/60">By everyone<br />who knew him</div>
          <div className="absolute bottom-6 left-7 right-7 text-[11px] text-white/40">0 memories yet</div>
        </div>
        <div className="absolute bottom-8 text-[12px] text-black/40">Cover preview</div>
      </div>
    </div>
  );
}

const people = [
  { i: "RE", c: "#b4532a", n: "Ruth Ellis", r: "His sister", s: "6 memories", hot: true },
  { i: "DE", c: "#3a6ea5", n: "Danny Ellis", r: "Grandson", s: "4 memories", hot: true },
  { i: "SO", c: "#7a5c2e", n: "Sam Okafor", r: "Colleague, 31 years", s: "2 memories", hot: true },
  { i: "MB", c: "#6b4fa1", n: "Margaret Byrne", r: "Neighbour", s: "Opened the link" },
  { i: "PE", c: "#2f7a5b", n: "Peter Ellis", r: "Son", s: "Invited" },
];

/** 2. The owner invites family and friends with one link. */
export function MemoirInvite() {
  return (
    <Shell active="People">
      <div className="flex items-end justify-between">
        <div>
          <h4 className="text-[26px] font-bold tracking-tight">Invite everyone who knew him</h4>
          <p className="mt-1 text-[13px] text-black/55">11 people joined · 5 shown</p>
        </div>
        <div className="flex gap-6 text-right">
          <div><div className="text-[24px] font-bold">11</div><div className="text-[11px] text-black/50">people</div></div>
          <div><div className="text-[24px] font-bold" style={{ color: RED }}>23</div><div className="text-[11px] text-black/50">memories</div></div>
        </div>
      </div>
      <div className="mt-6 rounded-lg border border-black/5 bg-white p-5">
        <div className="text-[12px] font-semibold text-black/50">Your invite link</div>
        <div className="mt-2 flex gap-2">
          <span className="flex-1 rounded-lg bg-[#f6f3ef] px-4 py-3 font-mono text-[14px]" style={{ color: "#2b5bb8" }}>memoir.family/j/harold</span>
          <span className="rounded-lg px-5 py-3 text-[13px] font-bold text-white" style={{ background: RED }}>Copy link</span>
        </div>
        <div className="mt-3 flex gap-2 text-[12px] font-semibold">
          <span className="rounded-full bg-[#e7f7ec] px-3 py-1.5 text-[#1e7a3d]">Share on WhatsApp</span>
          <span className="rounded-full bg-[#f1efeb] px-3 py-1.5">Email</span>
          <span className="rounded-full bg-[#f1efeb] px-3 py-1.5">QR code for the service</span>
        </div>
      </div>
      <div className="mt-5 overflow-hidden rounded-lg border border-black/5 bg-white">
        {people.map((p) => (
          <div key={p.n} className="flex items-center gap-3 border-b border-black/5 px-5 py-3 last:border-0">
            <Avatar i={p.i} c={p.c} />
            <div className="flex-1">
              <div className="text-[14px] font-semibold">{p.n}</div>
              <div className="text-[12px] text-black/50">{p.r}</div>
            </div>
            <span className={`rounded-full px-3 py-1 text-[12px] font-semibold ${p.hot ? "bg-[#fff0ea]" : "bg-[#f3f1ee] text-black/55"}`} style={p.hot ? { color: RED } : undefined}>
              {p.s}
            </span>
            <span className="text-[12px] font-semibold text-black/40">Send a question</span>
          </div>
        ))}
      </div>
    </Shell>
  );
}

/** 3. A relative adds a memory from the link, on their phone. */
export function MemoirContribute() {
  return (
    <div className="flex h-[612px] flex-col px-5 pb-6">
      <div className="mt-2 flex items-center gap-3">
        <span className="grid size-11 place-items-center rounded-full bg-[linear-gradient(135deg,#8a6a4a,#3b2a1c)] text-[12px] font-semibold text-[#f5e6d0]">HE</span>
        <div>
          <div className="text-[15px] font-bold">Harold Ellis</div>
          <div className="text-[11px] text-black/50">Helen invited you · 1931 – 2019</div>
        </div>
      </div>
      <div className="mt-5 rounded-lg bg-[#fff4ee] p-4">
        <div className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: RED }}>A question for you, Ruth</div>
        <p className="mt-2 font-serif text-[21px] leading-snug">What&apos;s a day with Harold you still think about?</p>
      </div>
      <div className="mt-4 rounded-lg border border-black/10 p-4">
        <div className="flex items-center justify-between text-[12px] font-semibold">
          <span className="flex items-center gap-2"><i className="size-2.5 rounded-full" style={{ background: RED }} />Recording</span>
          <span className="font-mono">1:42</span>
        </div>
        <div className="mt-3"><Wave n={30} played={22} /></div>
        <div className="mt-4 flex justify-center">
          <span className="grid size-14 place-items-center rounded-full text-white" style={{ background: RED }}>
            <i className="size-4 rounded-[3px] bg-white" />
          </span>
        </div>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-2 text-[13px] font-semibold">
        <span className="rounded-md border border-black/10 py-3 text-center">Type it instead</span>
        <span className="rounded-md border border-black/10 py-3 text-center">Add a photo</span>
      </div>
      <div className="mt-auto text-center text-[12px] text-black/45">Saved as you recorded it</div>
    </div>
  );
}

const years = [
  { y: 1931, w: 8, n: 2 },
  { y: 1939, w: 9, n: 3 },
  { y: 1948, w: 14, n: 0 },
  { y: 1962, w: 12, n: 6 },
  { y: 1974, w: 14, n: 5 },
  { y: 1988, w: 16, n: 4 },
  { y: 2004, w: 15, n: 3 },
];

/** 4. The owner sees every memory placed on the years it describes. */
export function MemoirTimeline() {
  return (
    <Shell active="Timeline">
      <div className="flex items-end justify-between">
        <div>
          <h4 className="text-[26px] font-bold tracking-tight">Timeline</h4>
          <p className="mt-1 text-[13px] text-black/55">Memories by the years they describe</p>
        </div>
        <span className="rounded-full bg-[#f1efeb] px-3 py-1.5 text-[12px] font-semibold">23 memories · 7 voices</span>
      </div>
      <div className="mt-7 rounded-lg border border-black/5 bg-white p-6">
        <div className="flex h-24 items-end gap-1.5">
          {years.map((y) => (
            <div key={y.y} className="flex h-full flex-col justify-end" style={{ flex: y.w }}>
              {y.n === 0 ? (
                <div className="grid h-full place-items-center rounded-lg border-2 border-dashed text-[11px] font-bold" style={{ borderColor: RED, color: RED }}>
                  No memories yet
                </div>
              ) : (
                <div className="rounded-lg" style={{ height: `${25 + y.n * 12}%`, background: RED, opacity: 0.35 + y.n * 0.1 }} />
              )}
            </div>
          ))}
        </div>
        <div className="mt-2 flex text-[11px] text-black/45">
          {years.map((y) => (
            <span key={y.y} style={{ flex: y.w }}>{y.y}</span>
          ))}
        </div>
        <div className="mt-4 flex items-center justify-between rounded-md bg-[#fff4ee] px-4 py-3">
          <span className="text-[13px]"><b>1948 – 1961</b> is quiet. Ruth and Peter were there.</span>
          <span className="rounded-lg px-4 py-2 text-[12px] font-bold text-white" style={{ background: RED }}>Ask about these years</span>
        </div>
      </div>
      <div className="mt-5 grid grid-cols-3 gap-3">
        <div className="rounded-lg border border-black/5 bg-white p-4">
          <div className="flex items-center gap-2"><Avatar i="RE" c="#b4532a" /><div className="text-[12px]"><b>Ruth</b><br /><span className="text-black/50">Voice note · 1957</span></div></div>
          <div className="mt-3 flex items-center gap-2"><Play /><Wave n={20} played={8} /></div>
          <span className="mt-3 inline-block rounded-full bg-[#e8f0ff] px-2 py-0.5 text-[10px] font-semibold text-[#2b5bb8]">Transcribed</span>
        </div>
        <div className="rounded-lg border border-black/5 bg-white p-4">
          <div className="flex items-center gap-2"><Avatar i="DE" c="#3a6ea5" /><div className="text-[12px]"><b>Danny</b><br /><span className="text-black/50">Typed · 2004</span></div></div>
          <p className="mt-3 font-serif text-[14px] leading-snug">&ldquo;He taught me to drive in the church car park, every Sunday.&rdquo;</p>
        </div>
        <div className="rounded-lg border border-black/5 bg-white p-4">
          <div className="flex items-center gap-2"><Avatar i="RO" c="#9c3f5f" /><div className="text-[12px]"><b>Rosa</b><br /><span className="text-black/50">Photo · 1937</span></div></div>
          <div className="mt-3 h-16 rounded-lg bg-[linear-gradient(160deg,#d8c9b1,#6e5a44)]" />
        </div>
      </div>
    </Shell>
  );
}

const chapters = [
  { t: "A boy from Mill Street", y: "1931 – 1947", s: "Accepted" },
  { t: "The quiet years", y: "1948 – 1961", s: "Waiting for memories" },
  { t: "The coast road", y: "1962 – 1973", s: "Suggested", hot: true },
  { t: "Thirty-one years at the works", y: "1974 – 2004", s: "Suggested" },
  { t: "Sundays, and the grandchildren", y: "2004 – 2019", s: "Suggested" },
];

/** 5. AI arranges the memories into a biography; the owner approves each part. */
export function MemoirBiography() {
  return (
    <Shell active="Chapters">
      <div className="flex items-end justify-between">
        <div>
          <h4 className="text-[26px] font-bold tracking-tight">Your biography, drafted</h4>
          <p className="mt-1 text-[13px] text-black/55">5 chapters · 1 accepted · 3 to review</p>
        </div>
        <span className="rounded-lg px-4 py-2.5 text-[12px] font-bold text-white" style={{ background: RED }}>Preview the book</span>
      </div>
      <div className="mt-6 grid grid-cols-[0.9fr_1.1fr] gap-4">
        <div className="grid content-start gap-2">
          {chapters.map((c, k) => (
            <div key={c.t} className={`rounded-md border bg-white p-3.5 ${c.hot ? "border-2" : "border-black/5"}`} style={c.hot ? { borderColor: RED } : undefined}>
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold text-black/45">Chapter {k + 1} · {c.y}</span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                    c.s === "Accepted" ? "bg-[#e7f7ec] text-[#1e7a3d]" : c.s === "Suggested" ? "bg-[#fff0ea]" : "bg-[#f3f1ee] text-black/50"
                  }`}
                  style={c.s === "Suggested" ? { color: RED } : undefined}
                >
                  {c.s}
                </span>
              </div>
              <div className="mt-1 text-[14px] font-semibold">{c.t}</div>
            </div>
          ))}
        </div>
        <div className="rounded-lg bg-[#fffaf2] p-6 shadow-[inset_0_0_0_1px_rgb(0_0_0/0.05)]">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-black/45">Chapter 3</div>
          <div className="mt-1 font-serif text-[30px] leading-tight">The coast road</div>
          <div className="mt-4 rounded-lg border border-dashed p-3" style={{ borderColor: RED }}>
            <div className="mb-1.5 flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider" style={{ color: RED }}>
              <span className="rounded bg-[#fff0ea] px-1.5 py-0.5">AI opening</span> needs your approval
            </div>
            <p className="font-serif text-[14px] leading-relaxed text-black/80">
              In the summer of 1962 Harold bought a green Morris with money he had saved for four
              years. Everyone who rode in it remembers the same thing.
            </p>
          </div>
          <p className="mt-4 font-serif text-[15px] leading-relaxed">
            &ldquo;He sang it wrong on purpose, just to see if we were listening.&rdquo;
          </p>
          <div className="mt-1 text-[11px] text-black/50">Ruth, from her voice note · 2:14</div>
          <div className="mt-5 flex gap-2 text-[12px] font-bold">
            <span className="rounded-lg px-4 py-2 text-white" style={{ background: RED }}>Accept</span>
            <span className="rounded-lg border border-black/10 px-4 py-2">Edit</span>
            <span className="rounded-lg border border-black/10 px-4 py-2 text-black/50">Skip</span>
          </div>
        </div>
      </div>
    </Shell>
  );
}

/** 6. The finished book: published, locked, both memories kept side by side. */
export function MemoirBook() {
  return (
    <div className="relative h-[640px] overflow-hidden bg-[radial-gradient(90%_80%_at_50%_20%,#fff6ea,#efe6da)] p-10 text-[#1c1c1f]">
      <div className="flex items-center justify-between">
        <Logo />
        <span className="flex items-center gap-2 rounded-full bg-[#1f2430] px-4 py-2 text-[12px] font-semibold text-white">
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></svg>
          Published 2 Nov
        </span>
      </div>
      <div className="mx-auto mt-10 grid max-w-[880px] grid-cols-2 rounded-md bg-[#fffdf8] shadow-[0_40px_60px_-30px_rgb(0_0_0/0.45)]">
        {[
          { who: "Ruth remembers", t: "It was pouring. We waited under the awning for the best part of an hour, and he never once stopped telling us it would clear.", src: "From her voice note, 2:14", p: 46 },
          { who: "Margaret remembers", t: "There wasn't a cloud. He complained about the heat all day and swore the walk was shorter than it was.", src: "From the lines she typed", p: 47 },
        ].map((pg, k) => (
          <div key={pg.who} className={`relative p-10 ${k === 0 ? "border-r border-black/10 shadow-[inset_-20px_0_30px_-25px_rgb(0_0_0/0.35)]" : ""}`}>
            <div className="text-[11px] font-bold uppercase tracking-[0.18em]" style={{ color: RED }}>{pg.who}</div>
            <p className="mt-5 font-serif text-[22px] leading-relaxed">{pg.t}</p>
            <div className="mt-5 font-serif text-[13px] italic text-black/45">{pg.src}</div>
            <div className="mt-10 text-center text-[11px] text-black/35">{pg.p}</div>
          </div>
        ))}
      </div>
      <div className="mx-auto mt-6 flex max-w-[880px] items-center justify-between text-[13px]">
        <span className="text-black/45">Chapter 3 · The coast road</span>
        <span className="text-black/45">Guestbook · 14 notes</span>
      </div>
    </div>
  );
}
