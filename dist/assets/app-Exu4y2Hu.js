(function(){const s=document.createElement("link").relList;if(s&&s.supports&&s.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))i(a);new MutationObserver(a=>{for(const t of a)if(t.type==="childList")for(const n of t.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&i(n)}).observe(document,{childList:!0,subtree:!0});function r(a){const t={};return a.integrity&&(t.integrity=a.integrity),a.referrerPolicy&&(t.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?t.credentials="include":a.crossOrigin==="anonymous"?t.credentials="omit":t.credentials="same-origin",t}function i(a){if(a.ep)return;a.ep=!0;const t=r(a);fetch(a.href,t)}})();const o=`
  <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="2" y="2" width="36" height="36" stroke="#FF4B4B" stroke-width="2"/>
    <circle cx="20" cy="20" r="8" stroke="#06B6D4" stroke-width="2"/>
    <line x1="20" y1="2" x2="20" y2="12" stroke="rgba(255,255,255,0.4)" stroke-width="2"/>
    <line x1="20" y1="28" x2="20" y2="38" stroke="rgba(255,255,255,0.4)" stroke-width="2"/>
    <line x1="2" y1="20" x2="12" y2="20" stroke="#10B981" stroke-width="2"/>
    <line x1="28" y1="20" x2="38" y2="20" stroke="#10B981" stroke-width="2"/>
  </svg>
`;function l(){const e=document.createElement("nav");e.className="global-nav",e.setAttribute("aria-label","Primary navigation"),e.innerHTML=`
    <div class="nav-container container">
      <div class="nav-left">
        <a href="index.html" class="logo-link" aria-label="Home">
          ${o}
          <span class="logo-text">KINETIC<span class="logo-accent">EXCHANGE</span></span>
        </a>
      </div>
      <div class="nav-center">
        <a href="browse.html">Browse Phones</a>
        <a href="browse.html?deal=buy">Buy</a>
        <a href="list-device.html">Sell / Swap</a>
        <a href="swap-simulator.html">Swap Simulator</a>
        <a href="how-it-works.html">How It Works</a>
      </div>
      <div class="nav-right">
        <button class="search-btn" aria-label="Search (Ctrl+K)" id="search-trigger">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="11" cy="11" r="8"/>
            <line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
          <span class="search-hint">Ctrl+K</span>
        </button>
        <a href="list-device.html" class="nav-cta">List a Device</a>
        <button class="profile-btn" aria-label="Profile" id="profile-trigger">
          <div class="profile-avatar">DEMO</div>
        </button>
      </div>
      <button class="mobile-menu-toggle" id="mobile-toggle" aria-label="Toggle menu" aria-expanded="false">
        <span class="menu-line"></span>
        <span class="menu-line"></span>
        <span class="menu-line"></span>
      </button>
    </div>
    <div class="mobile-menu" id="mobile-menu" hidden>
      <a href="browse.html">Browse Phones</a>
      <a href="browse.html?deal=buy">Buy</a>
      <a href="list-device.html">Sell / Swap</a>
      <a href="swap-simulator.html">Swap Simulator</a>
      <a href="how-it-works.html">How It Works</a>
      <a href="trust-safety.html">Trust & Safety</a>
      <a href="rules-and-privacy.html">Rules & Privacy</a>
    </div>
  `,document.body.insertBefore(e,document.body.firstChild);const s=document.createElement("div");s.className="search-overlay",s.innerHTML=`
    <div class="search-modal">
      <button class="search-close" aria-label="Close search">✕</button>
      <input type="search" placeholder="Search by model, brand, storage, price, seller..." id="search-input" aria-label="Search listings"/>
      <div class="search-hints">
        <div class="search-hint-item">iPhone 14 Pro</div>
        <div class="search-hint-item">Samsung 256GB</div>
        <div class="search-hint-item">Mint condition</div>
        <div class="search-hint-item">Under RM1000</div>
      </div>
    </div>
  `,document.body.appendChild(s),c(),d(s)}function c(){const e=document.getElementById("mobile-toggle"),s=document.getElementById("mobile-menu"),r=document.getElementById("search-trigger");e.addEventListener("click",()=>{const i=e.getAttribute("aria-expanded")==="true";e.setAttribute("aria-expanded",!i),s.hidden=i}),r.addEventListener("click",openSearch)}function d(e){const s=e.querySelector(".search-close"),r=e.querySelector("#search-input");function i(){e.classList.add("open"),r.focus()}function a(){e.classList.remove("open")}s.addEventListener("click",a),e.addEventListener("click",t=>{t.target===e&&a()}),r.addEventListener("keydown",t=>{if(t.key==="Enter"&&r.value.trim()){const n=encodeURIComponent(r.value.trim());window.location.href=`browse.html?q=${n}`}}),document.addEventListener("keydown",t=>{(t.ctrlKey||t.metaKey)&&t.key==="k"&&(t.preventDefault(),i()),t.key==="Escape"&&e.classList.contains("open")&&a()}),window.openSearch=i}function h(){const e=document.createElement("footer");e.className="global-footer",e.innerHTML=`
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          ${o}
          <h3>KINETIC EXCHANGE</h3>
          <p>Premium P2P smartphone trading platform. Buy, sell, and swap with confidence through structured disclosures and transparent inspection.</p>
        </div>
        <div class="footer-links">
          <h4>Marketplace</h4>
          <a href="browse.html">Browse Phones</a>
          <a href="list-device.html">List a Device</a>
          <a href="swap-simulator.html">Swap Simulator</a>
        </div>
        <div class="footer-links">
          <h4>Trust</h4>
          <a href="how-it-works.html">How It Works</a>
          <a href="trust-safety.html">Trust & Safety</a>
          <a href="rules-and-privacy.html">Rules & Privacy</a>
        </div>
        <div class="footer-links">
          <h4>Support</h4>
          <a href="trust-safety.html#disputes">Dispute Resolution</a>
          <a href="rules-and-privacy.html#privacy">Data Privacy</a>
          <a href="trust-safety.html#meetup">Safe Meetup Guide</a>
        </div>
      </div>
      <div class="footer-bottom">
        <span>&copy; 2026 Kinetic Hardware Exchange. Demo prototype - not a real marketplace.</span>
        <span class="footer-disclaimer">All prices and valuations are illustrative only.</span>
      </div>
    </div>
  `,document.body.appendChild(e)}document.addEventListener("DOMContentLoaded",()=>{l(),h()});
