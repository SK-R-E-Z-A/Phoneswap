import"./app-Exu4y2Hu.js";import{S as c}from"./data-DsTtOmbj.js";const g=new URLSearchParams(window.location.search),y=parseInt(g.get("id"))||1,u=document.getElementById("listing-detail-content"),s=document.getElementById("offer-modal"),b=document.getElementById("close-modal"),p=document.getElementById("modal-title"),m=document.getElementById("modal-body"),e=c.find(t=>t.id===y)||c[0];function a(t){return`RM${t.toLocaleString("en-US")}`}function f(){document.title=`${e.brand} ${e.model} | Kinetic Exchange`,u.innerHTML=`
    <div class="breadcrumb" style="margin-bottom: var(--space-lg);">
      <a href="browse.html" style="color: var(--text-tertiary); font-size: 0.875rem;">← Back to Marketplace</a>
    </div>

    <div class="listing-grid-detail" style="display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-xl); align-items: start;">
      <!-- Left: Visual & Gallery -->
      <div class="listing-visual-panel" style="background: var(--surface-elevated); border: 1px solid var(--border-structural); border-radius: var(--radius-lg); padding: var(--space-xl); text-align: center; position: relative;">
        <span class="deal-badge badge-cyan" style="position: absolute; top: var(--space-md); right: var(--space-md);">${e.dealType.toUpperCase()}</span>
        <div style="max-width: 240px; margin: 0 auto; padding: var(--space-xl) 0;">
          ${x(e.brand,e.model)}
        </div>
        <div style="display: flex; gap: var(--space-sm); justify-content: center; margin-top: var(--space-md);">
          <span class="spec-pill">${e.storage}</span>
          <span class="spec-pill">${e.color}</span>
          <span class="spec-pill">${e.condition} Condition</span>
        </div>
      </div>

      <!-- Right: Specs & Actions -->
      <div class="listing-info-panel">
        <p class="eyebrow">${e.brand.toUpperCase()} • LISTING #${e.id}</p>
        <h1 style="font-size: 2rem; margin-bottom: var(--space-sm);">${e.model} (${e.variant})</h1>
        <div class="device-price" style="font-size: 2rem; color: var(--signal-cyan); margin-bottom: var(--space-lg);">
          <span class="device-price-currency">RM</span>${e.price.toLocaleString("en-US")}
        </div>

        <p style="color: var(--text-secondary); margin-bottom: var(--space-xl); line-height: 1.6;">${e.description}</p>

        <!-- Verification Card -->
        <div style="background: var(--surface-elevated); border: 1px solid var(--border-structural); border-radius: var(--radius-md); padding: var(--space-lg); margin-bottom: var(--space-xl);">
          <h3 style="font-size: 0.9375rem; margin-bottom: var(--space-md); display: flex; align-items: center; gap: var(--space-sm);">
            <span class="status-dot verified" style="background: var(--verified-green); width: 8px; height: 8px; border-radius: 50%;"></span>
            Kinetic Verification & Hardware Report
          </h3>
          <ul style="list-style: none; display: flex; flex-direction: column; gap: var(--space-sm); font-size: 0.875rem;">
            <li style="display: flex; justify-content: space-between; border-bottom: 1px solid var(--border-subtle); padding-bottom: 6px;">
              <span style="color: var(--text-tertiary);">Battery Maximum Capacity</span>
              <strong style="color: var(--text-primary);">${e.battery}% (Optimal health)</strong>
            </li>
            <li style="display: flex; justify-content: space-between; border-bottom: 1px solid var(--border-subtle); padding-bottom: 6px;">
              <span style="color: var(--text-tertiary);">IMEI / Serial Verification</span>
              <strong style="color: var(--verified-green);">${e.imeiState==="externally_checked"?"Externally Checked & Clean":"Declared Clean"}</strong>
            </li>
            <li style="display: flex; justify-content: space-between; border-bottom: 1px solid var(--border-subtle); padding-bottom: 6px;">
              <span style="color: var(--text-tertiary);">Component Authenticity</span>
              <strong style="color: var(--text-primary);">${e.repair==="original_components"?"100% Original Factory Parts":"Verified Replacement"}</strong>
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
            <div class="seller-avatar" style="width: 48px; height: 48px; font-size: 1rem;">${e.seller.initials}</div>
            <div>
              <h4 style="font-size: 1rem;">${e.seller.name}</h4>
              <p style="font-size: 0.75rem; color: var(--text-tertiary);">${e.seller.trades} successful trades • ${e.seller.responseTime} avg response</p>
            </div>
          </div>
          <span style="font-family: var(--font-mono); font-size: 0.75rem; color: var(--verified-green); background: rgba(52, 211, 153, 0.1); padding: 4px 8px; border-radius: var(--radius-sm);">Verified Trader</span>
        </div>

        <!-- Action CTAs -->
        <div style="display: flex; gap: var(--space-md);">
          ${e.dealType!=="swap"?`<button id="btn-buy" class="button-primary" style="flex: 1; text-align: center; padding: var(--space-md);">Buy Outright (${a(e.price)})</button>`:""}
          ${e.dealType!=="buy"?'<button id="btn-swap" class="button-secondary" style="flex: 1; text-align: center; padding: var(--space-md); border-color: var(--signal-cyan); color: var(--signal-cyan);">Propose Swap with Cash Diff</button>':""}
        </div>
      </div>
    </div>
  `;const t=document.getElementById("btn-buy");t&&t.addEventListener("click",()=>v("buy"));const r=document.getElementById("btn-swap");r&&r.addEventListener("click",()=>v("swap"))}function x(t,r){return`
    <svg viewBox="0 0 140 280" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="20" y="10" width="100" height="260" rx="24" stroke="rgba(255,255,255,0.25)" stroke-width="2"/>
      <rect x="26" y="16" width="88" height="248" rx="18" fill="${{Apple:"#f5f5f7",Samsung:"#8f98a0",Google:"#ffffff",Xiaomi:"#1d1d1f",OnePlus:"#d83b01"}[t]||"#e5e7eb"}" opacity="0.05"/>
      <circle cx="70" cy="45" r="8" stroke="rgba(255,255,255,0.4)" stroke-width="1.5"/>
      <line x1="40" y1="240" x2="100" y2="240" stroke="rgba(255,255,255,0.2)" stroke-width="2" stroke-linecap="round"/>
      <text x="70" y="140" font-family="monospace" font-size="10" fill="rgba(255,255,255,0.6)" text-anchor="middle">${t}</text>
      <text x="70" y="155" font-family="monospace" font-size="8" fill="rgba(255,255,255,0.4)" text-anchor="middle">${r}</text>
    </svg>
  `}function v(t){if(s.classList.add("open"),t==="buy")p.textContent=`Confirm Purchase - ${e.model}`,m.innerHTML=`
      <p style="color: var(--text-secondary); margin-bottom: var(--space-lg);">You are initiating a direct purchase for <strong>${a(e.price)}</strong> with escrow protection.</p>
      <div style="background: var(--bg-primary); padding: var(--space-md); border-radius: var(--radius-sm); margin-bottom: var(--space-lg); font-size: 0.875rem;">
        <div style="display: flex; justify-content: space-between; margin-bottom: 8px;"><span>Device Price</span><strong>${a(e.price)}</strong></div>
        <div style="display: flex; justify-content: space-between; margin-bottom: 8px;"><span>Escrow Inspection Fee</span><strong>RM15.00</strong></div>
        <div style="display: flex; justify-content: space-between; border-top: 1px solid var(--border-subtle); paddingTop: 8px; color: var(--signal-cyan);"><span>Total Payable</span><strong>${a(e.price+15)}</strong></div>
      </div>
      <button id="confirm-purchase-btn" class="button-primary" style="width: 100%;">Proceed to Escrow Checkout</button>
    `,document.getElementById("confirm-purchase-btn").addEventListener("click",()=>{alert("Order placed successfully! Redirecting to secure escrow checkout."),s.classList.remove("open")});else{let o=function(){const n=parseInt(r.value),l=e.price,d=l-n;d>0?i.innerHTML=`
          <div style="display: flex; justify-content: space-between; margin-bottom: 6px;"><span>Target Device Value</span><strong>${a(l)}</strong></div>
          <div style="display: flex; justify-content: space-between; margin-bottom: 6px;"><span>Your Device Trade-in</span><strong>-${a(n)}</strong></div>
          <div style="display: flex; justify-content: space-between; border-top: 1px solid var(--border-subtle); paddingTop: 6px; color: var(--signal-red);"><span>Cash Top-up You Pay</span><strong>${a(d)}</strong></div>
        `:i.innerHTML=`
          <div style="display: flex; justify-content: space-between; margin-bottom: 6px;"><span>Target Device Value</span><strong>${a(l)}</strong></div>
          <div style="display: flex; justify-content: space-between; margin-bottom: 6px;"><span>Your Device Trade-in</span><strong>-${a(n)}</strong></div>
          <div style="display: flex; justify-content: space-between; border-top: 1px solid var(--border-subtle); paddingTop: 6px; color: var(--verified-green);"><span>Cash Difference You Receive</span><strong>${a(Math.abs(d))}</strong></div>
        `};p.textContent="Propose Swap & Cash Difference",m.innerHTML=`
      <p style="color: var(--text-secondary); margin-bottom: var(--space-md);">Select your device to trade in for this <strong>${e.model} (${a(e.price)})</strong>:</p>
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
    `;const r=document.getElementById("swap-my-device"),i=document.getElementById("cash-diff-calc");r.addEventListener("change",o),o(),document.getElementById("submit-swap-offer").addEventListener("click",()=>{alert("Swap proposal submitted successfully! The seller has been notified."),s.classList.remove("open")})}}b.addEventListener("click",()=>s.classList.remove("open"));window.addEventListener("click",t=>{t.target===s&&s.classList.remove("open")});document.addEventListener("DOMContentLoaded",()=>{f()});
