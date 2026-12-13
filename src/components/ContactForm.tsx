"use client";

import { useActionState } from "react";
import { sendMessage, type ContactState } from "@/app/contact/actions";

const field =
  "w-full border-0 border-b border-ink/30 bg-transparent py-3 text-[17px] outline-none transition-colors focus:border-ink";

const initial: ContactState = { status: "idle", message: "" };

// Sends straight to the owner's inbox through a server action. The visitor
// never leaves the page and doesn't need an email app.
export function ContactForm({ email }: { email: string }) {
  const [state, action, pending] = useActionState(sendMessage, initial);
  const f = state.fields;

  if (state.status === "sent") {
    return (
      <div className="mt-auto pt-16" role="status">
        <div className="label text-stone">Message sent</div>
        <p className="display mt-4 text-[clamp(36px,3.6vw,52px)] leading-[1.05]">
          Thank you. It&apos;s in my <em>inbox</em>.
        </p>
        <p className="mt-5 max-w-md text-lg leading-relaxed text-smoke">{state.message}</p>
      </div>
    );
  }

  return (
    // key: remount with the submitted values after an error, so nothing typed is lost.
    <form key={JSON.stringify(f ?? {})} action={action} className="mt-auto grid gap-8 pt-16">
      <div className="grid gap-8 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="label text-stone">Your name</label>
          <input id="name" name="name" autoComplete="name" required maxLength={120} defaultValue={f?.name} className={field} />
        </div>
        <div>
          <label htmlFor="email" className="label text-stone">Your email</label>
          <input id="email" name="email" type="email" autoComplete="email" required maxLength={200} defaultValue={f?.email} className={field} />
        </div>
      </div>
      <div>
        <label htmlFor="message" className="label text-stone">What&apos;s the problem, or the role?</label>
        <textarea id="message" name="message" rows={4} required maxLength={5000} defaultValue={f?.message} className={`${field} resize-none`} />
      </div>
      {/* Honeypot: hidden from people and screen readers, tempting to bots. */}
      <div aria-hidden className="absolute left-[-9999px] h-px w-px overflow-hidden">
        <label htmlFor="company">Company</label>
        <input id="company" name="company" tabIndex={-1} autoComplete="off" />
      </div>
      {state.status === "error" && (
        <p role="alert" className="text-[15px] text-[#b3361c]">{state.message}</p>
      )}
      <div className="flex flex-wrap items-center gap-5">
        <button
          type="submit"
          disabled={pending}
          className="h-14 rounded-full bg-ink px-8 font-semibold text-bone transition-[transform,opacity] duration-300 hover:-translate-y-0.5 disabled:translate-y-0 disabled:opacity-60"
        >
          {pending ? "Sending…" : "Send message →"}
        </button>
        <span className="text-[15px] text-stone">
          Goes straight to my inbox. Or email <a href={`mailto:${email}`} className="underline underline-offset-4">{email}</a>
        </span>
      </div>
    </form>
  );
}
