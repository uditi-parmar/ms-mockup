// fix193 (user request 14 Dec 2026): mms-okr.html, the OKR module in a file of its own. Uses the page shell of mms-tasks.html and the OKR pages of mms-home.html; writes to neither.
// New: an Overview page that sums up the company OKRs (sample figures), and a simpler Workspace. My team, Corporate team and Location team are carried over as they are.
// Run once (--force rebuilds): later edits go into tools/okr-file/ and a rebuild.
const fs = require('fs'), OUT = 'mms-okr.html';
if (fs.existsSync(OUT) && process.argv[2] !== '--force') { console.log(OUT + ' already exists'); process.exit(1); }
const die = m => { console.error('fix193: ' + m); process.exit(2); };
let h = fs.readFileSync('mms-tasks.html', 'utf8'); const home = fs.readFileSync('mms-home.html', 'utf8'), src = f => fs.readFileSync('tools/okr-file/' + f, 'utf8');
const R = (s, a, b) => { const n = s.split(a).length - 1; if (n !== 1) die(n + ' of: ' + a.slice(0, 100)); return s.replace(a, () => b); }, rep = (a, b) => { h = R(h, a, b); };
const between = (s, a, b) => { const i = s.indexOf(a), j = s.indexOf(b, i + a.length); if (i < 0 || j < 0) die('between ' + a); return s.slice(i, j); };
rep('<title>MMS Tasks &amp; Projects</title>', '<title>MMS OKR</title>');
/* sidebar: Tasks greyed out, OKR works */
rep(between(h, '      <a href="#tk-overview" class="parent"', '      <a data-off class="parent"><svg class="i"><use href="#play"/>'), '      <a data-off class="parent"><svg class="i"><use href="#task"/></svg>Tasks &amp; Projects<svg class="i caret"><use href="#chev"/></svg></a>\n');
rep('      <a data-off class="parent"><svg class="i"><use href="#play"/></svg>OKR<svg class="i caret"><use href="#chev"/></svg></a>\n', between(home, '      <a href="#ok-overview" class="parent" data-view="okr"', '      <div class="lbl">REVENUE'));
/* pages: Overview and Workspace are new, the other three come from the main mockup without the notes about how the mockup was made */
const old = k => between(home, `    <main class="content view mtv" id="view-ok-${k}" hidden>`, '    </main>\n') + '    </main>\n';
const strip = s => s.replace(/<div class="crumb">[\s\S]*?<\/div>/g, '').replace(/\s*<p class="mt-note tk-flag">[\s\S]*?<\/p>/g, '');
const mine = src('pages.html'), cut = id => between(mine, `    <main class="content view mtv" id="view-ok-${id}" hidden>`, '    </main>\n') + '    </main>\n';
/* My team: the company objectives card from the main mockup's old Overview (closed at first, as on live), and no highlighted tile */
const objs = between(old('overview'), '      <section class="card panel" aria-labelledby="oko-obj-h">', '      <section class="card panel" aria-labelledby="oko-pg-h">')
  .split('oko-obj-h').join('okt-obj-h').split('oko-tog').join('okt-tog').split('oko-objs').join('okt-objs')
  .replace('aria-expanded="true" aria-controls="okt-objs"><svg class="i ic-s"><use href="#chevd"/></svg>Collapse', 'aria-expanded="false" aria-controls="okt-objs"><svg class="i ic-s"><use href="#chev"/></svg>Expand')
  .replace('<div class="mt-g3 okm-objs" id="okt-objs">', '<div class="mt-g3 okm-objs" id="okt-objs" hidden>');
let team = R(strip(old('team')), '<div class="on"><small>Team achievement · FY</small><b class="num okm-blue">0%</b>', '<div><small>Team achievement · FY</small><b class="num">0%</b>');
team = R(team, '      <section class="card panel" aria-labelledby="okt-h">', objs + '      <section class="card panel" aria-labelledby="okt-h">');
const v = [cut('overview'), team, strip(old('corp')), strip(old('loc')), cut('ws')].join('\n');
if (/[—–]/.test(v)) die('dash in pages');
rep(between(h, '    <main class="content view mtv" id="view-tk-overview"', '  </div>\n</div>\n\n<script>'), v);
/* router */
rep(between(h, "const VIEWS = ['tk-overview'", "window.addEventListener('hashchange', route);"), `const VIEWS = ['ok-overview', 'ok-team', 'ok-corp', 'ok-loc', 'ok-ws'];
const pageOf = () => { const h = location.hash.slice(1); return VIEWS.includes(h) ? h : ''; };
if(!pageOf() && !document.getElementById(location.hash.slice(1))) location.hash = 'ok-overview';
function route(){
  const h = pageOf(); if(!h) return;
  VIEWS.forEach(v => document.getElementById('view-' + v).hidden = v !== h);
  const l = $('.nav a[data-view="okr"]'); $('#okr-sub').hidden = false; l.setAttribute('aria-expanded', 'true'); l.querySelector('.caret use').setAttribute('href', '#chevd');
  document.querySelectorAll('[data-fv]').forEach(a => { const on = a.dataset.fv === h; a.classList.toggle('on', on); on ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'); });
  window.scrollTo(0, 0);
}
`);
/* code and styles */
rep(between(h, '/* ---------- Tasks & Projects ---------- */', '/* ---------- fix152 + fix153'), src('app.js') + '\nroute();\n\n');
h = h.split('[id^="view-tk-"]').join('[id^="view-ok-"]');
rep('</style>\n\n<svg', src('style.css') + '</style>\n\n<svg');
fs.writeFileSync(OUT, h); console.log('fix193 ok', Math.round(h.length / 1024) + ' KB;', (h.match(/tk-(overview|my|raised|new|proj)\b/g) || []).length + ' tasks leftovers');
