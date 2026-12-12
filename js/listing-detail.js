// Listing Detail Page Interactivity & Offer Modal

import { SAMPLE_LISTINGS } from './data.js';

const urlParams = new URLSearchParams(window.location.search);
const listingId = parseInt(urlParams.get('id')) || 1;

const container = document.getElementById('listing-detail-content');
const offerModal = document.getElementById('offer-modal');
const closeModal = document.getElementById('close-modal');
const modalTitle = document.getElementById('modal-title');
const modalBody = document.getElementById('modal-body');

const listing = SAMPLE_LISTINGS.find(l => l.id === listingId) || SAMPLE_LISTINGS[0];

function formatPrice(price) {
  return `RM${price.toLocaleString('en-US')}`;
}

function renderListingDetail() {
  document.title = `${listing.brand} ${listing.model} | Kinetic Exchange`;

  container.innerHTML = `
    <div class="breadcrumb" style="margin-bottom: var(--space-lg);">
      <a href="browse.html" style="color: var(--text-tertiary); font-size: 0.875rem;">← Back to Marketplace</a>
    </div>

    <div class="listing-grid-detail" style="display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-xl); align-items: start;">
      <!-- Left: Visual & Gallery -->
      <div class="listing-visual-panel" style="background: var(--surface-elevated); border: 1px solid var(--border-structural); border-radius: var(--radius-lg); padding: var(--space-xl); text-align: center; position: relative;">
        <span class="deal-badge badge-cyan" style="position: absolute; top: var(--space-md); right: var(--space-md);">${listing.dealType.toUpperCase()}</span>
        <div style="max-width: 240px; margin: 0 auto; padding: var(--space-xl) 0;">
          ${getDeviceSvg(listing.brand, listing.model)}
        </div>
        <div style="display: flex; gap: var(--space-sm); justify-content: center; margin-top: var(--space-md);">
          <span class="spec-pill">${listing.storage}</span>
          <span class="spec-pill">${listing.color}</span>
          <span class="spec-pill">${listing.condition} Condition</span>
        </div>
      </div>

      <!-- Right: Specs & Actions -->
      <div class="listing-info-panel">
        <p class="eyebrow">${listing.brand.toUpperCase()} • LISTING #${listing.id}</p>
        <h1 style="font-size: 2rem; margin-bottom: var(--space-sm);">${listing.model} (${listing.variant})</h1>
        <div class="device-price" style="font-size: 2rem; color: var(--signal-cyan); margin-bottom: var(--space-lg);">
          <span class="device-price-currency">RM</span>${listing.price.toLocaleString('en-US')}
        </div>

        <p style="color: var(--text-secondary); margin-bottom: var(--space-xl); line-height: 1.6;">${listing.description}</p>

        <!-- Verification Card -->
        <div style="background: var(--surface-elevated); border: 1px solid var(--border-structural); border-radius: var(--radius-md); padding: var(--space-lg); margin-bottom: var(--space-xl);">
          <h3 style="font-size: 0.9375rem; margin-bottom: var(--space-md); display: flex; align-items: center; gap: var(--space-sm);">
            <span class="status-dot verified" style="background: var(--verified-green); width: 8px; height: 8px; border-radius: 50%;"></span>
            Kinetic Verification & Hardware Report
          </h3>
          <ul style="list-style: none; display: flex; flex-direction: column; gap: var(--space-sm); font-size: 0.875rem;">
            <li style="display: flex; justify-content: space-between; border-bottom: 1px solid var(--border-subtle); padding-bottom: 6px;">
              <span style="color: var(--text-tertiary);">Battery Maximum Capacity</span>
              <strong style="color: var(--text-primary);">${listing.battery}% (Optimal health)</strong>
            </li>
            <li style="display: flex; justify-content: space-between; border-bottom: 1px solid var(--border-subtle); padding-bottom: 6px;">
              <span style="color: var(--text-tertiary);">IMEI / Serial Verification</span>
              <strong style="color: var(--verified-green);">${listing.imeiState === 'externally_checked' ? 'Externally Checked & Clean' : 'Declared Clean'}</strong>
            </li>
            <li style="display: flex; justify-content: space-between; border-bottom: 1px solid var(--border-subtle); padding-bottom: 6px;">
              <span style="color: var(--text-tertiary);">Component Authenticity</span>
              <strong style="color: var(--text-primary);">${listing.repair === 'original_components' ? '100% Original Factory Parts' : 'Verified Replacement'}</strong>
            </li>
            <li style="display: flex; justify-content: space-between;">
              <span style="color: var(--text-tertiary);">Network Lock Status</span>
              <strong style="color: var(--text-primary);">Factory Unlocked (Global)</strong>
            </li>
          </ul>
        </div>

        <!-- Seller Card -->
        <div style="display: flex; align-items: center; justify-content: space-between; background: var(--surface-elevated); border: 1px solid var(--border-structural); border-radius: var(--radius-md); padding: var(--space-md) var(--space-lg); margin-bottom: var(--space-xl);">
          <div style="display: flex; align-items: center; gap: var(--space-md);">
            <div class="seller-avatar" style="width: 48px; height: 48px; font-size: 1rem;">${listing.seller.initials}</div>
            <div>
              <h4 style="font-size: 1rem;">${listing.seller.name}</h4>
              <p style="font-size: 0.75rem; color: var(--text-tertiary);">${listing.seller.trades} successful trades • ${listing.seller.responseTime} avg response</p>
            </div>
          </div>
          <span style="font-family: var(--font-mono); font-size: 0.75rem; color: var(--verified-green); background: rgba(52, 211, 153, 0.1); padding: 4px 8px; border-radius: var(--radius-sm);">Verified Trader</span>
        </div>

        <!-- Action CTAs -->
        <div style="display: flex; gap: var(--space-md);">
          ${listing.dealType !== 'swap' ? `<button id="btn-buy" class="button-primary" style="flex: 1; text-align: center; padding: var(--space-md);">Buy Outright (${formatPrice(listing.price)})</button>` : ''}
          ${listing.dealType !== 'buy' ? `<button id="btn-swap" class="button-secondary" style="flex: 1; text-align: center; padding: var(--space-md); border-color: var(--signal-cyan); color: var(--signal-cyan);">Propose Swap with Cash Diff</button>` : ''}
        </div>
      </div>
    </div>
  `;

  // Bind actions
  const btnBuy = document.getElementById('btn-buy');
  if (btnBuy) {
    btnBuy.addEventListener('click', () => openOfferModal('buy'));
  }

  const btnSwap = document.getElementById('btn-swap');
  if (btnSwap) {
    btnSwap.addEventListener('click', () => openOfferModal('swap'));
  }
}

