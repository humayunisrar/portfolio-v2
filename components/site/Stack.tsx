"use client";

import { useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import { skills } from "@/lib/content";
import { Reveal, SectionHead } from "./Reveal";

export function Stack() {
  const area = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  return (
    <section id="skills" className="px-5 pb-24 md:px-10 md:pb-32">
      <div className="mx-auto max-w-7xl">
        <SectionHead
          index="03"
          label="Skills"
          title={
            <>
              What I <em className="text-vermilion">work with</em>
            </>
          }
        />

        <p className="eyebrow mb-6 mt-14 hidden md:block">Go on, drag the chips around</p>
        <div ref={area} className="md:mt-0 mt-14">
          {skills.map((g, gi) => (
            <Reveal key={g.group}>
              <div className="grid gap-4 border-t border-line py-8 md:grid-cols-12 md:gap-10">
                <h3 className="display text-3xl md:col-span-3 md:text-4xl">{g.group}</h3>
                <ul className="flex flex-wrap gap-3 md:col-span-9">
                  {g.items.map((item, i) => (
                    <motion.li
                      key={item}
                      drag={!reduce}
                      dragConstraints={area}
                      dragElastic={0.3}
                      dragTransition={{ bounceStiffness: 260, bounceDamping: 18 }}
                      whileHover={reduce ? undefined : { scale: 1.05, rotate: (i + gi) % 2 ? 1.5 : -1.5 }}
                      whileDrag={{ scale: 1.08, zIndex: 20, cursor: "grabbing" }}
                      className="inline-flex cursor-grab touch-none select-none items-center gap-2.5 rounded-full border border-line bg-card px-4 py-2.5 text-[15px] transition-colors hover:border-ink"
                    >
                      <span className="size-1.5 rounded-full bg-vermilion" aria-hidden />
                      {item}
                    </motion.li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
