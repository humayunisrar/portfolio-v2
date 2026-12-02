import { education } from "@/lib/content";
import { Reveal, SectionHead } from "./Reveal";

export function Education() {
  return (
    <section id="education" className="px-5 pb-24 md:px-10 md:pb-32">
      <div className="mx-auto max-w-7xl">
        <SectionHead
          index="04"
          label="Education"
          title={
            <>
              Where I <em className="text-vermilion">studied</em>
            </>
          }
        />

        <Reveal className="mt-14 grid gap-6 border-t border-line pt-10 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-7">
            <h3 className="display text-4xl leading-tight md:text-6xl">{education.degree}</h3>
            <p className="mt-4 text-lg text-ink-2">{education.school}</p>
            <p className="eyebrow mt-2">{education.period}</p>
          </div>
          <div className="md:col-span-5">
            <p className="eyebrow mb-4">Coursework</p>
            <ul className="flex flex-wrap gap-2">
              {education.coursework.map((c) => (
                <li
                  key={c}
                  className="rounded-full border border-line bg-card px-4 py-2 text-[15px]"
                >
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
