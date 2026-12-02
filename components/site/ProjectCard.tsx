"use client";

import Image from "next/image";
import dynamic from "next/dynamic";
import { useCallback, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import { ArrowUpRight, MousePointerClick } from "lucide-react";
import type { Project } from "@/lib/content";

const DentAidDemo = dynamic(() => import("./DentAidDemo"), { ssr: false });

type Size = "wide" | "medium";

const aspect: Record<Size, string> = {
  wide: "aspect-[16/8]",
  medium: "aspect-[4/3]",
};

/**
 * Project card with a 3D tilt that follows the pointer and a bubble that
 * trails the cursor while it is over the preview. Works with or without a
 * screenshot, and with or without an outbound link.
 */
export function ProjectCard({
  p,
  size = "medium",
  priority,
}: {
  p: Project;
  size?: Size;
  priority?: boolean;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [hover, setHover] = useState(false);
  const linked = Boolean(p.href);
  const interactive = linked || Boolean(p.demo);
  const [demoOpen, setDemoOpen] = useState(false);
  const closeDemo = useCallback(() => setDemoOpen(false), []);

  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(py, [0, 1], [4, -4]), { stiffness: 180, damping: 20 });
  const rotateY = useSpring(useTransform(px, [0, 1], [-5, 5]), { stiffness: 180, damping: 20 });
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

  const body = (
    <>
      <div style={{ perspective: 1200 }}>
        <motion.div
          ref={ref}
          onPointerMove={onMove}
          onPointerEnter={(e) => e.pointerType === "mouse" && setHover(true)}
          onPointerLeave={onLeave}
          onClick={p.demo ? () => setDemoOpen(true) : undefined}
          style={reduce ? undefined : { rotateX, rotateY, transformStyle: "preserve-3d" }}
          className={`relative overflow-hidden rounded-xl border border-line bg-paper-2 ${aspect[size]} ${
            hover && interactive ? "cursor-none" : ""
          }`}
        >
          {p.image ? (
            <Image
              src={p.image}
              alt={`${p.title} preview`}
              fill
              sizes={
                size === "wide"
                  ? "(min-width: 1280px) 1200px, 100vw"
                  : "(min-width: 768px) 50vw, 100vw"
              }
              className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              priority={priority}
            />
          ) : (
            <div className="absolute inset-0 flex flex-col justify-between bg-ink p-8 text-paper md:p-12">
              <p className="eyebrow !text-paper/50">Final-year project</p>
              {p.metric && (
                <div>
                  <p className="display text-[clamp(4.5rem,12vw,9rem)] leading-[0.85] text-vermilion">
                    {p.metric.value}
                  </p>
                  <p className="mt-3 font-mono text-xs uppercase tracking-[0.16em] text-paper/60">
                    {p.metric.label}
                  </p>
                </div>
              )}
            </div>
          )}

          {interactive && (
            <>
              <motion.span
                aria-hidden
                style={{ x: cx, y: cy }}
                className="pointer-events-none absolute left-0 top-0 z-10 hidden md:block"
              >
                <motion.span
                  animate={{ scale: hover ? 1 : 0, opacity: hover ? 1 : 0 }}
                  transition={{ type: "spring", stiffness: 300, damping: 22 }}
                  className="-ml-10 -mt-10 flex size-20 items-center justify-center rounded-full bg-vermilion font-mono text-[11px] uppercase tracking-[0.14em] text-white"
                >
                  {(p.cta ?? "Open").split(" ")[0]} <ArrowUpRight className="ml-1 size-3.5" />
                </motion.span>
              </motion.span>
              {!p.demo && (
                <span className="absolute right-3 top-3 inline-flex size-10 items-center justify-center rounded-full bg-paper text-ink md:hidden">
                  <ArrowUpRight className="size-4" aria-hidden />
                </span>
              )}
            </>
          )}

          {p.demo && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setDemoOpen(true);
              }}
              className="absolute bottom-4 left-4 z-20 inline-flex h-11 items-center gap-2 rounded-full bg-vermilion px-5 text-sm font-medium text-white shadow-lg transition-colors hover:bg-paper hover:text-ink"
            >
              <span className="relative flex size-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-70 motion-reduce:animate-none" />
                <span className="relative inline-flex size-2 rounded-full bg-white" />
              </span>
              <MousePointerClick className="size-4" aria-hidden /> Try it
            </button>
          )}
        </motion.div>
      </div>

      <div className="mt-5 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <h3 className="display text-4xl transition-colors group-hover:text-vermilion md:text-5xl">
          {p.title}
        </h3>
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
    </>
  );

  const demo = (
    <AnimatePresence>{demoOpen && p.demo === "dentaid" && <DentAidDemo onClose={closeDemo} />}</AnimatePresence>
  );

  return linked ? (
    <a
      href={p.href}
      target="_blank"
      rel="noopener noreferrer"
      className="group block"
      aria-label={`${p.title}: ${p.cta ?? "Open"}`}
    >
      {body}
    </a>
  ) : (
    <div className="group block">
      {body}
      {demo}
    </div>
  );
}
