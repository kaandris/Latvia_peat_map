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

    let html = `<div class="popup-details">`;

    // A — Peat deposits
    if (peatMatches.length > 0) {

        html += `
            <h3 class="popup-heading peat-heading">
                Peat deposits (${peatMatches.length})
            </h3>
        `;

        peatMatches.forEach(feature => {
            const p = feature.properties;

            html += `
                <div class="popup-card peat-card">
                    <div class="popup-name">
                        ${safeValue(p.nosaukums)}
                    </div>

                    <div class="popup-field">
                        <span>Deposit number</span>
                        <strong>${safeValue(p.numurs)}</strong>
                    </div>

                    <div class="popup-field">
                        <span>Category</span>
                        <strong>${safeValue(p.kategorija)}</strong>
                    </div>
                </div>
            `;
        });
    }

    // B — Protected areas
    if (protectedMatches.length > 0) {

        html += `
            <h3 class="popup-heading protected-heading">
                Protected areas (${protectedMatches.length})
            </h3>
        `;

        protectedMatches.forEach(feature => {
            const p = feature.properties;

            html += `
                <div class="popup-card protected-card">
                    <div class="popup-name">
                        ${safeValue(p.NAME)}
                    </div>

                    <div class="popup-field">
                        <span>Category</span>
                        <strong>${safeValue(p.CATEGORY)}</strong>
                    </div>

                    <div class="popup-field">
                        <span>Natura 2000</span>
                        <strong>${safeValue(p.NATURA_STA)}</strong>
                    </div>
                    <div class="popup-field">
                        <span>Legal Act</span>
                        <strong>${safeValue(p.LEGAL_ACT)}</strong>
                    </div>
                </div>
            `;
        });
    }

    if (!peatMatches.length && !protectedMatches.length) {
        html += `<p>No additional information found.</p>`;
    }

    html += `
        <div class="popup-note">
            Source features at the selected location.
        </div>
    </div>`;

    return html;
}
