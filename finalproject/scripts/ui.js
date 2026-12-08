// ui.js - builds all the html on the page

import { addFavorite, removeFavorite, checkFavorite } from './storage.js';

// render the scooter cards
export function showScooters(scooters, targetId) {
  const container = document.getElementById(targetId);
  if (!container) {
    return;
  }

  container.innerHTML = '';

  if (scooters.length === 0) {
    container.innerHTML = '<p class="empty-msg">No scooters match your filter. Try changing it.</p>';
    return;
  }

  scooters.forEach(function(scooter) {
    const card = document.createElement('div');
    card.className = 'scooter-card';

    let favText = '\u2606 Favorite';
    let favClass = '';

    if (checkFavorite(scooter.id)) {
      favText = '\u2605 Favorited';
      favClass = ' faved';
    }

    let stockClass = 'out';
    let stockText = 'Out of Stock';
    if (scooter.in_stock) {
      stockClass = 'in';
      stockText = 'In Stock';
    }

    card.innerHTML = `
      <img src="${scooter.image}" alt="${scooter.name}" loading="lazy" width="300" height="200">
      <div class="card-info">
        <h3>${scooter.name}</h3>
        <p class="brand-name">${scooter.brand}</p>
        <p class="price">&#8358;${scooter.price.toLocaleString()}</p>
        <p class="specs">${scooter.range_km} km range | ${scooter.top_speed_kmh} km/h</p>
        <p class="stock ${stockClass}">${stockText}</p>
        <div class="btn-row">
          <button class="details-btn" data-id="${scooter.id}">View Details</button>
          <button class="fav-btn${favClass}" data-id="${scooter.id}">${favText}</button>
        </div>
      </div>
    `;

    container.appendChild(card);
  });

  // attach click listeners
  const detailButtons = container.querySelectorAll('.details-btn');
  detailButtons.forEach(function(btn) {
    btn.addEventListener('click', function(e) {
      const id = Number(e.target.dataset.id);
      const found = scooters.find(function(s) {
        return s.id === id;
      });
      if (found) {
        openDetails(found);
      }
    });
  });

  const favButtons = container.querySelectorAll('.fav-btn');
  favButtons.forEach(function(btn) {
    btn.addEventListener('click', function(e) {
      const id = Number(e.target.dataset.id);
      if (checkFavorite(id)) {
        removeFavorite(id);
        e.target.textContent = '\u2606 Favorite';
        e.target.classList.remove('faved');
      } else {
        addFavorite(id);
        e.target.textContent = '\u2605 Favorited';
        e.target.classList.add('faved');
      }
    });
  });
}

// show weather data
export function showWeather(data, targetId) {
  const box = document.getElementById(targetId);
  if (!box) {
    return;
  }

  if (!data || !data.main) {
    box.innerHTML = '<p>Weather data not available right now.</p>';
    return;
  }

  const temp = Math.round(data.main.temp);
  const desc = data.weather[0].description;
  const capitalizedDesc = desc.charAt(0).toUpperCase() + desc.slice(1);

  box.innerHTML = `
    <h3>Ibadan Weather</h3>
    <p class="weather-temp">${temp}&deg;C</p>
    <p>${capitalizedDesc}</p>
    <p class="weather-small">Wind: ${data.wind.speed} m/s | Humidity: ${data.main.humidity}%</p>
  `;
}

export function openDetails(scooter) {
  const modal = document.getElementById('details-modal');
  const body = document.getElementById('modal-body');
  if (!modal || !body) {
    return;
  }

  let stockText = 'Out of Stock';
  if (scooter.in_stock) {
    stockText = 'In Stock';
  }

  body.innerHTML = `
    <h2>${scooter.name}</h2>
    <img src="${scooter.image}" alt="${scooter.name}" width="300" height="200">
    <p><strong>Brand:</strong> ${scooter.brand}</p>
    <p><strong>Price:</strong> &#8358;${scooter.price.toLocaleString()}</p>
    <p><strong>Range:</strong> ${scooter.range_km} km</p>
    <p><strong>Top Speed:</strong> ${scooter.top_speed_kmh} km/h</p>
    <p><strong>Description:</strong> ${scooter.description}</p>
    <p><strong>Availability:</strong> ${stockText}</p>
  `;

  modal.showModal();
}

export function closeDetails() {
  const modal = document.getElementById('details-modal');
  if (modal) {
    modal.close();
  }
}