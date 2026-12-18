let popupDataPromise;

async function loadGeoJSON(url) {
    const response = await fetch(url);

    if (!response.ok) {
        throw new Error(`Could not load ${url}`);
    }

    return response.json();
}

function loadPopupData() {
    if (!popupDataPromise) {
        popupDataPromise = Promise.all([
            loadGeoJSON("peat-deposits.geojson"),
            loadGeoJSON("protected-areas.geojson")
        ]).catch(error => {
            popupDataPromise = null;
            throw error;
        });
    }

    return popupDataPromise;
}

function safeValue(value) {
    const element = document.createElement("span");
    element.textContent =
        value == null || value === ""
            ? "Not available"
            : String(value);

    return element.innerHTML;
}

async function getLocationDetails(latlng) {
    const [peatData, protectedData] = await loadPopupData();

    const point = turf.point([
        latlng.lng,
        latlng.lat
    ]);

    const peatMatches = peatData.features.filter(feature =>
        turf.booleanPointInPolygon(point, feature)
    );

    const protectedMatches = protectedData.features.filter(feature =>
        turf.booleanPointInPolygon(point, feature)
    );

    let html = "";

    // Peat deposit information
    peatMatches.forEach(feature => {
        const p = feature.properties;

        html += `
            <hr>
            <b>Peat deposit</b><br>
            Name: ${safeValue(p.nosaukums)}<br>
            Number: ${safeValue(p.numurs)}<br>
            Category: ${safeValue(p.kategorija)}
        `;
    });

    // Protected area information
    protectedMatches.forEach(feature => {
        const p = feature.properties;

        html += `
            <hr>
            <b>Protected area</b><br>
            Name: ${safeValue(p.NAME)}<br>
            Category: ${safeValue(p.CATEGORY)}<br>
            Natura 2000: ${safeValue(p.NATURA_STA)}<br>
            Legal Act: ${safeValue(p.LEGAL_ACT)}
        `;
    });

    return html || "<hr>No additional information found.";
}