function getDeviceSvg(brand, model) {
  const brandColors = {
    'Apple': '#f5f5f7',
    'Samsung': '#8f98a0',
    'Google': '#ffffff',
    'Xiaomi': '#1d1d1f',
    'OnePlus': '#d83b01'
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

function openOfferModal(type) {
  offerModal.classList.add('open');
  if (type === 'buy') {
    modalTitle.textContent = `Confirm Purchase - ${listing.model}`;
    modalBody.innerHTML = `
      <p style="color: var(--text-secondary); margin-bottom: var(--space-lg);">You are initiating a direct purchase for <strong>${formatPrice(listing.price)}</strong> with escrow protection.</p>
      <div style="background: var(--bg-primary); padding: var(--space-md); border-radius: var(--radius-sm); margin-bottom: var(--space-lg); font-size: 0.875rem;">
        <div style="display: flex; justify-content: space-between; margin-bottom: 8px;"><span>Device Price</span><strong>${formatPrice(listing.price)}</strong></div>
        <div style="display: flex; justify-content: space-between; margin-bottom: 8px;"><span>Escrow Inspection Fee</span><strong>RM15.00</strong></div>
        <div style="display: flex; justify-content: space-between; border-top: 1px solid var(--border-subtle); paddingTop: 8px; color: var(--signal-cyan);"><span>Total Payable</span><strong>${formatPrice(listing.price + 15)}</strong></div>
      </div>
      <button id="confirm-purchase-btn" class="button-primary" style="width: 100%;">Proceed to Escrow Checkout</button>
    `;
    document.getElementById('confirm-purchase-btn').addEventListener('click', () => {
      alert('Order placed successfully! Redirecting to secure escrow checkout.');
      offerModal.classList.remove('open');
    });
  } else {
    modalTitle.textContent = `Propose Swap & Cash Difference`;
    modalBody.innerHTML = `
      <p style="color: var(--text-secondary); margin-bottom: var(--space-md);">Select your device to trade in for this <strong>${listing.model} (${formatPrice(listing.price)})</strong>:</p>
      <div style="margin-bottom: var(--space-md);">
        <label style="display: block; font-size: 0.75rem; color: var(--text-tertiary); margin-bottom: 4px;">YOUR DEVICE MODEL</label>
        <select id="swap-my-device" style="width: 100%; padding: 10px; background: var(--bg-primary); border: 1px solid var(--border-structural); color: white; border-radius: var(--radius-sm);">
          <option value="2200">iPhone 13 Pro (RM2,200 estimated value)</option>
          <option value="1800">Samsung Galaxy S22 Ultra (RM1,800 estimated value)</option>
          <option value="1500">Google Pixel 7 Pro (RM1,500 estimated value)</option>
          <option value="1100">iPhone 12 (RM1,100 estimated value)</option>
        </select>
      </div>
      <div id="cash-diff-calc" style="background: var(--bg-primary); padding: var(--space-md); border-radius: var(--radius-sm); margin-bottom: var(--space-lg); font-size: 0.875rem;">
        <!-- Calculated via JS -->
      </div>
      <button id="submit-swap-offer" class="button-primary" style="width: 100%;">Submit Swap Proposal</button>
    `;

    const selectDevice = document.getElementById('swap-my-device');
    const calcBox = document.getElementById('cash-diff-calc');

    function updateCalc() {
      const myVal = parseInt(selectDevice.value);
      const targetVal = listing.price;
      const diff = targetVal - myVal;
      if (diff > 0) {
        calcBox.innerHTML = `
          <div style="display: flex; justify-content: space-between; margin-bottom: 6px;"><span>Target Device Value</span><strong>${formatPrice(targetVal)}</strong></div>
          <div style="display: flex; justify-content: space-between; margin-bottom: 6px;"><span>Your Device Trade-in</span><strong>-${formatPrice(myVal)}</strong></div>
          <div style="display: flex; justify-content: space-between; border-top: 1px solid var(--border-subtle); paddingTop: 6px; color: var(--signal-red);"><span>Cash Top-up You Pay</span><strong>${formatPrice(diff)}</strong></div>
        `;
      } else {
        calcBox.innerHTML = `
          <div style="display: flex; justify-content: space-between; margin-bottom: 6px;"><span>Target Device Value</span><strong>${formatPrice(targetVal)}</strong></div>
          <div style="display: flex; justify-content: space-between; margin-bottom: 6px;"><span>Your Device Trade-in</span><strong>-${formatPrice(myVal)}</strong></div>
          <div style="display: flex; justify-content: space-between; border-top: 1px solid var(--border-subtle); paddingTop: 6px; color: var(--verified-green);"><span>Cash Difference You Receive</span><strong>${formatPrice(Math.abs(diff))}</strong></div>
        `;
      }
    }

    selectDevice.addEventListener('change', updateCalc);
    updateCalc();

    document.getElementById('submit-swap-offer').addEventListener('click', () => {
      alert('Swap proposal submitted successfully! The seller has been notified.');
      offerModal.classList.remove('open');
    });
  }
}

closeModal.addEventListener('click', () => offerModal.classList.remove('open'));
window.addEventListener('click', (e) => {
  if (e.target === offerModal) offerModal.classList.remove('open');
});

document.addEventListener('DOMContentLoaded', () => {
  renderListingDetail();
});
