// fix153 (user request 8 Dec 2026):
// 1. Sidebar property picker takes several properties: tick boxes, Select all / Clear, Apply. The button shows
//    "All properties" (all 45 or none ticked), the one name (one ticked), or "N properties" with N on the badge.
// 2. The top bar "Search modules, tasks..." box now works: as you type it lists matching pages from the sidebar
//    (Section › Group › Page). Arrow keys move, Enter or a click opens the page, Esc closes.
// Runs on the file given (default mms-home.html).
const fs = require('fs');
const F = process.argv[2] || 'mms-home.html';
let h = fs.readFileSync(F, 'utf8');
if (h.includes('data-sp-apply')) { console.log('fix153 already applied'); process.exit(1); }
const must = (c, m) => { if (!c) { console.error('fix153: ' + m); process.exit(2); } };
const rep1 = (a, b, l) => { must(h.split(a).length === 2, 'expected once: ' + l); h = h.replace(a, b); };

// ---------- 1. picker markup: tick boxes ----------
const a = h.indexOf('        <div class="sp-list" role="listbox" aria-label="Property">'); must(a > 0, 'list');
const e = h.indexOf('        </div>\n', a) + '        </div>\n'.length;
const names = [...h.slice(a, e).matchAll(/data-sp="([^"]+)"/g)].map(m => m[1]);
must(names.length === 45, 'names ' + names.length);
h = h.slice(0, a) + `        <div class="sp-acts"><button type="button" data-sp-all>Select all</button><button type="button" data-sp-none>Clear</button></div>
        <div class="sp-list" role="group" aria-label="Properties">
${names.map(n => `          <label class="sp-o"><input type="checkbox" value="${n}" data-sp-ck checked> <span>${n}</span></label>`).join('\n')}
        </div>
        <div class="sp-foot"><span data-sp-n>45 selected</span><button type="button" class="btn-solid sm" data-sp-apply>Apply</button></div>
` + h.slice(e);

// ---------- picker JS: replace the fix152 block ----------
const js0 = h.indexOf('/* ---------- fix152: sidebar property picker ---------- */'); must(js0 > 0, 'js152');
const js1 = h.indexOf('/* ---------- v2-01 + v2-04:', js0); must(js1 > js0, 'js152 end');
h = h.slice(0, js0) + `/* ---------- fix152 + fix153: sidebar property picker (several properties) ---------- */
(() => {
  const box = document.querySelector('.side-prop'); if (!box) return;
  const btn = box.querySelector('[data-sp-toggle]'), menu = box.querySelector('#sp-menu'), q = box.querySelector('[data-sp-q]');
  const cks = () => [...box.querySelectorAll('[data-sp-ck]')];
  let saved = cks().map(c => c.checked);
  const count = () => { box.querySelector('[data-sp-n]').textContent = cks().filter(c => c.checked).length + ' selected'; };
  const filter = () => { const t = q.value.trim().toLowerCase(); box.querySelectorAll('.sp-o').forEach(o => { o.hidden = !!t && !o.textContent.toLowerCase().includes(t); }); };
  const open = on => {
    if (!on && !menu.hidden) cks().forEach((c, i) => { c.checked = saved[i]; });
    menu.hidden = !on; btn.setAttribute('aria-expanded', on);
    if (on) { q.value = ''; filter(); count(); q.focus(); }
  };
  const label = () => {
    const on = cks().filter(c => c.checked).map(c => c.value), all = cks().length;
    const one = on.length === 1, every = !on.length || on.length === all;
    box.querySelector('[data-sp-name]').textContent = every ? 'All properties' : one ? on[0] : on.length + ' properties';
    box.querySelector('[data-sp-count]').textContent = every ? all + ' properties' : one ? '1 property' : on.length + ' of ' + all + ' properties';
    box.querySelector('[data-sp-badge]').textContent = every ? 'All' : one ? on[0].split(/[\\s,]+/).filter(Boolean).slice(0, 2).map(w => w[0]).join('').toUpperCase() : on.length;
  };
  btn.addEventListener('click', () => open(menu.hidden));
  q.addEventListener('input', filter);
  box.addEventListener('change', e => { if (e.target.matches('[data-sp-ck]')) count(); });
  box.addEventListener('click', e => {
    if (e.target.closest('[data-sp-all]')) { cks().forEach(c => { if (!c.closest('.sp-o').hidden) c.checked = true; }); count(); }
    if (e.target.closest('[data-sp-none]')) { cks().forEach(c => { if (!c.closest('.sp-o').hidden) c.checked = false; }); count(); }
    if (e.target.closest('[data-sp-apply]')) { saved = cks().map(c => c.checked); label(); open(false); btn.focus(); }
  });
  document.addEventListener('click', e => { if (!menu.hidden && !box.contains(e.target)) open(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !menu.hidden) { open(false); btn.focus(); } });
})();

/* ---------- fix153: top bar search finds any page in the sidebar ---------- */
(() => {
  const inp = document.getElementById('q-global'); if (!inp) return;
  const wrap = inp.closest('.search'); wrap.classList.add('q-wrap');
  const box = document.createElement('div'); box.className = 'q-res'; box.id = 'q-res'; box.setAttribute('role', 'listbox'); box.hidden = true; wrap.appendChild(box);
  inp.setAttribute('role', 'combobox'); inp.setAttribute('aria-controls', 'q-res'); inp.setAttribute('aria-expanded', 'false'); inp.setAttribute('autocomplete', 'off');
  const txt = el => el ? el.textContent.replace(/\\s+/g, ' ').trim() : '';
  let idx = null;
  const build = () => {
    const seen = new Set(), out = [];
    document.querySelectorAll('.nav a[href^="#"]').forEach(a => {
      const href = a.getAttribute('href');
      if (href.length < 2 || a.matches('.parent,.has-dd,[data-logout]')) return;
      const sub2 = a.closest('.sub2'), sub = a.closest('.subnav');
      const parts = [sub ? txt(sub.previousElementSibling) : '', sub2 ? txt(sub2.previousElementSibling) : '', txt(a)].filter(Boolean);
      const path = parts.join(' › ');
      if (seen.has(path)) return; seen.add(path); out.push({ href, path, last: txt(a), hay: path.toLowerCase() });
    });
    return out;
  };
  let hits = [], cur = -1;
  const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const show = on => { box.hidden = !on; inp.setAttribute('aria-expanded', on); };
  const paint = () => box.querySelectorAll('[data-q-i]').forEach((b, i) => { const on = i === cur; b.classList.toggle('on', on); b.setAttribute('aria-selected', on); if (on) b.scrollIntoView({ block: 'nearest' }); });
  const run = () => {
    idx = idx || build();
    const t = inp.value.trim().toLowerCase();
    if (!t) { show(false); return; }
    const words = t.split(/\\s+/);
    hits = idx.filter(x => words.every(w => x.hay.includes(w)))
      .sort((p, q) => (q.last.toLowerCase().startsWith(t) - p.last.toLowerCase().startsWith(t)) || p.path.length - q.path.length).slice(0, 12);
    cur = hits.length ? 0 : -1;
    box.innerHTML = hits.length ? hits.map((x, i) => '<button type="button" role="option" data-q-i="' + i + '"><b>' + esc(x.last) + '</b><span>' + esc(x.path) + '</span></button>').join('') : '<p class="q-none">No page matches "' + esc(inp.value.trim()) + '".</p>';
    paint(); show(true);
  };
  const go = i => { const x = hits[i]; if (!x) return; show(false); inp.value = ''; inp.blur(); location.hash = x.href; };
  inp.addEventListener('input', run);
  inp.addEventListener('focus', () => { if (inp.value.trim()) run(); });
  inp.addEventListener('keydown', e => {
    if (e.key === 'ArrowDown' && hits.length) { e.preventDefault(); cur = (cur + 1) % hits.length; paint(); }
    else if (e.key === 'ArrowUp' && hits.length) { e.preventDefault(); cur = (cur - 1 + hits.length) % hits.length; paint(); }
    else if (e.key === 'Enter') { e.preventDefault(); go(cur); }
    else if (e.key === 'Escape') { show(false); }
  });
  box.addEventListener('mousedown', e => e.preventDefault());
  box.addEventListener('click', e => { const b = e.target.closest('[data-q-i]'); if (b) go(+b.dataset.qI); });
  document.addEventListener('click', e => { if (!wrap.contains(e.target)) show(false); });
})();

` + h.slice(js1);

