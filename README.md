# Forestlens Malaysia Watch

I need you to create an app called ForestLens, Global Environmental Data app used to check deforestation in Malaysia and Globally.

This is the list of live data in Malaysia and Globally.
1. Malaysia — primary research database
Malaysia should be our first research territory, covering all three major geographical regions:
Peninsular Malaysia
Sabah
Sarawak

A. National government and research sources
Organisation / resource | Country attribution | Data available | Freshness
Department of Statistics Malaysia (DOSM) | Malaysia | Forest area and environmental statistics | Periodic
OpenDOSM | Malaysia | Permanent Forest Reserve area and state-level records | Annual
Forestry Department Peninsular Malaysia | Peninsular Malaysia | Forest geospatial information, forest reserves and satellite imagery | System-dependent
e-Geospatial Perhutanan (eGP) | Peninsular Malaysia | Integrated forestry GIS, spatial datasets and forest monitoring | System-dependent
Malaysia Biodiversity Information System (MyBIS) | Malaysia | Species, protected areas, biodiversity records and maps | Dataset-dependent
Sabah GeoHub / GeoFusion | Sabah | Geospatial datasets, environmental monitoring and fire-spot information | System-dependent
Direct research links: DOSM — Official statistics; OpenDOSM — Data catalogue; Malaysia Open Data Catalogue; Forestry Department eGP; Forestry Department of Peninsular Malaysia; MyBIS; Sabah GeoFusion.
The Forestry Department describes its e-Geospatial system as an integrated platform for planning, managing, developing and monitoring forest resources in Peninsular Malaysia. Its portal reports more than 500 integrated spatial datasets.
Sabah GeoFusion is particularly interesting because its portal includes environmental monitoring and fire-spot tracking (geofusion.digitalsabah.gov.my).

B. Actual Malaysian baseline data
Here are some verified figures to start our repository.
Malaysia forest statistics:
17.97M Hectares — Forested area, 2022
57% Of land area — Forest area, FAO 2025 assessment
30% Of forest area — Within protected areas, FAO 2025
521 Protected-area records — Listed in MyBIS at the time of retrieval
Sources: DOSM Compendium of Environment Statistics 2025, FAO Global Forest Resources Assessment 2025 and MyBIS. These figures refer to different definitions, years and datasets; they must not be combined as if they measure the same thing.
DOSM reports 17,967,520 hectares of forested area for 2022. FAO's 2025 assessment reports forest covering 57% of Malaysia's land area. The figures have different reference periods and statistical methodologies.
An important additional dataset: OpenDOSM publishes Permanent Forest Reserve area data as of 2024, including breakdowns by state (data.gov.my). This will be valuable for ForestLens's state-level mapping.

C. Malaysia — state-level attribution
Store Malaysian data with the following geographic hierarchy:
MALAYSIA
Peninsular Malaysia: Johor, Kedah, Kelantan, Melaka, Negeri Sembilan, Pahang, Penang, Perak, Perlis, Selangor, Terengganu, Kuala Lumpur, Putrajaya
East Malaysia: Sabah, Sarawak
Federal Territory: Labuan
Each observation should carry:
Country (Malaysia), ISO3 (MYS), State (Sabah), District (Relevant district), Coordinates (Actual observation coordinates), Data source (Sentinel-2 / GFW), Observation date (Source observation date), Detection status (Unverified / verified).
We should not assume that Peninsular Malaysia's forestry GIS system automatically covers Sabah and Sarawak. Those states require their own appropriate datasets and agency sources.

2. International — country-by-country research
Rather than relying exclusively on global datasets, we should incorporate the strongest available national monitoring systems and compare their information with independent satellite observations.

