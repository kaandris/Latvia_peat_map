# Latvia peat deposit overlap — readable Leaflet source

Open index.html in your browser. Keep the files together in their original folders. Internet access is needed for CARTO's background tiles, but not for Leaflet or the embedded polygon dataset.

- index.html: page structure
- styles.css: visual styling
- map.js: map initialization, basemap, polygon styling, popups, hover effects, extent, legend
- overlap-data.js: original exported polygons as a GeoJSON FeatureCollection in a JavaScript variable (avoids local-file fetch restrictions)
- vendor/: original Leaflet 1.3.1 JavaScript and CSS, kept separate

The original area values are preserved as display strings, not recalculated. GeoJSON stores longitude first; Leaflet's usual LatLng arrays are latitude first. Category colors and hover settings are from the supplied export.

Leaflet docs: https://leafletjs.com/examples-v1/quick-start/ and https://leafletjs.com/reference-1.3.4.html (same 1.x API family).
