"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { RotateCcw, ScanLine, X } from "lucide-react";

/* -------------------------------------------------------------------------- */
/*  Synthetic OPG (panoramic X-ray) drawn in SVG, plus the "detections".        */
/*  Everything lives in a 1000 x 500 coordinate space.                          */
/* -------------------------------------------------------------------------- */

const BITE = (x: number) => 228 + 44 * (1 - ((x - 500) / 340) ** 2);

// Tooth widths from the midline outward: central, lateral, canine, 2 premolars, 2 molars.
const HALF = [34, 30, 34, 36, 38, 52, 52];
const GAP = 3;

type Tooth = { x: number; w: number };

function buildArch(): Tooth[] {
  let off = GAP / 2;
  const right: Tooth[] = HALF.map((w) => {
    const t = { x: 500 + off + w / 2, w };
    off += w + GAP;
    return t;
  });
  const left = right.map((t) => ({ x: 1000 - t.x, w: t.w })).reverse();
  return [...left, ...right]; // index 0 = far-left molar ... 13 = far-right molar
}

const crownH = (w: number) => (w > 45 ? 50 : w > 34 ? 54 : 58);
const ROOT = 74;

function upper(t: Tooth) {
  const ch = crownH(t.w);
  const y = BITE(t.x) - 8 - ch;
  return { ch, crownY: y, edge: y, apex: { x: t.x + (500 - t.x) * 0.03, y: y - ROOT } };
}
function lower(t: Tooth) {
  const ch = crownH(t.w);
  const y = BITE(t.x) + 8;
  return { ch, crownY: y, edge: y + ch, apex: { x: t.x + (500 - t.x) * 0.03, y: y + ch + ROOT } };
}

type Finding = {
  id: string;
  label: string;
  region: string;
  note: string;
  severity: "warning" | "info";
  color: string;
  box: { x: number; y: number; w: number; h: number };
};

const ARCH = buildArch();
const U = (i: number) => ({ t: ARCH[i], g: upper(ARCH[i]) });
const L = (i: number) => ({ t: ARCH[i], g: lower(ARCH[i]) });

// Where each pathology sits
const CARIES = U(2);
const FILLING = U(12);
const ROOTCANAL = U(5);
const INFECTION = L(12);
const IMPLANT = L(3);
const MISSING = L(9);
const MISSING_INDEX = 9;
const IMPLANT_INDEX = 3;

const FINDINGS: Finding[] = [
  {
    id: "caries",
    label: "Caries",
    region: "Upper left premolar area",
    note: "Decay on the crown. Consider a restoration before it progresses.",
    severity: "warning",
    color: "#fb7185",
    box: { x: CARIES.t.x - CARIES.t.w / 2 - 6, y: CARIES.g.crownY - 6, w: CARIES.t.w + 12, h: CARIES.g.ch + 12 },
  },
  {
    id: "infection",
    label: "Infection",
    region: "Lower right molar area",
    note: "Dark area at the root tip. Possible periapical infection, further assessment advised.",
    severity: "warning",
    color: "#fbbf24",
    box: { x: INFECTION.g.apex.x - 28, y: INFECTION.g.apex.y - 30, w: 56, h: 50 },
  },
  {
    id: "impacted",
    label: "Impacted tooth",
    region: "Lower left, behind the molars",
    note: "Tooth lying sideways in the jaw. Refer to an oral surgeon for evaluation.",
    severity: "warning",
    color: "#c084fc",
    box: { x: 98, y: 292, w: 98, h: 96 },
  },
  {
    id: "filling",
    label: "Filling",
    region: "Upper right molar area",
    note: "Existing restoration. Routine monitoring.",
    severity: "info",
    color: "#34d399",
    box: { x: FILLING.t.x - FILLING.t.w / 2 - 6, y: FILLING.g.crownY - 6, w: FILLING.t.w + 12, h: FILLING.g.ch + 12 },
  },
  {
    id: "rootcanal",
    label: "Root canal",
    region: "Upper left front teeth",
    note: "Previous root canal treatment. Monitor for healing at follow-up.",
    severity: "info",
    color: "#22d3ee",
    box: { x: ROOTCANAL.t.x - 22, y: ROOTCANAL.g.edge - ROOT - 12, w: 44, h: ROOT + 22 },
  },
  {
    id: "implant",
    label: "Implant",
    region: "Lower left premolar area",
    note: "Existing implant. Check bone integration at follow-up.",
    severity: "info",
    color: "#60a5fa",
    box: { x: IMPLANT.t.x - 28, y: IMPLANT.g.crownY - 6, w: 56, h: IMPLANT.g.ch + 84 },
  },
  {
    id: "missing",
    label: "Missing tooth",
    region: "Lower right canine area",
    note: "Gap in the arch. Consider replacement options such as an implant or bridge.",
    severity: "info",
    color: "#94a3b8",
    box: { x: MISSING.t.x - MISSING.t.w / 2 - 6, y: MISSING.g.crownY - 4, w: MISSING.t.w + 12, h: MISSING.g.ch + ROOT + 8 },
  },
];

