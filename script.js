
// COPYRIGHT YEAR
document.getElementById("year").textContent =
    new Date().getFullYear();
// ONLY INITIALIZE THE MAP ON PAGES THAT CONTAIN IT

if (
    document.getElementById("impact-map") &&
    window.L &&
    window.L.maptiler
) {
// MAPTILER API KEY
const MAPTILER_KEY = "1AjlQ6Z4Ey5dC6hQVPka";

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
const locations = [
    {
        name: "New Jersey, United States",
        coordinates: [40.0583, -74.4057],
        description: "Contributor location"
    },
    {
        name: "California, United States",
        coordinates: [36.7783, -119.4179],
        description: "Editorial headquarters"
    }
];

// MAP MARKERS
locations.forEach(location => {
    L.marker(location.coordinates)
        .addTo(map)
        .bindPopup(`
            <h3>${location.name}</h3>
            <p>${location.description}</p>
        `);
});

/* =========================================
   THE INTERNATIONAL REVIEW
   WEBSITE SEARCH
========================================= */

// PUBLISHED CONTENT CATALOGUE

const searchCatalogue = [

    {
        title: "Beyond Forums: Morgan Lee on Youth Advocacy & the Power of Local Action",
        category: "Youth Advocacy · Diplomacy",
        description: "An interview exploring youth representation, international engagement, community leadership, and local action.",
        url: "morgan-lee.html",
        keywords: [
            "Morgan Lee",
            "youth",
            "advocacy",
            "diplomacy",
            "international",
            "United Nations",
            "UN",
            "ECOSOC",
            "Stafford Youth Board",
            "New Jersey",
            "community",
            "leadership",
            "human rights",
            "youth representation"
        ]
    },

    {
        title: "A Message from the Editor",
        category: "About the Publication",
        description: "Discover the founding philosophy, editorial vision, and purpose behind The International Review.",
        url: "about.html",
        keywords: [
            "Penelope Nevarez",
            "editor",
            "publication",
            "international affairs",
            "human rights",
            "diplomacy",
            "editorial",
            "philosophy",
            "purpose"
        ]
    },

    {
        title: "With Gratitude",
        category: "Acknowledgements",
        description: "A message of appreciation for the individuals and communities supporting The International Review.",
        url: "gratitude.html",
        keywords: [
            "gratitude",
            "thanks",
            "acknowledgements",
            "appreciation",
            "contributors"
        ]
    }

];


// SEARCH ELEMENTS

const searchForm = document.getElementById("site-search");
const searchInput = document.getElementById("search-input");
const searchResults = document.getElementById("search-results");
const searchStatus = document.getElementById("search-status");
const searchResultsList = document.getElementById("search-results-list");
const closeSearch = document.getElementById("close-search");


// ONLY RUN SEARCH WHEN THE SEARCH INTERFACE EXISTS

if (
    searchForm &&
    searchInput &&
    searchResults &&
    searchStatus &&
    searchResultsList &&
    closeSearch
) {

    // DISPLAY SEARCH RESULTS

    function displaySearchResults(query) {

        const normalizedQuery = query.trim().toLowerCase();

        searchResults.hidden = false;
        searchResultsList.innerHTML = "";

        if (!normalizedQuery) {
            searchStatus.textContent =
                "Enter a topic, contributor, or keyword to begin.";

            return;
        }

        const matches = searchCatalogue.filter(article => {

            const searchableText = [
                article.title,
                article.category,
                article.description,
                ...article.keywords
            ].join(" ").toLowerCase();

            return searchableText.includes(normalizedQuery);

        });

        if (matches.length === 0) {

            searchStatus.textContent =
                `No publications found for "${query}".`;

            return;
        }

        searchStatus.textContent =
            `${matches.length} publication(s) found.`;

        matches.forEach(article => {

            const card = document.createElement("article");

            card.className = "search-result-card";

            const category = document.createElement("p");
            category.className = "article-category";
            category.textContent = article.category;

            const heading = document.createElement("h3");
            const link = document.createElement("a");

            link.href = article.url;
            link.textContent = article.title;

            heading.appendChild(link);

            const description = document.createElement("p");
            description.textContent = article.description;

            const readMore = document.createElement("a");
            readMore.href = article.url;
            readMore.className = "search-read-more";
            readMore.textContent = "READ PUBLICATION →";

            card.appendChild(category);
            card.appendChild(heading);
            card.appendChild(description);
            card.appendChild(readMore);

            searchResultsList.appendChild(card);

        });

    }


    // SUBMIT SEARCH

    searchForm.addEventListener("submit", function(event) {

        event.preventDefault();

        displaySearchResults(searchInput.value);

        searchResults.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    });


    // CLOSE SEARCH RESULTS

    closeSearch.addEventListener("click", function() {

        searchResults.hidden = true;
        searchInput.value = "";

    });

}

/* =========================================
   THE INTERNATIONAL REVIEW
   EDITORIAL PHOTO VIEWER
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const photographs = document.querySelectorAll(
        ".interview-featured-image img, .interview-gallery img"
    );

    // Only initialize the viewer on pages containing interview photos.
    if (!photographs.length) return;

    // CREATE THE IMAGE VIEWER

    const photoDialog = document.createElement("dialog");
    photoDialog.className = "photo-viewer";
    photoDialog.setAttribute("aria-label", "Enlarged photograph");

    const viewerContent = document.createElement("div");
    viewerContent.className = "photo-viewer-content";

    const closeButton = document.createElement("button");
    closeButton.type = "button";
    closeButton.className = "photo-viewer-close";
    closeButton.textContent = "×";
    closeButton.setAttribute("aria-label", "Close photograph");

    const enlargedImage = document.createElement("img");
    enlargedImage.className = "photo-viewer-image";

    const imageCaption = document.createElement("p");
    imageCaption.className = "photo-viewer-caption";

    viewerContent.appendChild(closeButton);
    viewerContent.appendChild(enlargedImage);
    viewerContent.appendChild(imageCaption);

    photoDialog.appendChild(viewerContent);
    document.body.appendChild(photoDialog);


    // OPEN THE VIEWER WHEN A PHOTOGRAPH IS CLICKED

    photographs.forEach(function (photograph) {

        photograph.addEventListener("click", function () {

            enlargedImage.src = photograph.currentSrc || photograph.src;
            enlargedImage.alt = photograph.alt;

            imageCaption.textContent =
                photograph.alt || "The International Review";

            photoDialog.showModal();

        });

    });


    // CLOSE BUTTON

    closeButton.addEventListener("click", function () {
        photoDialog.close();
    });


    // CLOSE WHEN CLICKING THE BACKDROP

    photoDialog.addEventListener("click", function (event) {

        if (event.target === photoDialog) {
            photoDialog.close();
        }

    });

});
locations.forEach(location => {

    L.marker(location.coordinates)

    .addTo(map)

    .bindPopup(`

    <h3>${location.name}</h3>

    <p>${location.description}</p>

    `);

});
}
