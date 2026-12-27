
// COPYRIGHT YEAR
document.getElementById("year").textContent =
    new Date().getFullYear();

// MAPTILER API KEY
const MAPTILER_KEY = "pppI6OX3B7S4G3CIG6mf";

// INITIALIZE MAP
const map = L.map("impact-map", {
    scrollWheelZoom: false
}).setView([20, 0], 2);

// MAPTILER BASEMAP
const mapLayer = L.maptiler.maptilerLayer({
    apiKey: MAPTILER_KEY,
    style: L.maptiler.MapStyle.STREETS,
    language: L.maptiler.Language.ENGLISH
}).addTo(map);

// LANGUAGE OPTIONS
const languageOptions = {
    ENGLISH: L.maptiler.Language.ENGLISH,
    FRENCH: L.maptiler.Language.FRENCH,
    RUSSIAN: L.maptiler.Language.RUSSIAN,
    SPANISH: L.maptiler.Language.SPANISH,
    CHINESE: L.maptiler.Language.SIMPLIFIED_CHINESE,
    ARABIC: L.maptiler.Language.ARABIC
};

// LANGUAGE SELECTOR
const languageSelector =
    document.getElementById("map-language");

languageSelector.addEventListener("change", function () {
    const selectedLanguage = languageSelector.value;
    mapLayer.setLanguage(languageOptions[selectedLanguage]);
});

// VERIFIED LOCATIONS
const locations = [];

// MAP MARKERS
locations.forEach(location => {
    L.marker(location.coordinates)
        .addTo(map)
        .bindPopup(`
            <h3>${location.name}</h3>
            <p>${location.description}</p>
        `);
});
