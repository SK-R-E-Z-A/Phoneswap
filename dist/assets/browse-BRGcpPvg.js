import"./app-Exu4y2Hu.js";import{B as v,C as y,S as g}from"./data-DsTtOmbj.js";const l=document.getElementById("listings-grid"),f=document.getElementById("empty-state"),h=document.getElementById("results-count"),t={searchQuery:"",dealTypes:[],brands:[],conditions:[],maxPrice:3500,minBattery:80,verifiedImeiOnly:!1,originalPartsOnly:!1,sortBy:"newest"},o=new URLSearchParams(window.location.search);o.get("q")&&(t.searchQuery=o.get("q").toLowerCase());if(o.get("deal")){const e=o.get("deal");e==="buy"&&t.dealTypes.push("buy","buy_or_swap"),e==="swap"&&t.dealTypes.push("swap","buy_or_swap")}function b(e){return`RM${e.toLocaleString("en-US")}`}function E(e,r){return`
    <svg viewBox="0 0 140 280" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="20" y="10" width="100" height="260" rx="24" stroke="rgba(255,255,255,0.25)" stroke-width="2"/>
      <rect x="26" y="16" width="88" height="248" rx="18" fill="${{Apple:"#f5f5f7",Samsung:"#8f98a0",Google:"#ffffff",Xiaomi:"#1d1d1f",OnePlus:"#d83b01",Oppo:"#006325",Vivo:"#111827"}[e]||"#e5e7eb"}" opacity="0.05"/>
      <circle cx="70" cy="45" r="8" stroke="rgba(255,255,255,0.4)" stroke-width="1.5"/>
      <line x1="40" y1="240" x2="100" y2="240" stroke="rgba(255,255,255,0.2)" stroke-width="2" stroke-linecap="round"/>
      <text x="70" y="140" font-family="monospace" font-size="10" fill="rgba(255,255,255,0.6)" text-anchor="middle">${e}</text>
      <text x="70" y="155" font-family="monospace" font-size="8" fill="rgba(255,255,255,0.4)" text-anchor="middle">${r}</text>
    </svg>
  `}function $(e){const r={externally_checked:"CHECKED",declared:"DECLARED",not_provided:"NOT PROVIDED"};return`<span class="status-badge ${{externally_checked:"badge-green",declared:"badge-neutral",not_provided:"badge-red"}[e]||"badge-neutral"}"><span class="status-dot"></span>${r[e]}</span>`}function x(e){const a={buy:{label:"BUY ONLY",class:"badge-red"},swap:{label:"SWAP ONLY",class:"badge-cyan"},buy_or_swap:{label:"BUY / SWAP",class:"badge-green"}}[e];return`<span class="deal-badge ${a.class}">${a.label}</span>`}function B(e,r){const a=document.createElement("article");return a.className="device-card reveal",a.style.setProperty("--stagger-index",r%4),a.innerHTML=`
    <a href="listing.html?id=${e.id}" class="device-card-link" aria-label="View details for ${e.model}">
      <div class="device-card-visual">
        ${E(e.brand,e.model)}
      </div>
      <div class="device-card-body">
        <div class="device-card-header">
          <div>
            <p class="device-card-brand">${e.brand} • ${e.variant}</p>
            <h3 class="device-card-title">${e.model}</h3>
          </div>
          ${x(e.dealType)}
        </div>

        <div class="device-card-specs">
          <span class="spec-pill">${e.storage}</span>
          <span class="spec-pill">${e.color}</span>
          <span class="spec-pill spec-pill-grade">${e.condition}</span>
        </div>

        <div class="device-card-meta">
          <div class="meta-item">
            <span class="meta-label">Battery</span>
            <span class="meta-value">${e.battery}%</span>
          </div>
          <div class="meta-item">
            <span class="meta-label">IMEI</span>
            ${$(e.imeiState)}
          </div>
          <div class="meta-item">
            <span class="meta-label">Parts</span>
            <span class="meta-value">${e.repair==="original_components"?"Original":"Replaced"}</span>
          </div>
        </div>

        <p class="device-card-description">${e.description}</p>
      </div>

      <div class="device-card-footer">
        <div class="seller-info">
          <div class="seller-avatar">${e.seller.initials}</div>
          <div>
            <p class="seller-name">${e.seller.name}</p>
            <p class="seller-meta">${e.seller.trades} trades • ${e.seller.responseTime} response</p>
          </div>
        </div>
        <div class="device-price"><span class="device-price-currency">RM</span>${e.price.toLocaleString("en-US")}</div>
      </div>
    </a>
  `,a}function I(){return g.filter(e=>!(t.searchQuery&&!`${e.brand} ${e.model} ${e.storage} ${e.color} ${e.condition} ${e.price}`.toLowerCase().includes(t.searchQuery)||t.dealTypes.length>0&&!t.dealTypes.includes(e.dealType)||t.brands.length>0&&!t.brands.includes(e.brand)||t.conditions.length>0&&!t.conditions.includes(e.condition)||e.price>t.maxPrice||e.battery<t.minBattery||t.verifiedImeiOnly&&e.imeiState!=="externally_checked"||t.originalPartsOnly&&e.repair!=="original_components"))}function L(e){const r=[...e];switch(t.sortBy){case"price-asc":r.sort((a,n)=>a.price-n.price);break;case"price-desc":r.sort((a,n)=>n.price-a.price);break;case"battery":r.sort((a,n)=>n.battery-a.battery);break;case"trades":r.sort((a,n)=>n.seller.trades-a.seller.trades);break;case"newest":default:r.sort((a,n)=>n.id-a.id);break}return r}function i(){const e=I(),r=L(e);l.innerHTML="",r.length===0?(f.hidden=!1,l.hidden=!0):(f.hidden=!0,l.hidden=!1,r.forEach((a,n)=>{l.appendChild(B(a,n))})),h.textContent=`${r.length} listing${r.length===1?"":"s"} found`,k()}function w(){const e=document.getElementById("brand-filters");v.forEach(s=>{const c=document.createElement("label");c.className="filter-option",c.innerHTML=`<input type="checkbox" name="brand" value="${s}"> ${s}`,c.querySelector("input").addEventListener("change",d=>{d.target.checked?t.brands.push(s):t.brands=t.brands.filter(u=>u!==s),i()}),e.appendChild(c)});const r=document.getElementById("condition-filters");y.forEach(s=>{const c=document.createElement("label");c.className="filter-option",c.innerHTML=`<input type="checkbox" name="condition" value="${s}"> ${s}`,c.querySelector("input").addEventListener("change",d=>{d.target.checked?t.conditions.push(s):t.conditions=t.conditions.filter(u=>u!==s),i()}),r.appendChild(c)});const a=document.getElementById("price-range"),n=document.getElementById("price-output");a.addEventListener("input",s=>{t.maxPrice=parseInt(s.target.value),n.textContent=b(t.maxPrice)}),a.addEventListener("change",()=>i());const p=document.getElementById("battery-range"),m=document.getElementById("battery-output");p.addEventListener("input",s=>{t.minBattery=parseInt(s.target.value),m.textContent=`${t.minBattery}%+`}),p.addEventListener("change",()=>i()),document.getElementById("verified-imei").addEventListener("change",s=>{t.verifiedImeiOnly=s.target.checked,i()}),document.getElementById("original-parts").addEventListener("change",s=>{t.originalPartsOnly=s.target.checked,i()}),document.querySelectorAll('input[name="dealType"]').forEach(s=>{s.addEventListener("change",c=>{c.target.checked?t.dealTypes.push(c.target.value):t.dealTypes=t.dealTypes.filter(d=>d!==c.target.value),i()})}),document.getElementById("sort-select").addEventListener("change",s=>{t.sortBy=s.target.value,i()}),document.getElementById("clear-filters").addEventListener("click",()=>{t.dealTypes=[],t.brands=[],t.conditions=[],t.maxPrice=3500,t.minBattery=80,t.verifiedImeiOnly=!1,t.originalPartsOnly=!1,document.querySelectorAll('.filter-sidebar input[type="checkbox"]').forEach(s=>s.checked=!1),a.value=3500,n.textContent="RM3,500",p.value=80,m.textContent="80%+",i()}),document.getElementById("reset-search-btn").addEventListener("click",()=>{window.location.href="browse.html"})}function k(){const e=document.querySelectorAll(".reveal:not(.revealed)");if(!("IntersectionObserver"in window)){e.forEach(a=>a.classList.add("revealed"));return}const r=new IntersectionObserver(a=>{a.forEach(n=>{n.isIntersecting&&(n.target.classList.add("revealed"),r.unobserve(n.target))})},{threshold:.05,rootMargin:"0px 0px -40px 0px"});e.forEach(a=>r.observe(a))}document.addEventListener("DOMContentLoaded",()=>{w(),i()});
