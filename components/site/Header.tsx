"use client";

import { useEffect, useState } from "react";
import Magnet from "@/components/Magnet";
import { contact, nav, site } from "@/lib/content";

export function Header() {
  const [stuck, setStuck] = useState(false);

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        stuck ? "border-b border-line bg-paper/85 backdrop-blur" : "border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:px-10">
        <a href="#top" className="display text-2xl leading-none">
          {site.name}
          <span className="text-vermilion">.</span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {nav.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="font-mono text-xs uppercase tracking-[0.16em] text-ink-2 transition-colors hover:text-ink"
            >
              {n.label}
            </a>
          ))}
        </nav>

        <Magnet padding={40} magnetStrength={4}>
          <a
            href={contact.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 items-center rounded-full bg-ink px-5 text-sm font-medium text-paper transition-colors hover:bg-vermilion"
          >
            Book a call
          </a>
        </Magnet>
      </div>
    </header>
  );
}
