export type IntegrationMode = "live" | "awaiting_configuration" | "reference" | "portal";

export interface DataSource {
  id: string;
  name: string;
  organisation: string;
  coverage: string;
  attribution: string;
  freshness: string;
  purpose: string;
  url: string;
  mode: IntegrationMode;
  /** Secret name required before this source can be connected. */
  requiresSecret?: string;
  notes: string;
  category: "Malaysia" | "Global monitoring" | "Imagery" | "Statistics" | "Biodiversity" | "National";
}

export const SOURCES: DataSource[] = [
  // Live, keyless integrations
  { id: "firms", name: "NASA FIRMS — VIIRS NOAA-20 active fire", organisation: "NASA LANCE / FIRMS", coverage: "Global", attribution: "All countries (attributed by ForestLens using Natural Earth boundaries)", freshness: "Near-real-time (24 h / 7 d files)", purpose: "Fire hotspots", url: "https://firms.modaps.eosdis.nasa.gov/active_fire/", mode: "live", notes: "A satellite thermal hotspot is not automatically a confirmed forest fire, and not every forest disturbance is fire-related. 375 m resolution.", category: "Global monitoring" },
  { id: "worldbank", name: "World Bank WDI — Forest area (AG.LND.FRST)", organisation: "World Bank, sourced from FAO FRA", coverage: "Global", attribution: "Per country (ISO3)", freshness: "Annual", purpose: "Historical forest-area trends", url: "https://data.worldbank.org/indicator/AG.LND.FRST.ZS", mode: "live", notes: "Redistributes FAO Global Forest Resources Assessment country figures. Reference statistics, not alerts.", category: "Statistics" },
  { id: "gbif", name: "GBIF occurrence API", organisation: "Global Biodiversity Information Facility", coverage: "Global", attribution: "Record country code and coordinates", freshness: "Dataset-dependent", purpose: "Biodiversity observations", url: "https://www.gbif.org/developer/occurrence", mode: "live", notes: "Occurrence records do not represent a complete inventory of all species in a forest.", category: "Biodiversity" },
  { id: "s2cloudless", name: "Sentinel-2 cloudless annual mosaics", organisation: "EOX IT Services · Copernicus Sentinel data", coverage: "Global land", attribution: "Imagery layer", freshness: "Annual mosaics 2016–2025", purpose: "Before/after visual comparison", url: "https://s2maps.eu", mode: "live", notes: "RGB visual mosaics. They do not carry spectral bands, so NDVI cannot be computed from them. 2018+ licensed CC BY-NC-SA 4.0.", category: "Imagery" },
  { id: "gibs", name: "NASA GIBS — MODIS NDVI 8-day & VIIRS true colour", organisation: "NASA Earthdata GIBS", coverage: "Global", attribution: "Imagery layer", freshness: "Daily (true colour) / 8-day (NDVI)", purpose: "Vegetation index & daily imagery", url: "https://earthdata.nasa.gov/gibs", mode: "live", notes: "MODIS NDVI at ~250 m–1 km is suited to regional context, not parcel-level detection.", category: "Imagery" },
  // Awaiting configuration
  { id: "gfw", name: "Global Forest Watch Data API (Integrated alerts, RADD, GLAD-L, GLAD-S2, DIST-ALERT, tree-cover loss)", organisation: "World Resources Institute", coverage: "Global / tropical belt", attribution: "ISO3 area-of-interest queries", freshness: "Daily–weekly alerts, annual loss", purpose: "Forest disturbance & tree-cover loss", url: "https://data-api.globalforestwatch.org/", mode: "awaiting_configuration", requiresSecret: "GFW_API_KEY", notes: "Highest-priority integration. Needs a GFW Data API key. Alert observation dates and publication delays must be checked per dataset.", category: "Global monitoring" },
  { id: "copernicus", name: "Copernicus Data Space — Sentinel-2 L2A bands", organisation: "European Union / ESA", coverage: "Global land", attribution: "Tile / scene", freshness: "Per acquisition (≈5-day revisit)", purpose: "Spectral NDVI analysis at 10 m", url: "https://dataspace.copernicus.eu/", mode: "awaiting_configuration", requiresSecret: "COPERNICUS_CLIENT_ID", notes: "Needed for true 10 m band-level NDVI. Requires an OAuth client from Copernicus Data Space.", category: "Imagery" },
  { id: "protectedplanet", name: "Protected Planet API v4 (WDPA)", organisation: "UNEP-WCMC & IUCN", coverage: "Global", attribution: "Country & protected-area records", freshness: "Monthly releases", purpose: "Protected-area overlap", url: "https://api.protectedplanet.net/documentation", mode: "awaiting_configuration", requiresSecret: "PROTECTED_PLANET_TOKEN", notes: "Requires an API token. API access is not available for commercial use — check terms before use.", category: "Global monitoring" },
  // Reference statistics
  { id: "fao", name: "FAO Global Forest Resources Assessment 2025", organisation: "United Nations FAO", coverage: "194 countries and areas", attribution: "Per country", freshness: "Periodic", purpose: "Official forest statistics", url: "https://www.fao.org/forest-resources-assessment/en/", mode: "reference", notes: "Long-term reference data, not a real-time alert feed. Store each country separately.", category: "Statistics" },
  { id: "jrc", name: "JRC Tropical Moist Forest", organisation: "European Commission JRC", coverage: "Qualifying tropical countries", attribution: "Per country", freshness: "Annual time series 1990–2025", purpose: "Degradation, deforestation, regrowth", url: "https://forobs.jrc.ec.europa.eu/TMF", mode: "reference", notes: "Country factsheets use TMF v2023; time series and factsheets do not share identical update status.", category: "Statistics" },
  { id: "inpe", name: "INPE PRODES / DETER / DEGRAD / DETEX", organisation: "INPE, Brazil", coverage: "Brazil", attribution: "Brazilian biomes", freshness: "Annual (PRODES) · daily (DETER)", purpose: "National deforestation monitoring", url: "https://terrabrasilis.dpi.inpe.br/", mode: "portal", notes: "National perspective to compare with independent satellite detections.", category: "National" },
  { id: "forestix", name: "Forestix — Ministry of Forestry Indonesia", organisation: "Government of Indonesia", coverage: "Indonesia", attribution: "National", freshness: "Annual", purpose: "Forest cover, net deforestation, rehabilitation", url: "https://forestix.kehutanan.go.id/", mode: "portal", notes: "National statistics, not live alerts.", category: "National" },
  // Malaysia
  { id: "dosm", name: "DOSM — Compendium of Environment Statistics", organisation: "Department of Statistics Malaysia", coverage: "Malaysia", attribution: "National", freshness: "Periodic", purpose: "Forest area and environment statistics", url: "https://www.dosm.gov.my/", mode: "reference", notes: "Source of the 2022 forested-area figure.", category: "Malaysia" },
  { id: "opendosm", name: "OpenDOSM — Permanent Forest Reserve by state", organisation: "DOSM / data.gov.my", coverage: "Malaysia, state-level", attribution: "Per state", freshness: "Annual", purpose: "State-level forest reserve area", url: "https://open.dosm.gov.my/data-catalogue", mode: "portal", notes: "Permanent Forest Reserve area as of 2024 with state breakdowns. Planned import for state mapping.", category: "Malaysia" },
  { id: "datagovmy", name: "Malaysia Open Data Catalogue", organisation: "Government of Malaysia", coverage: "Malaysia", attribution: "Dataset-dependent", freshness: "Dataset-dependent", purpose: "Open government datasets", url: "https://data.gov.my/", mode: "portal", notes: "", category: "Malaysia" },
  { id: "jpsm", name: "Forestry Department Peninsular Malaysia", organisation: "JPSM", coverage: "Peninsular Malaysia", attribution: "Peninsular states", freshness: "System-dependent", purpose: "Forest reserves, geospatial information", url: "https://www.forestry.gov.my/", mode: "portal", notes: "Does not automatically cover Sabah and Sarawak.", category: "Malaysia" },
  { id: "egp", name: "e-Geospatial Perhutanan (eGP)", organisation: "JPSM", coverage: "Peninsular Malaysia", attribution: "Peninsular states", freshness: "System-dependent", purpose: "Integrated forestry GIS (500+ spatial datasets)", url: "https://egp.forestry.gov.my/", mode: "portal", notes: "Planning, managing and monitoring forest resources in Peninsular Malaysia.", category: "Malaysia" },
  { id: "mybis", name: "Malaysia Biodiversity Information System (MyBIS)", organisation: "NRES / FRIM", coverage: "Malaysia", attribution: "National", freshness: "Dataset-dependent", purpose: "Species, protected areas, biodiversity", url: "https://www.mybis.gov.my/", mode: "portal", notes: "521 protected-area records listed at time of retrieval.", category: "Malaysia" },
  { id: "geofusion", name: "Sabah GeoHub / GeoFusion", organisation: "Government of Sabah", coverage: "Sabah", attribution: "Sabah districts", freshness: "System-dependent", purpose: "Geospatial datasets, environmental monitoring, fire spots", url: "https://geofusion.digitalsabah.gov.my/", mode: "portal", notes: "Includes environmental monitoring and fire-spot tracking.", category: "Malaysia" },
];

