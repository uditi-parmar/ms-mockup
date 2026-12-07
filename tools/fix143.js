// fix143 (user request 7 Dec 2026), both files: on IT > Access Offboarding, "Leaving" and "All with access" are two
// separate buttons, as on live, not a segmented tab control. The chosen one is the solid button, the other a ghost
// button; clicking swaps them.
const fs = require('fs');
const F = process.argv[2] || 'mms-home.html';
let h = fs.readFileSync(F, 'utf8');
if (h.includes('data-it-btns')) { console.log('fix143 already applied'); process.exit(1); }
const must = (c, m) => { if (!c) { console.error('fix143: ' + m); process.exit(2); } };
const rep1 = (a, b, l) => { must(h.split(a).length === 2, 'expected once: ' + l); h = h.replace(a, b); };
rep1('<div class="pp-seg opx-seg fn-seg bc-seg" role="group" aria-label="Who to show" data-it-seg="x"><button type="button" class="on" aria-pressed="true" data-v="">Leaving</button><button type="button" aria-pressed="false" data-v="all">All with access</button></div>',
  '<div class="it-btns" role="group" aria-label="Who to show" data-it-btns><button type="button" class="btn-solid" aria-pressed="true">Leaving</button><button type="button" class="btn-ghost" aria-pressed="false">All with access</button></div>', 'toggle');
rep1('.itv .it-k{margin-bottom:12px}\n', '.itv .it-k{margin-bottom:12px}\n.itv .it-btns{display:inline-flex;gap:8px}\n', 'css');
rep1('/* ---------- v2-01 + v2-04:', `/* ---------- fix143: IT button pairs (one chosen) ---------- */
document.addEventListener('click', e => { const b = e.target.closest('[data-it-btns] button'); if (!b) return;
  b.parentElement.querySelectorAll('button').forEach(x => { const on = x === b; x.classList.toggle('btn-solid', on); x.classList.toggle('btn-ghost', !on); x.setAttribute('aria-pressed', on); }); });

/* ---------- v2-01 + v2-04:`, 'JS anchor');
fs.writeFileSync(F, h);
console.log('fix143 done on ' + F);
