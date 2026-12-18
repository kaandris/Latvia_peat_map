# Latvia peat deposit overlap — readable Leaflet source

Open index.html in your browser. Keep the files together in their original folders. Internet access is needed for CARTO's background tiles, but not for Leaflet or the embedded polygon dataset.

- index.html: page structure
- styles.css: visual styling
- map.js: map initialization, basemap, polygon styling, popups, hover effects, extent, legend
- overlap-data.js: original exported polygons as a GeoJSON FeatureCollection in a JavaScript variable (avoids local-file fetch restrictions)
- vendor/: original Leaflet 1.3.1 JavaScript and CSS, kept separate

The original area values are preserved as display strings, not recalculated. GeoJSON stores longitude first; Leaflet's usual LatLng arrays are latitude first. Category colors and hover settings are from the supplied export.

Leaflet docs: https://leafletjs.com/examples-v1/quick-start/ and https://leafletjs.com/reference-1.3.4.html (same 1.x API family).

## Data Sources and Attribution

Nature data: Nature Conservation Agency (OZOLS)
Subsoil data: LEGMC Subsoil Information System (2026)

Dabas dati: Dabas aizsardzības pārvalde, sistēma OZOLS (2026)
Dati: © LVĢMC, Zemes dzīļu informācijas sistēma (2026)

### Data Processing

The original spatial datasets were processed to identify overlapping and non-overlapping areas. The resulting geometries were exported to GeoJSON for interactive web visualization.

### Basemap

© OpenStreetMap contributors.

### Disclaimer

This project was developed for educational and GIS portfolio purposes. The derived spatial analysis does not constitute an official assessment of peat extraction eligibility or environmental restrictions.
