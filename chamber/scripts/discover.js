import { discoverItems } from "../data/discover.mjs";

// track last visit in localstorage
const visitBanner = document.querySelector("#visit-banner");
const visitKey = "ibadanDiscoverLastVisit";
const dayInMs = 1000 * 60 * 60 * 24;

if (visitBanner) {
  const now = Date.now();
  const prevVisit = Number(localStorage.getItem(visitKey));
  let msg = "Welcome! Let us know if you have any questions.";

  if (prevVisit) {
    const diffDays = Math.floor((now - prevVisit) / dayInMs);
    if (diffDays < 1) {
      msg = "Back so soon! Awesome!";
    } else if (diffDays === 1) {
      msg = "You last visited 1 day ago.";
    } else {
      msg = `You last visited ${diffDays} days ago.`;
    }
  }

  visitBanner.textContent = msg;
  localStorage.setItem(visitKey, String(now));
}

// build cards from discoverItems
const grid = document.querySelector("#discover-grid");
const dialog = document.querySelector("#discover-modal");
const dialogTitle = document.querySelector("#modal-title");
const dialogAddress = document.querySelector("#modal-address");
const dialogDetails = document.querySelector("#modal-details");
const closeBtn = document.querySelector("#close-discover-modal");

if (grid) {
  discoverItems.forEach((item, i) => {
    const card = document.createElement("article");
    card.className = `discover-card card-${i + 1}`;

    const h2 = document.createElement("h2");
    h2.textContent = item.name;

    const figure = document.createElement("figure");
    const img = document.createElement("img");
    img.src = item.image;
    img.alt = item.name;
    img.width = 300;
    img.height = 200;
    if (i >= 2) {
      img.loading = "lazy";
    }
    figure.appendChild(img);

    const addr = document.createElement("address");
    addr.textContent = item.address;

    const desc = document.createElement("p");
    desc.textContent = item.description;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "learn-more-btn";
    btn.textContent = "Learn More";
    btn.addEventListener("click", () => {
      dialogTitle.textContent = item.name;
      dialogAddress.textContent = item.address;
      dialogDetails.textContent = item.details;
      dialog.showModal();
    });

    card.append(h2, figure, addr, desc, btn);
    grid.appendChild(card);
  });
}

if (closeBtn && dialog) {
  closeBtn.addEventListener("click", () => {
    dialog.close();
  });
}