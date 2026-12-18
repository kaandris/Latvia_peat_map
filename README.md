# Latvia peat deposit overlap — readable Leaflet source

Open index.html in your browser. Keep the files together in their original folders. Internet access is needed for CARTO's background tiles, but not for Leaflet or the embedded polygon dataset.

- index.html: page structure
- styles.css: visual styling
- map.js: map initialization, basemap, polygon styling, popups, hover effects, extent, legend
- overlap-data.js: original exported polygons as a GeoJSON FeatureCollection in a JavaScript variable (avoids local-file fetch restrictions)
- vendor/: original Leaflet 1.3.1 JavaScript and CSS, kept separate

The original area values are preserved as display strings, not recalculated. GeoJSON stores longitude first; Leaflet's usual LatLng arrays are latitude first. Category colors and hover settings are from the supplied export.

Leaflet docs: https://leafletjs.com/examples-v1/quick-start/ and https://leafletjs.com/reference-1.3.4.html (same 1.x API family).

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
