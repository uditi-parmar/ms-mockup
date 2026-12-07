// fix108: P&L Sheet toolbar and Edit mode.
// - The action buttons (Freeze month, Explanation, Show mapping, Zoho actions) sit in one actions bar,
//   grouped and labelled, as square-cornered buttons with icons, so they no longer read as tabs.
// - Edit works as on live (checked 7 Dec 2026, Cancel pressed, nothing saved): Save and Cancel replace
//   Edit, the Zoho buttons hide, Freeze month and Explanation are disabled until editing ends, and only
//   the rows a person can type into become inputs (Accommodation Revenue, Misc Income, Less:
//   Complimentary Food in Actuals and Budget; the three room-night rows). Nothing is stored.
// - The sheet tabs (Unit PL ... Settings) become underlined in-card tabs with Download on the right.
// - The Direct Exp split warning is an alert box.
const fs = require('fs'); const F = 'mms-home.html'; let h = fs.readFileSync(F, 'utf8');
if (h.includes('class="card panel bp-acts"')) { console.log('fix108 already applied'); process.exit(1); }
const must = (c, m) => { if (!c) { console.error('fix108: ' + m); process.exit(2); } };

const s0 = h.indexOf('id="view-bp-pnl"'); must(s0 > 0, 'bp-pnl');
const e0 = h.indexOf('\n    </main>', s0) + 1; let v = h.slice(s0, e0);
const a = v.indexOf('      <div class="hlp-ctl bp-tools">'); must(a > 0, 'tools');
const b = v.indexOf('      <section class="card panel">', a); must(b > a, 'first card');
const old = v.slice(a, b);
must(old.includes('aria-label="P&L sections"') && old.includes('fn-read'), 'old block shape');

const ico = n => `<svg class="i"><use href="#${n}"/></svg>`;
const B = (label, icon, attrs, cls) => `<button class="${cls || 'btn-ghost bp-btn'}" type="button" ${attrs}>${ico(icon)}${label}</button>`;
const T = {
  freeze: 'Freeze whole months for this property: Pull from Zoho, Sync period tags and edits will not change a frozen month.',
  explain: 'Turn explanation on, then click any value (a month, or the Total column) to see in plain words how that number was calculated.',
  map: 'Show, beside every Actuals row, where its figure comes from (Zoho account, link, formula) and change the mapping from here.',
  edit: "Make this tab's Actuals and Budget cells editable. Nothing saves until you click Save.",
  pull: "Read this location's mapped Zoho account balances into the Actuals column.",
  upd: 'Pull from Zoho and apply the "Month" period tags in one go: one row, this property, or all properties. Frozen months are never changed.',
  sync: 'Scan Zoho for bills and expenses tagged with the "Month" reporting tag and show them in their tagged month (all properties).',
};
const acts = `      <section class="card panel bp-acts" aria-label="Sheet actions">
        <div class="bp-ag"><span class="bp-al">Sheet</span>${B('Freeze month', 'lock', `data-bp-lockable data-rvm-x="Freeze month" title="${T.freeze}"`)}${B('Explanation', 'info', `data-bp-lockable data-say="Explanation mode was not captured from live." title="${T.explain}"`)}${B('Show mapping', 'table', `data-say="The mapping column was not captured from live." title="${T.map}"`)}</div>
        <div class="bp-ag" data-bp-zoho><span class="bp-al">Zoho</span>${B('Pull from Zoho', 'refresh', `data-rvm-x="Pull from Zoho" title="${T.pull}"`)}${B('Update from Zoho', 'refresh', `data-rvm-x="Update from Zoho" title="${T.upd}"`)}${B('Sync period tags', 'refresh', `data-rvm-x="Sync period tags" title="${T.sync}"`)}</div>
        <div class="bp-ag bp-end">${B('Edit', 'pen', `data-bp-edit title="${T.edit}"`, 'btn-solid bp-btn')}<button class="btn-ghost bp-btn" type="button" data-bp-cancel hidden title="Discard every unsaved change on this tab">Cancel</button>${B('Save', 'check', 'data-bp-save hidden title="Save every changed cell on this tab and return to the read-only view"', 'btn-solid bp-btn')}</div>
      </section>
      <div class="bp-alert" role="note"><svg class="i"><use href="#info"/></svg><div><b>Direct Exp:</b> the sheet splits 4.5% to Restaurant, PMS is set to 0.0% (2,14,840 vs 0 over 12 months). Showing the sheet's figures. <button class="link" type="button" data-say="P&amp;L mapping is under Setup, Zoho Mapping.">Correct the % in P&amp;L mapping</button><p>A split that moves month to month cannot be one percentage, so the yearly rate is shown.</p></div></div>
`;
const SHEETS = ['Restaurant PL', 'Salaries', 'Direct Exp', 'Utilities', 'Rent', 'Indirect Exp', 'Input Reversal', 'Consumption', 'OTA Commission', 'Total IHPL', 'Settings'];
const tabs = `      <section class="card panel bp-tabcard">
        <div class="as-tabs bp-tabs" role="tablist" aria-label="P&amp;L sections"><button type="button" role="tab" class="on" aria-selected="true">Unit PL</button>${SHEETS.map(t => `<button type="button" role="tab" aria-selected="false" data-say="The ${t} tab was not captured from live.">${t}</button>`).join('')}</div>
        <button class="btn-ghost bp-btn bp-ico" type="button" data-rvm-x="Download" title="Download" aria-label="Download">${ico('down')}</button>
      </section>
      <p class="bp-editnote" role="status" hidden>${ico('pen')}<span><b>Editing Unit PL.</b> Type into the highlighted cells. Totals and linked rows are worked out from other tabs. Nothing saves until you click Save.</span></p>
`;
v = v.slice(0, a) + acts + tabs + v.slice(b);

