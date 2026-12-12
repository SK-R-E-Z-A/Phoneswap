// Swap & Cash Difference Simulator (only on swap-simulator.html)
const offeredModel = document.getElementById('sim-offered-model');
if (offeredModel) {

const offeredCondition = document.getElementById('sim-offered-condition');
const targetModel = document.getElementById('sim-target-model');
const escrowTier = document.getElementById('sim-escrow-tier');
const offeredValueEl = document.getElementById('offered-final-value');
const targetValueEl = document.getElementById('target-final-value');
const resultBanner = document.getElementById('simulator-result');

function parseSelection(el) {
  const [value, label] = el.value.split('|');
  return { value: parseFloat(value), label };
}

function formatRM(amount) {
  return `RM${Math.round(amount).toLocaleString('en-US')}`;
}

function render() {
  const offered = parseSelection(offeredModel);
  const conditionFactor = parseFloat(offeredCondition.value);
  const target = parseSelection(targetModel);
  const escrowFee = parseFloat(escrowTier.value);

  const offeredFinal = offered.value * conditionFactor;
  const targetFinal = target.value;
  const diff = targetFinal - offeredFinal;

  offeredValueEl.textContent = formatRM(offeredFinal);
  targetValueEl.textContent = formatRM(targetFinal);

  let verdict, breakdown;

  if (diff > 0) {
    verdict = `<span style="color: var(--signal-red);">CASH TOP-UP REQUIRED</span>`;
    breakdown = `
      <div>You pay <strong>${formatRM(diff)}</strong> cash top-up to close the gap, plus <strong>${formatRM(escrowFee)}</strong> escrow inspection.</div>
      <div>Total payable at handover: <strong style="color: var(--text-primary);">${formatRM(diff + escrowFee)}</strong></div>
    `;
  } else if (diff < 0) {
    verdict = `<span style="color: var(--verified-green);">CASH DIFFERENCE RECEIVED</span>`;
    breakdown = `
      <div>You receive <strong>${formatRM(Math.abs(diff))}</strong> from the target owner to balance the exchange.</div>
      <div>Escrow inspection fee (<strong>${formatRM(escrowFee)}</strong>) is settled separately via platform checkout.</div>
    `;
  } else {
    verdict = `<span style="color: var(--exchange-cyan, var(--signal-cyan));">PERFECT 1:1 EXCHANGE</span>`;
    breakdown = `<div>No cash difference. Devices trade at equivalent value — only the ${formatRM(escrowFee)} inspection fee applies.</div>`;
  }

  resultBanner.innerHTML = `
    <p style="font-family: var(--font-mono); font-size: 0.75rem; letter-spacing: 0.1em; color: var(--text-tertiary); margin-bottom: var(--space-sm);">SIMULATOR VERDICT</p>
    <h2 style="font-size: 1.25rem; margin-bottom: var(--space-md);">${verdict}</h2>
    <p style="color: var(--text-secondary); font-size: 0.9375rem; line-height: 1.6; max-width: 520px; margin: 0 auto var(--space-lg);">${breakdown}</p>
    <div style="display: flex; gap: var(--space-md); justify-content: center; flex-wrap: wrap;">
      <a class="btn btn-primary" style="padding: 10px 20px;" href="browse.html?deal=buy_or_swap">Browse ${target.label} Listings</a>
      <a class="btn btn-secondary" style="padding: 10px 20px;" href="listing.html?id=1">View Sample Swap Listing</a>
    </div>
  `;
}

[offeredModel, offeredCondition, targetModel, escrowTier].forEach(el =>
  el.addEventListener('change', render)
);

document.addEventListener('DOMContentLoaded', render);

}
