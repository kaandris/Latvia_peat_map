"use strict";

const map = L.map("map");

L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">' +
        'OpenStreetMap</a> contributors'
}).addTo(map);

const osm = L.tileLayer(
    "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
    {
        maxZoom: 19,
        attribution:
            '&copy; <a href="https://www.openstreetmap.org/copyright">' +
            'OpenStreetMap</a> contributors'
    }
).addTo(map);

// Spatial data attributions
map.attributionControl.addAttribution(
    'Nature data: <a href="https://ozols.gov.lv" target="_blank">' +
    'Nature Conservation Agency (OZOLS)</a>'
);

map.attributionControl.addAttribution(
    'Subsoil data: <a href="https://lvgmc.lv" target="_blank">' +
    'LEGMC Subsoil IS</a> (2026)'
);

async function addBasemapSwitcher() {

    window.maplibregl = await import(
        "https://cdn.jsdelivr.net/npm/maplibre-gl@6.16.0/dist/maplibre-gl.mjs"
    );

    await import(
        "https://cdn.jsdelivr.net/npm/@maplibre/maplibre-gl-leaflet@0.1.4/leaflet-maplibre-gl.js"
    );

    const light = L.maplibreGL({
        style: "https://styles.maptoolkit.org/light.json",
        attributionControl: false,
        interactive: false
    });

    const credit =
        '&copy; <a href="https://www.maptoolkit.com/copyright/">' +
        'Maptoolkit</a> ' +
        '&copy; <a href="https://www.openstreetmap.org/copyright">' +
        'OpenStreetMap</a>';

    // Maptoolkit logo control
    const logo = L.control({
        position: "bottomleft"
    });

    logo.onAdd = function () {

        const container = L.DomUtil.create(
            "div", "maptoolkit-logo"
        );

        container.innerHTML = `
            <a href="https://www.maptoolkit.org/"
               target="_blank" rel="noopener">
                <img
                    src="https://www.maptoolkit.org/assets/maptoolkit-attribution.png"
                    alt="Maptoolkit">
            </a>
        `;

        L.DomEvent.disableClickPropagation(container);

        return container;
    };

    // Display credits only when Maptoolkit is active
    light.on("add", function () {
        map.attributionControl.addAttribution(credit);
        logo.addTo(map);
    });

    light.on("remove", function () {
        map.attributionControl.removeAttribution(credit);
        logo.remove();
    });

    // Basemap selector
    L.control.layers(
        {
            "OpenStreetMap": osm,
            "Maptoolkit Light": light
        },
        null,
        {
            position: "topright"
        }
    ).addTo(map);
}

addBasemapSwitcher().catch(error => {
    console.error("Could not initialise Maptoolkit:", error);
});

// Zoom buttons
if (map.zoomControl) {
    map.zoomControl.setPosition("topleft");
} else {
    L.control.zoom({
        position: "topleft"
    }).addTo(map);
}

// Home button — wait until the map is ready

map.whenReady(function () {

    const homeCenter = map.getCenter();
    const homeZoom = map.getZoom();

    const HomeControl = L.Control.extend({

        options: {
            position: "topleft"
        },

        onAdd: function () {

            const container = L.DomUtil.create(
                "div",
                "leaflet-bar home-control"
            );

            const button = L.DomUtil.create(
                "button",
                "home-button",
                container
            );

            button.type = "button";
            button.innerHTML = "⌂";
            button.title = "Return to initial map view";
            button.setAttribute("aria-label", button.title);

            L.DomEvent.disableClickPropagation(container);

            L.DomEvent.on(button, "click", function () {
                map.flyTo(homeCenter, homeZoom, {
                    duration: 1
                });
            });

            return container;
        }
    });

    new HomeControl().addTo(map);
});

// 2. Define the three categories and their original colors.
//    This single object controls both the polygons and the legend.
const categoryColors = {
    "A only": "#60A5FA",
    "B only": "#FBBF24",
    "Overlap": "#22C55E"
};

// 3. Style each polygon according to its category.
function polygonStyle(feature) {
    return {
        color: "#555555",
        weight: 1,
        opacity: 0.5,
        fillColor: categoryColors[feature.properties.category],
        fillOpacity: 0.75
    };
}

// 4. Set up popups and hover effects for each feature.
function onEachFeature(feature, layer) {
    const { category, area_ha } = feature.properties;

    function attachPopupDetails(layer) {
    const popup = layer.getPopup();
    const originalContent = popup.getContent();

    let clickId = 0;

    layer.on("click", async function (e) {
        const currentClick = ++clickId;

        popup.setContent(
            originalContent + "<hr>Loading details..."
        );

        try {
            const details = await getLocationDetails(e.latlng);

            if (currentClick === clickId) {
                popup.setContent(originalContent + details);
            }

        } catch (error) {
            console.error(error);

            if (currentClick === clickId) {
                popup.setContent(
                    originalContent +
                    "<hr>Could not load additional information."
                );
            }
        }
    });
}

    // Preserve the area (in hectares) as displayed in the original export.
    layer.bindPopup(
        '<div class="feature-popup">' +
        '<strong>Category:</strong> ' + category +
        '<br><strong>Area:</strong> ' + area_ha + ' ha' +
        '</div>',
        {
          minWidth: 250,
          maxWidth: 360
       }
    );

    attachPopupDetails(layer);

    layer.on({
        mouseover(event) {
            event.target.setStyle({ weight: 3, fillOpacity: 0.9 });
            event.target.bringToFront();
        },
        mouseout(event) {
            overlapLayer.resetStyle(event.target);
        }
    });
}

// 5. Load and display GeoJSON data
const overlapLayer = L.geoJSON(null, {
    style: polygonStyle,
    onEachFeature: onEachFeature
}).addTo(map);

fetch("overlap-data.geojson")
    .then(response => {
        if (!response.ok) {
            throw new Error("Unable to load GeoJSON");
        }
        return response.json();
    })
    .then(data => {
        overlapLayer.addData(data);

        // Zoom to the extent of the geographic data
        map.fitBounds(overlapLayer.getBounds());
    })
    .catch(error => {
        console.error("Error loading GeoJSON:", error);
    });

// Zoom to the full extent of the original data.
map.fitBounds(overlapLayer.getBounds());

// 6. Add a legend using a standard Leaflet control.
const legend = L.control({ position: "bottomright" });

legend.onAdd = function () {
    const container = L.DomUtil.create("div", "map-legend");
    container.innerHTML = "<strong>Overlap categories</strong>";

    Object.entries(categoryColors).forEach(([category, color]) => {
        const row = L.DomUtil.create("div", "legend-row", container);
        const swatch = L.DomUtil.create("span", "legend-swatch", row);
        swatch.style.backgroundColor = color;

        const label = L.DomUtil.create("span", "", row);
        label.textContent = category;
    });

    L.DomEvent.disableClickPropagation(container);
    return container;
};

legend.addTo(map);
