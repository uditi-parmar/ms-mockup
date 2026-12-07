// fix138 (v2 file only, user request 7 Dec 2026): My Portal's pages now live in the profile card (fix137), so the
// sidebar no longer shows the My Portal item or its group list. The markup stays (hidden) because each My Portal
// page builds its tab bar from that group; the pages, their tabs and every link to them still work. Main file untouched.
const fs = require('fs');
const F = 'mms-home-v2.html';
let h = fs.readFileSync(F, 'utf8');
if (h.includes('/* fix138')) { console.log('fix138 already applied'); process.exit(1); }
const must = (c, m) => { if (!c) { console.error('fix138: ' + m); process.exit(2); } };
must(h.includes('id="pf-card"'), 'needs fix137 first');
const nav = '<a href="#mp-overview" class="parent" data-view="portal" aria-expanded="false">';
must(h.split(nav).length === 2, 'portal nav item');
const anchor = '.pf-card[hidden]{display:none}\n';
must(h.split(anchor).length === 2, 'css anchor');
h = h.replace(anchor, anchor + '/* fix138: My Portal moved into the profile card */\n.nav a.parent[data-view="portal"],.nav #mp-sub{display:none !important}\n');
fs.writeFileSync(F, h);
console.log('fix138 done');
