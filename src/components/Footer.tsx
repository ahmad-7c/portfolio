import Link from "next/link";
import { site } from "@/content/site";

export function Footer() {
  return (
    <footer className="bg-ink text-bone">
      <div className="wrap grid gap-16 pb-12 pt-28 md:grid-cols-2">
        <div>
          <p className="label mb-6 flex items-center gap-3 text-ash">
            <span className="anim-blink size-2 rounded-full bg-ember" aria-hidden />
            Open to backend and AI roles, and contract projects
          </p>
          <p className="display text-[clamp(48px,7vw,104px)]">
            Got a problem that costs <em>time</em>? Let&apos;s talk.
          </p>
        </div>
        <div className="flex flex-col justify-end gap-0 text-lg">
          <a href={`mailto:${site.email}`} className="flex items-center justify-between border-b border-bone/15 py-5 transition-[padding] duration-500 hover:pl-3">
            <span>{site.email}</span>
            <span aria-hidden>↗</span>
          </a>
          <a href={site.linkedin} className="flex items-center justify-between border-b border-bone/15 py-5 transition-[padding] duration-500 hover:pl-3">
            <span>LinkedIn</span>
            <span aria-hidden>↗</span>
          </a>
          <a href={site.github} className="flex items-center justify-between border-b border-bone/15 py-5 transition-[padding] duration-500 hover:pl-3">
            <span>GitHub</span>
            <span aria-hidden>↗</span>
          </a>
        </div>
      </div>
      <div className="wrap flex flex-wrap justify-between gap-4 border-t border-bone/15 py-6 text-sm text-ash">
        <span>Ahmed Ali · {site.location}</span>
        <span className="flex gap-6">
          <Link href="/work" className="hover:text-bone">Work</Link>
          <Link href="/about" className="hover:text-bone">About</Link>
          <Link href="/contact" className="hover:text-bone">Contact</Link>
        </span>
      </div>
    </footer>
  );
}
