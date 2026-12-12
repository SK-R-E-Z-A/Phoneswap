// Listing Studio Form Interactivity
import { BRANDS, CONDITIONS, SAMPLE_LISTINGS } from './data.js';

document.addEventListener('DOMContentLoaded', () => {
  const brandSelect = document.getElementById('brand');
  const conditionSelect = document.getElementById('condition');
  const listingForm = document.getElementById('listing-form');

  // Populate dropdowns
  BRANDS.forEach(brand => {
    const opt = document.createElement('option');
    opt.value = brand;
    opt.textContent = brand;
    brandSelect.appendChild(opt);
  });

  CONDITIONS.forEach(cond => {
    const opt = document.createElement('option');
    opt.value = cond;
    opt.textContent = cond;
    conditionSelect.appendChild(opt);
  });

  listingForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const formData = new FormData(listingForm);
    const newListing = {
      id: SAMPLE_LISTINGS.length + 1,
      brand: formData.get('brand'),
      model: formData.get('model'),
      variant: 'Standard',
      storage: '256GB',
      ram: '8GB',
      color: 'Standard',
      condition: formData.get('condition'),
      battery: 95,
      price: parseFloat(formData.get('price')) || 1000,
      dealType: 'buy_or_swap',
      carrier: 'Factory Unlocked',
      imeiState: formData.get('verifiedImei') ? 'externally_checked' : 'declared',
      lockState: 'declared_off',
      frpState: 'declared_off',
      repair: formData.get('originalParts') ? 'original_components' : 'unknown',
      seller: {
        name: 'You (Demo Trader)',
        initials: 'YD',
        accountAge: 'New',
        trades: 0,
        responseTime: '< 1h'
      },
      diagnostics: {
        display: 'Verified Good',
        touchscreen: 'Verified Good',
        frame: 'Clean',
        backGlass: 'Clean',
        cameras: 'Functional',
        speakers: 'Clear',
        microphone: 'Clear',
        buttons: 'Responsive',
        chargingPort: 'Clean',
        wirelessCharging: 'Working',
        biometrics: 'Working',
        wifiBluetooth: 'Working'
      },
      handover: 'In-person',
      description: formData.get('description') || 'No description provided.'
    };

    // Push to sample listings in memory / localStorage simulation
    SAMPLE_LISTINGS.unshift(newListing);

    alert(`Listing generated successfully! Listing #${newListing.id} is now live on the exchange.`);
    window.location.href = `listing.html?id=${newListing.id}`;
  });
});
