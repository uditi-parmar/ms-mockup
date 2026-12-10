// fix171 (user request 10 Dec 2026): the empty checkbox in the dark theme has no fill, just a light outline (tokens from fix170).
const fs = require('fs');
const F = process.argv[2] || 'mms-home.html';
let h = fs.readFileSync(F, 'utf8');
const a = '--check-off-bg:color-mix(in srgb,var(--ink) 14%,transparent); --check-off-line:color-mix(in srgb,var(--ink) 32%,transparent);';
if (h.split(a).length !== 3) { console.log('fix171 already applied or anchor missing'); process.exit(1); }
h = h.split(a).join('--check-off-bg:transparent; --check-off-line:color-mix(in srgb,var(--ink) 45%,transparent);');
fs.writeFileSync(F, h); console.log('fix171 ok', F);
