import { discoverItems } from "../data/discover.mjs";

// 1. Visitor last-visit message using localStorage and Date.now()
const visitBanner = document.querySelector("#visit-banner");
const STORAGE_KEY = "ibadanDiscoverLastVisit";
const msPerDay = 1000 * 60 * 60 * 24;

if (visitBanner) {
    const now = Date.now();
    const lastVisitRaw = localStorage.getItem(STORAGE_KEY);
    let message = "Welcome! Let us know if you have any questions.";

    if (lastVisitRaw !== null) {
        const lastVisit = Number(lastVisitRaw);
        if (!Number.isNaN(lastVisit)) {
            const elapsedMs = now - lastVisit;
            if (elapsedMs < msPerDay) {
                message = "Back so soon! Awesome!";
            } else {
                const daysAgo = Math.floor(elapsedMs / msPerDay);
                const unit = daysAgo === 1 ? "day" : "days";
                message = `You last visited ${daysAgo} ${unit} ago.`;
            }
        }
    }

    visitBanner.textContent = message;
    localStorage.setItem(STORAGE_KEY, String(now));
}

// 2. Render the 8 interest cards
const gridContainer = document.querySelector("#discover-grid");
const modal = document.querySelector("#discover-modal");
const modalTitle = document.querySelector("#modal-title");
const modalAddress = document.querySelector("#modal-address");
const modalDetails = document.querySelector("#modal-details");
const closeModalBtn = document.querySelector("#close-discover-modal");

if (gridContainer) {
    discoverItems.forEach((item, index) => {
        const card = document.createElement("article");
        card.className = `discover-card card-${index + 1}`;

        const title = document.createElement("h2");
        title.textContent = item.name;

        const figure = document.createElement("figure");
        const img = document.createElement("img");
        img.src = item.image;
        img.alt = item.name;
        img.width = 300;
        img.height = 200;
        img.loading = index < 2 ? "eager" : "lazy";
        figure.appendChild(img);

        const address = document.createElement("address");
        address.textContent = item.address;

        const description = document.createElement("p");
        description.textContent = item.description;

        const button = document.createElement("button");
        button.type = "button";
        button.className = "learn-more-btn";
        button.textContent = "learn more";
        button.addEventListener("click", () => {
            if (modal && typeof modal.showModal === "function") {
                modalTitle.textContent = item.name;
                modalAddress.textContent = item.address;
                modalDetails.textContent = item.details;
                modal.showModal();
            }
        });

        card.append(title, figure, address, description, button);
        gridContainer.appendChild(card);
    });
}

if (closeModalBtn && modal) {
    closeModalBtn.addEventListener("click", () => modal.close());
}