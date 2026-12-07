// fix119: NC & Discount filters follow live MS. Live has no Monthly / Quarterly / Multiple months switch, so the
// Period switch and the Quarter field added in fix117 are removed from Summary, Property Entries and Queries.
// The filter card now shows what live shows: Financial year, Month, the From / To date range, and the quick
// ranges (This month, Last month, This FY), with the eZee line below.
const fs = require('fs');
const F = 'mms-home.html';
let h = fs.readFileSync(F, 'utf8');
if (!h.includes('data-bc-per')) { console.log('fix119 already applied'); process.exit(1); }
const must = (c, m) => { if (!c) { console.error('fix119: ' + m); process.exit(2); } };
const rep = (re, b, n, l) => { const m = h.match(re); must(m && m.length === n, `${l}: found ${m ? m.length : 0}, expected ${n}`); h = h.replace(re, b); };

rep(/<div class="bc-pg"><span class="bc-pl">Period<\/span><div class="pp-seg opx-seg fn-seg bc-seg" role="group" aria-label="Period" data-bc-per>[\s\S]*?<\/div><\/div>/g, '', 3, 'period switch');
rep(/<div class="bc-pg" data-bc-pf="q" hidden><span class="bc-pl">Quarter<\/span>[\s\S]*?<\/label><\/div>/g, '', 3, 'quarter field');
rep(/<div class="bc-pg" data-bc-pf="m">/g, '<div class="bc-pg">', 3, 'month field');
rep(/<div class="bc-pg" data-bc-pf="r" hidden>/g, '<div class="bc-pg">', 3, 'date range');

const js = "  document.addEventListener('click', e => { const b = e.target.closest('[data-bc-per] > button'); if(!b) return; const seg = b.parentElement, card = seg.closest('.bc-per'); seg.querySelectorAll('button').forEach(x => { const on = x === b; x.classList.toggle('on', on); x.setAttribute('aria-pressed', on); }); card.querySelectorAll('[data-bc-pf]').forEach(g => g.hidden = g.dataset.bcPf !== b.dataset.k); if(b.dataset.k !== 'm') say('Figures stay on December 2026: only that month was captured from live.'); });\n";
must(h.split(js).length === 2, 'period js'); h = h.replace(js, '');
must(!/data-bc-p[ef]|Quarterly|aria-label="Quarter"/.test(h.slice(h.indexOf('id="view-bc-nc"'), h.indexOf('id="view-bc-nimp"'))), 'leftovers');

fs.writeFileSync(F, h);
console.log('fix119 done');
