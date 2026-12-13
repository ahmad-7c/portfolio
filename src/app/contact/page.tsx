import type { Metadata } from "next";
import { site } from "@/content/site";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Ahmed Ali.",
};

export default function ContactPage() {
  return (
    <section className="grid min-h-[100svh] md:grid-cols-2">
      <div className="flex flex-col bg-ink px-[clamp(20px,4.4vw,64px)] pb-14 pt-36 text-bone">
        <p className="label flex items-center gap-2.5 font-medium">
          <span className="anim-blink size-2 rounded-full bg-ember" aria-hidden />
          Open to work
        </p>
        <h2 className="display mt-5 text-[clamp(56px,6.4vw,96px)]">
          Got a problem that costs <em>time</em>? Let&apos;s talk.
        </h2>
        <div className="mt-auto pt-16 text-lg">
          {[
            { href: `mailto:${site.email}`, label: site.email },
            { href: site.linkedin, label: "LinkedIn" },
            { href: site.github, label: "GitHub" },
          ].map((l) => (
            <a key={l.label} href={l.href} className="flex items-center justify-between border-b border-bone/15 py-5 transition-[padding] duration-500 hover:pl-3">
              <span>{l.label}</span>
              <span aria-hidden>↗</span>
            </a>
          ))}
        </div>
      </div>
      <div className="flex flex-col bg-bone px-[clamp(20px,4.4vw,64px)] pb-14 pt-16 md:pt-36">
        <p className="text-right text-[15px] text-stone">{site.location}</p>
        {/* Read at build time on the server; redeploy after changing it in Vercel. */}
        <ContactForm email={site.email} accessKey={process.env.WEB3FORMS_KEY || process.env.NEXT_PUBLIC_WEB3FORMS_KEY} />
      </div>
    </section>
  );
}
