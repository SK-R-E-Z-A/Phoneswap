// Global app initialization - injects navigation and footer
// All pages share this navigation for consistent UX

// SVG logo - geometric hardware exchange mark
const LOGO_SVG = `
  <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="2" y="2" width="36" height="36" stroke="#FF4B4B" stroke-width="2"/>
    <circle cx="20" cy="20" r="8" stroke="#06B6D4" stroke-width="2"/>
    <line x1="20" y1="2" x2="20" y2="12" stroke="rgba(255,255,255,0.4)" stroke-width="2"/>
    <line x1="20" y1="28" x2="20" y2="38" stroke="rgba(255,255,255,0.4)" stroke-width="2"/>
    <line x1="2" y1="20" x2="12" y2="20" stroke="#10B981" stroke-width="2"/>
    <line x1="28" y1="20" x2="38" y2="20" stroke="#10B981" stroke-width="2"/>
  </svg>
`;

function injectNavigation() {
  const nav = document.createElement('nav');
  nav.className = 'global-nav';
  nav.setAttribute('aria-label', 'Primary navigation');
  nav.innerHTML = `
    <div class="nav-container container">
      <div class="nav-left">
        <a href="index.html" class="logo-link" aria-label="Home">
          ${LOGO_SVG}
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
  `;
  document.body.insertBefore(nav, document.body.firstChild);

  // Search overlay
  const searchOverlay = document.createElement('div');
  searchOverlay.className = 'search-overlay';
  searchOverlay.innerHTML = `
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
  `;
  document.body.appendChild(searchOverlay);

  // Wire up interactions
  setupNavigation();
  setupSearchOverlay(searchOverlay);
}

function setupNavigation() {
  const toggle = document.getElementById('mobile-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const searchBtn = document.getElementById('search-trigger');

  toggle.addEventListener('click', () => {
    const isExpanded = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', !isExpanded);
    mobileMenu.hidden = isExpanded;
  });

  searchBtn.addEventListener('click', () => window.openSearch?.());
}

function setupSearchOverlay(overlay) {
  const closeBtn = overlay.querySelector('.search-close');
  const input = overlay.querySelector('#search-input');

  function open() {
    overlay.classList.add('open');
    input.focus();
  }

  function close() {
    overlay.classList.remove('open');
  }

  closeBtn.addEventListener('click', close);

  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) close();
  });

  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && input.value.trim()) {
      const query = encodeURIComponent(input.value.trim());
      window.location.href = `browse.html?q=${query}`;
    }
  });

  // Global keyboard shortcut
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
      e.preventDefault();
      open();
    }
    if (e.key === 'Escape' && overlay.classList.contains('open')) {
      close();
    }
  });

  // Expose for nav
  window.openSearch = open;
}

function injectFooter() {
  const footer = document.createElement('footer');
  footer.className = 'global-footer';
  footer.innerHTML = `
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          ${LOGO_SVG}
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
  `;
  document.body.appendChild(footer);
}

// Site-wide scroll reveal — drives .reveal elements into view on scroll.
// Pages that render cards async can call window.kineticReveal() again.
function setupScrollReveal() {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function run() {
    const items = document.querySelectorAll('.reveal:not(.revealed)');
    if (reduce || !('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('revealed'));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );
    items.forEach((el, i) => {
      if (!el.style.getPropertyValue('--stagger-index')) {
        el.style.setProperty('--stagger-index', i % 6);
      }
      observer.observe(el);
    });
  }

  window.kineticReveal = run;
  run();
}

document.addEventListener('DOMContentLoaded', () => {
  injectNavigation();
  injectFooter();
  setupScrollReveal();
});
