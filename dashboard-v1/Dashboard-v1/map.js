"use strict";

const homeCenter = [56.88, 24.62];
const homeZoom = 8;

const map = L.map("map").setView(homeCenter, homeZoom);
let homeBounds;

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
    const { category, area_ha, municipality, source_area_ha } = feature.properties;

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
        '<strong>Category:</strong> ' + names[category] +
        '<br><strong>Area in municipality:</strong> ' + formatArea(area_ha) + ' ha' +
        '<br><strong>Municipality:</strong> ' + safeValue(municipality) +
        '<br><strong>Original polygon area:</strong> ' + safeValue(source_area_ha) + ' ha' +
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

const categories = ["A only", "Overlap", "B only"];
const names = {"A only":"Peat deposits only", "Overlap":"Overlap", "B only":"Protected areas only"};
const municipalFilter = document.getElementById("municipality");
const categoryInputs = Array.from(document.querySelectorAll("fieldset input"));
const status = document.getElementById("status");
const formatArea = value => new Intl.NumberFormat("en-GB", {maximumFractionDigits:2}).format(value);
let dataset;
function renderDashboard(zoom) {
    if (!dataset) return;
    const id = municipalFilter.value;
    const scoped = dataset.features.filter(f => id === "all" || (f.properties.municipality_id || "outside") === id);
    const enabled = new Set(categoryInputs.filter(input => input.checked).map(input => input.value));
    const totals = Object.fromEntries(categories.map(c => [c, 0]));
    for (const f of scoped) totals[f.properties.category] += Number(f.properties.area_ha);
    const peat = totals["A only"] + totals.Overlap;
    document.getElementById("total-peat").textContent = formatArea(peat);
    document.getElementById("total-overlap").textContent = formatArea(totals.Overlap);
    document.getElementById("overlap-share").textContent = peat > 0 ? (totals.Overlap / peat * 100).toFixed(1) + "%" : "—";
    document.getElementById("scope").textContent = municipalFilter.selectedOptions[0].textContent + " · hectares";
    const chart = document.getElementById("chart");
    chart.replaceChildren();
    const max = Math.max(...Object.values(totals), 1);
    for (const category of categories) {
        const row = document.createElement("div");
        row.className = "chart-row";
        const label = document.createElement("div");
        label.className = "chart-label";
        const text = document.createElement("span");
        text.textContent = names[category];
        const value = document.createElement("strong");
        value.textContent = formatArea(totals[category]);
        label.append(text,value);
        const track = document.createElement("div");
        track.className = "chart-track";
        const bar = document.createElement("div");
        bar.style.width = (totals[category] / max * 100) + "%";
        bar.style.backgroundColor = categoryColors[category];
        track.append(bar);
        row.append(label,track);
        chart.append(row);
    }
    const visible = scoped.filter(f => enabled.has(f.properties.category));
    map.closePopup();
    overlapLayer.clearLayers();
    overlapLayer.addData(visible);
    if (zoom) {
        const bounds = L.geoJSON(scoped).getBounds();
        if (id === "all") {
    map.setView([56.88, 24.62], 8);
} else if (bounds.isValid()) {
    map.fitBounds(bounds, { padding: [30, 30] });
}
    }
    status.textContent = visible.length.toLocaleString("en-GB") + " polygon pieces shown" + (visible.length ? "." : " • no matching features.");
}
fetch("municipality-data.geojson")
    .then(response => {
        if (!response.ok) throw new Error("Unable to load municipality data");
        return response.json();
    })
    .then(data => {
        dataset = data;
        const municipalities = data.municipalities.slice().sort((a,b) => a.name.localeCompare(b.name, "lv"));
        for (const m of municipalities) municipalFilter.add(new Option(m.name,m.id));
        if (data.features.some(f => !f.properties.municipality_id)) municipalFilter.add(new Option("Outside supplied municipality boundaries","outside"));
        homeBounds = L.geoJSON(data).getBounds();
        municipalFilter.disabled = false;
        document.getElementById("reset").disabled = false;
        renderDashboard(true);
    })
    .catch(error => {
        console.error(error);
        status.textContent = "Could not load spatial data. Use a local web server or GitHub Pages.";
    });
municipalFilter.addEventListener("change", () => renderDashboard(true));
categoryInputs.forEach(input => input.addEventListener("change", () => renderDashboard(false)));
document.getElementById("reset").addEventListener("click", () => {
    municipalFilter.value = "all";
    categoryInputs.forEach(input => {input.checked = true;});
    renderDashboard(true);
});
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
        label.textContent = names[category];
    });

    L.DomEvent.disableClickPropagation(container);
    return container;
};

legend.addTo(map);
