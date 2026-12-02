import { approach, principles } from "@/lib/content";
import SpotlightCard from "@/components/SpotlightCard";
import { Reveal } from "./Reveal";

export function Process() {
  return (
    <>
      <section id="process" className="bg-ink px-5 py-24 text-paper md:px-10 md:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-6 border-t border-paper/20 pt-6 md:grid-cols-12">
            <p className="eyebrow !text-paper/60 md:col-span-3">
              <span className="text-vermilion">03</span> &nbsp;/&nbsp; Process
            </p>
            <Reveal className="md:col-span-9">
              <h2 className="display text-5xl leading-[0.95] md:text-7xl">
                How we&apos;ll work <em className="text-vermilion">together</em>
              </h2>
            </Reveal>
          </div>

          <div className="mt-16 grid gap-12 md:grid-cols-3 md:gap-8">
            {approach.map((a, i) => (
              <Reveal key={a.title} delay={i * 0.1}>
                <div className="display text-[7rem] leading-none text-paper/15 md:text-[9rem]">
                  {a.phase}
                </div>
                <h3 className="display -mt-4 text-3xl md:text-4xl">{a.title}</h3>
                <p className="mt-4 max-w-sm text-paper/70">{a.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-24 md:px-10 md:py-32">
        <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-2">
          {principles.map((p, i) => (
            <Reveal key={p.title} delay={(i % 2) * 0.08}>
              <SpotlightCard theme="light" className="h-full !p-8 md:!p-10">
                <h3 className="display text-3xl leading-tight md:text-4xl">{p.title}</h3>
                <p className="mt-4 text-ink-2">{p.text}</p>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
