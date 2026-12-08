// fix152 (user request 8 Dec 2026):
// 1. Sidebar: the property picker under the logo, as on live MS ("All" badge, All properties, 45 PROPERTIES, caret).
//    It opens a list (All properties + the 45 properties, with a filter box); picking one updates the button.
//    The search box is not repeated in the sidebar: the top bar already has "Search modules, tasks...".
// 2. The "Upgrade Plan" card at the foot of the sidebar becomes "Download the app".
// Runs on the file given (default mms-home.html).
const fs = require('fs');
const F = process.argv[2] || 'mms-home.html';
let h = fs.readFileSync(F, 'utf8');
if (h.includes('class="side-prop"')) { console.log('fix152 already applied'); process.exit(1); }
const must = (c, m) => { if (!c) { console.error('fix152: ' + m); process.exit(2); } };
const rep1 = (a, b, l) => { must(h.split(a).length === 2, 'expected once: ' + l); h = h.replace(a, b); };
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const P = ['Bhimtal Select', 'Bir Hostel', 'Daman Hostel', 'Delhi Hostel', 'Gangtok Hostel', 'Goa Luxuria', 'Gokarna Luxuria', 'Jaipur Hostel', 'Jaisalmer Hostel', 'Jawai Luxuria', 'Jodhpur Hostel', 'Khajuraho Hostel', 'Kings Abode Ranakpur', 'Koksar Luxuria', 'Lonavala Hostel', 'Manali Hostel', 'Manali Select', 'Mcleodganj Select', 'Moustache Camps Jaisalmer', 'Moustache Hostel Palolem', 'Moustache Hostel Tapovan, Rishikesh', 'Moustache Luxuria Jim Corbett', 'Mukteshwar Select', 'Mussoorie Select', 'Nainital Hostel', 'Nainital Select', 'Naukuchiatal Select', 'Pahalgam Hostel', 'Pushkar Hostel', 'Ranthambore', 'Rishikesh Luxuria', 'Rishikesh Riverside', 'Rishikesh Select', 'Rishikesh Select Mohanchatti', 'Sales B2C', 'Shoja Hostel', 'Sisodia Bagh', 'Srinagar Hostel', 'Srinagar Houseboat Select', 'Udaipur Hostel', 'Udaipur Luxuria', 'Udaipur Select Haridasji', 'Udaipur Verandah', 'Varanasi Hostel', 'Varanasi Luxuria'];
must(P.length === 45, 'props ' + P.length);
const picker = `    <div class="side-prop">
      <button type="button" class="sp-btn" aria-expanded="false" aria-controls="sp-menu" data-sp-toggle><span class="sp-badge" data-sp-badge>All</span><span class="sp-t"><b data-sp-name>All properties</b><small data-sp-count>45 properties</small></span><svg class="i sp-caret"><use href="#chevd"/></svg></button>
      <div class="sp-menu" id="sp-menu" hidden>
        <label class="sp-q"><svg class="i"><use href="#search"/></svg><input type="search" placeholder="Find a property..." aria-label="Find a property" data-sp-q></label>
        <div class="sp-list" role="listbox" aria-label="Property">
          <button type="button" role="option" class="on" aria-selected="true" data-sp="">All properties</button>
${P.map(p => `          <button type="button" role="option" aria-selected="false" data-sp="${esc(p)}">${esc(p)}</button>`).join('\n')}
        </div>
      </div>
    </div>
`;
rep1('    </div>\n    <nav class="nav">\n', '    </div>\n' + picker + '    <nav class="nav">\n', 'after brand');
rep1(`    <div class="upgrade">
      <span class="crown"><svg class="i" style="width:15px"><use href="#crown"/></svg></span>
      <div><b>Upgrade Plan</b><small>Unlock more features</small></div>
      <svg class="i" style="width:14px"><use href="#chev"/></svg>
    </div>`, `    <a class="upgrade" href="#" data-say="Opens the MS app download page on live.">
      <span class="app-ic"><svg class="i"><use href="#down"/></svg></span>
      <div><b>Download the app</b><small>MS on your phone</small></div>
      <svg class="i" style="width:14px"><use href="#chev"/></svg>
    </a>`, 'upgrade card');
