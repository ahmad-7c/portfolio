"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const links = [
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

// mix-blend-difference makes the bone text read black on light sections and
// bone on dark ones, so one nav works over the whole black/white site. It has
// no background of its own, so it slides away while scrolling down and comes
// back on the way up, instead of sitting on top of headings.
export function Nav() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) < 6) return;
      setHidden(y > last && y > 160);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`pointer-events-none fixed inset-x-0 top-0 z-50 text-bone mix-blend-difference transition-transform duration-500 ease-[var(--ease-out-expo)] ${
        hidden ? "-translate-y-full" : ""
      }`}
    >
      <nav aria-label="Main" className="wrap pointer-events-auto flex h-20 items-center justify-between text-[15px]">
        <Link href="/" className="font-semibold tracking-[-0.01em]">
          Ahmed Ali
        </Link>
        <ul className="flex gap-6 sm:gap-10">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className="relative after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-current after:transition-all after:duration-500 hover:after:w-full"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <Link href="/contact" className="hidden md:inline">
          Available for work
        </Link>
      </nav>
    </header>
  );
}
