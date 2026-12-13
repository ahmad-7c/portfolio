"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

const results = ["Adjourned", "Arguments heard", "Evidence recorded", "Judgment reserved"];
const dates = ["8 Jan 2027", "15 Jan 2027", "22 Jan 2027"];
const langs = ["English", "Roman Urdu", "Urdu"] as const;
type Lang = (typeof langs)[number];

function message(lang: Lang, date: string) {
  const [d, m, y] = date.split(" ");
  const urduMonth: Record<string, string> = { Jan: "جنوری" };
  const longMonth: Record<string, string> = { Jan: "January" };
  if (lang === "English") return `Case 1452/2026: next hearing on ${d} ${longMonth[m]} ${y}.`;
  if (lang === "Roman Urdu") return `Case No. 1452/2026 ki agli tareekh ${d} ${longMonth[m]} ${y} hai.`;
  return `کیس نمبر 1452/2026: اگلی تاریخ ${d} ${urduMonth[m]} ${y}`;
}

export function OutcomeRecorder() {
  const [result, setResult] = useState(results[0]);
  const [date, setDate] = useState(dates[1]);
  const [state, setState] = useState<"idle" | "saving" | "saved">("idle");
  const [lang, setLang] = useState<Lang>("English");
  const [sent, setSent] = useState(false);

  function save() {
    setState("saving");
    setSent(false);
    setTimeout(() => setState("saved"), 700);
  }

  return (
    <div className="grid items-start gap-10 lg:grid-cols-[340px_minmax(0,1fr)]">
      <div className="rounded-[36px] bg-ink p-3">
        <div className="rounded-[26px] bg-bone p-6">
          <div className="text-[12px] text-stone">Islamabad High Court · Court 3</div>
          <div className="display mt-1 text-[26px] leading-tight">Malik v. Federation</div>
          <div className="text-[13px] text-stone">Case 1452/2026 · associate: S. Ahmed</div>

          <fieldset className="mt-5">
            <legend className="mb-2 text-[12px] text-stone">Result</legend>
            <div className="flex flex-wrap gap-1.5">
              {results.map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => { setResult(r); setState("idle"); }}
                  aria-pressed={result === r}
                  className={`rounded-full px-3 py-2 text-[13px] ${result === r ? "bg-ink text-bone" : "border border-ink/20 bg-white"}`}
                >
                  {r}
                </button>
              ))}
            </div>
          </fieldset>
          <fieldset className="mt-4">
            <legend className="mb-2 text-[12px] text-stone">Next date</legend>
            <div className="grid grid-cols-3 gap-1.5">
              {dates.map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => { setDate(d); setState("idle"); }}
                  aria-pressed={date === d}
                  className={`rounded-lg px-2 py-2.5 text-[13px] ${date === d ? "bg-ink text-bone" : "border border-ink/20 bg-white"}`}
                >
                  {d.replace(" 2027", "")}
                </button>
              ))}
            </div>
          </fieldset>

          <button
            type="button"
            onClick={save}
            disabled={state === "saving"}
            className="mt-5 h-12 w-full rounded-full bg-ember font-semibold text-ink"
          >
            {state === "saving" ? "Saving…" : "Save outcome"}
          </button>

          <div className="mt-3 min-h-[52px]" aria-live="polite">
            {state === "saved" && (
              <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="rounded-lg bg-ink px-3 py-2.5 text-[13px] text-bone">
                Saved. Read back from the database: {result.toLowerCase()}, next date {date}.
              </motion.div>
            )}
          </div>
        </div>
      </div>

      <div>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="text-lg font-medium">Update the client</div>
          <div className="flex rounded-full border border-ink/20 p-1 text-[13px]" role="group" aria-label="Message language">
            {langs.map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => setLang(l)}
                aria-pressed={lang === l}
                className={`rounded-full px-3 py-1.5 ${lang === l ? "bg-ink text-bone" : "text-stone hover:text-ink"}`}
              >
                {l}
              </button>
            ))}
          </div>
        </div>
        <div className="rounded-xl bg-[#e9e3d6] p-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${lang}-${date}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              dir={lang === "Urdu" ? "rtl" : "ltr"}
              lang={lang === "Urdu" ? "ur" : "en"}
              className={`max-w-md rounded-xl bg-[#d9f2e3] p-4 text-[16px] leading-relaxed text-[#123524] ${lang === "Urdu" ? "ml-auto rounded-tr-sm text-right" : "rounded-tl-sm"}`}
            >
              {message(lang, date)}
            </motion.div>
          </AnimatePresence>
          <button
            type="button"
            onClick={() => setSent(true)}
            disabled={state !== "saved"}
            className="mt-5 h-12 rounded-full bg-ink px-6 font-medium text-bone disabled:cursor-not-allowed disabled:opacity-40"
          >
            {sent ? "Opened in WhatsApp ✓" : "Send on WhatsApp"}
          </button>
          {state !== "saved" && <p className="mt-2 text-[13px] text-stone">Save the outcome first.</p>}
        </div>
        <ul className="mt-6 grid gap-2 text-[15px] text-smoke">
          <li>Only the case number and date. Never case details: clients often read messages on a family member&apos;s phone.</li>
          <li>Sent from the firm&apos;s own number through a wa.me link. Overseas clients see Pakistan time.</li>
        </ul>
        <p className="mt-4 text-sm text-stone">Interactive mock-up with a sample case</p>
      </div>
    </div>
  );
}