A. Southeast Asia
Country | ISO3 | Important data resources | Main information
Indonesia | IDN | Ministry of Forestry — Forestix; GFW; RADD | Forest cover, net deforestation, fire, rehabilitation
Brunei | BRN | FAO FRA; GFW; Sentinel-2 | Forest area and satellite observations
Thailand | THA | GFW; FAO; Sentinel-2 | Forest cover and change
Vietnam | VNM | FAO; GFW; Sentinel-2 | Forest statistics and land-cover changes
Philippines | PHL | GFW; FAO; Protected Planet | Forest loss and protected areas
Cambodia | KHM | GFW; RADD; FAO | Forest disturbance and forest trends
Laos | LAO | GFW; RADD; FAO | Forest change and tropical forest monitoring
Myanmar | MMR | GFW; FAO; Sentinel-2 | Forest disturbance and historical trends
Indonesia — Forestix: Official Ministry of Forestry statistics portal. Includes forest cover, net deforestation, forest rehabilitation, mangroves and forest-fire statistics. The portal currently reports 95.53 million hectares of forest cover for 2024 and net deforestation of 175,437.70 hectares for 2024. These are Indonesian national statistics, not live alerts.
Indonesia — GFW and RADD: Useful independent monitoring resources for tropical forest disturbance, especially in Kalimantan, Sumatra and Papua. RADD is one of the near-real-time disturbance systems covering Southeast Asian humid tropical forests.

B. South America
Country | ISO3 | Important resources | Main information
Brazil | BRA | INPE PRODES, DETER, DEGRAD, GFW | Deforestation, degradation and alerts
Peru | PER | GFW, RADD, FAO, Sentinel-2 | Tropical forest disturbance
Colombia | COL | GFW, RADD, FAO | Forest loss and biodiversity
Bolivia | BOL | GFW, RADD, FAO | Forest change and fires
Ecuador | ECU | GFW, FAO, Sentinel-2 | Forest cover and protected ecosystems
Venezuela | VEN | GFW, FAO, Sentinel-2 | Forest-cover change
Guyana | GUY | GFW, FAO, national forest monitoring | Forest change and conservation
Suriname | SUR | GFW, FAO, national forest monitoring | Forest cover and change
Brazil: INPE operates several forest-monitoring systems: PRODES (annual deforestation-rate estimates for the Brazilian Amazon), DETER (rapid satellite monitoring and alerts to support enforcement), DEGRAD (forest degradation monitoring), DETEX (selective logging monitoring). The DETER system has expanded to daily monitoring of native vegetation suppression and degradation in Brazilian biomes. This provides a national monitoring perspective that can be compared with ForestLens's independent detection pipeline.

C. Central and West Africa
Country | ISO3 | Research sources | Focus
Democratic Republic of the Congo | COD | GFW, RADD, FAO, JRC | Tropical forest disturbance
Republic of the Congo | COG | GFW, RADD, FAO, JRC | Forest degradation
Gabon | GAB | GFW, RADD, FAO | Forest monitoring
Cameroon | CMR | GFW, RADD, FAO | Forest loss and degradation
Central African Republic | CAF | GFW, RADD, FAO | Forest-cover changes
Equatorial Guinea | GNQ | GFW, FAO | Forest cover
Ghana | GHA | GFW, FAO | Tropical forest loss
Côte d’Ivoire | CIV | GFW, FAO | Forest loss and land-use changes
Liberia | LBR | GFW, FAO | Forest monitoring
JRC Tropical Moist Forest data portal: provides country-level statistics covering 1990–2025 for qualifying countries, including forest degradation, deforestation and regrowth. Its country factsheets currently use the TMF v2023 release, so the factsheet and time-series sections should not be treated as having identical update status.

D. Other international countries
Country | ISO3 | Potential data categories
Australia | AUS | Forest cover, bushfires, vegetation change
United States | USA | Forest cover, wildfires, land-use changes
Canada | CAN | Forest disturbances, fires, forest inventories
India | IND | Forest cover, biodiversity, fires
Papua New Guinea | PNG | Tropical forest disturbance
Madagascar | MDG | Forest loss, biodiversity, habitat fragmentation
Mozambique | MOZ | Forest degradation, fires
Tanzania | TZA | Forest cover and land-use changes
Mexico | MEX | Forest change, fires and protected areas
These are candidate country coverage areas, not a claim that every country has an equivalent national near-real-time forest-monitoring service.

