import { experience } from "@/lib/content";
import { Reveal, SectionHead } from "./Reveal";

export function Experience() {
  return (
    <section id="experience" className="px-5 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHead
          index="01"
          label="Experience"
          title={
            <>
              Where I&apos;ve <em className="text-vermilion">worked</em>
            </>
          }
        />

        <ol className="mt-16">
          {experience.map((r) => (
            <Reveal key={r.title + r.company}>
              <li className="grid gap-6 border-t border-line py-12 md:grid-cols-12 md:gap-10">
                <div className="md:col-span-4">
                  <p className="eyebrow flex items-center gap-2">
                    {r.current && (
                      <span className="size-2 rounded-full bg-vermilion" aria-label="Current role" />
                    )}
                    {r.period}
                  </p>
                  <h3 className="display mt-3 text-4xl leading-tight md:text-5xl">{r.title}</h3>
                  <p className="mt-2 text-lg text-ink-2">{r.company}</p>
                </div>

                <div className="md:col-span-8">
                  {r.summary && <p className="mb-6 text-lg text-ink">{r.summary}</p>}
                  <ul className="space-y-4">
                    {r.points.map((pt) => (
                      <li key={pt} className="flex gap-4 text-ink-2">
                        <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-vermilion" aria-hidden />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                  <ul className="mt-8 flex flex-wrap gap-2">
                    {r.tags.map((t) => (
                      <li
                        key={t}
                        className="rounded-full border border-line px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-ink-2"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
