export type Priority = "Primary" | "Secondary" | "Expansion" | "Candidate";

export interface CountryInfo {
  name: string;
  iso3: string;
  iso2: string;
  region: string;
  priority: Priority;
  /** Research resources named in the ForestLens research brief. */
  resources: string[];
  focus: string;
  /** Bounding box [west, south, east, north] used to frame maps. */
  bbox: [number, number, number, number];
  /** FIRMS regional file and window used for 7-day / 48-hour views. */
  firmsRegion: string;
  tropical: boolean;
}

export const COUNTRIES: CountryInfo[] = [
  { name: "Malaysia", iso3: "MYS", iso2: "MY", region: "Southeast Asia", priority: "Primary", resources: ["DOSM", "OpenDOSM", "Forestry Dept. Peninsular Malaysia", "eGP", "MyBIS", "Sabah GeoFusion", "GFW RADD", "GFW Integrated Alerts", "NASA FIRMS"], focus: "Forest area, permanent forest reserves, biodiversity, fire spots", bbox: [99.6, 0.85, 119.3, 7.4], firmsRegion: "SouthEast_Asia", tropical: true },
  { name: "Indonesia", iso3: "IDN", iso2: "ID", region: "Southeast Asia", priority: "Primary", resources: ["Ministry of Forestry — Forestix", "GFW", "RADD"], focus: "Forest cover, net deforestation, fire, rehabilitation", bbox: [95, -11, 141.1, 6], firmsRegion: "SouthEast_Asia", tropical: true },
  { name: "Brazil", iso3: "BRA", iso2: "BR", region: "South America", priority: "Primary", resources: ["INPE PRODES", "DETER", "DEGRAD", "GFW"], focus: "Deforestation, degradation and alerts", bbox: [-74, -34, -34.8, 5.3], firmsRegion: "South_America", tropical: true },
  { name: "Democratic Republic of the Congo", iso3: "COD", iso2: "CD", region: "Central Africa", priority: "Primary", resources: ["GFW", "RADD", "FAO", "JRC"], focus: "Tropical forest disturbance", bbox: [12.2, -13.5, 31.3, 5.4], firmsRegion: "Southern_Africa", tropical: true },
  { name: "Peru", iso3: "PER", iso2: "PE", region: "South America", priority: "Secondary", resources: ["GFW", "RADD", "FAO", "Sentinel-2"], focus: "Tropical forest disturbance", bbox: [-81.4, -18.4, -68.7, 0], firmsRegion: "South_America", tropical: true },
  { name: "Colombia", iso3: "COL", iso2: "CO", region: "South America", priority: "Secondary", resources: ["GFW", "RADD", "FAO"], focus: "Forest loss and biodiversity", bbox: [-79, -4.3, -66.8, 12.5], firmsRegion: "South_America", tropical: true },
  { name: "Bolivia", iso3: "BOL", iso2: "BO", region: "South America", priority: "Secondary", resources: ["GFW", "RADD", "FAO"], focus: "Forest change and fires", bbox: [-69.7, -22.9, -57.5, -9.7], firmsRegion: "South_America", tropical: true },
  { name: "Gabon", iso3: "GAB", iso2: "GA", region: "Central Africa", priority: "Secondary", resources: ["GFW", "RADD", "FAO"], focus: "Forest monitoring", bbox: [8.7, -3.98, 14.5, 2.3], firmsRegion: "Southern_Africa", tropical: true },
  { name: "Cameroon", iso3: "CMR", iso2: "CM", region: "Central Africa", priority: "Secondary", resources: ["GFW", "RADD", "FAO"], focus: "Forest loss and degradation", bbox: [8.5, 1.7, 16.2, 13.1], firmsRegion: "Southern_Africa", tropical: true },
  { name: "Republic of the Congo", iso3: "COG", iso2: "CG", region: "Central Africa", priority: "Secondary", resources: ["GFW", "RADD", "FAO", "JRC"], focus: "Forest degradation", bbox: [11.1, -5.1, 18.6, 3.7], firmsRegion: "Southern_Africa", tropical: true },
  { name: "Papua New Guinea", iso3: "PNG", iso2: "PG", region: "Oceania", priority: "Secondary", resources: ["GFW", "FAO"], focus: "Tropical forest disturbance", bbox: [140.8, -11.7, 156, -1], firmsRegion: "SouthEast_Asia", tropical: true },
  { name: "Vietnam", iso3: "VNM", iso2: "VN", region: "Southeast Asia", priority: "Secondary", resources: ["FAO", "GFW", "Sentinel-2"], focus: "Forest statistics and land-cover changes", bbox: [102.1, 8.2, 109.5, 23.4], firmsRegion: "SouthEast_Asia", tropical: true },
  { name: "Thailand", iso3: "THA", iso2: "TH", region: "Southeast Asia", priority: "Secondary", resources: ["GFW", "FAO", "Sentinel-2"], focus: "Forest cover and change", bbox: [97.3, 5.6, 105.6, 20.5], firmsRegion: "SouthEast_Asia", tropical: true },
  { name: "Philippines", iso3: "PHL", iso2: "PH", region: "Southeast Asia", priority: "Secondary", resources: ["GFW", "FAO", "Protected Planet"], focus: "Forest loss and protected areas", bbox: [116.9, 4.6, 126.6, 21.1], firmsRegion: "SouthEast_Asia", tropical: true },
  { name: "Cambodia", iso3: "KHM", iso2: "KH", region: "Southeast Asia", priority: "Secondary", resources: ["GFW", "RADD", "FAO"], focus: "Forest disturbance and forest trends", bbox: [102.3, 10.4, 107.6, 14.7], firmsRegion: "SouthEast_Asia", tropical: true },
  { name: "Laos", iso3: "LAO", iso2: "LA", region: "Southeast Asia", priority: "Secondary", resources: ["GFW", "RADD", "FAO"], focus: "Forest change and tropical forest monitoring", bbox: [100.1, 13.9, 107.7, 22.5], firmsRegion: "SouthEast_Asia", tropical: true },
  { name: "Myanmar", iso3: "MMR", iso2: "MM", region: "Southeast Asia", priority: "Secondary", resources: ["GFW", "FAO", "Sentinel-2"], focus: "Forest disturbance and historical trends", bbox: [92.2, 9.8, 101.2, 28.5], firmsRegion: "SouthEast_Asia", tropical: true },
  { name: "Australia", iso3: "AUS", iso2: "AU", region: "Oceania", priority: "Expansion", resources: ["GFW DIST-ALERT", "NASA FIRMS", "FAO"], focus: "Forest cover, bushfires, vegetation change", bbox: [112.9, -43.7, 153.7, -10.6], firmsRegion: "Australia_NewZealand", tropical: false },
  { name: "India", iso3: "IND", iso2: "IN", region: "South Asia", priority: "Expansion", resources: ["GFW DIST-ALERT", "NASA FIRMS", "FAO"], focus: "Forest cover, biodiversity, fires", bbox: [68.1, 6.7, 97.4, 35.5], firmsRegion: "South_Asia", tropical: true },
  { name: "Madagascar", iso3: "MDG", iso2: "MG", region: "East Africa", priority: "Expansion", resources: ["GFW", "FAO", "GBIF"], focus: "Forest loss, biodiversity, habitat fragmentation", bbox: [43.2, -25.6, 50.5, -11.9], firmsRegion: "Southern_Africa", tropical: true },
  { name: "Brunei", iso3: "BRN", iso2: "BN", region: "Southeast Asia", priority: "Candidate", resources: ["FAO FRA", "GFW", "Sentinel-2"], focus: "Forest area and satellite observations", bbox: [114, 4, 115.4, 5.1], firmsRegion: "SouthEast_Asia", tropical: true },
  { name: "Ecuador", iso3: "ECU", iso2: "EC", region: "South America", priority: "Candidate", resources: ["GFW", "FAO", "Sentinel-2"], focus: "Forest cover and protected ecosystems", bbox: [-81, -5, -75.2, 1.5], firmsRegion: "South_America", tropical: true },
  { name: "Venezuela", iso3: "VEN", iso2: "VE", region: "South America", priority: "Candidate", resources: ["GFW", "FAO", "Sentinel-2"], focus: "Forest-cover change", bbox: [-73.4, 0.6, -59.8, 12.2], firmsRegion: "South_America", tropical: true },
  { name: "Guyana", iso3: "GUY", iso2: "GY", region: "South America", priority: "Candidate", resources: ["GFW", "FAO", "National forest monitoring"], focus: "Forest change and conservation", bbox: [-61.4, 1.2, -56.5, 8.6], firmsRegion: "South_America", tropical: true },
  { name: "Suriname", iso3: "SUR", iso2: "SR", region: "South America", priority: "Candidate", resources: ["GFW", "FAO", "National forest monitoring"], focus: "Forest cover and change", bbox: [-58.1, 1.8, -53.9, 6], firmsRegion: "South_America", tropical: true },
  { name: "Central African Republic", iso3: "CAF", iso2: "CF", region: "Central Africa", priority: "Candidate", resources: ["GFW", "RADD", "FAO"], focus: "Forest-cover changes", bbox: [14.4, 2.2, 27.5, 11], firmsRegion: "Northern_and_Central_Africa", tropical: true },
  { name: "Equatorial Guinea", iso3: "GNQ", iso2: "GQ", region: "Central Africa", priority: "Candidate", resources: ["GFW", "FAO"], focus: "Forest cover", bbox: [9.3, 0.9, 11.3, 3.8], firmsRegion: "Northern_and_Central_Africa", tropical: true },
  { name: "Ghana", iso3: "GHA", iso2: "GH", region: "West Africa", priority: "Candidate", resources: ["GFW", "FAO"], focus: "Tropical forest loss", bbox: [-3.3, 4.7, 1.2, 11.2], firmsRegion: "Northern_and_Central_Africa", tropical: true },
  { name: "Côte d'Ivoire", iso3: "CIV", iso2: "CI", region: "West Africa", priority: "Candidate", resources: ["GFW", "FAO"], focus: "Forest loss and land-use changes", bbox: [-8.6, 4.3, -2.5, 10.7], firmsRegion: "Northern_and_Central_Africa", tropical: true },
  { name: "Liberia", iso3: "LBR", iso2: "LR", region: "West Africa", priority: "Candidate", resources: ["GFW", "FAO"], focus: "Forest monitoring", bbox: [-11.5, 4.3, -7.4, 8.6], firmsRegion: "Northern_and_Central_Africa", tropical: true },
  { name: "United States", iso3: "USA", iso2: "US", region: "North America", priority: "Candidate", resources: ["GFW DIST-ALERT", "NASA FIRMS"], focus: "Forest cover, wildfires, land-use changes", bbox: [-125, 24.5, -66.9, 49.4], firmsRegion: "USA_contiguous_and_Hawaii", tropical: false },
  { name: "Canada", iso3: "CAN", iso2: "CA", region: "North America", priority: "Candidate", resources: ["GFW DIST-ALERT", "NASA FIRMS"], focus: "Forest disturbances, fires, forest inventories", bbox: [-141, 41.7, -52.6, 70], firmsRegion: "Canada", tropical: false },
  { name: "Mozambique", iso3: "MOZ", iso2: "MZ", region: "East Africa", priority: "Candidate", resources: ["GFW", "NASA FIRMS", "FAO"], focus: "Forest degradation, fires", bbox: [30.2, -26.9, 40.9, -10.5], firmsRegion: "Southern_Africa", tropical: true },
  { name: "Tanzania", iso3: "TZA", iso2: "TZ", region: "East Africa", priority: "Candidate", resources: ["GFW", "FAO"], focus: "Forest cover and land-use changes", bbox: [29.3, -11.8, 40.5, -1], firmsRegion: "Southern_Africa", tropical: true },
  { name: "Mexico", iso3: "MEX", iso2: "MX", region: "Central America", priority: "Candidate", resources: ["GFW", "NASA FIRMS", "Protected Planet"], focus: "Forest change, fires and protected areas", bbox: [-117.1, 14.5, -86.7, 32.7], firmsRegion: "Central_America", tropical: true },
];

