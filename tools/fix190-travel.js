// fix190: Travel filters on phones: room for "All departments", and Clear exactly as tall as the filters.
const fs = require('fs'), F = 'mms-travel.html';
let h = fs.readFileSync(F, 'utf8');
const a = '.mtv .trv-tools>.btn-ghost{height:var(--control-h);min-height:0}\n';
if (h.split(a).length !== 2) { console.error('fix190: anchor'); process.exit(2); }
h = h.replace(a, '.mtv .trv-l .trv-tools>.btn-ghost[data-clr]{height:var(--control-h);min-height:0}\n.mtv .trv-tools .fld select{padding-left:12px;padding-right:28px;background-position:right 10px center}\n');
fs.writeFileSync(F, h); console.log('fix190 ok');
