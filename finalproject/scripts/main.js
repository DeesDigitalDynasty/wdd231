import { getScooters, getWeather } from './api.js';
import { showScooters, showWeather, closeDetails } from './ui.js';

async function start() {

  
  const weatherBox = document.getElementById('weather-box');
  if (weatherBox) {
    const weatherData = await getWeather();
    showWeather(weatherData, 'weather-box');
  }

  // scooter grid 
  const grid = document.getElementById('scooter-grid');
  if (grid) {
    const scooters = await getScooters();
    showScooters(scooters, 'scooter-grid');

    // filter button
    const filterBtn = document.getElementById('filter-btn');
    if (filterBtn) {
      filterBtn.addEventListener('click', function() {
        const brand = document.getElementById('brand-select').value;
        const maxPrice = document.getElementById('price-input').value;

        const filtered = scooters.filter(function(s) {
          let brandOk = false;
          if (brand === 'all' || s.brand === brand) {
            brandOk = true;
          }

          let priceOk = true;
          if (maxPrice && s.price > Number(maxPrice)) {
            priceOk = false;
          }

          return brandOk && priceOk;
        });

        showScooters(filtered, 'scooter-grid');
      });
    }
  }

  // modal close 
  const closeBtn = document.getElementById('close-modal');
  if (closeBtn) {
    closeBtn.addEventListener('click', closeDetails);
  }

  const modal = document.getElementById('details-modal');
  if (modal) {
    modal.addEventListener('click', function(e) {
      if (e.target === modal) {
        closeDetails();
      }
    });
  }

  // hamburger menu
  const menuBtn = document.getElementById('menu-btn');
  if (menuBtn) {
    menuBtn.addEventListener('click', function() {
      const nav = document.getElementById('main-nav');
      nav.classList.toggle('open');
    });
  }

  const yearSpan = document.getElementById('year');
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }
}

document.addEventListener('DOMContentLoaded', start);