// fix179 (user request 10 Dec 2026): Travel > New: "Travel by" is the first field of each ticket row.
const fs = require('fs');
const F = process.argv[2] || 'mms-home.html';
let h = fs.readFileSync(F, 'utf8');
const by = '<label class="fld"><select data-tvby aria-label="Travel by"><option value="">Travel by</option></select></label>', row = '<div class="trv-row r5">';
if (h.includes(row + by)) { console.log('fix179 already applied'); process.exit(1); }
const rep1 = (a, b) => { if (h.split(a).length !== 2) { console.error('fix179: ' + a); process.exit(2); } h = h.replace(a, () => b); };
rep1(by, ''); rep1(row, row + by);
rep1('r5{grid-template-columns:1fr 1fr 148px 1.6fr 112px 28px}', 'r5{grid-template-columns:112px 1fr 1fr 148px 1.6fr 28px}');
rep1('r5{grid-template-columns:1fr 1fr 148px 1.6fr 112px}', 'r5{grid-template-columns:112px 1fr 1fr 148px 1.6fr}');
fs.writeFileSync(F, h); console.log('fix179 ok', F);
