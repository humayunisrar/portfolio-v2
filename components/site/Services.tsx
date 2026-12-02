import { services } from "@/lib/content";
import { Reveal, SectionHead } from "./Reveal";

export function Services() {
  return (
    <section id="services" className="px-5 pb-24 md:px-10 md:pb-32">
      <div className="mx-auto max-w-7xl">
        <SectionHead
          index="02"
          label="Services"
          title={
            <>
              What I can do <em className="text-vermilion">for you</em>
            </>
          }
        />

        <ol className="mt-14 border-b border-line">
          {services.map((s, i) => (
            <Reveal key={s.title}>
              <li className="group grid gap-4 border-t border-line py-8 transition-colors hover:bg-card md:grid-cols-12 md:gap-8 md:px-4">
                <span className="font-mono text-sm text-vermilion md:col-span-1">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="display text-3xl md:col-span-4 md:text-4xl">{s.title}</h3>
                <p className="text-ink-2 md:col-span-4">{s.text}</p>
                <ul className="flex flex-wrap content-start gap-2 md:col-span-3 md:justify-end">
                  {s.tags.map((t) => (
                    <li
                      key={t}
                      className="rounded-full border border-line px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-ink-2 transition-colors group-hover:border-ink/40"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
