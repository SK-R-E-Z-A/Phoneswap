import"./app-Exu4y2Hu.js";const i=document.getElementById("sim-offered-model");if(i){let f=function(t){const[l,o]=t.value.split("|");return{value:parseFloat(l),label:o}},e=function(t){return`RM${Math.round(t).toLocaleString("en-US")}`},m=function(){const t=f(i),l=parseFloat(c.value),o=f(d),a=parseFloat(p.value),g=t.value*l,v=o.value,n=v-g;u.textContent=e(g),y.textContent=e(v);let r,s;n>0?(r='<span style="color: var(--signal-red);">CASH TOP-UP REQUIRED</span>',s=`
      <div>You pay <strong>${e(n)}</strong> cash top-up to close the gap, plus <strong>${e(a)}</strong> escrow inspection.</div>
      <div>Total payable at handover: <strong style="color: var(--text-primary);">${e(n+a)}</strong></div>
    `):n<0?(r='<span style="color: var(--verified-green);">CASH DIFFERENCE RECEIVED</span>',s=`
      <div>You receive <strong>${e(Math.abs(n))}</strong> from the target owner to balance the exchange.</div>
      <div>Escrow inspection fee (<strong>${e(a)}</strong>) is settled separately via platform checkout.</div>
    `):(r='<span style="color: var(--exchange-cyan, var(--signal-cyan));">PERFECT 1:1 EXCHANGE</span>',s=`<div>No cash difference. Devices trade at equivalent value — only the ${e(a)} inspection fee applies.</div>`),E.innerHTML=`
    <p style="font-family: var(--font-mono); font-size: 0.75rem; letter-spacing: 0.1em; color: var(--text-tertiary); margin-bottom: var(--space-sm);">SIMULATOR VERDICT</p>
    <h2 style="font-size: 1.25rem; margin-bottom: var(--space-md);">${r}</h2>
    <p style="color: var(--text-secondary); font-size: 0.9375rem; line-height: 1.6; max-width: 520px; margin: 0 auto var(--space-lg);">${s}</p>
    <div style="display: flex; gap: var(--space-md); justify-content: center; flex-wrap: wrap;">
      <a class="btn btn-primary" style="padding: 10px 20px;" href="browse.html?deal=buy_or_swap">Browse ${o.label} Listings</a>
      <a class="btn btn-secondary" style="padding: 10px 20px;" href="listing.html?id=1">View Sample Swap Listing</a>
    </div>
  `};const c=document.getElementById("sim-offered-condition"),d=document.getElementById("sim-target-model"),p=document.getElementById("sim-escrow-tier"),u=document.getElementById("offered-final-value"),y=document.getElementById("target-final-value"),E=document.getElementById("simulator-result");[i,c,d,p].forEach(t=>t.addEventListener("change",m)),document.addEventListener("DOMContentLoaded",m)}
