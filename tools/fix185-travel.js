// fix185 (user request 11 Dec 2026): mms-travel.html shows the whole sidebar, but only Travel works. The other modules have no pages, so their items are not links.
const fs = require('fs'), F = 'mms-travel.html';
let h = fs.readFileSync(F, 'utf8');
if (h.includes('data-off')) { console.log('fix185 already applied'); process.exit(1); }
const die = m => { console.error('fix185: ' + m); process.exit(2); };
const src = fs.readFileSync('mms-home.html', 'utf8'), A = '    <nav class="nav">\n', B = '  </aside>\n';
const part = s => { const i = s.indexOf(A), j = s.indexOf(B, i); if (i < 0 || j < 0) die('sidebar'); return s.slice(i, j); };
const off = s => s.replace('<a class="upgrade" href="#"', '<a class="upgrade" data-off').replace(/<a href="[^"]*"/g, '<a data-off').replace(/ (aria-expanded|role|data-view|data-say|data-fv)="[^"]*"| data-logout/g, '');
let skip = false, mine = false; const out = [];
for (const l of part(src).split('\n')) {
  if (/^ {6}<div class="subnav"/.test(l)) { mine = l.includes('id="travel-sub"'); skip = !mine; }
  if (!skip) out.push(mine || l.includes('data-view="travel"') ? l : off(l));
  if (l === '      </div>') skip = mine = false;
}
h = h.replace(part(h), () => out.join('\n'));
if (h.split('.side > .nav{flex:1}\n').length !== 2) die('css');
h = h.replace('.side > .nav{flex:1}\n', '.side a[data-off]{cursor:default}\n');
fs.writeFileSync(F, h); console.log('fix185 ok', out.filter(l => l.includes('data-off')).length + ' display-only items');