// ---------- CSS ----------
rep1('.side-prop .sp-list{display:flex;flex-direction:column;max-height:260px;overflow:auto;margin-top:6px}', `.side-prop .sp-acts{display:flex;justify-content:space-between;margin-top:6px}
.side-prop .sp-acts button{border:0;background:none;padding:4px 6px;color:var(--side-text);font-size:var(--fs-12);font-weight:var(--fw-semibold);cursor:pointer;border-radius:var(--r-6)}
.side-prop .sp-acts button:hover{background:var(--side-line)}
.side-prop .sp-list{display:flex;flex-direction:column;max-height:240px;overflow:auto;margin-top:4px}
.side-prop .sp-o{display:flex;align-items:center;gap:8px;padding:5px 6px;border-radius:var(--r-6);color:var(--side-text);font-size:var(--fs-12-5);cursor:pointer}
.side-prop .sp-o:hover{background:var(--side-line)}
.side-prop .sp-o input{flex:none;margin:0;accent-color:var(--icon-blue)}
.side-prop .sp-o[hidden]{display:none}
.side-prop .sp-foot{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:8px;padding-top:8px;border-top:1px solid var(--side-line);font-size:var(--fs-12);color:var(--side-label)}
.q-wrap{position:relative}
.q-res{position:absolute;top:calc(100% + 6px);left:0;width:max(100%,380px);max-height:360px;overflow:auto;padding:6px;background:var(--surface);border:1px solid var(--border);border-radius:var(--r-12);box-shadow:var(--shadow-menu);z-index:60}
.q-res button{display:flex;flex-direction:column;align-items:flex-start;gap:1px;width:100%;padding:7px 10px;border:0;border-radius:var(--r-8);background:none;text-align:left;cursor:pointer}
.q-res button b{font-size:var(--fs-13);font-weight:var(--fw-semibold);color:var(--ink)}
.q-res button span{font-size:var(--fs-11-5);color:var(--muted)}
.q-res button.on,.q-res button:hover{background:var(--surface-2)}
.q-res .q-none{margin:0;padding:10px;font-size:var(--fs-12-5);color:var(--muted)}`, 'css');
// the single-select list styles are no longer used
h = h.replace('.side-prop .sp-list button{border:0;background:none;text-align:left;padding:6px 8px;border-radius:var(--r-6);color:var(--side-text);font-size:var(--fs-12-5);cursor:pointer}\n', '')
  .replace('.side-prop .sp-list button:hover{background:var(--side-line)}\n', '')
  .replace('.side-prop .sp-list button.on{color:var(--on-accent);font-weight:var(--fw-semibold);background:var(--side-active)}\n', '');
must(!h.includes('.sp-list button'), 'old list css');
fs.writeFileSync(F, h);
console.log('fix153 done on ' + F);
