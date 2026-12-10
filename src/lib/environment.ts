import type { Observation } from './observations';
export interface SourceHealth { id: string; status: 'connected' | 'unavailable'; checkedAt: string; sourceUpdated: string | null; message: string; }
export interface ForestYear { year: number; areaHa: number | null; percent: number | null; }
export interface EnvironmentData { observations: Observation[]; history: ForestYear[]; biodiversity: number | null; health: SourceHealth[]; fetchedAt: string; country: string; window: string; }
export function parseFireCsv(csv: string): Record<string, string>[] {
  const lines = csv.trim().split(/\r?\n/); const headers = lines.shift()?.split(',') ?? [];
  return lines.filter(Boolean).map(line => Object.fromEntries(line.split(',').map((v, i) => [headers[i] ?? '', v.trim()])));
}
export function filterObservations(rows: Observation[], filters: { state?: string; category?: string; from?: string; to?: string; q?: string; provider?: string }): Observation[] {
  return rows.filter(o => (!filters.state || o.state === filters.state) && (!filters.category || o.category === filters.category) && (!filters.from || o.observedAt.slice(0,10) >= filters.from) && (!filters.to || o.observedAt.slice(0,10) <= filters.to) && (!filters.provider || o.provider === filters.provider) && (!filters.q || `${o.id} ${o.country} ${o.state ?? ''} ${o.dataset}`.toLowerCase().includes(filters.q.toLowerCase())));
}
export function downloadCsv(text: string, name: string) {
  const url = URL.createObjectURL(new Blob(['\uFEFF', text], { type: 'text/csv;charset=utf-8' }));
  const anchor = document.createElement('a'); anchor.href = url; anchor.download = name; document.body.appendChild(anchor); anchor.click(); anchor.remove(); setTimeout(() => URL.revokeObjectURL(url), 30_000);
}
