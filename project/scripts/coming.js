// last modified time for footer
document.getElementById("currentyear").innerHTML = new Date().getFullYear();
document.getElementById("lastModified").innerHTML = `Last Modified: ${document.lastModified}`;

// Mobile menu toggle
const menuButton = document.querySelector('#menu-button');
const navMenu = document.querySelector('#navigation');

if (menuButton && navMenu) {
    menuButton.addEventListener('click', () => {
        navMenu.classList.toggle('open');
        const isOpen = navMenu.classList.contains('open');
        menuButton.textContent = isOpen ? '✕' : '☰';
        menuButton.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open Menu');
        menuButton.setAttribute('aria-expanded', isOpen);
    })
}

// Grid vs List View Toggle Controls
const gridButton = document.querySelector("#gridButton");
const listButton = document.querySelector("#listButton");
const cardsContainer = document.querySelector("#cards");
const jsonPath = "data/coming.json";

if (gridButton && listButton && cardsContainer) {
    gridButton.addEventListener("click", () => {
        cardsContainer.className = "grid-view";
        gridButton.classList.add("active");
        listButton.classList.remove("active");
    });

    listButton.addEventListener("click", () => {
        cardsContainer.className = "list-view";
        listButton.classList.add("active");
        gridButton.classList.remove("active");
    });
}

async function getComingData() {
    try {
        const response = await fetch(jsonPath);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        if (cardsContainer) {
            cardsContainer.className = "grid-view";
        }
        displayPlants(data); // <-- Change data.comingSoon to data
    } catch (error) {
        console.error("Error fetching data:", error);
        if (cardsContainer) {
            cardsContainer.innerHTML = `<p class="error-msg">Failed to load upcoming plants. Please try again later.</p>`;
        }
    }
}


const displayPlants = (plants) => {
    if (!cardsContainer) return;
    cardsContainer.innerHTML = "";

    plants.forEach((plant) => {
        let card = document.createElement("section");
        card.className = "plant-card";

        let topHeader = document.createElement("div");
        topHeader.className = "card-top-header";

        let name = document.createElement("h2");
        name.textContent = plant.name;

        let typeLabel = document.createElement("p");
        typeLabel.className = "plant-type";
        typeLabel.textContent = plant.type;

        topHeader.appendChild(name);
        topHeader.appendChild(typeLabel);

        let detailsContainer = document.createElement("div");
        detailsContainer.className = "plant-details";

        let image = document.createElement("img");
        image.setAttribute("src", `images/${plant.image}`);
        image.setAttribute("alt", plant.name);
        image.setAttribute("width", "300");
        image.setAttribute("height", "300");
        image.setAttribute("loading", "lazy");

        let infoFieldsWrapper = document.createElement("div");
        infoFieldsWrapper.className = "info-fields-wrapper";

        let cost = document.createElement("p");
        cost.className = "cost";
        cost.textContent = `$${plant.cost.toFixed(2)}`;

        infoFieldsWrapper.appendChild(cost);

        detailsContainer.appendChild(image);
        detailsContainer.appendChild(infoFieldsWrapper);

        card.appendChild(topHeader);
        card.appendChild(detailsContainer);

        cardsContainer.appendChild(card);
    });
};

getComingData();
