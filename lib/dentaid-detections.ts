// Real output of the DentAId YOLOv8 model (best.pt from the final-year project)
// on one OPG from the project's test set, at a 50% confidence threshold.
// Boxes are normalised [x1, y1, x2, y2] in image space (image is 1023 x 547).

export const OPG_SRC = "/work/opg-sample.webp";
export const OPG_SIZE = { w: 1023, h: 547 };

export type ClassKey =
  | "bridge"
  | "caries"
  | "crown"
  | "filling"
  | "impacted teeth"
  | "implant"
  | "infection"
  | "missing teeth"
  | "rootcanal";

export const CLASS_INFO: Record<ClassKey, { label: string; color: string; severity: "warning" | "info"; note: string }> = {
  bridge: {
    label: "Bridge",
    color: "#60a5fa",
    severity: "info",
    note: "Fixed bridge replacing missing teeth. Check the margins and hygiene around the supporting teeth.",
  },
  caries: {
    label: "Caries",
    color: "#fb7185",
    severity: "warning",
    note: "Possible decay. Consider a restoration before it progresses.",
  },
  crown: {
    label: "Crown",
    color: "#a78bfa",
    severity: "info",
    note: "Crowned tooth. Routine monitoring of the margins.",
  },
  filling: {
    label: "Filling",
    color: "#34d399",
    severity: "info",
    note: "Existing restoration. Routine monitoring.",
  },
  "impacted teeth": {
    label: "Impacted tooth",
    color: "#c084fc",
    severity: "warning",
    note: "Tooth that has not erupted properly. Refer to an oral surgeon for evaluation.",
  },
  implant: {
    label: "Implant",
    color: "#38bdf8",
    severity: "info",
    note: "Existing implant. Check bone integration at follow-up.",
  },
  infection: {
    label: "Infection",
    color: "#fbbf24",
    severity: "warning",
    note: "Dark area at the root tip. Possible infection, further assessment advised.",
  },
  "missing teeth": {
    label: "Missing tooth",
    color: "#94a3b8",
    severity: "info",
    note: "Gap in the arch. Consider replacement options such as an implant or bridge.",
  },
  rootcanal: {
    label: "Root canal",
    color: "#22d3ee",
    severity: "info",
    note: "Root canal treated tooth. Monitor for healing at follow-up.",
  },
};

export type Detection = { id: number; cls: ClassKey; conf: number; box: [number, number, number, number] };

export const DETECTIONS: Detection[] = [
  { id: 1, cls: "bridge", conf: 0.95, box: [0.248, 0.534, 0.413, 0.608] },
  { id: 2, cls: "missing teeth", conf: 0.94, box: [0.209, 0.467, 0.249, 0.594] },
  { id: 3, cls: "impacted teeth", conf: 0.94, box: [0.749, 0.624, 0.831, 0.764] },
  { id: 4, cls: "rootcanal", conf: 0.93, box: [0.265, 0.455, 0.288, 0.551] },
  { id: 5, cls: "crown", conf: 0.93, box: [0.309, 0.646, 0.364, 0.713] },
  { id: 6, cls: "rootcanal", conf: 0.92, box: [0.303, 0.706, 0.348, 0.808] },
  { id: 7, cls: "caries", conf: 0.91, box: [0.7, 0.647, 0.729, 0.712] },
  { id: 8, cls: "rootcanal", conf: 0.91, box: [0.373, 0.448, 0.393, 0.547] },
  { id: 9, cls: "missing teeth", conf: 0.88, box: [0.752, 0.467, 0.794, 0.593] },
  { id: 10, cls: "rootcanal", conf: 0.84, box: [0.663, 0.698, 0.708, 0.778] },
  { id: 11, cls: "rootcanal", conf: 0.8, box: [0.347, 0.476, 0.358, 0.542] },
  { id: 12, cls: "crown", conf: 0.67, box: [0.638, 0.636, 0.699, 0.707] },
  { id: 13, cls: "infection", conf: 0.54, box: [0.318, 0.767, 0.348, 0.821] },
];

/** Plain-language jaw region from a normalised box. In an OPG the image's left is the patient's right. */
export function regionOf(box: Detection["box"]): string {
  const cx = (box[0] + box[2]) / 2;
  const cy = (box[1] + box[3]) / 2;
  const arch = cy < 0.6 ? "upper" : "lower";
  const off = Math.abs(cx - 0.5);
  if (off < 0.12) return `${arch} anterior region`;
  const side = cx < 0.5 ? "right" : "left";
  return `${arch} ${side} ${off > 0.25 ? "molar" : "premolar"} area`;
}
