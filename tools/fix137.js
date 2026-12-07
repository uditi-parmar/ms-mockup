// fix137 (v2 file only, user request 7 Dec 2026): clicking the profile button in the top bar ("UP Uditi Parmar ▾")
// opens a card with My Portal's groups as tabs down its left side, using live's group names (Overview, Profile,
// Pay & tax, Attendance & leave, Expenses & travel, Assets & IT, Referrals & exit). The selected tab lists that
// group's pages; a page opens the same full page as the sidebar does. The sidebar is unchanged. Closes on a page
// click, outside click or Esc. Runs on mms-home-v2.html only; the main file is not touched.
const fs = require('fs');
const F = 'mms-home-v2.html';
let h = fs.readFileSync(F, 'utf8');
if (h.includes('id="pf-card"')) { console.log('fix137 already applied'); process.exit(1); }
const must = (c, m) => { if (!c) { console.error('fix137: ' + m); process.exit(2); } };
const rep1 = (a, b, l) => { must(h.split(a).length === 2, 'expected once: ' + l); h = h.replace(a, b); };

// read My Portal's groups and pages from its sidebar block (live names)
const s0 = h.indexOf('<div class="subnav" id="mp-sub"');
const s1 = h.indexOf('\n      </div>\n', s0);
must(s0 > 0 && s1 > s0, 'mp-sub');
const block = h.slice(s0, s1);
const groups = []; let cur = null;
for (const line of block.split('\n')) {
  const g = line.match(/<a href="(#[^"]+)"[^>]*class="has-dd"[^>]*>([^<]+)</);
  const p = line.match(/^\s*<a href="(#[^"]+)"[^>]*>([^<]+)<\/a>/);
  if (g) { cur = [g[2].trim(), []]; groups.push(cur); }
  else if (p) { if (line.startsWith('          ') && cur) cur[1].push([p[1], p[2]]); else groups.push([p[2], [[p[1], p[2]]]]); }
}
must(groups.length === 7 && groups[0][0] === 'Overview' && groups[1][0] === 'Profile', 'groups ' + JSON.stringify(groups.map(g => g[0])));
const pages = groups.reduce((a, g) => a + g[1].length, 0);
must(pages === 19, 'pages ' + pages);

// profile button becomes a real button that opens the card
rep1('<div class="who"><span class="av">UP</span><span>Uditi Parmar</span><svg class="i" style="width:16px;color:var(--muted)"><use href="#chevd"/></svg></div>',
  `<button type="button" class="who" id="pf-btn" aria-haspopup="dialog" aria-expanded="false" aria-controls="pf-card"><span class="av">UP</span><span>Uditi Parmar</span><svg class="i" style="width:16px;color:var(--muted)"><use href="#chevd"/></svg></button>
        <div class="pf-card" id="pf-card" role="dialog" aria-label="My Portal" hidden>
          <div class="pf-h"><span class="av">UP</span><div><b>Uditi Parmar</b><small>My Portal</small></div></div>
          <div class="pf-b">
            <div class="pf-tabs" role="tablist" aria-orientation="vertical">${groups.map((g, i) => `<button type="button" role="tab" id="pf-t${i}" aria-controls="pf-p${i}" aria-selected="${i === 1}"${i === 1 ? ' class="on"' : ' tabindex="-1"'}>${g[0]}</button>`).join('')}</div>
            ${groups.map((g, i) => `<div class="pf-pane" role="group" id="pf-p${i}" aria-labelledby="pf-t${i}"${i === 1 ? '' : ' hidden'}><small>${g[0]}</small>${g[1].map(p => `<a href="${p[0]}">${p[1]}<svg class="i"><use href="#chev"/></svg></a>`).join('')}</div>`).join('')}
          </div>
        </div>`, 'profile button');

