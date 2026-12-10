import { COUNTRY_BY_ISO3, COUNTRIES } from './countries';
import { parseFireCsv, type EnvironmentData, type SourceHealth, type ForestYear } from './environment';
import { findRegion, withBboxes, type Polygon } from './geo';
import malaysiaStates from '../data/malaysia-states.json';
import type { Observation } from './observations';
const states = withBboxes(malaysiaStates);
async function request(url: string) {
  const r = await fetch(url, { signal: AbortSignal.timeout(18_000) }); if (!r.ok) throw new Error(`Provider returned ${r.status}`); return r;
}
export async function loadEnvironment(iso: string, period: string): Promise<EnvironmentData> {
  const country = COUNTRY_BY_ISO3[iso] ?? COUNTRY_BY_ISO3['MYS']!;
  const global = iso === 'GLOBAL'; const window = period === '24h' || global ? '24h' : '7d'; const checkedAt = new Date().toISOString();
  const health: SourceHealth[] = [];
  const fireUrl = window === '24h' ? 'https://firms.modaps.eosdis.nasa.gov/data/active_fire/noaa-20-viirs-c2/csv/J1_VIIRS_C2_Global_24h.csv' : `https://firms.modaps.eosdis.nasa.gov/data/active_fire/noaa-20-viirs-c2/csv/J1_VIIRS_C2_${country.firmsRegion}_7d.csv`;
  const firesTask = (async () => {
    try {
      const [response, boundaryResponse] = await Promise.all([request(fireUrl), request('https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_110m_admin_0_countries.geojson')]);
      const raw = parseFireCsv(await response.text());
      const boundaries = await boundaryResponse.json() as { features: { properties: { ADM0_A3: string; NAME: string }; geometry: { type: string; coordinates: number[][][] | number[][][][] } }[] };
      const regions = withBboxes(boundaries.features.map(f => ({ name: f.properties.NAME, iso3: f.properties.ADM0_A3, polys: (f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.coordinates) as Polygon[] })));
      const rows: Observation[] = [];
      for (const r of raw) {
        const lat = Number(r['latitude']), lon = Number(r['longitude']); if (!Number.isFinite(lat) || !Number.isFinite(lon)) continue;
        if (!global && (lon < country.bbox[0] || lon > country.bbox[2] || lat < country.bbox[1] || lat > country.bbox[3])) continue;
        const state = findRegion(states, lon, lat); const region = state ? { iso3: 'MYS', name: 'Malaysia' } : findRegion(regions, lon, lat);
        if (!region || (!global && region.iso3 !== country.iso3)) continue;
        const date = r['acq_date'] ?? ''; const time = (r['acq_time'] ?? '0000').padStart(4, '0');
        if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) continue;
        rows.push({ id: `VIIRS-${date}-${time}-${lat}-${lon}`, country: COUNTRY_BY_ISO3[region.iso3]?.name ?? region.name, iso3: region.iso3, state: state?.name ?? null, district: null, latitude: lat, longitude: lon, observedAt: `${date}T${time.slice(0,2)}:${time.slice(2)}:00Z`, publishedAt: null, dataset: 'VIIRS NOAA-20 C2', provider: 'NASA FIRMS', category: 'active_fire', sourceUrl: fireUrl, confidence: r['confidence'] ?? null, verification: 'unverified', details: { brightness: r['bright_ti4'] ?? '', frp: r['frp'] ?? '', resolution: '375 m' } });
      }
      rows.sort((a,b) => b.observedAt.localeCompare(a.observedAt));
      health.push({ id: 'firms', status: 'connected', checkedAt, sourceUpdated: response.headers.get('last-modified'), message: `${rows.length.toLocaleString()} attributed detections · ${window}; Natural Earth approximate country boundaries` });
      return rows.slice(0, 5000);
    } catch { health.push({ id: 'firms', status: 'unavailable', checkedAt, sourceUpdated: null, message: 'Fire feed or attribution boundaries could not be reached. No detections are inferred.' }); return []; }
  })();
  const historyTask = (async (): Promise<ForestYear[]> => {
    try {
      const code = global ? 'WLD' : country.iso3;
      const results = await Promise.all(['AG.LND.FRST.K2','AG.LND.FRST.ZS'].map(async indicator => {
        const response = await request(`https://api.worldbank.org/v2/country/${code}/indicator/${indicator}?format=json&per_page=40`);
        return await response.json() as [{ lastupdated?: string }, { date: string; value: number | null }[]];
      }));
      const [area, share] = results; if (!area?.[1] || !share?.[1]) throw new Error('No data');
      health.push({ id: 'worldbank', status: 'connected', checkedAt, sourceUpdated: area[0].lastupdated ?? null, message: 'Annual reference statistics · World Bank WDI / FAO. Not forest-loss alerts.' });
      return area[1].map(r => ({ year: Number(r.date), areaHa: r.value === null ? null : r.value * 100, percent: share[1].find(s => s.date === r.date)?.value ?? null })).filter(r => r.areaHa !== null).sort((a,b) => a.year - b.year);
    } catch { health.push({ id: 'worldbank', status: 'unavailable', checkedAt, sourceUpdated: null, message: 'Forest-area history unavailable from the provider.' }); return []; }
  })();
  const bioTask = (async () => {
    try {
      const response = await request(`https://api.gbif.org/v1/occurrence/search?${global ? '' : `country=${country.iso2}&`}hasCoordinate=true&limit=0`); const result = await response.json() as { count?: number };
      if (typeof result.count !== 'number') throw new Error('No count');
      health.push({ id: 'gbif', status: 'connected', checkedAt, sourceUpdated: null, message: 'Georeferenced occurrence records, not a complete species inventory.' }); return result.count;
    } catch { health.push({ id: 'gbif', status: 'unavailable', checkedAt, sourceUpdated: null, message: 'Biodiversity record count unavailable.' }); return null; }
  })();
  const [observations, history, biodiversity] = await Promise.all([firesTask, historyTask, bioTask]);
  return { observations, history, biodiversity, health, fetchedAt: checkedAt, country: global ? 'GLOBAL' : country.iso3, window };
}
