// Marketplace & Browse Page Interactivity
// Handles listing filtering, sorting, and card rendering

import { SAMPLE_LISTINGS, BRANDS, CONDITIONS } from './data.js';

const listingsGrid = document.getElementById('listings-grid');
const emptyState = document.getElementById('empty-state');
const resultsCount = document.getElementById('results-count');

// Filter state
const state = {
  searchQuery: '',
  dealTypes: [],
  brands: [],
  conditions: [],
  maxPrice: 3500,
  minBattery: 80,
  verifiedImeiOnly: false,
  originalPartsOnly: false,
  sortBy: 'newest'
};

// URL parameters (from search overlay / nav links)
const urlParams = new URLSearchParams(window.location.search);
if (urlParams.get('q')) {
  state.searchQuery = urlParams.get('q').toLowerCase();
}
if (urlParams.get('deal')) {
  const dealType = urlParams.get('deal');
  if (dealType === 'buy') state.dealTypes.push('buy', 'buy_or_swap');
  if (dealType === 'swap') state.dealTypes.push('swap', 'buy_or_swap');
}

function formatPrice(price) {
  return `RM${price.toLocaleString('en-US')}`;
}

function getDeviceSvg(brand, model) {
  const brandColors = {
    'Apple': '#f5f5f7',
    'Samsung': '#8f98a0',
    'Google': '#ffffff',
    'Xiaomi': '#1d1d1f',
    'OnePlus': '#d83b01',
    'Oppo': '#006325',
    'Vivo': '#111827'
  };
  const color = brandColors[brand] || '#e5e7eb';

  return `
    <svg viewBox="0 0 140 280" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="20" y="10" width="100" height="260" rx="24" stroke="rgba(255,255,255,0.25)" stroke-width="2"/>
      <rect x="26" y="16" width="88" height="248" rx="18" fill="${color}" opacity="0.05"/>
      <circle cx="70" cy="45" r="8" stroke="rgba(255,255,255,0.4)" stroke-width="1.5"/>
      <line x1="40" y1="240" x2="100" y2="240" stroke="rgba(255,255,255,0.2)" stroke-width="2" stroke-linecap="round"/>
      <text x="70" y="140" font-family="monospace" font-size="10" fill="rgba(255,255,255,0.6)" text-anchor="middle">${brand}</text>
      <text x="70" y="155" font-family="monospace" font-size="8" fill="rgba(255,255,255,0.4)" text-anchor="middle">${model}</text>
    </svg>
  `;
}

function getImeiStateBadge(imeState) {
  const labels = {
    'externally_checked': 'CHECKED',
    'declared': 'DECLARED',
    'not_provided': 'NOT PROVIDED'
  };
  const colors = {
    'externally_checked': 'badge-green',
    'declared': 'badge-neutral',
    'not_provided': 'badge-red'
  };

  const colorClass = colors[imeState] || 'badge-neutral';
  return `<span class="status-badge ${colorClass}"><span class="status-dot"></span>${labels[imeState]}</span>`;
}

function getDealTypeBadge(dealType) {
  const map = {
    'buy': { label: 'BUY ONLY', class: 'badge-red' },
    'swap': { label: 'SWAP ONLY', class: 'badge-cyan' },
    'buy_or_swap': { label: 'BUY / SWAP', class: 'badge-green' }
  };
  const info = map[dealType];
  return `<span class="deal-badge ${info.class}">${info.label}</span>`;
}

function renderCard(listing, index) {
  const card = document.createElement('article');
  card.className = 'device-card reveal';
  card.style.setProperty('--stagger-index', index % 4);

  card.innerHTML = `
    <a href="listing.html?id=${listing.id}" class="device-card-link" aria-label="View details for ${listing.model}">
      <div class="device-card-visual">
        ${getDeviceSvg(listing.brand, listing.model)}
      </div>
      <div class="device-card-body">
        <div class="device-card-header">
          <div>
            <p class="device-card-brand">${listing.brand} • ${listing.variant}</p>
            <h3 class="device-card-title">${listing.model}</h3>
          </div>
          ${getDealTypeBadge(listing.dealType)}
        </div>

        <div class="device-card-specs">
          <span class="spec-pill">${listing.storage}</span>
          <span class="spec-pill">${listing.color}</span>
          <span class="spec-pill spec-pill-grade">${listing.condition}</span>
        </div>

        <div class="device-card-meta">
          <div class="meta-item">
            <span class="meta-label">Battery</span>
            <span class="meta-value">${listing.battery}%</span>
          </div>
          <div class="meta-item">
            <span class="meta-label">IMEI</span>
            ${getImeiStateBadge(listing.imeiState)}
          </div>
          <div class="meta-item">
            <span class="meta-label">Parts</span>
            <span class="meta-value">${listing.repair === 'original_components' ? 'Original' : 'Replaced'}</span>
          </div>
        </div>

        <p class="device-card-description">${listing.description}</p>
      </div>

      <div class="device-card-footer">
        <div class="seller-info">
          <div class="seller-avatar">${listing.seller.initials}</div>
          <div>
            <p class="seller-name">${listing.seller.name}</p>
            <p class="seller-meta">${listing.seller.trades} trades • ${listing.seller.responseTime} response</p>
          </div>
        </div>
        <div class="device-price"><span class="device-price-currency">RM</span>${listing.price.toLocaleString('en-US')}</div>
      </div>
    </a>
  `;

  return card;
}

