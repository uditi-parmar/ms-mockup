// fix157 (user request 8 Dec 2026):
// 1. The top bar theme button shows a moon in light mode and a sun in dark mode (and its label says which mode it switches to).
// 2. Dark theme: the sidebar and the page no longer blend. The dark sidebar token goes a step darker and gets a thin
//    right edge (new token --side-edge, transparent in light), and the dark page background lifts slightly.
// Runs on the file given (default mms-home.html).
const fs = require('fs');
const F = process.argv[2] || 'mms-home.html';
let h = fs.readFileSync(F, 'utf8');
if (h.includes('<symbol id="sun"')) { console.log('fix157 already applied'); process.exit(1); }
const must = (c, m) => { if (!c) { console.error('fix157: ' + m); process.exit(2); } };
const rep1 = (a, b, l) => { must(h.split(a).length === 2, 'expected once: ' + l); h = h.replace(a, b); };
const repN = (a, b, n, l) => { must(h.split(a).length === n + 1, `expected ${n}: ` + l); h = h.split(a).join(b); };

// ---------- dark tokens (both the auto dark block and the manual dark block) ----------
repN('  --bg:#0b1220; --surface:#111a2e;', '  --bg:#0e1729; --surface:#131d33;', 2, 'dark bg');
repN('  --side:#0a1222; --side-2:#16223a; --side-line:#26354f; --side-active:#22457f;', '  --side:#070c18; --side-2:#16223a; --side-line:#26354f; --side-active:#22457f; --side-edge:#1f2c45;', 2, 'dark side');
rep1('--side-active:#173566;', '--side-active:#173566; --side-edge:transparent;', 'light side');
rep1('.side{background:var(--side);', '.side{background:var(--side);border-right:1px solid var(--side-edge);', 'side rule');

// ---------- sun icon + toggle ----------
const mo = h.indexOf('<symbol id="moon"'); must(mo > 0, 'moon');
const me = h.indexOf('</symbol>', mo) + '</symbol>'.length;
h = h.slice(0, me) + '\n  <symbol id="sun" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4.2" fill="currentColor"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></symbol>' + h.slice(me);
rep1('<button id="theme" aria-label="Toggle dark mode" style="color:var(--ink);display:grid"><svg class="i" style="width:16px;height:16px;fill:currentColor;stroke:none"><use href="#moon"/></svg></button>',
  '<button id="theme" aria-label="Switch to dark mode" title="Switch to dark mode" style="color:var(--ink);display:grid"><svg class="i" style="width:16px;height:16px;fill:currentColor;stroke:none"><use href="#moon" data-theme-ic/></svg></button>', 'button');
rep1(`$('#theme').addEventListener('click', () => {
  const r = document.documentElement;
  const dark = r.dataset.theme ? r.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
  r.dataset.theme = dark ? 'light' : 'dark';
});`, `const isDark = () => { const r = document.documentElement; return r.dataset.theme ? r.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches; };
const syncThemeIcon = () => {
  const d = isDark(), b = $('#theme'), t = d ? 'Switch to light mode' : 'Switch to dark mode';
  b.querySelector('[data-theme-ic]').setAttribute('href', d ? '#sun' : '#moon');
  b.setAttribute('aria-label', t); b.title = t;
};
$('#theme').addEventListener('click', () => {
  document.documentElement.dataset.theme = isDark() ? 'light' : 'dark';
  syncThemeIcon();
});
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', syncThemeIcon);
syncThemeIcon();`, 'toggle js');
fs.writeFileSync(F, h);
console.log('fix157 done on ' + F);
