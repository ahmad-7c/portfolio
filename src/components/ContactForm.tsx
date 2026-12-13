"use client";

import { useState } from "react";

const field =
  "w-full border-0 border-b border-ink/30 bg-transparent py-3 text-[17px] outline-none transition-colors focus:border-ink";

// No backend: the form opens the visitor's email app with the message filled in.
export function ContactForm({ email }: { email: string }) {
  const [error, setError] = useState("");

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    if (!name || !message) {
      setError("Add your name and a short description of the problem.");
      return;
    }
    setError("");
    const subject = encodeURIComponent(`Portfolio: message from ${name}`);
    const body = encodeURIComponent(message);
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
  }

  return (
    <form onSubmit={onSubmit} className="mt-auto grid gap-8 pt-16" noValidate>
      <div>
        <label htmlFor="name" className="label text-stone">Your name</label>
        <input id="name" name="name" autoComplete="name" className={field} onChange={() => setError("")} />
      </div>
      <div>
        <label htmlFor="message" className="label text-stone">What&apos;s the problem?</label>
        <textarea id="message" name="message" rows={4} className={`${field} resize-none`} onChange={() => setError("")} />
      </div>
      {error && <p role="alert" className="text-[15px] text-[#b3361c]">{error}</p>}
      <div className="flex flex-wrap items-center gap-5">
        <button type="submit" className="h-14 rounded-full bg-ink px-8 font-semibold text-bone transition-transform duration-300 hover:-translate-y-0.5">
          Write the email →
        </button>
        <span className="text-[15px] text-stone">Opens your email app. I read every message myself.</span>
      </div>
    </form>
  );
}
