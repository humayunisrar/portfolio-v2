import ScrollVelocity from "@/components/ScrollVelocity";

const words = ["React", "Next.js", "Node.js", "TypeScript", "WordPress", "AI & RAG", "E-commerce", "SEO"];

export function Marquee() {
  return (
    <div className="border-y border-line bg-paper-2 py-6" aria-hidden>
      <ScrollVelocity
        texts={[
          words.join("  ✺  "),
          words.slice().reverse().join("  ✺  "),
        ]}
        velocity={60}
        className="display text-5xl text-ink md:text-7xl"
      />
    </div>
  );
}