rep1('.upgrade{margin-top:auto;', `.side-prop{border-top:1px solid var(--side-line);border-bottom:1px solid var(--side-line);padding:10px 0}
.side-prop .sp-btn{display:flex;align-items:center;gap:10px;width:100%;padding:6px 8px;border:0;border-radius:var(--r-10);background:none;color:var(--side-text);text-align:left;cursor:pointer}
.side-prop .sp-btn:hover,.side-prop .sp-btn[aria-expanded="true"]{background:var(--side-2)}
.side-prop .sp-badge{flex:none;display:grid;place-items:center;width:36px;height:36px;border-radius:var(--r-8);background:var(--icon-blue);color:var(--on-accent);font-size:var(--fs-12);font-weight:var(--fw-bold)}
.side-prop .sp-t{flex:1;min-width:0}
.side-prop .sp-t b{display:block;color:var(--on-accent);font-size:var(--fs-14);font-weight:var(--fw-semibold);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.side-prop .sp-t small{display:block;font-size:var(--fs-10);letter-spacing:.06em;text-transform:uppercase;font-weight:var(--fw-semibold);color:var(--side-label)}
.side-prop .sp-caret{flex:none;width:14px;color:var(--side-label)}
.side-prop .sp-menu{margin-top:8px;padding:8px;border-radius:var(--r-10);background:var(--side-2);border:1px solid var(--side-line)}
.side-prop .sp-q{display:flex;align-items:center;gap:8px;padding:0 8px;height:32px;border-radius:var(--r-8);border:1px solid var(--side-line);color:var(--side-label)}
.side-prop .sp-q .i{width:14px}
.side-prop .sp-q input{flex:1;min-width:0;border:0;background:none;color:var(--on-accent);font-size:var(--fs-12-5);outline:0}
.side-prop .sp-list{display:flex;flex-direction:column;max-height:260px;overflow:auto;margin-top:6px}
.side-prop .sp-list button{border:0;background:none;text-align:left;padding:6px 8px;border-radius:var(--r-6);color:var(--side-text);font-size:var(--fs-12-5);cursor:pointer}
.side-prop .sp-list button:hover{background:var(--side-line)}
.side-prop .sp-list button.on{color:var(--on-accent);font-weight:var(--fw-semibold);background:var(--side-active)}
.upgrade .app-ic{flex:none;width:28px;height:28px;border-radius:var(--r-8);background:var(--icon-blue);color:var(--on-accent);display:grid;place-items:center}
.upgrade .app-ic .i{width:15px}
a.upgrade{text-decoration:none;color:inherit}
.upgrade{margin-top:auto;`, 'css');
rep1('/* ---------- v2-01 + v2-04:', `/* ---------- fix152: sidebar property picker ---------- */
(() => {
  const box = document.querySelector('.side-prop'); if (!box) return;
  const btn = box.querySelector('[data-sp-toggle]'), menu = box.querySelector('#sp-menu'), q = box.querySelector('[data-sp-q]');
  const open = on => { menu.hidden = !on; btn.setAttribute('aria-expanded', on); if (on) { q.value = ''; filter(); q.focus(); } };
  const filter = () => { const t = q.value.trim().toLowerCase(); box.querySelectorAll('[data-sp]').forEach(o => { o.hidden = !!t && !o.textContent.toLowerCase().includes(t); }); };
  btn.addEventListener('click', () => open(menu.hidden));
  q.addEventListener('input', filter);
  box.addEventListener('click', e => {
    const o = e.target.closest('[data-sp]'); if (!o) return;
    box.querySelectorAll('[data-sp]').forEach(x => { const on = x === o; x.classList.toggle('on', on); x.setAttribute('aria-selected', on); });
    const p = o.dataset.sp;
    box.querySelector('[data-sp-name]').textContent = p || 'All properties';
    box.querySelector('[data-sp-count]').textContent = p ? '1 property' : '45 properties';
    box.querySelector('[data-sp-badge]').textContent = p ? p.split(/[\\s,]+/).filter(Boolean).slice(0, 2).map(w => w[0]).join('').toUpperCase() : 'All';
    open(false);
  });
  document.addEventListener('click', e => { if (!menu.hidden && !box.contains(e.target)) open(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !menu.hidden) { open(false); btn.focus(); } });
})();

/* ---------- v2-01 + v2-04:`, 'JS anchor');
fs.writeFileSync(F, h);
console.log('fix152 done on ' + F);
