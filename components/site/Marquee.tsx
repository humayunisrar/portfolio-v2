import ScrollVelocity from "@/components/ScrollVelocity";
import { marqueeWords } from "@/lib/content";

export function Marquee() {
  return (
    <div className="border-y border-line bg-paper-2 py-6" aria-hidden>
      <ScrollVelocity
        texts={[
          marqueeWords.join("  ✺  "),
          marqueeWords.slice().reverse().join("  ✺  "),
        ]}
        velocity={60}
        className="display text-5xl text-ink md:text-7xl"
      />
    </div>
  );
}