export const COUNTRY_BY_ISO3: Record<string, CountryInfo> = Object.fromEntries(COUNTRIES.map((c) => [c.iso3, c]));

export function countryName(iso3: string): string {
  return COUNTRY_BY_ISO3[iso3]?.name ?? iso3;
}

export const REGIONS = Array.from(new Set(COUNTRIES.map((c) => c.region)));

export const MALAYSIA_HIERARCHY = {
  "Peninsular Malaysia": ["Johor", "Kedah", "Kelantan", "Melaka", "Negeri Sembilan", "Pahang", "Pulau Pinang", "Perak", "Perlis", "Selangor", "Terengganu", "Kuala Lumpur", "Putrajaya"],
  "East Malaysia": ["Sabah", "Sarawak"],
  "Federal Territory": ["Labuan"],
} as const;

export const MALAYSIA_STATES: string[] = Object.values(MALAYSIA_HIERARCHY).flat();

/** Which of Malaysia's three geographical regions a state belongs to. */
export function malaysiaRegion(state: string | null | undefined): "Peninsular Malaysia" | "Sabah" | "Sarawak" | "Labuan" | null {
  if (!state) return null;
  if (state === "Sabah") return "Sabah";
  if (state === "Sarawak") return "Sarawak";
  if (state === "Labuan") return "Labuan";
  return (MALAYSIA_HIERARCHY["Peninsular Malaysia"] as readonly string[]).includes(state) ? "Peninsular Malaysia" : null;
}