export const SOURCE_BY_ID: Record<string, DataSource> = Object.fromEntries(SOURCES.map((s) => [s.id, s]));

export const MODE_LABEL: Record<IntegrationMode, string> = {
  live: "Live",
  awaiting_configuration: "Awaiting configuration",
  reference: "Reference statistics",
  portal: "External portal",
};

/** Master international data classification from the research brief. */
export const MASTER_CLASSIFICATION = [
  { dataset: "GFW DIST-ALERT", attribution: "All countries", freshness: "Weekly", purpose: "Vegetation disturbance", resolution: "30 m", sourceId: "gfw" },
  { dataset: "GFW Integrated Alerts", attribution: "Tropical countries (30°N–30°S)", freshness: "Daily", purpose: "Forest disturbance", resolution: "10 m", sourceId: "gfw" },
  { dataset: "GFW RADD", attribution: "Humid tropical forest countries", freshness: "Weekly", purpose: "Forest disturbance", resolution: "10 m", sourceId: "gfw" },
  { dataset: "GLAD-L", attribution: "Tropical belt", freshness: "Daily imagery updates", purpose: "Forest disturbance", resolution: "30 m", sourceId: "gfw" },
  { dataset: "GLAD-S2", attribution: "Amazon basin", freshness: "Daily", purpose: "Forest disturbance", resolution: "10 m", sourceId: "gfw" },
  { dataset: "Drivers of deforestation alerts", attribution: "Amazon, Congo Basin, insular SE Asia", freshness: "Monthly (2026)", purpose: "Driver attribution", resolution: "10 m", sourceId: "gfw" },
  { dataset: "Tree-cover loss", attribution: "Global", freshness: "Annual", purpose: "Historical loss", resolution: "30 m", sourceId: "gfw" },
  { dataset: "NASA FIRMS", attribution: "All countries", freshness: "Near-real-time", purpose: "Fire hotspots", resolution: "375 m – 1 km", sourceId: "firms" },
  { dataset: "Sentinel-2", attribution: "All countries", freshness: "Per acquisition", purpose: "Vegetation analysis", resolution: "10 / 20 / 60 m", sourceId: "copernicus" },
  { dataset: "FAO FRA 2025", attribution: "194 countries and areas", freshness: "Periodic", purpose: "Official forest statistics", resolution: "National", sourceId: "fao" },
  { dataset: "JRC TMF", attribution: "Qualifying tropical countries", freshness: "Annual time series", purpose: "Degradation & regrowth", resolution: "30 m", sourceId: "jrc" },
  { dataset: "Protected Planet", attribution: "Global", freshness: "Dataset-dependent", purpose: "Protected-area boundaries", resolution: "Vector", sourceId: "protectedplanet" },
  { dataset: "GBIF", attribution: "Global", freshness: "Dataset-dependent", purpose: "Biodiversity observations", resolution: "Point records", sourceId: "gbif" },
];

