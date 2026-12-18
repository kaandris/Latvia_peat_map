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

### Data Processing

The original spatial datasets were processed to identify overlapping and non-overlapping areas. The resulting geometries were exported to GeoJSON for interactive web visualization.

### Basemap

© OpenStreetMap contributors.

### Disclaimer

This project was developed for educational and GIS portfolio purposes. The derived spatial analysis does not constitute an official assessment of peat extraction eligibility or environmental restrictions.
