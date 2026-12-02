import { ArrowDownRight, CalendarDays, Download } from "lucide-react";
import BlurText from "@/components/BlurText";
import Magnet from "@/components/Magnet";
import { contact, hero, stats } from "@/lib/content";
import { Reveal } from "./Reveal";

export function Hero() {
  return (
    <section id="top" className="relative px-5 pb-16 pt-36 md:px-10 md:pt-44">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <p className="inline-flex items-center gap-3 rounded-full border border-line bg-card px-4 py-1.5 font-mono text-xs uppercase tracking-[0.14em] text-ink-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-vermilion opacity-60 motion-reduce:animate-none" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-vermilion" />
            </span>
            {hero.status}
          </p>
        </Reveal>

        <h1 className="display mt-8 text-[clamp(3.25rem,10vw,9rem)] leading-[0.9]">
          <BlurText text="Full-stack developer," delay={90} animateBy="words" direction="bottom" />
          <BlurText
            text="shipping AI to production."
            delay={90}
            animateBy="words"
            direction="bottom"
            className="italic text-vermilion"
          />
        </h1>

        <div className="mt-14 grid gap-10 border-t border-line pt-8 md:grid-cols-12">
          <p className="eyebrow md:col-span-3">{hero.eyebrow}</p>

          <div className="md:col-span-9">
            <Reveal delay={0.15}>
              <p className="max-w-2xl text-lg leading-relaxed text-ink md:text-xl">{hero.intro}</p>
            </Reveal>
            <Reveal delay={0.25} className="mt-8 flex flex-wrap items-center gap-4">
              <Magnet padding={50} magnetStrength={4}>
                <a
                  href={contact.resume}
                  download
                  className="inline-flex h-12 items-center gap-2 rounded-full bg-ink px-7 text-sm font-medium text-paper transition-colors hover:bg-vermilion"
                >
                  <Download className="size-4" aria-hidden /> Download resume
                </a>
              </Magnet>
              <a
                href={contact.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center gap-2 rounded-full border border-ink/25 px-7 text-sm font-medium transition-colors hover:border-ink hover:bg-ink hover:text-paper"
              >
                <CalendarDays className="size-4" aria-hidden /> Book an intro call
              </a>
              <a
                href="#projects"
                className="inline-flex h-12 items-center gap-2 px-2 text-sm font-medium underline-offset-4 hover:text-vermilion hover:underline"
              >
                See my work <ArrowDownRight className="size-4" aria-hidden />
              </a>
            </Reveal>
          </div>
        </div>

        <dl className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="bg-paper p-6 md:p-8">
              <dd className="display text-6xl leading-none md:text-7xl">{s.value}</dd>
              <dt className="mt-3 text-sm text-ink-2">{s.label}</dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
