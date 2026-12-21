# Latvia peat deposit overlap — readable Leaflet source

To view the map open: https://kaandris.github.io/Latvia_peat_map/.

## Map Functionality

The interactive web map displays the spatial relationship
between peat deposits and protected nature areas in Latvia.

The map distinguishes three spatial categories:

- Peat deposit only
- Protected area only
- Overlapping area

Interactive pop-ups provide area statistics and additional
attributes from the original spatial datasets.

### Peat deposit information

- Deposit name
- Deposit number
- Category

### Protected area information

- Protected area name
- Protection category
- Natura 2000 status
- Legal act

Multiple protected areas and nested protection zones can be
identified at a single clicked location.

## Methodology

1. Preparation of source spatial datasets in GeoPackage format.
2. Spatial overlay analysis and area calculations using R
   and the sf package.
3. Classification of geometries into three spatial categories.
4. Export of analytical results to GeoJSON.
5. Export of original peat deposit and protected area geometries
   with selected attributes.
6. Interactive web map visualisation using Leaflet.js.
7. Point-in-polygon analysis using Turf.js to retrieve source
   attributes at the selected map location.

The original protected area geometries are preserved to retain
nested and overlapping protection zones.

## Technologies Used

- QGIS — spatial data preparation
- R / sf — spatial analysis and data processing
- GeoPackage — source spatial data format
- GeoJSON — web map data format
- HTML, CSS and JavaScript — web development
- Leaflet.js — interactive web mapping
- Turf.js — client-side spatial queries
- OpenStreetMap — basemap
- GitHub Pages — web map hosting

## AI-Assisted Development

This project was developed with assistance from ChatGPT
as part of the Next Move GIS Challenge.

AI assistance was used for:

- Developing and refining the spatial analysis workflow.
- Generating and troubleshooting R and JavaScript code.
- Integrating Leaflet.js and Turf.js functionality.
- Improving the dashboard design and user experience.
- Preparing project documentation.

The project concept, dataset selection, analytical decisions,
implementation, testing and interpretation of results remained
the responsibility of the project author.

AI-generated suggestions and code were reviewed and adapted
to the specific requirements of the project.

## Data Sources & Attribution / Datu avoti un atsauces

### English

This web map integrates publicly available spatial datasets from Latvian state environmental institutions:

- **Nature Data:** Nature Conservation Agency of Latvia (NCA). (2026). _Nature Data Management System OZOLS_ — [Insert layer name, e.g., *Specially Protected Nature Territories*]. Available at: [https://ozols.gov.lv](https://ozols.gov.lv) [Accessed 18 Dec. 2026].
- **Subsoil & Geological Data:** Latvian Environment, Geology and Meteorology Centre (LEGMC). (2026). _Subsoil Information System (ZDzIS / formerly DIDZIS)_ — [Peat Deposits]. Available at: [https://lvgmc.lv](https://lvgmc.lv) [Accessed 18 Dec. 2026].
- **Original Authors:** Where available, specific survey years, project titles, and expert attributions from the original datasets are preserved within the feature attributes.

#### Terms of Use & Disclaimer

- This repository contains only open and publicly accessible spatial data retrieved from the public interfaces of **OZOLS**, **LVĢMC**, or the [Latvian Open Data Portal](https://data.gov.lv).
- In compliance with Latvian legislation, sensitive or restricted data (such as exact coordinates of protected species habitats or non-public geological survey reports) are excluded.
- All rights to the source datasets remain with the Nature Conservation Agency of Latvia (NCA), the Latvian Environment, Geology and Meteorology Centre (LEGMC), and the respective original data authors.

---

### Latviešu valodā

Šajā tīmekļa kartē izmantoti publiski pieejamie Latvijas valsts vides institūciju telpiskie dati:

- **Dabas dati:** Dabas aizsardzības pārvalde (DAP). (2026). _Dabas datu pārvaldības sistēma OZOLS_ — [Ievietot slāņa nosaukumu, piem., *Īpaši aizsargājamās dabas teritorijas*]. Pieejams: [https://ozols.gov.lv](https://ozols.gov.lv) [skatīts 18.12.2026.].
- **Zemes dzīļu dati:** VSIA "Latvijas Vides, ģeoloģijas un meteoroloģijas centrs" (LVĢMC). (2026). _Zemes dzīļu informācijas sistēma (ZDzIS / iepriekš DIDZIS)_ — [Kūdras atradnes]. Pieejams: [https://lvgmc.lv](https://lvgmc.lv) [skatīts 18.12.2026.].
- **Datu autori:** Kur tas ir pieejams oriģinālajos datos, objektu atribūtu tabulās ir saglabāta informācija par apsekojuma gadu, projektu un datu autoru.

#### Lietošanas noteikumi un atruna

- Repozitorijā ir izvietoti tikai atvērtie un publiski pieejamie telpiskie dati no **OZOLS**, **LVĢMC** publiskajām kartēm vai [Latvijas Atvērto datu portāla](https://data.gov.lv).
- Ievērojot Latvijas Republikas normatīvos aktus, ierobežotas pieejamības dati (piemēram, īpaši aizsargājamo sugu atradņu precīzas koordinātes vai nepubliski ģeoloģiskās izpētes pārskati) netiek publicēti.
- Visas tiesības uz sākotnējām datu kopām pieder Dabas aizsardzības pārvaldei, LVĢMC un attiecīgajiem datu autoriem.

### Basemap

© OpenStreetMap contributors.

### Disclaimer

This project was developed for educational and GIS portfolio purposes. The derived spatial analysis does not constitute an official assessment of peat extraction eligibility or environmental restrictions.

## Dashboard v1 (additional version)

This version adds a municipality selector, three KPI cards, a three-category
area comparison, category visibility controls and a reset button. The original
popup source lookups, map colours, bog header, zoom/home controls and two
basemaps are retained. The home button returns to the nationwide map extent;
Reset filters also restores the national statistics and all categories.

### Data preparation

The supplied `novadi.gpkg` layer contains 36 features, with `LABEL` and
`ATVK` providing names and identifiers. The source agency, date of the
administrative boundaries and reuse licence must be confirmed by the author
before publishing. Areas outside this layer (which does not include separate
city features) are kept under an explicit outside-boundaries option, not
removed or assigned to a nearby municipality.

The original overlap data is intersected with the municipality polygons in
EPSG:3059 (LKS-92 / Latvia TM). Areas are recalculated in hectares from the
projected geometry. The original area and source record index are retained.
The output is transformed to WGS84 GeoJSON. Municipality fragments, including
small residual slivers, are retained; the original area fields were rounded.
The generated national totals are conserved against the projected input to
within 0.01 ha. See `validation.txt` for the audit.

Reproduce with GDAL/OGR Python bindings (e.g. QGIS/OSGeo4W Python):

```bash
python tools/enrich_municipalities.py overlap-data.geojson /path/to/novadi.gpkg municipality-data.geojson
```

The KPI denominator is peat-only plus overlap; protected-only areas are not
included in that denominator. The category checkboxes change map visibility
only, so hiding overlap does not artificially lower the overlap percentage.
The three area bars share a linear scale in hectares.

### Local test

Extract the ZIP into a separate directory. In VS Code, run a local HTTP server
(e.g. `python -m http.server 8000`) from the extracted directory, then open
http://localhost:8000. Do not open the HTML directly using file://.

The source files still depend on external tile services, Turf and MapLibre
CDNs. They need a working internet connection for full functionality.
The dashboard calculations can be checked with `node tools/test_dashboard.js`.
Browser integration testing remains to be done on the author's machine.

For GitHub, copy the folder contents into the working `dashboard-v1` branch,
commit and push. Keep the existing Pages publishing source unchanged while
testing. To publish both versions, put the dashboard in a separate subfolder
of the published branch once reviewed.

The dashboard extension and municipality processing script were generated
with ChatGPT assistance; the project author should verify and adapt the code,
boundary metadata and resulting statistics before publication.