function Opg() {
  return (
    <svg viewBox="0 0 1000 500" className="absolute inset-0 h-full w-full" role="img" aria-label="Sample panoramic dental X-ray">
      <defs>
        <radialGradient id="opg-bg" cx="50%" cy="50%" r="75%">
          <stop offset="0" stopColor="#3a4756" />
          <stop offset=".55" stopColor="#18212c" />
          <stop offset="1" stopColor="#06090e" />
        </radialGradient>
        <linearGradient id="opg-crown" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f4f7fa" />
          <stop offset=".6" stopColor="#cdd5df" />
          <stop offset="1" stopColor="#97a4b4" />
        </linearGradient>
        <linearGradient id="opg-root" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#a7b3c1" />
          <stop offset="1" stopColor="#5f6c7b" />
        </linearGradient>
        <filter id="opg-soft"><feGaussianBlur stdDeviation="1.2" /></filter>
        <filter id="opg-blur"><feGaussianBlur stdDeviation="4" /></filter>
        <filter id="opg-grain" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="4" result="n" />
          <feColorMatrix type="saturate" values="0" />
          <feComponentTransfer><feFuncA type="linear" slope=".08" /></feComponentTransfer>
        </filter>
      </defs>

      <rect width="1000" height="500" fill="url(#opg-bg)" />

      {/* jaw bone + sinuses + ramus */}
      <g filter="url(#opg-blur)" opacity=".55">
        <path d="M118 330 Q160 478 500 486 Q840 478 882 330" fill="none" stroke="#56667a" strokeWidth="26" strokeLinecap="round" />
        <path d="M118 330 L96 60" fill="none" stroke="#56667a" strokeWidth="22" strokeLinecap="round" />
        <path d="M882 330 L904 60" fill="none" stroke="#56667a" strokeWidth="22" strokeLinecap="round" />
        <ellipse cx="290" cy="100" rx="105" ry="48" fill="#0a0f16" />
        <ellipse cx="710" cy="100" rx="105" ry="48" fill="#0a0f16" />
        <path d="M200 160 Q500 120 800 160" fill="none" stroke="#6b7b8f" strokeWidth="10" />
      </g>
      <path d="M150 316 Q500 480 850 316" fill="none" stroke="#7a8aa0" strokeWidth="2" opacity=".35" />

      <g filter="url(#opg-soft)">
        {/* upper teeth */}
        {ARCH.map((t, i) => {
          const g = upper(t);
          return (
            <g key={`u${i}`}>
              <path
                d={`M${t.x - t.w * 0.34} ${g.edge} L${g.apex.x} ${g.apex.y} L${t.x + t.w * 0.34} ${g.edge} Z`}
                fill="url(#opg-root)" stroke="url(#opg-root)" strokeWidth="6" strokeLinejoin="round" opacity=".92"
              />
              <rect x={t.x - t.w / 2} y={g.crownY} width={t.w} height={g.ch} rx={t.w * 0.36} fill="url(#opg-crown)" />
            </g>
          );
        })}
        {/* lower teeth (skip missing + implant positions) */}
        {ARCH.map((t, i) => {
          if (i === MISSING_INDEX || i === IMPLANT_INDEX) return null;
          const g = lower(t);
          return (
            <g key={`l${i}`}>
              <path
                d={`M${t.x - t.w * 0.34} ${lower(t).crownY + 6} L${g.apex.x} ${g.apex.y} L${t.x + t.w * 0.34} ${lower(t).crownY + 6} Z`}
                fill="url(#opg-root)" stroke="url(#opg-root)" strokeWidth="6" strokeLinejoin="round" opacity=".92"
              />
              <rect x={t.x - t.w / 2} y={g.crownY} width={t.w} height={g.ch} rx={t.w * 0.36} fill="url(#opg-crown)" />
            </g>
          );
        })}
      </g>

      {/* occlusal shadow */}
      <path d={`M190 ${BITE(190)} Q500 ${BITE(500) + 2} 810 ${BITE(810)}`} stroke="#05080d" strokeWidth="9" fill="none" opacity=".55" filter="url(#opg-soft)" />

      {/* caries: dark decay on the crown */}
      <ellipse cx={CARIES.t.x} cy={CARIES.g.crownY + CARIES.g.ch * 0.62} rx={CARIES.t.w * 0.24} ry="9" fill="#0b0f16" opacity=".88" filter="url(#opg-soft)" />

      {/* filling: very bright cap */}
      <rect x={FILLING.t.x - FILLING.t.w / 2 + 3} y={FILLING.g.crownY + 3} width={FILLING.t.w - 6} height={FILLING.g.ch * 0.5} rx="9" fill="#ffffff" opacity=".96" />

      {/* root canal: bright line through the root */}
      <line x1={ROOTCANAL.t.x} y1={ROOTCANAL.g.edge + 2} x2={ROOTCANAL.g.apex.x} y2={ROOTCANAL.g.apex.y + 8} stroke="#ffffff" strokeWidth="4" strokeLinecap="round" opacity=".95" />

      {/* infection: dark area at the root tip */}
      <circle cx={INFECTION.g.apex.x} cy={INFECTION.g.apex.y - 4} r="17" fill="#080b11" opacity=".92" filter="url(#opg-soft)" />

      {/* implant: bright crown + threaded screw */}
      <g>
        <rect x={IMPLANT.t.x - IMPLANT.t.w / 2 + 3} y={IMPLANT.g.crownY} width={IMPLANT.t.w - 6} height={IMPLANT.g.ch * 0.62} rx="8" fill="#e8eef5" />
        <path
          d={`M${IMPLANT.t.x - 12} ${IMPLANT.g.crownY + IMPLANT.g.ch * 0.62} L${IMPLANT.t.x + 12} ${IMPLANT.g.crownY + IMPLANT.g.ch * 0.62} L${IMPLANT.t.x + 7} ${IMPLANT.g.crownY + IMPLANT.g.ch + 70} L${IMPLANT.t.x - 7} ${IMPLANT.g.crownY + IMPLANT.g.ch + 70} Z`}
          fill="#cfd8e3"
        />
        {Array.from({ length: 7 }).map((_, k) => (
          <line key={k} x1={IMPLANT.t.x - 12} x2={IMPLANT.t.x + 12} y1={IMPLANT.g.crownY + IMPLANT.g.ch * 0.62 + 6 + k * 10} y2={IMPLANT.g.crownY + IMPLANT.g.ch * 0.62 + 11 + k * 10} stroke="#5f6c7b" strokeWidth="2" />
        ))}
      </g>

      {/* impacted tooth: lying sideways behind the molars */}
      <g transform="translate(146 340) rotate(-72)" filter="url(#opg-soft)">
        <path d="M-14 -6 L0 -78 L14 -6 Z" fill="url(#opg-root)" stroke="url(#opg-root)" strokeWidth="6" strokeLinejoin="round" />
        <rect x="-22" y="-6" width="44" height="50" rx="16" fill="url(#opg-crown)" />
      </g>

      <rect width="1000" height="500" filter="url(#opg-grain)" opacity="1" />
    </svg>
  );
}

