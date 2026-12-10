// fix170 (user request 10 Dec 2026): Travel > New: the empty checkbox on the Admin cards is a soft, slightly lighter box in
// the dark theme, instead of a bright outline. Two new tokens, --check-off-bg and --check-off-line. Light theme unchanged.
const fs = require('fs');
const F = process.argv[2] || 'mms-home.html';
let h = fs.readFileSync(F, 'utf8');
if (h.includes('--check-off-bg')) { console.log('fix170 already applied'); process.exit(1); }
const must = (c, m) => { if (!c) { console.error('fix170: ' + m); process.exit(2); } };
const L = '--icon-blue:#2563eb;', D = '--icon-blue:#7aa7ff;', lit = h.split(L).length - 1, dk = h.split(D).length - 1; must(lit === 1 && dk === 2, 'tokens ' + lit + ' ' + dk);
h = h.replace(L, L + ' --check-off-bg:transparent; --check-off-line:var(--border-strong);').split(D).join(D + ' --check-off-bg:color-mix(in srgb,var(--ink) 14%,transparent); --check-off-line:color-mix(in srgb,var(--ink) 32%,transparent);');
const a = 'border:1.5px solid var(--border-strong);border-radius:var(--r-5);background:transparent center/13px no-repeat;cursor:pointer} /* fix169 */'; must(h.split(a).length === 2, 'rule');
h = h.replace(a, a.replace('var(--border-strong)', 'var(--check-off-line)').replace('background:transparent', 'background:var(--check-off-bg)'));
fs.writeFileSync(F, h); console.log('fix170 ok', F);
