import { useEffect, useRef, useState } from 'react';
import type { Map as LeafletMap } from 'leaflet';
import { Maximize2, Layers, Satellite, MapPin } from 'lucide-react';
import { COUNTRY_BY_ISO3 } from '@/lib/countries';
import type { Observation } from '@/lib/observations';
import malaysiaStates from '@/data/malaysia-states.json';
import { Badge } from './primitives';
export function ForestMap({ country = 'MYS', observations = [], height = 370, satelliteYear, onSelect }: { country?: string; observations?: Observation[]; height?: number; satelliteYear?: string; onSelect?: (o: Observation) => void }) {
  const element = useRef<HTMLDivElement>(null); const mapRef = useRef<LeafletMap | null>(null); const [satellite, setSatellite] = useState(Boolean(satelliteYear)); const [layers, setLayers] = useState(true); const [failed, setFailed] = useState(false); const [ready, setReady] = useState(false);
  useEffect(() => {
    let gone = false;
    async function setup() {
      const L = await import('leaflet'); if (gone || !element.current) return;
      const map = L.map(element.current, { crs: satellite ? L.CRS.EPSG4326 : L.CRS.EPSG3857, zoomControl: true, scrollWheelZoom: true, wheelPxPerZoomLevel: 120, zoomSnap: 0.25, attributionControl: true }); mapRef.current = map;
      const bbox = COUNTRY_BY_ISO3[country]?.bbox;
      if (bbox) map.fitBounds([[bbox[1], bbox[0]], [bbox[3],bbox[2]]], { padding: [18,18] }); else map.setView([12, 25], 2);
      // EOX tms endpoint is Web Mercator; WMTS WGS84 tiles are not interchangeable.
      const tile = satellite ? L.tileLayer(`https://tiles.maps.eox.at/wmts/1.0.0/s2cloudless-${satelliteYear ?? '2025'}/default/WGS84/{z}/{y}/{x}.jpg`, { maxZoom: 16, attribution: '© EOX · Copernicus Sentinel-2 · CC BY-NC-SA' }) : L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', { attribution: '© OpenStreetMap © CARTO', maxZoom: 19 });
      tile.on('tileerror', () => { if (!gone) setFailed(true); }); tile.addTo(map);
      const style = getComputedStyle(element.current); const primary = style.getPropertyValue('--primary').trim(); const fire = style.getPropertyValue('--fire').trim();
      if (country === 'MYS') for (const state of malaysiaStates) L.polygon(state.polys.map(p => p.map(r => r.map(pt => [pt[1] ?? 0, pt[0] ?? 0] as [number, number]))), { color: primary, weight: 1, fillOpacity: 0.045, opacity: 0.55 }).bindTooltip(state.name).addTo(map);
      if (layers) observations.slice(0,2000).forEach(o => {
        const circle = L.circleMarker([o.latitude, o.longitude], { color: fire, fillColor: fire, radius: 4, fillOpacity: 0.8, weight: 1 });
        const content = document.createElement('div'); content.textContent = `${o.state ?? o.country} · ${o.observedAt.slice(0,10)} · Unverified thermal hotspot`;
        circle.bindTooltip(content); circle.on('click', () => onSelect?.(o)); circle.addTo(map);
      });
      setReady(true); const observer = new ResizeObserver(() => map.invalidateSize()); observer.observe(element.current); map.on("unload", () => observer.disconnect());
    }
    setReady(false); setFailed(false); void setup();
    return () => { gone = true; mapRef.current?.remove(); mapRef.current = null; };
  }, [country, observations, satellite, satelliteYear, layers, onSelect]);
  return <div className="map-wrap" style={{ height }}><div ref={element} className="map-surface" role="region" aria-label="Interactive forest observation map" data-ready={ready}/><div className="map-badge"><Badge tone="primary"><span className="status-dot"/>{country === 'GLOBAL' ? 'GLOBAL COVERAGE' : `${country} · OBSERVATION VIEW`}</Badge></div><div className="map-tools"><button aria-label="Toggle satellite imagery" title="Toggle satellite imagery" className={satellite ? 'active' : ''} onClick={() => setSatellite(!satellite)}><Satellite size={17}/></button><button aria-label="Toggle fire detections" title="Toggle fire detections" className={layers ? 'active' : ''} onClick={() => setLayers(!layers)}><Layers size={17}/></button><button aria-label="Expand map" title="Expand map" onClick={() => { const parent = element.current?.parentElement; if (document.fullscreenElement) void document.exitFullscreen(); else void parent?.requestFullscreen(); }}><Maximize2 size={17}/></button></div><div className="map-legend"><span><i className="legend-dot canopy"/>State boundaries</span><span><i className="legend-dot fire"/>Fire observations</span></div>{failed && <div className="map-error"><MapPin size={14}/>Some map tiles are unavailable. Boundaries and observations remain visible.</div>}</div>;
}
