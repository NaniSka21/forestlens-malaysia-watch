/** NDVI = (NIR − Red) / (NIR + Red). Inputs are surface reflectance (0–1) or digital numbers. */
export function ndvi(nir: number, red: number): number | null {
  if (!Number.isFinite(nir) || !Number.isFinite(red)) return null;
  const sum = nir + red;
  if (sum === 0) return null;
  return (nir - red) / sum;
}

export function classifyNdvi(v: number | null): { label: string; tone: "canopy" | "warning" | "fire" | "muted" } {
  if (v === null) return { label: "Undefined", tone: "muted" };
  if (v >= 0.6) return { label: "Dense vegetation", tone: "canopy" };
  if (v >= 0.3) return { label: "Moderate vegetation", tone: "canopy" };
  if (v >= 0.1) return { label: "Sparse vegetation / bare soil", tone: "warning" };
  return { label: "Non-vegetated (water, built, burnt)", tone: "fire" };
}

/** ΔNDVI between two periods. A large negative change is a signal to investigate, never proof of deforestation. */
export function ndviChange(before: number | null, after: number | null): { delta: number | null; signal: "decline" | "stable" | "increase" | "unknown" } {
  if (before === null || after === null) return { delta: null, signal: "unknown" };
  const delta = after - before;
  if (delta <= -0.2) return { delta, signal: "decline" };
  if (delta >= 0.2) return { delta, signal: "increase" };
  return { delta, signal: "stable" };
}
