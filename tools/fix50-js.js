/* ---------- fix50: split Maintenance / My Portal / Team pages, fit tables ---------- */
(() => {
  const say = m => { let t = $('#toast'); if(!t){ t = document.createElement('div'); t.id='toast'; t.className='toast'; t.setAttribute('role','status'); document.body.appendChild(t); }
    t.innerHTML = `<span>${esc(m)}</span>`; t.hidden = false; clearTimeout(t._h); t._h = setTimeout(() => t.hidden = true, 3500); };
  /* Spend vs Budget: full page shows the same month tables as Spend vs Budget */
  const cp = (a, b) => { const x = $(a), y = $(b); if(x && y) y.innerHTML = x.innerHTML; };
  cp('#mts-mb', '#mtsf-mb'); cp('#mts-el', '#mtsf-el');
  const f = $('#mtsf-f'); if(f) f.addEventListener('submit', e => { e.preventDefault(); say('Showing Gokarna Luxuria, FY 26-27.'); });
  /* HLP budget: Total units and Total ₹ share one two-line cell so all 12 months fit without sideways scroll */
  const bud = document.querySelector('#view-mt-hlp-budget table.mt-bud');
  if(bud){
    bud.querySelectorAll('tr').forEach(tr => { const c = tr.cells, n = c.length; if(n < 3) return;
      const u = c[n-3], r = c[n-2];
      if(tr.parentElement.tagName === 'THEAD') u.innerHTML = 'Total<small>units · ₹</small>';
      else u.innerHTML = `<span class="cell"><span>${u.textContent}</span><small>${r.textContent}</small></span>`;
      r.remove(); });
  }
})();

