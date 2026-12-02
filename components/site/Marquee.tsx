"use client";

import dynamic from "next/dynamic";
import { marqueeWords } from "@/lib/content";

// Below the fold and purely decorative: load it after the page is interactive.
const ScrollVelocity = dynamic(() => import("@/components/ScrollVelocity"), { ssr: false });

export function Marquee() {
  return (
    <div className="min-h-[7.5rem] border-y border-line bg-paper-2 py-6 md:min-h-[10rem]" aria-hidden>
      <ScrollVelocity
        texts={[marqueeWords.join("  ✺  "), marqueeWords.slice().reverse().join("  ✺  ")]}
        velocity={60}
        className="display text-5xl text-ink md:text-7xl"
      />
    </div>
  );
}