// editable rows
const ED = ['Accommodation Revenue', 'Misc Income', 'Less: Complimentary Food', 'Private Room Nights', 'Premium Dorm Beds', 'Other Dorm'];
let n = 0; for (const r of ED) v = v.split(`<tr><td>${r}</td>`).join(`<tr data-bp-ed><td>${r}</td>`);
n = (v.match(/data-bp-ed>/g) || []).length; must(n === 9, 'editable rows ' + n);
h = h.slice(0, s0) + v + h.slice(e0);

// JS: edit mode
const js = `/* ---------- P&L Sheet edit mode (fix108) ---------- */
(() => { const V = () => document.getElementById('view-bp-pnl');
  const fmt = s => { const t = String(s).trim().replace(/,/g, ''); if (t === '') return '0'; if (!/^-?\\d+(\\.\\d+)?$/.test(t)) return s; const neg = t.startsWith('-'); let [i, d] = t.replace('-', '').split('.'); if (i.length > 3) i = i.slice(0, -3).replace(/\\B(?=(\\d{2})+(?!\\d))/g, ',') + ',' + i.slice(-3); return (neg ? '-' : '') + i + (d ? '.' + d : ''); };
  const mode = on => { const v = V(); v.classList.toggle('bp-editing', on);
    v.querySelector('[data-bp-edit]').hidden = on; v.querySelector('[data-bp-save]').hidden = !on; v.querySelector('[data-bp-cancel]').hidden = !on;
    v.querySelector('[data-bp-zoho]').hidden = on; v.querySelector('.bp-editnote').hidden = !on;
    v.querySelectorAll('[data-bp-lockable]').forEach(b => { b.disabled = on; if (on) { b.dataset.t = b.title; b.title = 'Finish editing (Save or Cancel) to use ' + b.textContent.trim() + '.'; } else if (b.dataset.t) b.title = b.dataset.t; }); };
  const cells = () => [...V().querySelectorAll('tr[data-bp-ed]')].flatMap(r => [...r.cells].slice(1, 13));
  document.addEventListener('click', e => { const v = V(); if (!v || !v.contains(e.target)) return;
    if (e.target.closest('[data-bp-edit]')) { cells().forEach(td => { const t = td.textContent.trim(); td.dataset.o = td.innerHTML; td.innerHTML = '<input class="bp-cell" inputmode="decimal" aria-label="' + MS.esc(td.parentElement.cells[0].textContent) + '" value="' + MS.esc(t === '-' ? '' : t) + '">'; }); mode(true); const f = v.querySelector('.bp-cell'); if (f) f.focus(); }
    else if (e.target.closest('[data-bp-cancel]')) { cells().forEach(td => { if (td.dataset.o != null) td.innerHTML = td.dataset.o; delete td.dataset.o; }); mode(false); MS.toast('Changes discarded'); }
    else if (e.target.closest('[data-bp-save]')) { let ch = 0; cells().forEach(td => { const i = td.querySelector('input'); if (!i) return; const nv = fmt(i.value); const ov = td.dataset.o.replace(/<[^>]*>/g, '').trim(); const c = nv !== ov && !(ov === '-' && nv === '0'); if (c) ch++; td.textContent = c ? nv : ov; td.classList.toggle('bp-chg', c); delete td.dataset.o; }); mode(false); MS.toast(ch ? ch + ' cell' + (ch > 1 ? 's' : '') + ' changed. In the live app Save stores them; nothing is stored in this mockup.' : 'No cells changed.'); }
  });
})();
`;
const si = h.lastIndexOf('</script>'); h = h.slice(0, si) + js + h.slice(si);