3. International live-monitoring infrastructure
Rather than manually collecting deforestation records from individual countries every day, we can use international monitoring systems that already process satellite observations.

A. Global Forest Watch (World Resources Institute) — primary forest intelligence source, highest priority integration
Dataset | Geographic coverage | Resolution | Update frequency
DIST-ALERT | Global | 30 m | Weekly
Integrated deforestation alerts | Tropical belt, 30°N–30°S | 10 m | Daily
GLAD-L | Tropical belt | 30 m | Daily imagery updates
GLAD-S2 | Amazon basin | 10 m | Daily
RADD | Humid tropical forests, including Southeast Asia | 10 m | Weekly
Drivers of deforestation alerts | Amazon, Congo Basin and insular Southeast Asia | 10 m | Monthly in 2026
Tree-cover loss | Global | 30 m | Annual
These specifications are from the GFW forest-change dataset documentation. Actual observation dates and publication delays must still be checked for each dataset.
What this means for ForestLens: Malaysia: RADD and tropical integrated alerts. Indonesia: RADD, integrated alerts and other tropical monitoring products. Brazil: GLAD-L, GLAD-S2 and other applicable products. Congo Basin: RADD and other tropical monitoring products. Other countries: DIST-ALERT and global historical datasets. GLAD-S2 is Amazon-specific, whereas RADD has broader humid-tropical coverage.
GFW API provides: dataset discovery, dataset metadata, geospatial queries, country and area-of-interest filtering, CSV and JSON downloads, GeoTIFF and other spatial exports, zonal statistics. The API supports country-level area-of-interest queries using ISO3 codes. API authentication and dataset-specific availability must be checked before implementation.

B. NASA FIRMS — live fire monitoring (near-real-time)
Satellite data | Spatial resolution | Coverage
MODIS | 1 km | Global
VIIRS | 375 m | Global
Landsat OLI | 30 m |
NASA provides active-fire information for the last 24 hours, 48 hours and seven days, with additional historical archives. Its near-real-time data services support regional downloads, APIs and mapping services.
Country attribution examples: Malaysia — MYS, Indonesia — IDN, Brazil — BRA, Australia — AUS, United States — USA, Democratic Republic of the Congo — COD.
Important: a satellite fire hotspot is not automatically a confirmed forest fire, and not every forest disturbance is fire-related.
Useful links: Active fire data, FIRMS API, FIRMS map services.

C. Copernicus Sentinel-2 (European Union, Copernicus Data Space) — core satellite imagery resource
Geographic coverage: Global land coverage. Spectral bands: 13. Spatial resolution: 10 m, 20 m and 60 m depending on band. Primary use: Vegetation, land-cover and forest-change analysis. Access: Copernicus Data Space.

D. FAO Global Forest Resources Assessment 2025 (United Nations) — primary international reference for official national forest statistics
The 2025 assessment covers 194 countries and areas and is based on officially nominated national correspondents and agreed reporting definitions.
Data includes: forest area, forest characteristics, primary forest, planted and naturally regenerating forest, forest ownership, biomass and carbon stocks, protected forest area, long-term forest changes.
Each country's statistics should be stored separately (e.g. Malaysia MYS, Indonesia IDN, Brazil BRA). These are long-term reference datasets, not real-time alert feeds.

E. JRC Tropical Moist Forest monitoring (European Commission Joint Research Centre)
Country-level tropical forest monitoring with deforestation, forest degradation, forest regrowth, undisturbed tropical moist forest, annual country statistics. Time series covers 1990–2025 for qualifying countries with more than one million hectares of forest in 1990. Excellent for long-term comparative research between Malaysia, Indonesia, Brazil and Congo Basin countries.

