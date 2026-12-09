/** Geometry helpers shared by server attribution and tests. Polygons are [rings][points][lon,lat]. */
export type Ring = number[][];
export type Polygon = Ring[];

export interface Region {
  name: string;
  polys: Polygon[];
  bbox?: [number, number, number, number];
}

export function ringContains(ring: Ring, lon: number, lat: number): boolean {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const pi = ring[i];
    const pj = ring[j];
    if (!pi || !pj) continue;
    const xi = pi[0] ?? 0, yi = pi[1] ?? 0, xj = pj[0] ?? 0, yj = pj[1] ?? 0;
    const intersect = yi > lat !== yj > lat && lon < ((xj - xi) * (lat - yi)) / (yj - yi || 1e-12) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

export function polygonContains(poly: Polygon, lon: number, lat: number): boolean {
  const [outer, ...holes] = poly;
  if (!outer || !ringContains(outer, lon, lat)) return false;
  return !holes.some((h) => ringContains(h, lon, lat));
}

export function computeBbox(polys: Polygon[]): [number, number, number, number] {
  let w = 180, s = 90, e = -180, n = -90;
  for (const p of polys) {
    const outer = p[0];
    if (!outer) continue;
    for (const pt of outer) {
      const x = pt[0] ?? 0, y = pt[1] ?? 0;
      if (x < w) w = x;
      if (x > e) e = x;
      if (y < s) s = y;
      if (y > n) n = y;
    }
  }
  return [w, s, e, n];
}

export function withBboxes<T extends Region>(regions: T[]): (T & { bbox: [number, number, number, number] })[] {
  return regions.map((r) => ({ ...r, bbox: r.bbox ?? computeBbox(r.polys) }));
}

export function findRegion<T extends Region & { bbox: [number, number, number, number] }>(regions: T[], lon: number, lat: number): T | null {
  for (const r of regions) {
    const [w, s, e, n] = r.bbox;
    if (lon < w || lon > e || lat < s || lat > n) continue;
    if (r.polys.some((p) => polygonContains(p, lon, lat))) return r;
  }
  return null;
}