const css = `/* fix108: P&L Sheet actions bar, sheet tabs, edit mode (page-scoped .bpv, tokens only) */
.bpv .bp-acts{display:flex;flex-direction:row;align-items:center;flex-wrap:wrap;gap:10px 0;padding:10px 14px}
.bpv .bp-ag{display:flex;align-items:center;gap:6px;padding:0 12px;border-left:1px solid var(--border)}
.bpv .bp-ag:first-child{padding-left:0;border-left:0}
.bpv .bp-ag[hidden]{display:none}
.bpv .bp-ag.bp-end{margin-left:auto;padding-right:0;border-left:0}
.bpv .bp-al{font-size:var(--fs-11);font-weight:var(--fw-semibold);letter-spacing:.06em;text-transform:uppercase;color:var(--muted);margin-right:2px}
.bpv .bp-btn{height:36px;padding:0 11px;border-radius:var(--r-10);gap:6px}
.bpv .bp-btn svg{width:15px;height:15px}
.bpv .btn-ghost.bp-btn{border-color:var(--border);color:var(--ink);background:var(--surface)}
.bpv .btn-ghost.bp-btn:hover{background:var(--surface-2);border-color:var(--border-strong)}
.bpv .btn-solid.bp-btn{display:inline-flex;align-items:center}
.bpv .btn-ghost.bp-btn:disabled{opacity:.45;cursor:not-allowed;background:var(--surface)}
.bpv .bp-btn[hidden]{display:none}
.bpv .bp-alert{display:flex;gap:10px;align-items:flex-start;padding:12px 14px;border:1px solid var(--watch-fg);border-radius:var(--r-12);background:var(--watch-bg);color:var(--ink);font-size:var(--fs-13)}
.bpv .bp-alert>svg{flex:none;width:16px;height:16px;margin-top:2px;color:var(--watch-fg)}
.bpv .bp-alert b{color:var(--watch-fg)}
.bpv .bp-alert p{margin:4px 0 0;color:var(--muted);font-size:var(--fs-12)}
.bpv .bp-alert .link{font-size:inherit}
.bpv .bp-tabcard{display:flex;flex-direction:row;align-items:flex-end;justify-content:space-between;gap:12px;padding:6px 14px 0}
.bpv .bp-tabcard .bp-btn{margin-bottom:8px;flex:none}
.bpv .bp-tabs{flex:1;flex-wrap:wrap;margin:0;border-bottom:0;gap:0}
.bpv .bp-tabs button{padding:0 9px;font-size:var(--fs-12-5)}
.bpv .bp-tabcard .bp-ico{width:36px;padding:0;justify-content:center}
.bpv .bp-editnote{display:flex;align-items:center;gap:8px;margin:0;padding:10px 14px;border-radius:var(--r-12);background:var(--pale);color:var(--accent-ink);font-size:var(--fs-13)}
.bpv .bp-editnote[hidden]{display:none}
.bpv .bp-editnote svg{width:15px;height:15px;flex:none}
.bpv .bp-cell{width:100%;min-width:0;height:26px;padding:0 4px;border:1px solid var(--icon-blue);border-radius:var(--r-8);background:var(--surface);color:var(--ink);font:inherit;text-align:right}
.bpv .bp-cell:focus{outline:2px solid var(--icon-blue);outline-offset:0}
.bpv.bp-editing tr[data-bp-ed] td{background:var(--pale)}
.bpv td.bp-chg{color:var(--icon-blue);font-weight:var(--fw-semibold)}
`;
const ci = h.indexOf('</style>'); h = h.slice(0, ci) + css + h.slice(ci);
fs.writeFileSync(F, h); console.log('fix108 done');
