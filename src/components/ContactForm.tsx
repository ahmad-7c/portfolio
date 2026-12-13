"use client";

import { useState } from "react";

const field =
  "w-full border-0 border-b border-ink/30 bg-transparent py-3 text-[17px] outline-none transition-colors focus:border-ink";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

type Status = "idle" | "sending" | "sent" | "error";

// Web3Forms' access key is public by design (it only lets someone send a
// message to the owner's inbox), and on the free plan the request must come
// from the browser. The server page reads it and passes it in.
export function ContactForm({ email, accessKey }: { email: string; accessKey?: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const from = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    if (!name || !from || !message) return fail("Please add your name, your email and a short message.");
    if (!EMAIL_RE.test(from)) return fail("That email address doesn't look right. Please check it.");
    if (message.length < 10) return fail("Please write a little more, so I can reply properly.");
    if (!accessKey) return fail(`The form isn't connected yet. Please email me directly at ${email}.`);

    setError("");
    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `Portfolio message from ${name}`,
          from_name: "Portfolio contact form",
          name,
          email: from, // Web3Forms uses this as the reply-to address
          message,
          botcheck: data.get("botcheck") ? true : "", // spam trap, see below
        }),
        signal: AbortSignal.timeout(15_000),
      });
      const body = (await res.json().catch(() => ({}))) as { success?: boolean; message?: string };
      if (!res.ok || !body.success) {
        console.error("Contact form: Web3Forms refused", res.status, body.message ?? "");
        return fail(`Sorry, the message couldn't be sent. Please email me at ${email}.`);
      }
      setStatus("sent");
    } catch {
      fail(`Sorry, the message couldn't be sent. Please email me at ${email}.`);
    }
  }

  function fail(msg: string) {
    setError(msg);
    setStatus("error");
  }

  if (status === "sent") {
    return (
      <div className="mt-auto pt-16" role="status">
        <div className="label text-stone">Message sent</div>
        <p className="display mt-4 text-[clamp(36px,3.6vw,52px)] leading-[1.05]">
          Thank you. It&apos;s in my <em>inbox</em>.
        </p>
        <p className="mt-5 max-w-md text-lg leading-relaxed text-smoke">
          I&apos;ll reply to the email address you gave.
        </p>
      </div>
    );
  }

  const sending = status === "sending";

  return (
    <form onSubmit={onSubmit} className="relative mt-auto grid gap-8 pt-16" noValidate>
      <div className="grid gap-8 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="label text-stone">Your name</label>
          <input id="name" name="name" autoComplete="name" maxLength={120} className={field} />
        </div>
        <div>
          <label htmlFor="email" className="label text-stone">Your email</label>
          <input id="email" name="email" type="email" autoComplete="email" maxLength={200} className={field} />
        </div>
      </div>
      <div>
        <label htmlFor="message" className="label text-stone">What&apos;s the problem, or the role?</label>
        <textarea id="message" name="message" rows={4} maxLength={5000} className={`${field} resize-none`} />
      </div>
      {/* Spam trap in Web3Forms' own format: a hidden checkbox people never see. Bots tick it. */}
      <input type="checkbox" name="botcheck" tabIndex={-1} aria-hidden className="hidden" />
      {status === "error" && (
        <p role="alert" className="text-[15px] text-[#b3361c]">{error}</p>
      )}
      <div className="flex flex-wrap items-center gap-5">
        <button
          type="submit"
          disabled={sending}
          className="h-14 rounded-full bg-ink px-8 font-semibold text-bone transition-[transform,opacity] duration-300 hover:-translate-y-0.5 disabled:translate-y-0 disabled:opacity-60"
        >
          {sending ? "Sending…" : "Send message →"}
        </button>
        <span className="text-[15px] text-stone">
          Goes straight to my inbox. Or email <a href={`mailto:${email}`} className="underline underline-offset-4">{email}</a>
        </span>
      </div>
    </form>
  );
}