F. Protected Planet (UNEP-WCMC and IUCN) — protected areas
Can help identify whether potential forest changes overlap with protected areas. Its API v4 provides country boundaries and protected-area records. It requires an API token, and the API documentation states that API access is not available for commercial use. Check the applicable terms before using it.

G. GBIF — global biodiversity records
Species occurrence records, geographic observations, taxonomic information, observation and specimen records, biodiversity datasets. Country attribution can be assigned using the occurrence record's country information and geographic coordinates. Useful for biodiversity context, but occurrence records do not represent a complete inventory of all species in a particular forest.

4. Master international data classification
Dataset | Country attribution | Freshness | Primary purpose
GFW DIST-ALERT | All countries | Weekly | Vegetation disturbance
GFW Integrated Alerts | Tropical countries | Daily | Forest disturbance
GFW RADD | Tropical forest countries | Weekly | Forest disturbance
NASA FIRMS | All countries | Near-real-time | Fire hotspots
Sentinel-2 | All countries | New imagery according to satellite acquisition and processing | Vegetation analysis
FAO FRA 2025 | 194 countries and areas | Periodic | Official forest statistics
JRC TMF | Qualifying tropical forest countries | Annual time series | Forest degradation and regrowth
Protected Planet | Global | Dataset-dependent | Protected-area boundaries
GBIF | Global | Dataset-dependent | Biodiversity observations

Country,ISO3,Region,Priority
Malaysia,MYS,Southeast Asia,Primary
Indonesia,IDN,Southeast Asia,Primary
Brazil,BRA,South America,Primary
Democratic Republic of the Congo,COD,Central Africa,Primary
Peru,PER,South America,Secondary
Colombia,COL,South America,Secondary
Bolivia,BOL,South America,Secondary
Gabon,GAB,Central Africa,Secondary
Cameroon,CMR,Central Africa,Secondary
Republic of the Congo,COG,Central Africa,Secondary
Papua New Guinea,PNG,Oceania,Secondary
Vietnam,VNM,Southeast Asia,Secondary
Thailand,THA,Southeast Asia,Secondary
Philippines,PHL,Southeast Asia,Secondary
Cambodia,KHM,Southeast Asia,Secondary
Laos,LAO,Southeast Asia,Secondary
Myanmar,MMR,Southeast Asia,Secondary
Australia,AUS,Oceania,Expansion
India,IND,South Asia,Expansion
Madagascar,MDG,East Africa,Expansion

Your mission is to DESIGN, BUILD AND DEPLOY ForestLens: a sophisticated, fully functional, AI-assisted global forest intelligence and conservation platform.
This is a serious competition project for The Earth Prize 2027.
Do not create a generic environmental dashboard. Build a comprehensive, evidence-driven environmental intelligence application that integrates genuine international environmental datasets, satellite monitoring, geospatial analysis, community participation and restoration monitoring.
The application must be functional, responsive, visually sophisticated and technically credible.
The developer will manage the project entirely through Lovable. Use Lovable's native development environment and supported integrations.

==================================================
PRODUCT IDENTITY
==================================================
PRODUCT NAME: FORESTLENS
TAGLINE: See the forest. Detect the change. Protect the future.
MISSION: Make forest intelligence accessible, understandable and actionable by combining satellite observations, environmental datasets, AI-assisted analysis and community participation.
INITIAL GEOGRAPHIC FOCUS: Malaysia.
FUTURE GEOGRAPHIC COVERAGE: Global.
TARGET USERS: General public. Environmental researchers. Conservation organisations. Government environmental authorities. Students and environmental educators.
CORE VALUE PROPOSITION: ForestLens connects environmental data from different countries and organisations into one platform where users can discover forest changes, investigate potential deforestation, examine supporting evidence, report environmental observations and monitor restoration initiatives.

