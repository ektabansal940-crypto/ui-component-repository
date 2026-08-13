// =====================================================
// SEARCH
// =====================================================

var searchInput = document.getElementById("searchInput");
var clearSearch = document.getElementById("clearSearch");

if (searchInput) {

    searchInput.addEventListener("input", function () {

        var searchText = this.value.toLowerCase().trim();

        if (clearSearch) {
            clearSearch.style.display =
                searchText !== "" ? "block" : "none";
        }

        var cards = document.querySelectorAll(".card");

        cards.forEach(function (card) {

            var name = card.querySelector("h3");
            var badge = card.querySelector(".badge");

            if (!name || !badge) {
                return;
            }

            var componentName =
                name.textContent.toLowerCase();

            var category =
                badge.textContent.toLowerCase();

            if (
                componentName.includes(searchText) ||
                category.includes(searchText)
            ) {

                card.style.display = "flex";

            } else {

                card.style.display = "none";
            }

        });

        updateEmptySections();
    });
}


// =====================================================
// CLEAR SEARCH
// =====================================================

if (clearSearch) {

    clearSearch.addEventListener("click", function () {

        searchInput.value = "";

        clearSearch.style.display = "none";

        var cards = document.querySelectorAll(".card");

        cards.forEach(function (card) {

            card.style.display = "flex";

        });

        updateEmptySections();
    });
}


// =====================================================
// ADD COMPONENT POPUP
// =====================================================

var addComponentBtn =
    document.getElementById("addComponentBtn");

var addComponentForm =
    document.getElementById("addComponentForm");

var closeComponent =
    document.getElementById("closeComponent");

var cancelComponent =
    document.getElementById("cancelComponent");

var saveComponent =
    document.getElementById("saveComponent");

var componentName =
    document.getElementById("componentName");

var componentCategory =
    document.getElementById("componentCategory");

var componentLink =
    document.getElementById("componentLink");


// =====================================================
// OPEN POPUP
// =====================================================

if (addComponentBtn) {

    addComponentBtn.addEventListener("click", function () {

        addComponentForm.style.display = "flex";

        setTimeout(function () {

            componentName.focus();

        }, 100);

    });
}


// =====================================================
// CLOSE POPUP FUNCTION
// =====================================================

function closeAddComponentPopup() {

    addComponentForm.style.display = "none";

    componentName.value = "";

    componentCategory.value = "";

    componentLink.value = "";
}


// =====================================================
// CLOSE BUTTON
// =====================================================

if (closeComponent) {

    closeComponent.addEventListener(
        "click",
        closeAddComponentPopup
    );
}


// =====================================================
// CANCEL BUTTON
// =====================================================

if (cancelComponent) {

    cancelComponent.addEventListener(
        "click",
        closeAddComponentPopup
    );
}


// =====================================================
// CLOSE WHEN CLICKING OUTSIDE POPUP
// =====================================================

if (addComponentForm) {

    addComponentForm.addEventListener("click", function (event) {

        if (event.target === addComponentForm) {

            closeAddComponentPopup();

        }

    });
}


// =====================================================
// ESC KEY CLOSES POPUP
// =====================================================

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {

        if (
            addComponentForm &&
            addComponentForm.style.display === "flex"
        ) {

            closeAddComponentPopup();

        }

    }

});


// =====================================================
// SAVE COMPONENT
// =====================================================

if (saveComponent) {

    saveComponent.addEventListener("click", function () {

        var name =
            componentName.value.trim();

        var category =
            componentCategory.value;

        var link =
            componentLink.value.trim();


        // -----------------------------
        // VALIDATION
        // -----------------------------

        if (
            name === "" ||
            category === "" ||
            link === ""
        ) {

            alert("Please fill all the fields.");

            return;
        }


        // -----------------------------
        // CHECK VALID URL
        // -----------------------------

        try {

            new URL(link);

        } catch (error) {

            alert("Please enter a valid component link.");

            return;
        }


        // -----------------------------
        // FIND CATEGORY GRID
        // -----------------------------

        var grid = document.querySelector(
            '.grid[data-group="' + category + '"]'
        );


        if (!grid) {

            alert("Category not found.");

            return;
        }


        // -----------------------------
        // CREATE CARD
        // -----------------------------

        var card =
            document.createElement("div");

        card.className = "card";


        // -----------------------------
        // CREATE PREVIEW
        // -----------------------------

        var preview =
            document.createElement("div");

        preview.className = "preview";


        // =================================================
        // CREATE IMAGE PREVIEW
        // =================================================

        var image =
            document.createElement("img");


        /*
         * Microlink creates a screenshot of the
         * supplied webpage.
         *
         * This allows external component pages such
         * as Uiverse pages to be displayed as an image
         * instead of trying to load them inside iframe.
         */

        image.src =
            "https://api.microlink.io/?url=" +
            encodeURIComponent(link) +
            "&screenshot=true";


        image.alt =
            name + " Preview";


        image.loading = "lazy";


        // If screenshot fails

        image.onerror = function () {

            preview.innerHTML = "";

            var message =
                document.createElement("div");

            message.textContent =
                "Preview unavailable";

            message.style.color = "#ffffff";

            message.style.fontSize = "14px";

            preview.appendChild(message);
        };


        preview.appendChild(image);


        // -----------------------------
        // CREATE INFO
        // -----------------------------

        var info =
            document.createElement("div");

        info.className = "info";


        // -----------------------------
        // COMPONENT NAME
        // -----------------------------

        var heading =
            document.createElement("h3");

        heading.textContent = name;


        // -----------------------------
        // FOOTER
        // -----------------------------

        var footer =
            document.createElement("div");

        footer.className = "info-footer";


        // -----------------------------
        // BADGE
        // -----------------------------

        var badge =
            document.createElement("span");

        badge.className = "badge";

        badge.textContent =
            category.toUpperCase();


        // -----------------------------
        // VIEW COMPONENT LINK
        // -----------------------------

        var openLink =
            document.createElement("a");

        openLink.href = link;

        openLink.target = "_blank";

        openLink.rel = "noopener noreferrer";

        openLink.textContent =
            "View Component ↗";


        // -----------------------------
        // PUT EVERYTHING TOGETHER
        // -----------------------------

        footer.appendChild(badge);

        footer.appendChild(openLink);

        info.appendChild(heading);

        info.appendChild(footer);

        card.appendChild(preview);

        card.appendChild(info);


        // -----------------------------
        // ADD CARD
        // -----------------------------

        grid.appendChild(card);


        // -----------------------------
        // CLOSE POPUP
        // -----------------------------

        closeAddComponentPopup();


        // -----------------------------
        // SUCCESS MESSAGE
        // -----------------------------

        alert("Component added successfully!");

    });
}


// =====================================================
// EMPTY SECTION CHECK
// =====================================================

function updateEmptySections() {

    var grids =
        document.querySelectorAll(".grid");


    grids.forEach(function (grid) {

        var cards =
            grid.querySelectorAll(".card");

        var visibleCards = 0;


        cards.forEach(function (card) {

            if (card.style.display !== "none") {

                visibleCards++;

            }

        });


        var group =
            grid.getAttribute("data-group");


        var title =
            document.querySelector(
                '.section-title[data-group="' +
                group +
                '"]'
            );


        if (visibleCards === 0) {

            grid.style.display = "none";

            if (title) {

                title.style.display = "none";

            }

        } else {

            grid.style.display = "grid";

            if (title) {

                title.style.display = "block";

            }

        }

    });
}