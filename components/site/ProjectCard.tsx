"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/content";

/**
 * Project card with a 3D tilt that follows the pointer and a "View" bubble
 * that trails the cursor while it is over the screenshot.
 */
export function ProjectCard({ p, priority, large }: { p: Project; priority?: boolean; large?: boolean }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [hover, setHover] = useState(false);

  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(py, [0, 1], [5, -5]), { stiffness: 180, damping: 20 });
  const rotateY = useSpring(useTransform(px, [0, 1], [-6, 6]), { stiffness: 180, damping: 20 });

  // Cursor bubble position, in pixels relative to the image box.
  const cx = useSpring(useMotionValue(0), { stiffness: 260, damping: 26 });
  const cy = useSpring(useMotionValue(0), { stiffness: 260, damping: 26 });

  function onMove(e: React.PointerEvent<HTMLDivElement>) {
    if (reduce || e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width);
    py.set((e.clientY - r.top) / r.height);
    cx.set(e.clientX - r.left);
    cy.set(e.clientY - r.top);
  }
  function onLeave() {
    px.set(0.5);
    py.set(0.5);
    setHover(false);
  }

  return (
    <a
      href={p.href}
      target="_blank"
      rel="noopener noreferrer"
      className="group block"
      aria-label={`${p.title}: ${p.cta}`}
    >
      <div style={{ perspective: 1200 }}>
        <motion.div
          ref={ref}
          onPointerMove={onMove}
          onPointerEnter={(e) => e.pointerType === "mouse" && setHover(true)}
          onPointerLeave={onLeave}
          style={reduce ? undefined : { rotateX, rotateY, transformStyle: "preserve-3d" }}
          className={`relative overflow-hidden rounded-xl border border-line bg-paper-2 ${
            large ? "aspect-[16/8]" : "aspect-[4/3]"
          } ${hover ? "cursor-none" : ""}`}
        >
          <Image
            src={p.image}
            alt={`${p.title} website preview`}
            fill
            sizes={large ? "(min-width: 1280px) 1200px, 100vw" : "(min-width: 768px) 50vw, 100vw"}
            className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            priority={priority}
          />

          {/* trailing cursor bubble (mouse only) */}
          <motion.span
            aria-hidden
            style={{ x: cx, y: cy }}
            className="pointer-events-none absolute left-0 top-0 z-10 hidden md:block"
          >
            <motion.span
              animate={{ scale: hover ? 1 : 0, opacity: hover ? 1 : 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 22 }}
              className="-ml-12 -mt-12 flex size-24 items-center justify-center rounded-full bg-vermilion font-mono text-xs uppercase tracking-[0.16em] text-white"
            >
              {p.cta.split(" ")[0]} <ArrowUpRight className="ml-1 size-3.5" />
            </motion.span>
          </motion.span>

          {/* touch / keyboard fallback */}
          <span className="absolute right-4 top-4 inline-flex size-11 items-center justify-center rounded-full bg-paper text-ink md:hidden">
            <ArrowUpRight className="size-5" aria-hidden />
          </span>
        </motion.div>
      </div>

      <div className="mt-5 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <h3 className="display text-4xl transition-colors group-hover:text-vermilion md:text-5xl">{p.title}</h3>
        <span className="eyebrow">{p.kind}</span>
      </div>
      <p className="mt-3 max-w-2xl text-ink-2">{p.description}</p>
      <ul className="mt-4 flex flex-wrap gap-2">
        {p.stack.map((s) => (
          <li
            key={s}
            className="rounded-full border border-line px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-ink-2"
          >
            {s}
          </li>
        ))}
      </ul>
    </a>
  );
}
