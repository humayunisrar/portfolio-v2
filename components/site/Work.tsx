import { projects } from "@/lib/content";
import { ProjectCard } from "./ProjectCard";
import { Reveal, SectionHead } from "./Reveal";

export function Work() {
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
          {projects.map((p, i) => (
            <Reveal
              key={p.title}
              delay={(i % 2) * 0.08}
              className={i === 0 ? "md:col-span-12" : "md:col-span-6"}
            >
              <ProjectCard p={p} size={i === 0 ? "wide" : "medium"} priority={i === 0} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