Create the following main navigation:
OVERVIEW
FORESTWATCH
LENSAI
EARTHMAP
ECOREPORT
REGROW
GLOBAL DATA
ANALYTICS
RESEARCH LIBRARY
SETTINGS
Use a professional collapsible sidebar with clear icons and labels.
Include a top navigation bar with: ForestLens logo. Global search. Country selector. Notifications. User profile. Theme toggle.

Build a comprehensive environmental intelligence dashboard.
Include:
A. GLOBAL FOREST OVERVIEW
Latest available forest statistics. Forest area by country. Historical forest-cover trends. Latest available forest-loss statistics. Active fire observations. Restoration project statistics. Environmental data-source status.
B. MALAYSIA OVERVIEW
Give Malaysia special prominence.
Display: National forest statistics. Peninsular Malaysia. Sabah. Sarawak. State-level forest statistics where available. Recent satellite observations. Available forest-change alerts. Protected-area information. Restoration projects.
C. GLOBAL OBSERVATIONS
Display: Recent observations. Country distribution. Regional forest-change trends. Latest fire detections. Recently updated datasets.
D. DATA QUALITY
Show: Last successful synchronisation. Source update date. Dataset publication date. API connectivity. Data coverage. Failed integrations.
IMPORTANT:
Never invent real-world statistics.
If a source is not connected, clearly label its status as unavailable or awaiting configuration.
If demonstration data is necessary during development, label every affected component DEMO DATA.

Build a forest-monitoring module.
FUNCTIONALITIES:
Browse forest-change observations. Filter by country. Filter by state or province. Filter by date. Filter by data provider. Filter by observation type. View geographic coordinates. View source attribution. Inspect historical observations. Compare observation periods. Export available data.
SUPPORTED OBSERVATION CATEGORIES:
Tree-cover loss. Forest disturbance. Potential deforestation. Forest degradation. Active fire observations. Forest regrowth. Restoration observations.
Every observation must have:
Unique identifier. Country. ISO3 country code. Geographic coordinates or geometry. Observation date. Publication date. Original dataset. Data provider. Observation category. Source URL. Confidence information, where supplied. Verification status.
Do not automatically classify every tree-cover-loss observation as confirmed deforestation.

Develop an AI-assisted analytical module.
Its purpose is to help identify, interpret and prioritise potential forest changes.
FEATURE 1: SATELLITE COMPARISON
Allow users to compare observations from different dates.
Display: Before imagery. After imagery. Selected geographic area. Observation dates. Spectral indicators, where available. Potential change areas.
FEATURE 2: VEGETATION ANALYSIS
Support vegetation indicators including: NDVI = (NIR - Red) / (NIR + Red)
Display vegetation-index changes across selected observation periods.
Clearly explain that NDVI changes do not independently establish deforestation.
FEATURE 3: EVIDENCE FUSION
Combine available: Satellite observations. Historical forest-change information. Protected-area boundaries. Land-cover datasets. Fire detections. Verified community observations.
FEATURE 4: EXPLAINABLE DETECTION REPORT
Every potential detection should show: What was observed? Where was it observed? When was it observed? Which dataset supports the observation? What other evidence is available? What is the confidence level? What uncertainties exist? Does human verification remain necessary?
FEATURE 5: PRIORITISATION
Develop a transparent conservation-priority score based on documented criteria: Magnitude of observed change. Ecological sensitivity. Protected-area overlap. Evidence quality. Persistence across observations.
Display the component scores and methodology.

Make ForestLens a genuinely useful conservation intelligence platform worthy of international environmental innovation recognition.
The ultimate goal is not simply to visualise deforestation.
The goal is to transform environmental information into evidence that helps people understand, investigate and protect forests. Build now!

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://forestlens-malaysia-watch.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/494f7fda-68ee-4d22-b7c0-b18699686762).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
