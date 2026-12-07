// fix140 (v2 file only, user request 7 Dec 2026): the profile card drops the Overview entry, and each My Portal group
// is now a plain link straight to its first page (Profile opens My profile, and so on), because every My Portal page
// already shows its group's pages as tabs. The tabs-and-pages layout of fix137 is replaced by one short list.
const fs = require('fs');
const F = 'mms-home-v2.html';
let h = fs.readFileSync(F, 'utf8');
if (h.includes('class="pf-list"')) { console.log('fix140 already applied'); process.exit(1); }
const must = (c, m) => { if (!c) { console.error('fix140: ' + m); process.exit(2); } };
const rep1 = (a, b, l) => { must(h.split(a).length === 2, 'expected once: ' + l); h = h.replace(a, b); };

// markup: read each group's name and first page from fix137's tabs and panes, drop Overview
const b0 = h.indexOf('          <div class="pf-b">'), b1 = h.indexOf('\n          </div>\n        </div>', b0);
must(b0 > 0 && b1 > b0, 'pf-b block');
const blk = h.slice(b0, b1 + '\n          </div>'.length);
const names = [...blk.matchAll(/role="tab"[^>]*>([^<]+)<\/button>/g)].map(m => m[1]);
const first = [...blk.matchAll(/<div class="pf-pane"[^>]*><small>[^<]*<\/small><a href="(#[^"]+)"/g)].map(m => m[1]);
must(names.length === 7 && first.length === 7 && names[0] === 'Overview', 'groups ' + names);
const list = names.map((n, i) => [n, first[i]]).slice(1);
must(list[0][0] === 'Profile' && list[0][1] === '#mp-profile', 'profile first');
h = h.replace(blk, `          <nav class="pf-list" aria-label="My Portal">${list.map(([n, u]) => `<a href="${u}">${n}<svg class="i"><use href="#chev"/></svg></a>`).join('')}</nav>`);

// CSS: list instead of tabs and panes; narrower card
const c0 = h.indexOf('.pf-b{'), c1 = h.indexOf('.pf-pane a .i{', c0), c2 = h.indexOf('\n', c1) + 1;
must(c0 > 0 && c1 > c0, 'pf css');
h = h.slice(0, c0) + `.pf-list{display:flex;flex-direction:column;gap:2px;padding:8px}
.pf-list a{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:9px 10px;border-radius:var(--r-8);font-size:var(--fs-13-5);font-weight:var(--fw-medium);color:var(--ink);text-decoration:none}
.pf-list a:hover{background:var(--surface-2);color:var(--accent-ink)}
.pf-list a .i{width:14px;height:14px;color:var(--muted)}
` + h.slice(c2);
rep1('width:520px;max-width:calc(100vw - 32px)', 'width:280px;max-width:calc(100vw - 32px)', 'card width');

// JS: no tabs any more
const j0 = h.indexOf('/* ---------- fix137: profile card'), j1 = h.indexOf('})();\n', j0) + 6;
must(j0 > 0 && j1 > j0, 'fix137 js');
h = h.slice(0, j0) + `/* ---------- fix137 + fix140: profile card with My Portal links (v2 file) ---------- */
(() => {
  const btn = document.getElementById('pf-btn'), card = document.getElementById('pf-card'); if (!btn || !card) return;
  const set = open => { card.hidden = !open; btn.setAttribute('aria-expanded', open); };
  btn.addEventListener('click', e => { e.stopPropagation(); set(card.hidden); });
  card.addEventListener('click', e => { if (e.target.closest('a[href^="#"]')) set(false); });
  document.addEventListener('click', e => { if (!card.hidden && !card.contains(e.target) && e.target !== btn) set(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !card.hidden) { set(false); btn.focus(); } });
})();
` + h.slice(j1);
must(!h.includes('pf-tabs') && !h.includes('pf-pane'), 'leftovers');
fs.writeFileSync(F, h);
console.log('fix140 done: ' + list.map(x => x.join(' ')).join(', '));
