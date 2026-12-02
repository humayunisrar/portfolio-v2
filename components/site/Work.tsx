import { clientSites, featured } from "@/lib/content";
import { ProjectCard } from "./ProjectCard";
import { Reveal, SectionHead } from "./Reveal";

export function Work() {
  const [wide, ...pair] = featured;
  return (
    <section id="projects" className="px-5 pb-24 md:px-10 md:pb-32">
      <div className="mx-auto max-w-7xl">
        <SectionHead
          index="02"
          label="Projects"
          title={
            <>
              Selected <em className="text-vermilion">projects</em>
            </>
          }
        />

        <div className="mt-16 grid gap-x-8 gap-y-16 md:grid-cols-12">
          <Reveal className="md:col-span-12">
            <ProjectCard p={wide} size="wide" />
          </Reveal>
          {pair.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.08} className="md:col-span-6">
              <ProjectCard p={p} size="medium" />
            </Reveal>
          ))}
        </div>

        <div className="mt-24 flex items-baseline justify-between gap-6 border-t border-line pt-6">
          <h3 className="display text-4xl md:text-5xl">Client websites</h3>
          <p className="eyebrow hidden sm:block">Freelance · WordPress</p>
        </div>
        <div className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {clientSites.map((p, i) => (
            <Reveal key={p.title} delay={(i % 4) * 0.06}>
              <ProjectCard p={p} size="small" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
