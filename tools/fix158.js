// fix158 (user request 8 Dec 2026): dark theme page background goes darker than the sidebar (fix157 had it lighter).
// Dark --bg #0e1729 -> #05080f, --surface back to #111a2e, --side #070c18 -> #0d1526 (the sidebar is now the lighter one).
// Runs on the file given (default mms-home.html).
const fs = require('fs');
const F = process.argv[2] || 'mms-home.html';
let h = fs.readFileSync(F, 'utf8');
if (h.includes('--bg:#05080f;')) { console.log('fix158 already applied'); process.exit(1); }
const must = (c, m) => { if (!c) { console.error('fix158: ' + m); process.exit(2); } };
const repN = (a, b, n, l) => { must(h.split(a).length === n + 1, `expected ${n}: ` + l); h = h.split(a).join(b); };
repN('  --bg:#0e1729; --surface:#131d33;', '  --bg:#05080f; --surface:#111a2e;', 2, 'dark bg');
repN('  --side:#070c18; --side-2:#16223a;', '  --side:#0d1526; --side-2:#16223a;', 2, 'dark side');
fs.writeFileSync(F, h);
console.log('fix158 done on ' + F);
