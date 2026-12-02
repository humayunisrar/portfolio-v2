"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { RotateCcw, ScanLine, X } from "lucide-react";
import {
  CLASS_INFO,
  DETECTIONS,
  OPG_SIZE,
  OPG_SRC,
  regionOf,
  type ClassKey,
  type Detection,
} from "@/lib/dentaid-detections";

type Phase = "idle" | "scanning" | "done";

const pct = (n: number) => `${(n * 100).toFixed(2)}%`;

export default function DentAidDemo({ onClose }: { onClose: () => void }) {
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState<Phase>("idle");
  const [activeBox, setActiveBox] = useState<number | null>(null);
  const [activeClass, setActiveClass] = useState<ClassKey | null>(null);
  const [annotated, setAnnotated] = useState(true);
  const closeRef = useRef<HTMLButtonElement>(null);

  // scan -> done
  useEffect(() => {
    if (phase !== "scanning") return;
    const t = setTimeout(() => setPhase("done"), reduce ? 150 : 2300);
    return () => clearTimeout(t);
  }, [phase, reduce]);

  // esc to close, lock page scroll, focus the close button
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  // findings grouped by class, most severe first
  const groups = useMemo(() => {
    const map = new Map<ClassKey, Detection[]>();
    for (const d of DETECTIONS) map.set(d.cls, [...(map.get(d.cls) ?? []), d]);
    return [...map.entries()]
      .map(([cls, items]) => ({ cls, items, info: CLASS_INFO[cls] }))
      .sort((a, b) => Number(b.info.severity === "warning") - Number(a.info.severity === "warning"));
  }, []);

  const activeDet = DETECTIONS.find((d) => d.id === activeBox) ?? null;
  const boxesBySize = useMemo(
    () =>
      [...DETECTIONS].sort(
        (a, b) => (b.box[2] - b.box[0]) * (b.box[3] - b.box[1]) - (a.box[2] - a.box[0]) * (a.box[3] - a.box[1]),
      ),
    [],
  );
  const detailClass: ClassKey | null = activeClass ?? activeDet?.cls ?? null;
  const showBoxes = phase === "done" && annotated;

  const tip = activeDet
    ? (() => {
        const [x1, y1, x2, y2] = activeDet.box;
        const left = Math.min(0.78, Math.max(0.22, (x1 + x2) / 2));
        const below = y1 < 0.33;
        return { left: left * 100, top: (below ? y2 : y1) * 100, below };
      })()
    : null;

  const clearActive = () => {
    setActiveBox(null);
    setActiveClass(null);
  };

  return (
    <motion.div
      className="fixed inset-0 z-[70] flex items-center justify-center p-3 md:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      <div className="absolute inset-0 bg-ink/75 backdrop-blur-sm" onClick={onClose} aria-hidden />

      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label="DentAId interactive demo"
        initial={reduce ? false : { opacity: 0, y: 24, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 12 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="relative max-h-[94vh] w-full max-w-6xl overflow-auto rounded-2xl border border-line bg-paper p-4 shadow-2xl md:p-6"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="eyebrow">Interactive demo</p>
            <h3 className="display mt-1 text-4xl md:text-5xl">
              Dent<em className="text-vermilion">AI</em>d
            </h3>
          </div>
          <button
            ref={closeRef}
            onClick={onClose}
            aria-label="Close demo"
            className="inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-line transition-colors hover:bg-ink hover:text-paper"
          >
            <X className="size-5" aria-hidden />
          </button>
        </div>

        <div className="mt-5 grid gap-5 lg:grid-cols-[1fr_310px]">
          {/* viewer */}
          <div>
            <div
              className="relative overflow-hidden rounded-xl border border-line bg-[#05080d]"
              style={{ aspectRatio: `${OPG_SIZE.w} / ${OPG_SIZE.h}` }}
            >
              <Image
                src={OPG_SRC}
                alt="Panoramic dental X-ray (OPG) from the DentAId dataset"
                fill
                sizes="(min-width: 1024px) 760px, 100vw"
                className="object-cover"
                priority
              />

              {/* scanning sweep */}
              {phase === "scanning" && (
                <>
                  <motion.div
                    className="pointer-events-none absolute inset-y-0 left-0 z-10 bg-gradient-to-r from-transparent to-cyan-300/25"
                    initial={{ width: "0%" }}
                    animate={{ width: "100%" }}
                    transition={{ duration: reduce ? 0.1 : 2.1, ease: "linear" }}
                  />
                  <motion.div
                    className="pointer-events-none absolute inset-y-0 z-10 w-[3px] bg-cyan-300 shadow-[0_0_18px_6px_rgba(103,232,249,.7)]"
                    initial={{ left: "0%" }}
                    animate={{ left: "100%" }}
                    transition={{ duration: reduce ? 0.1 : 2.1, ease: "linear" }}
                  />
                </>
              )}

              {/* idle overlay */}
              {phase === "idle" && (
                <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-4 bg-black/50 text-center">
                  <p className="max-w-sm px-4 text-sm text-white/90 md:text-base">
                    A real panoramic X-ray (OPG) from the project dataset. Run the model to see what DentAId detects.
                  </p>
                  <button
                    onClick={() => setPhase("scanning")}
                    className="inline-flex h-12 items-center gap-2 rounded-full bg-vermilion px-7 text-sm font-medium text-white transition-colors hover:bg-white hover:text-ink"
                  >
                    <ScanLine className="size-4" aria-hidden /> Analyze X-ray
                  </button>
                </div>
              )}

              {/* detection boxes */}
              <AnimatePresence>
                {showBoxes &&
                  boxesBySize.map((d, i) => {
                    const info = CLASS_INFO[d.cls];
                    const on = activeBox === d.id || activeClass === d.cls;
                    const [x1, y1, x2, y2] = d.box;
                    return (
                      <motion.button
                        key={d.id}
                        type="button"
                        aria-label={`${info.label}, ${regionOf(d.box)}, ${Math.round(d.conf * 100)} percent confidence`}
                        initial={reduce ? false : { opacity: 0, scale: 0.85 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ delay: reduce ? 0 : i * 0.08, duration: 0.3 }}
                        onMouseEnter={() => setActiveBox(d.id)}
                        onMouseLeave={() => setActiveBox((a) => (a === d.id ? null : a))}
                        onFocus={() => setActiveBox(d.id)}
                        onBlur={() => setActiveBox((a) => (a === d.id ? null : a))}
                        onClick={() => setActiveBox((a) => (a === d.id ? null : d.id))}
                        className="absolute z-20 cursor-pointer rounded-[3px]"
                        style={{
                          left: pct(x1),
                          top: pct(y1),
                          width: pct(x2 - x1),
                          height: pct(y2 - y1),
                          border: `2px solid ${info.color}`,
                          background: on ? `${info.color}40` : "transparent",
                          boxShadow: on ? `0 0 0 3px ${info.color}66` : "none",
                        }}
                      />
                    );
                  })}
              </AnimatePresence>

              {/* tooltip */}
              <AnimatePresence>
                {showBoxes && activeDet && tip && (
                  <div
                    key={activeDet.id}
                    className="pointer-events-none absolute z-30"
                    style={{
                      left: `${tip.left}%`,
                      top: `${tip.top}%`,
                      transform: tip.below ? "translate(-50%, 10px)" : "translate(-50%, calc(-100% - 10px))",
                    }}
                  >
                    <motion.div
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.15 }}
                      role="status"
                      className="w-56 rounded-lg bg-paper p-3 text-ink shadow-xl md:w-64"
                    >
                      <p className="flex items-center justify-between gap-2 text-sm font-semibold">
                        <span className="flex items-center gap-2">
                          <span className="size-2.5 rounded-full" style={{ background: CLASS_INFO[activeDet.cls].color }} />
                          {CLASS_INFO[activeDet.cls].label}
                        </span>
                        <span className="font-mono text-xs text-ink-2">{Math.round(activeDet.conf * 100)}%</span>
                      </p>
                      <p className="eyebrow mt-1">{regionOf(activeDet.box)}</p>
                      <p className="mt-2 text-xs leading-snug text-ink-2">{CLASS_INFO[activeDet.cls].note}</p>
                    </motion.div>
                  </div>
                )}
              </AnimatePresence>

              {phase === "scanning" && (
                <p className="absolute bottom-3 left-3 z-20 rounded-full bg-black/60 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-cyan-200">
                  Analyzing X-ray…
                </p>
              )}
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
              <p className="max-w-md text-xs text-ink-2">
                Real output of the project&apos;s YOLOv8 model on a test-set OPG (50%+ confidence). Image from the
                DentAId dataset, CC BY 4.0. For illustration only, not a clinical tool.
              </p>
              {phase === "done" && (
                <div className="flex items-center gap-2">
                  <div className="flex rounded-full border border-line p-0.5 text-xs">
                    <button
                      onClick={() => setAnnotated(true)}
                      aria-pressed={annotated}
                      className={`rounded-full px-3 py-1.5 transition-colors ${annotated ? "bg-ink text-paper" : "text-ink-2"}`}
                    >
                      Annotated
                    </button>
                    <button
                      onClick={() => {
                        setAnnotated(false);
                        clearActive();
                      }}
                      aria-pressed={!annotated}
                      className={`rounded-full px-3 py-1.5 transition-colors ${!annotated ? "bg-ink text-paper" : "text-ink-2"}`}
                    >
                      Original
                    </button>
                  </div>
                  <button
                    onClick={() => {
                      setPhase("idle");
                      clearActive();
                      setAnnotated(true);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5 text-xs transition-colors hover:bg-ink hover:text-paper"
                  >
                    <RotateCcw className="size-3.5" aria-hidden /> Reset
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* findings panel */}
          <aside aria-label="Detected findings" className="self-start rounded-xl border border-line bg-card">
            <div className="flex items-center justify-between border-b border-line px-4 py-3">
              <h4 className="text-sm font-semibold">Detected findings</h4>
              {phase === "done" && (
                <span className="rounded-full bg-ink px-2 py-0.5 font-mono text-[11px] text-paper">
                  {DETECTIONS.length}
                </span>
              )}
            </div>

            {phase !== "done" ? (
              <p className="p-4 text-sm text-ink-2">
                {phase === "scanning"
                  ? "Scanning the image for conditions…"
                  : "Nothing yet. Analyze the X-ray, then hover a highlighted area or a finding."}
              </p>
            ) : (
              <ul className="divide-y divide-line">
                {groups.map((g) => {
                  const open = detailClass === g.cls;
                  const avg = Math.round((g.items.reduce((s, d) => s + d.conf, 0) / g.items.length) * 100);
                  return (
                    <li key={g.cls}>
                      <button
                        type="button"
                        onMouseEnter={() => setActiveClass(g.cls)}
                        onMouseLeave={() => setActiveClass((c) => (c === g.cls ? null : c))}
                        onFocus={() => setActiveClass(g.cls)}
                        onBlur={() => setActiveClass((c) => (c === g.cls ? null : c))}
                        className={`flex w-full items-start gap-3 px-4 py-3 text-left transition-colors ${open ? "bg-paper-2" : "hover:bg-paper-2/60"}`}
                      >
                        <span className="mt-1.5 size-2.5 shrink-0 rounded-full" style={{ background: g.info.color }} />
                        <span className="min-w-0 flex-1">
                          <span className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm font-medium">
                            {g.info.label}
                            {g.items.length > 1 && <span className="font-mono text-xs text-ink-2">×{g.items.length}</span>}
                            <span
                              className={`rounded-full px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wide ${
                                g.info.severity === "warning" ? "bg-amber-100 text-amber-800" : "bg-blue-100 text-blue-800"
                              }`}
                            >
                              {g.info.severity === "warning" ? "Warning" : "Info"}
                            </span>
                          </span>
                          <span className="mt-0.5 block text-xs text-ink-2">
                            {g.items.length === 1 ? regionOf(g.items[0].box) : "Several regions"} · avg {avg}%
                          </span>
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}

            {phase === "done" && (
              <div className="h-[92px] overflow-hidden border-t border-line px-4 py-3">
                {detailClass ? (
                  <>
                    <p className="flex items-center gap-2 text-sm font-semibold">
                      <span className="size-2.5 rounded-full" style={{ background: CLASS_INFO[detailClass].color }} />
                      {CLASS_INFO[detailClass].label}
                    </p>
                    <p className="mt-1 text-xs leading-snug text-ink-2">{CLASS_INFO[detailClass].note}</p>
                  </>
                ) : (
                  <p className="text-xs leading-snug text-ink-2">Hover a highlighted area on the X-ray, or a finding here, to see what it means.</p>
                )}
              </div>
            )}
          </aside>
        </div>
      </motion.div>
    </motion.div>
  );
}
