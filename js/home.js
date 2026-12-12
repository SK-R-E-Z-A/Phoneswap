import { SAMPLE_LISTINGS } from './data.js';

const DEALS = { buy: ['BUY ONLY', 'badge-red'], swap: ['SWAP ONLY', 'badge-cyan'], buy_or_swap: ['BUY / SWAP', 'badge-green'] };

function card(l) {
  const [label, cls] = DEALS[l.dealType];
  return `
    <article class="device-card">
      <a href="listing.html?id=${l.id}" class="device-card-link" aria-label="View ${l.brand} ${l.model}">
        <div class="device-card-header">
          <div>
            <p class="device-card-brand">${l.brand} · ${l.storage}</p>
            <h3 class="device-card-title">${l.model}</h3>
          </div>
          <span class="status-badge ${cls}">${label}</span>
        </div>
        <div class="device-card-body">
          <div class="device-card-specs">
            <span class="spec-pill spec-pill-grade">${l.condition}</span>
            <span class="spec-pill">${l.color}</span>
            <span class="spec-pill">${l.battery}% battery</span>
          </div>
          <p class="device-card-description">${l.description}</p>
        </div>
        <div class="device-card-footer">
          <div class="seller-info">
            <div class="seller-avatar">${l.seller.initials}</div>
            <div>
              <p class="seller-name">${l.seller.name}</p>
              <p class="seller-meta">${l.seller.trades} trades</p>
            </div>
          </div>
          <div class="device-price"><span class="device-price-currency">RM</span>${l.price.toLocaleString('en-US')}</div>
        </div>
      </a>
    </article>`;
}

const grid = document.getElementById('featured-grid');
if (grid) grid.innerHTML = SAMPLE_LISTINGS.slice(0, 4).map(card).join('');

// Static swap preview — real calculator lives on swap-simulator.html
const sim = document.getElementById('simulator');
if (sim) {
  sim.innerHTML = `
    <div class="swap-devices">
      <div class="swap-device">
        <p class="swap-device-name">iPhone 15 Pro</p>
        <p class="swap-device-specs">128GB · Mint · 92%</p>
      </div>
      <div class="swap-connection"><p class="swap-connection-label">SWAP</p></div>
      <div class="swap-device">
        <p class="swap-device-name">Galaxy S24 Ultra</p>
        <p class="swap-device-specs">256GB · Good · 95%</p>
      </div>
    </div>
    <div class="swap-cash">
      <span class="swap-cash-label">CASH TOP-UP</span>
      <span class="swap-cash-amount">RM250</span>
    </div>
    <a class="btn btn-primary" style="width:100%; margin-top: var(--space-lg); text-align:center;" href="swap-simulator.html">Run the full calculator</a>`;
}