// CSS
rep1('.who{display:flex;align-items:center;gap:12px;font-weight:var(--fw-semibold);color:var(--ink);font-size:var(--fs-16)}\n',
  `.who{display:flex;align-items:center;gap:12px;font-weight:var(--fw-semibold);color:var(--ink);font-size:var(--fs-16)}
button.who{padding:4px 6px;border:0;border-radius:var(--r-10);background:none;font-family:inherit;cursor:pointer}
button.who:hover,button.who[aria-expanded="true"]{background:var(--surface-2)}
.tools{position:relative}
.pf-card{position:absolute;top:calc(100% + 10px);right:0;z-index:40;width:520px;max-width:calc(100vw - 32px);background:var(--surface);border:1px solid var(--border);border-radius:var(--r-16);box-shadow:var(--shadow-pop);overflow:hidden}
.pf-card[hidden]{display:none}
.pf-h{display:flex;align-items:center;gap:12px;padding:14px 16px;border-bottom:1px solid var(--border)}
.pf-h div{display:flex;flex-direction:column;gap:2px;min-width:0}
.pf-h b{font-size:var(--fs-14);font-weight:var(--fw-semibold);color:var(--ink)}
.pf-h small{font-size:var(--fs-12);color:var(--muted)}
.pf-b{display:grid;grid-template-columns:190px minmax(0,1fr);min-height:300px}
.pf-tabs{display:flex;flex-direction:column;gap:2px;padding:10px;border-right:1px solid var(--border);background:var(--surface-2)}
.pf-tabs button{padding:8px 10px;border:0;border-radius:var(--r-8);background:none;text-align:left;font-family:inherit;font-size:var(--fs-13);font-weight:var(--fw-medium);color:var(--text);cursor:pointer}
.pf-tabs button:hover{color:var(--ink);background:var(--surface)}
.pf-tabs button.on{background:var(--surface);color:var(--accent-ink);font-weight:var(--fw-semibold);box-shadow:var(--shadow-xs)}
.pf-pane{display:flex;flex-direction:column;padding:10px}
.pf-pane[hidden]{display:none}
.pf-pane small{padding:4px 10px 8px;font-size:var(--fs-10-5);font-weight:var(--fw-semibold);letter-spacing:.06em;text-transform:uppercase;color:var(--muted)}
.pf-pane a{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:9px 10px;border-radius:var(--r-8);font-size:var(--fs-13-5);font-weight:var(--fw-medium);color:var(--ink);text-decoration:none}
.pf-pane a:hover{background:var(--surface-2);color:var(--accent-ink)}
.pf-pane a .i{width:14px;height:14px;color:var(--muted)}
`, 'who css');

// JS
rep1('/* ---------- v2-01 + v2-04:', `/* ---------- fix137: profile card with My Portal tabs (v2 file) ---------- */
(() => {
  const btn = document.getElementById('pf-btn'), card = document.getElementById('pf-card'); if (!btn || !card) return;
  const tabs = [...card.querySelectorAll('[role=tab]')];
  const set = open => { card.hidden = !open; btn.setAttribute('aria-expanded', open); };
  const pick = t => { tabs.forEach(x => { const on = x === t; x.classList.toggle('on', on); x.setAttribute('aria-selected', on); on ? x.removeAttribute('tabindex') : x.setAttribute('tabindex', '-1'); document.getElementById(x.getAttribute('aria-controls')).hidden = !on; }); };
  btn.addEventListener('click', e => { e.stopPropagation(); set(card.hidden); });
  card.addEventListener('click', e => { const t = e.target.closest('[role=tab]'); if (t) { pick(t); return; } if (e.target.closest('a[href^="#"]')) set(false); });
  card.addEventListener('keydown', e => { const i = tabs.indexOf(document.activeElement); if (i < 0 || !/^Arrow(Up|Down)$/.test(e.key)) return; e.preventDefault(); const n = tabs[(i + (e.key === 'ArrowDown' ? 1 : tabs.length - 1)) % tabs.length]; pick(n); n.focus(); });
  document.addEventListener('click', e => { if (!card.hidden && !card.contains(e.target) && e.target !== btn) set(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !card.hidden) { set(false); btn.focus(); } });
})();

/* ---------- v2-01 + v2-04:`, 'JS anchor');
fs.writeFileSync(F, h);
console.log('fix137 done: ' + groups.map(g => g[0] + ' ' + g[1].length).join(', '));
