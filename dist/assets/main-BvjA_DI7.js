import"./app-Exu4y2Hu.js";import{S as d}from"./data-DsTtOmbj.js";const l={buy:["BUY ONLY","badge-red"],swap:["SWAP ONLY","badge-cyan"],buy_or_swap:["BUY / SWAP","badge-green"]};function p(s){const[c,i]=l[s.dealType];return`
    <article class="device-card">
      <a href="listing.html?id=${s.id}" class="device-card-link" aria-label="View ${s.brand} ${s.model}">
        <div class="device-card-header">
          <div>
            <p class="device-card-brand">${s.brand} · ${s.storage}</p>
            <h3 class="device-card-title">${s.model}</h3>
          </div>
          <span class="status-badge ${i}">${c}</span>
        </div>
        <div class="device-card-body">
          <div class="device-card-specs">
            <span class="spec-pill spec-pill-grade">${s.condition}</span>
            <span class="spec-pill">${s.color}</span>
            <span class="spec-pill">${s.battery}% battery</span>
          </div>
          <p class="device-card-description">${s.description}</p>
        </div>
        <div class="device-card-footer">
          <div class="seller-info">
            <div class="seller-avatar">${s.seller.initials}</div>
            <div>
              <p class="seller-name">${s.seller.name}</p>
              <p class="seller-meta">${s.seller.trades} trades</p>
            </div>
          </div>
          <div class="device-price"><span class="device-price-currency">RM</span>${s.price.toLocaleString("en-US")}</div>
        </div>
      </a>
    </article>`}const a=document.getElementById("featured-grid");a&&(a.innerHTML=d.slice(0,4).map(p).join(""));const e=document.getElementById("simulator");e&&(e.innerHTML=`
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
    <a class="btn btn-primary" style="width:100%; margin-top: var(--space-lg); text-align:center;" href="swap-simulator.html">Run the full calculator</a>`);
