"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import { stack } from "@/lib/content";
import { Reveal, SectionHead } from "./Reveal";

export function Stack() {
  const area = useRef<HTMLUListElement>(null);
  const reduce = useReducedMotion();

  return (
    <section id="stack" className="px-5 pb-24 md:px-10 md:pb-32">
      <div className="mx-auto max-w-7xl">
        <SectionHead
          index="04"
          label="Tech stack"
          title={
            <>
              Tools I <em className="text-vermilion">reach for</em>
            </>
          }
        />
        <Reveal className="mt-14">
          <p className="eyebrow mb-5 hidden md:block">Go on, drag them around</p>
          <ul ref={area} className="flex flex-wrap gap-3">
            {stack.map((t, i) => (
              <motion.li
                key={t.name}
                drag={!reduce}
                dragConstraints={area}
                dragElastic={0.35}
                dragTransition={{ bounceStiffness: 260, bounceDamping: 18 }}
                whileHover={reduce ? undefined : { scale: 1.06, rotate: i % 2 ? 2 : -2 }}
                whileDrag={{ scale: 1.1, zIndex: 20, cursor: "grabbing" }}
                className="inline-flex cursor-grab touch-none select-none items-center gap-3 rounded-full border border-line bg-card px-5 py-3 text-base transition-colors hover:border-ink"
              >
                {t.icon ? (
                  <Image
                    src={t.icon}
                    alt=""
                    width={22}
                    height={22}
                    draggable={false}
                    className="size-[22px] object-contain"
                  />
                ) : (
                  <span className="size-2 rounded-full bg-vermilion" aria-hidden />
                )}
                {t.name}
              </motion.li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