/** Verified Malaysian baseline figures supplied in the research brief. Different definitions — never combine. */
export const MALAYSIA_BASELINE = [
  { id: "dosm-2022", value: "17.97M", unit: "hectares", label: "Forested area, 2022", exact: "17,967,520 ha", source: "DOSM Compendium of Environment Statistics 2025", sourceId: "dosm", year: "2022" },
  { id: "fao-2025-share", value: "57%", unit: "of land area", label: "Forest area", exact: "FAO FRA 2025 assessment", source: "FAO Global Forest Resources Assessment 2025", sourceId: "fao", year: "2025" },
  { id: "fao-2025-protected", value: "30%", unit: "of forest area", label: "Within protected areas", exact: "FAO FRA 2025 assessment", source: "FAO Global Forest Resources Assessment 2025", sourceId: "fao", year: "2025" },
  { id: "mybis-pa", value: "521", unit: "records", label: "Protected-area records", exact: "Listed in MyBIS at time of retrieval", source: "MyBIS", sourceId: "mybis", year: "Retrieval" },
] as const;

export const INDONESIA_BASELINE = [
  { label: "Forest cover, 2024", value: "95.53M ha", source: "Forestix — Ministry of Forestry" },
  { label: "Net deforestation, 2024", value: "175,437.70 ha", source: "Forestix — Ministry of Forestry" },
];
