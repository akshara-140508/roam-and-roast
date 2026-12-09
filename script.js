console.log("Welcome to Roam & Roast!");

// DESTINATION SEARCH AND CATEGORY FILTERS

const searchInput = document.getElementById("destinationSearch");
const destinationSection = document.querySelector("#spots .cards-grid");
const destinationCards = destinationSection.querySelectorAll(".cafe-card");
const searchMessage = document.getElementById("searchMessage");
const filterButtons = document.querySelectorAll(".filter-btn");

let selectedCategory = "all";

function applyDestinationFilters() {
    const searchValue = searchInput.value.toLowerCase().trim();
    let visibleCount = 0;

    destinationCards.forEach(function (card) {
        const destinationName = card.querySelector("h3").textContent.toLowerCase();
        const destinationLocation = card.querySelector(".location").textContent.toLowerCase();
        const categories = card.dataset.category.split(" ");

        const matchesSearch =
            destinationName.includes(searchValue) ||
            destinationLocation.includes(searchValue);

        const matchesCategory =
            selectedCategory === "all" ||
            categories.includes(selectedCategory);

        if (matchesSearch && matchesCategory) {
            card.style.display = "";
            visibleCount++;
        } else {
            card.style.display = "none";
        }
    });

    if (visibleCount === 0) {
        searchMessage.textContent = "No destinations found. Try another search or category.";
    } else if (searchValue === "" && selectedCategory === "all") {
        searchMessage.textContent = "";
    } else {
        searchMessage.textContent = visibleCount + " destination(s) found.";
    }
}

searchInput.addEventListener("input", applyDestinationFilters);

filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        selectedCategory = button.dataset.filter;

        filterButtons.forEach(function (btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");
        applyDestinationFilters();
    });
});

// FAVOURITE DESTINATIONS

const destinationCardsForFavourites = document.querySelectorAll("#spots .cafe-card");

let favouriteDestinations = JSON.parse(localStorage.getItem("favouriteDestinations")) || [];

function displayFavouriteDestinations() {

    const favouriteContainer = document.getElementById("favouriteCards");
    const emptyMessage = document.getElementById("emptyFavourites");

    favouriteContainer.innerHTML = "";

    const savedCards = Array.from(destinationCardsForFavourites).filter(function(card) {
        return favouriteDestinations.includes(card.id);
    });

    savedCards.forEach(function(card) {

        const favouriteCard = card.cloneNode(true);

        const heartButton = favouriteCard.querySelector(".favourite-btn");

        if (heartButton) {
            heartButton.remove();
        }

        favouriteContainer.appendChild(favouriteCard);

    });

    if (savedCards.length === 0) {
        emptyMessage.style.display = "block";
    } else {
        emptyMessage.style.display = "none";
    }

}

destinationCardsForFavourites.forEach(function(card) {

    const favouriteButton = document.createElement("button");

    favouriteButton.classList.add("favourite-btn");

    favouriteButton.textContent = "♡";

    const destinationId = card.id;

    if (favouriteDestinations.includes(destinationId)) {
        favouriteButton.textContent = "♥";
        favouriteButton.classList.add("active");
    }

    favouriteButton.addEventListener("click", function() {

        if (favouriteDestinations.includes(destinationId)) {

            favouriteDestinations = favouriteDestinations.filter(function(id) {
                return id !== destinationId;
            });

            favouriteButton.textContent = "♡";
            favouriteButton.classList.remove("active");

        } else {

            favouriteDestinations.push(destinationId);

            favouriteButton.textContent = "♥";
            favouriteButton.classList.add("active");

        }

        localStorage.setItem(
            "favouriteDestinations",
            JSON.stringify(favouriteDestinations)
        );
        displayFavouriteDestinations();
    });

    const cardContent = card.querySelector(".card-content");

    if (!cardContent.querySelector(".favourite-btn")) {
        cardContent.appendChild(favouriteButton);
    }
});
displayFavouriteDestinations();

// REGISTER SERVICE WORKER

if ("serviceWorker" in navigator) {

    window.addEventListener("load", function() {

        navigator.serviceWorker.register("./service-worker.js")
            .then(function(registration) {
                console.log("Service Worker registered successfully:", registration.scope);
            })
            .catch(function(error) {
                console.log("Service Worker registration failed:", error);
            });

    });

}