/* -------------------------------------------------------------------------- */

type Phase = "idle" | "scanning" | "done";

export default function DentAidDemo({ onClose }: { onClose: () => void }) {
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState<Phase>("idle");
  const [active, setActive] = useState<string | null>(null);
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

  const activeFinding = useMemo(() => FINDINGS.find((f) => f.id === active) ?? null, [active]);
  const showBoxes = phase === "done" && annotated;

  const tip = activeFinding
    ? (() => {
        const b = activeFinding.box;
        const left = Math.min(78, Math.max(22, (b.x + b.w / 2) / 10));
        const below = b.y < 140;
        return { left, top: (below ? b.y + b.h : b.y) / 5, below };
      })()
    : null;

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

        <div className="mt-5 grid gap-5 lg:grid-cols-[1fr_300px]">
          {/* viewer */}
          <div>
            <div className="relative aspect-[2/1] overflow-hidden rounded-xl border border-line bg-[#05080d]">
              <Opg />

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
                <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-4 bg-black/45 text-center">
                  <p className="max-w-xs px-4 text-sm text-white/85 md:text-base">
                    Sample panoramic X-ray (OPG). Run the analysis to see what DentAId detects.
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
                  FINDINGS.map((f, i) => (
                    <motion.button
                      key={f.id}
                      type="button"
                      aria-label={`${f.label}, ${f.region}`}
                      initial={reduce ? false : { opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ delay: reduce ? 0 : i * 0.12, duration: 0.3 }}
                      onMouseEnter={() => setActive(f.id)}
                      onMouseLeave={() => setActive((a) => (a === f.id ? null : a))}
                      onFocus={() => setActive(f.id)}
                      onBlur={() => setActive((a) => (a === f.id ? null : a))}
                      onClick={() => setActive((a) => (a === f.id ? null : f.id))}
                      className="absolute z-20 cursor-pointer rounded-md"
                      style={{
                        left: `${f.box.x / 10}%`,
                        top: `${f.box.y / 5}%`,
                        width: `${f.box.w / 10}%`,
                        height: `${f.box.h / 5}%`,
                        border: `2px solid ${f.color}`,
                        background: active === f.id ? `${f.color}33` : "transparent",
                        boxShadow: active === f.id ? `0 0 0 3px ${f.color}55` : "none",
                      }}
                    />
                  ))}
              </AnimatePresence>

              {/* tooltip */}
              <AnimatePresence>
                {showBoxes && activeFinding && tip && (
                  <div
                    key={activeFinding.id}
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
                      <p className="flex items-center gap-2 text-sm font-semibold">
                        <span className="size-2.5 rounded-full" style={{ background: activeFinding.color }} />
                        {activeFinding.label}
                      </p>
                      <p className="eyebrow mt-1">{activeFinding.region}</p>
                      <p className="mt-2 text-xs leading-snug text-ink-2">{activeFinding.note}</p>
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
              <p className="text-xs text-ink-2">
                Synthetic sample image for illustration. Not a clinical tool.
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
                      onClick={() => setAnnotated(false)}
                      aria-pressed={!annotated}
                      className={`rounded-full px-3 py-1.5 transition-colors ${!annotated ? "bg-ink text-paper" : "text-ink-2"}`}
                    >
                      Original
                    </button>
                  </div>
                  <button
                    onClick={() => {
                      setPhase("idle");
                      setActive(null);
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
          <aside aria-label="Detected findings" className="rounded-xl border border-line bg-card">
            <div className="flex items-center justify-between border-b border-line px-4 py-3">
              <h4 className="text-sm font-semibold">Detected findings</h4>
              {phase === "done" && (
                <span className="rounded-full bg-ink px-2 py-0.5 font-mono text-[11px] text-paper">{FINDINGS.length}</span>
              )}
            </div>

            {phase !== "done" ? (
              <p className="p-4 text-sm text-ink-2">
                {phase === "scanning"
                  ? "Scanning the image for conditions…"
                  : "Nothing yet. Analyze the sample X-ray, then hover a highlighted area or a finding below."}
              </p>
            ) : (
              <ul className="divide-y divide-line">
                {FINDINGS.map((f) => (
                  <li key={f.id}>
                    <button
                      type="button"
                      onMouseEnter={() => setActive(f.id)}
                      onMouseLeave={() => setActive((a) => (a === f.id ? null : a))}
                      onFocus={() => setActive(f.id)}
                      onBlur={() => setActive((a) => (a === f.id ? null : a))}
                      className={`flex w-full items-start gap-3 px-4 py-3 text-left transition-colors ${active === f.id ? "bg-paper-2" : "hover:bg-paper-2/60"}`}
                    >
                      <span className="mt-1.5 size-2.5 shrink-0 rounded-full" style={{ background: f.color }} />
                      <span className="min-w-0">
                        <span className="flex items-center gap-2 text-sm font-medium">
                          {f.label}
                          <span
                            className={`rounded-full px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wide ${
                              f.severity === "warning" ? "bg-amber-100 text-amber-800" : "bg-blue-100 text-blue-800"
                            }`}
                          >
                            {f.severity === "warning" ? "Warning" : "Info"}
                          </span>
                        </span>
                        <span className="block text-xs text-ink-2">{f.region}</span>
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </aside>
        </div>
      </motion.div>
    </motion.div>
  );
}
