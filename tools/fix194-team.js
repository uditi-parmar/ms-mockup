// fix194 (user request 14 Dec 2026): mms-team.html, the Team module in a file of its own. Uses the page shell of mms-tasks.html and the Team pages of mms-home-v2.html; writes to neither.
// Sample data for every page is in tools/team-file/app.js. Run once (--force rebuilds).
const fs = require('fs'), OUT = 'mms-team.html';
if (fs.existsSync(OUT) && process.argv[2] !== '--force') { console.log(OUT + ' already exists'); process.exit(1); }
const die = m => { console.error('fix194: ' + m); process.exit(2); };
let h = fs.readFileSync('mms-tasks.html', 'utf8'); const home = fs.readFileSync('mms-home-v2.html', 'utf8'), src = f => fs.readFileSync('tools/team-file/' + f, 'utf8');
const R = (s, a, b) => { const n = s.split(a).length - 1; if (n !== 1) die(n + ' of: ' + a.slice(0, 100)); return s.replace(a, () => b); }, rep = (a, b) => { h = R(h, a, b); };
const between = (s, a, b) => { const i = s.indexOf(a), j = s.indexOf(b, i + a.length); if (i < 0 || j < 0) die('between ' + a); return s.slice(i, j); };
rep('<title>MMS Tasks &amp; Projects</title>', '<title>MMS Team</title>\n<meta name="claude:search" content="A clickable mockup of a Team module in a management system, with made-up sample data. A manager can browse direct reports, a reporting tree, attendance, leave and punch approvals, requests and hiring. Light and dark, desktop and phone.">');
/* sidebar: Tasks greyed out, Team works */
rep(between(h, '      <a href="#tk-overview" class="parent"', '      <a data-off class="parent"><svg class="i"><use href="#play"/>'), '      <a data-off class="parent"><svg class="i"><use href="#task"/></svg>Tasks &amp; Projects<svg class="i caret"><use href="#chev"/></svg></a>\n');
rep('      <a data-off class="parent"><svg class="i"><use href="#brief"/></svg>Team<svg class="i caret"><use href="#chev"/></svg></a>\n', between(home, '      <a href="#tm-overview" class="parent" data-view="team"', '      <a href="#tv-overview" class="parent"'));
/* pages */
const VIEWS = ['overview', 'my', 'tree', 'org', 'an', 'att', 'leaves', 'punch', 'reg', 'req', 'exit', 'payadj', 'itacc', 'hire', 'addemp'].map(k => 'tm-' + k);
let v = VIEWS.map(k => (home.match(new RegExp('    <main class="content view[^"]*" id="view-' + k + '"[\\s\\S]*?</main>\\n')) || die('view ' + k))[0]).join('\n');
v = v.replace(/<div class="crumb">[\s\S]*?<\/div>/g, '');
rep(between(h, '    <main class="content view mtv" id="view-tk-overview"', '  </div>\n</div>\n\n<script>'), v);
/* router */
rep(between(h, "const VIEWS = ['tk-overview'", "window.addEventListener('hashchange', route);"), `const VIEWS = ${JSON.stringify(VIEWS)};
const pageOf = () => { const h = location.hash.slice(1); return VIEWS.includes(h) ? h : ''; };
if(!pageOf() && !document.getElementById(location.hash.slice(1))) location.hash = 'tm-overview';
function route(){
  const h = pageOf(); if(!h) return;
  VIEWS.forEach(v => document.getElementById('view-' + v).hidden = v !== h);
  const l = $('.nav a[data-view="team"]'); $('#team-sub').hidden = false; l.setAttribute('aria-expanded', 'true'); l.querySelector('.caret use').setAttribute('href', '#chevd');
  document.querySelectorAll('[data-fv]').forEach(a => { const on = a.dataset.fv === h; a.classList.toggle('on', on); on ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'); });
  document.querySelectorAll('#team-sub .sub2').forEach(s => { const on = !!s.querySelector('[data-fv="' + h + '"]'); s.hidden = !on; if(s.previousElementSibling) s.previousElementSibling.classList.toggle('pg-open', on); });
  window.scrollTo(0, 0);
}
`);
/* code and styles */
rep(between(h, '/* ---------- Tasks & Projects ---------- */', '/* ---------- fix152 + fix153'), src('app.js') + '\nroute();\n\n');
h = h.split('[id^="view-tk-"]').join('[id^="view-tm-"]');
rep('</style>\n\n<svg', src('style.css') + '</style>\n\n<svg');
fs.writeFileSync(OUT, h); console.log('fix194 ok', Math.round(h.length / 1024) + ' KB');