function filterListings() {
  return SAMPLE_LISTINGS.filter(l => {
    if (state.searchQuery) {
      const haystack = `${l.brand} ${l.model} ${l.storage} ${l.color} ${l.condition} ${l.price}`.toLowerCase();
      if (!haystack.includes(state.searchQuery)) return false;
    }
    if (state.dealTypes.length > 0 && !state.dealTypes.includes(l.dealType)) return false;
    if (state.brands.length > 0 && !state.brands.includes(l.brand)) return false;
    if (state.conditions.length > 0 && !state.conditions.includes(l.condition)) return false;
    if (l.price > state.maxPrice) return false;
    if (l.battery < state.minBattery) return false;
    if (state.verifiedImeiOnly && l.imeiState !== 'externally_checked') return false;
    if (state.originalPartsOnly && l.repair !== 'original_components') return false;
    return true;
  });
}

function sortListings(listings) {
  const sorted = [...listings];
  switch (state.sortBy) {
    case 'price-asc':
      sorted.sort((a, b) => a.price - b.price);
      break;
    case 'price-desc':
      sorted.sort((a, b) => b.price - a.price);
      break;
    case 'battery':
      sorted.sort((a, b) => b.battery - a.battery);
      break;
    case 'trades':
      sorted.sort((a, b) => b.seller.trades - a.seller.trades);
      break;
    case 'newest':
    default:
      sorted.sort((a, b) => b.id - a.id);
      break;
  }
  return sorted;
}

function updateListings() {
  const filtered = filterListings();
  const sorted = sortListings(filtered);

  listingsGrid.innerHTML = '';

  if (sorted.length === 0) {
    emptyState.hidden = false;
    listingsGrid.hidden = true;
  } else {
    emptyState.hidden = true;
    listingsGrid.hidden = false;
    sorted.forEach((listing, index) => {
      listingsGrid.appendChild(renderCard(listing, index));
    });
  }

  resultsCount.textContent = `${sorted.length} listing${sorted.length === 1 ? '' : 's'} found`;

  triggerScrollReveals();
}

function populateFilters() {
  const brandContainer = document.getElementById('brand-filters');
  BRANDS.forEach(brand => {
    const label = document.createElement('label');
    label.className = 'filter-option';
    label.innerHTML = `<input type="checkbox" name="brand" value="${brand}"> ${brand}`;
    label.querySelector('input').addEventListener('change', (e) => {
      if (e.target.checked) {
        state.brands.push(brand);
      } else {
        state.brands = state.brands.filter(b => b !== brand);
      }
      updateListings();
    });
    brandContainer.appendChild(label);
  });

  const conditionContainer = document.getElementById('condition-filters');
  CONDITIONS.forEach(condition => {
    const label = document.createElement('label');
    label.className = 'filter-option';
    label.innerHTML = `<input type="checkbox" name="condition" value="${condition}"> ${condition}`;
    label.querySelector('input').addEventListener('change', (e) => {
      if (e.target.checked) {
        state.conditions.push(condition);
      } else {
        state.conditions = state.conditions.filter(c => c !== condition);
      }
      updateListings();
    });
    conditionContainer.appendChild(label);
  });

  const priceRange = document.getElementById('price-range');
  const priceOutput = document.getElementById('price-output');
  priceRange.addEventListener('input', (e) => {
    state.maxPrice = parseInt(e.target.value);
    priceOutput.textContent = formatPrice(state.maxPrice);
  });
  priceRange.addEventListener('change', () => updateListings());

  const batteryRange = document.getElementById('battery-range');
  const batteryOutput = document.getElementById('battery-output');
  batteryRange.addEventListener('input', (e) => {
    state.minBattery = parseInt(e.target.value);
    batteryOutput.textContent = `${state.minBattery}%+`;
  });
  batteryRange.addEventListener('change', () => updateListings());

  const verifiedImei = document.getElementById('verified-imei');
  verifiedImei.addEventListener('change', (e) => {
    state.verifiedImeiOnly = e.target.checked;
    updateListings();
  });

  const originalParts = document.getElementById('original-parts');
  originalParts.addEventListener('change', (e) => {
    state.originalPartsOnly = e.target.checked;
    updateListings();
  });

  document.querySelectorAll('input[name="dealType"]').forEach(cb => {
    cb.addEventListener('change', (e) => {
      if (e.target.checked) {
        state.dealTypes.push(e.target.value);
      } else {
        state.dealTypes = state.dealTypes.filter(t => t !== e.target.value);
      }
      updateListings();
    });
  });

  const sortSelect = document.getElementById('sort-select');
  sortSelect.addEventListener('change', (e) => {
    state.sortBy = e.target.value;
    updateListings();
  });

  const clearBtn = document.getElementById('clear-filters');
  clearBtn.addEventListener('click', () => {
    state.dealTypes = [];
    state.brands = [];
    state.conditions = [];
    state.maxPrice = 3500;
    state.minBattery = 80;
    state.verifiedImeiOnly = false;
    state.originalPartsOnly = false;

    document.querySelectorAll('.filter-sidebar input[type="checkbox"]').forEach(cb => cb.checked = false);
    priceRange.value = 3500;
    priceOutput.textContent = 'RM3,500';
    batteryRange.value = 80;
    batteryOutput.textContent = '80%+';

    updateListings();
  });

  const resetBtn = document.getElementById('reset-search-btn');
  resetBtn.addEventListener('click', () => {
    window.location.href = 'browse.html';
  });
}

function triggerScrollReveals() {
  const reveals = document.querySelectorAll('.reveal:not(.revealed)');
  if (!('IntersectionObserver' in window)) {
    reveals.forEach(r => r.classList.add('revealed'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.05, rootMargin: '0px 0px -40px 0px' });

  reveals.forEach(el => observer.observe(el));
}

document.addEventListener('DOMContentLoaded', () => {
  populateFilters();
  updateListings();
});
