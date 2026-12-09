export type ObservationCategory =
  | "tree_cover_loss"
  | "forest_disturbance"
  | "potential_deforestation"
  | "forest_degradation"
  | "active_fire"
  | "forest_regrowth"
  | "restoration";

export const CATEGORY_LABEL: Record<ObservationCategory, string> = {
  tree_cover_loss: "Tree-cover loss",
  forest_disturbance: "Forest disturbance",
  potential_deforestation: "Potential deforestation",
  forest_degradation: "Forest degradation",
  active_fire: "Active fire observation",
  forest_regrowth: "Forest regrowth",
  restoration: "Restoration observation",
};

export type VerificationStatus = "unverified" | "under_review" | "verified" | "rejected";

export interface Observation {
  id: string;
  country: string;
  iso3: string;
  state: string | null;
  district: string | null;
  latitude: number;
  longitude: number;
  observedAt: string; // ISO date-time of the source observation
  publishedAt: string | null; // when the source published it, where known
  dataset: string;
  provider: string;
  category: ObservationCategory;
  sourceUrl: string;
  confidence: string | null;
  verification: VerificationStatus;
  details: Record<string, string | number>;
}

/** Community report categories map onto the shared observation categories. */
export const REPORT_CATEGORY_TO_OBS: Record<string, ObservationCategory | null> = {
  tree_cover_loss: "tree_cover_loss",
  forest_disturbance: "forest_disturbance",
  potential_deforestation: "potential_deforestation",
  forest_degradation: "forest_degradation",
  fire: "active_fire",
  regrowth: "forest_regrowth",
  restoration: "restoration",
  wildlife: null,
  other: null,
};

export const REPORT_CATEGORY_LABEL: Record<string, string> = {
  tree_cover_loss: "Tree-cover loss",
  forest_disturbance: "Forest disturbance",
  potential_deforestation: "Potential deforestation",
  forest_degradation: "Forest degradation",
  fire: "Fire or smoke",
  regrowth: "Forest regrowth",
  restoration: "Restoration activity",
  wildlife: "Wildlife sighting",
  other: "Other",
};

export function haversineKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371;
  const toRad = (d: number) => (d * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(a));
}

function csvCell(v: unknown): string {
  const s = v === null || v === undefined ? "" : String(v);
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

export function observationsToCsv(rows: Observation[]): string {
  const header = ["id", "country", "iso3", "state", "district", "latitude", "longitude", "observed_at", "published_at", "dataset", "provider", "category", "confidence", "verification", "source_url"];
  const lines = rows.map((o) =>
    [o.id, o.country, o.iso3, o.state, o.district, o.latitude, o.longitude, o.observedAt, o.publishedAt, o.dataset, o.provider, o.category, o.confidence, o.verification, o.sourceUrl].map(csvCell).join(","),
  );
  return [header.join(","), ...lines].join("\n");
}
