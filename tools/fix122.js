// fix122: NC & Discount Settings save bar is no longer sticky. While it floated over the page it covered the
// cap table headers as you scrolled (flagged by the 1600 overlap check). It now sits at the end of the page.
const fs = require('fs');
const F = 'mms-home.html';
let h = fs.readFileSync(F, 'utf8');
const a = '.bcv .bc-save{position:sticky;bottom:12px;z-index:2}\n';
if (!h.includes(a)) { console.log('fix122 already applied'); process.exit(1); }
if (h.split(a).length !== 2) { console.error('fix122: expected once'); process.exit(2); }
h = h.replace(a, '');
fs.writeFileSync(F, h);
console.log('fix122 done');
