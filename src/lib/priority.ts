/**
 * ForestLens Conservation Priority Score (CPS) — transparent, documented methodology.
 * Each component is scored 0–100. Components without evidence are excluded and the
 * weights of the remaining components are renormalised; completeness is reported.
 */
export type ProtectedOverlap = "inside" | "adjacent" | "outside" | "unknown";

export interface PriorityInputs {
  /** Affected area in hectares, when an alert or report supplies it. */
  affectedAreaHa: number | null;
  /** Satellite fire detections within the analysis radius. */
  fireDetections: number;
  /** GBIF records of IUCN Critically Endangered / Endangered / Vulnerable taxa in the area. */
  threatened: { cr: number; en: number; vu: number } | null;
  tropicalForestCountry: boolean;
  protectedOverlap: ProtectedOverlap;
  /** Independent evidence lines present (e.g. fire, imagery, biodiversity, community verified, alerts). */
  evidenceLines: number;
  evidenceLinesPossible: number;
  /** Distinct observation dates within the analysis window. */
  distinctObservationDays: number;
  windowDays: number;
}

export const WEIGHTS = {
  magnitude: 0.25,
  sensitivity: 0.25,
  protectedOverlap: 0.2,
  evidenceQuality: 0.15,
  persistence: 0.15,
} as const;

export type ComponentKey = keyof typeof WEIGHTS;

export interface ComponentScore {
  key: ComponentKey;
  label: string;
  score: number | null;
  weight: number;
  rationale: string;
}

const clamp = (v: number) => Math.max(0, Math.min(100, v));

export function magnitudeScore(areaHa: number | null, fires: number): { score: number | null; rationale: string } {
  if (areaHa !== null && areaHa > 0) {
    return { score: Math.round(clamp((Math.log10(1 + areaHa) / Math.log10(101)) * 100)), rationale: `${areaHa} ha affected (log scale, ≥100 ha = 100).` };
  }
  if (fires > 0) {
    return { score: Math.round(clamp(fires * 10)), rationale: `${fires} fire detection(s) in radius used as a proxy (10 pts each, max 100).` };
  }
  return { score: null, rationale: "No area estimate or detections available." };
}

export function sensitivityScore(threatened: PriorityInputs["threatened"], tropical: boolean): { score: number | null; rationale: string } {
  if (!threatened) return { score: null, rationale: "Biodiversity context unavailable." };
  const weighted = threatened.cr * 3 + threatened.en * 2 + threatened.vu;
  const base = weighted > 0 ? 30 * Math.log10(1 + weighted) : 0;
  const score = Math.round(clamp(base + (tropical ? 20 : 0)));
  return { score, rationale: `Threatened-taxa records (CR×3 + EN×2 + VU) = ${weighted}${tropical ? ", +20 tropical forest country" : ""}.` };
}

export function protectedScore(o: ProtectedOverlap): { score: number | null; rationale: string } {
  switch (o) {
    case "inside": return { score: 100, rationale: "Inside a protected area." };
    case "adjacent": return { score: 60, rationale: "Within the buffer of a protected area." };
    case "outside": return { score: 0, rationale: "Outside known protected areas." };
    default: return { score: null, rationale: "Protected-area boundaries not connected — overlap unknown." };
  }
}

export function evidenceScore(lines: number, possible: number): { score: number | null; rationale: string } {
  if (possible <= 0) return { score: null, rationale: "No evidence lines defined." };
  return { score: Math.round(clamp((lines / possible) * 100)), rationale: `${lines} of ${possible} independent evidence lines present.` };
}

export function persistenceScore(days: number, windowDays: number): { score: number | null; rationale: string } {
  if (windowDays <= 0) return { score: null, rationale: "No observation window." };
  return { score: Math.round(clamp((days / windowDays) * 100)), rationale: `Observed on ${days} of ${windowDays} days in the window.` };
}

export interface PriorityResult {
  total: number | null;
  band: "High" | "Medium" | "Low" | "Insufficient evidence";
  completeness: number; // share of weight that had evidence, 0–1
  components: ComponentScore[];
}

export function computePriority(i: PriorityInputs): PriorityResult {
  const parts: [ComponentKey, string, { score: number | null; rationale: string }][] = [
    ["magnitude", "Magnitude of observed change", magnitudeScore(i.affectedAreaHa, i.fireDetections)],
    ["sensitivity", "Ecological sensitivity", sensitivityScore(i.threatened, i.tropicalForestCountry)],
    ["protectedOverlap", "Protected-area overlap", protectedScore(i.protectedOverlap)],
    ["evidenceQuality", "Evidence quality", evidenceScore(i.evidenceLines, i.evidenceLinesPossible)],
    ["persistence", "Persistence across observations", persistenceScore(i.distinctObservationDays, i.windowDays)],
  ];
  const components: ComponentScore[] = parts.map(([key, label, r]) => ({ key, label, score: r.score, weight: WEIGHTS[key], rationale: r.rationale }));
  const available = components.filter((c) => c.score !== null);
  const weightSum = available.reduce((a, c) => a + c.weight, 0);
  if (weightSum < 0.5) return { total: null, band: "Insufficient evidence", completeness: weightSum, components };
  const total = Math.round(available.reduce((a, c) => a + (c.score ?? 0) * c.weight, 0) / weightSum);
  const band = total >= 70 ? "High" : total >= 40 ? "Medium" : "Low";
  return { total, band, completeness: weightSum, components };
}
