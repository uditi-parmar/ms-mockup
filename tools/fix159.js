// fix159 (user pick 8 Dec 2026, option A): dark theme uses the light-mode navy for the sidebar (#111c30)
// and a deep navy page (#0a0f1c); cards stay #111a2e. Replaces the fix158 values.
// Runs on the file given (default mms-home.html).
const fs = require('fs');
const F = process.argv[2] || 'mms-home.html';
let h = fs.readFileSync(F, 'utf8');
if (h.includes('--bg:#0a0f1c;')) { console.log('fix159 already applied'); process.exit(1); }
const must = (c, m) => { if (!c) { console.error('fix159: ' + m); process.exit(2); } };
const repN = (a, b, n, l) => { must(h.split(a).length === n + 1, `expected ${n}: ` + l); h = h.split(a).join(b); };
repN('  --bg:#05080f; --surface:#111a2e;', '  --bg:#0a0f1c; --surface:#111a2e;', 2, 'dark bg');
repN('  --side:#0d1526; --side-2:#16223a;', '  --side:#111c30; --side-2:#22314b;', 2, 'dark side');
fs.writeFileSync(F, h);
console.log('fix159 done on ' + F);
