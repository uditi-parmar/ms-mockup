// fix135: Admin Billing tables had uneven gaps between columns (auto layout spread spare width unevenly). The
// Overview table, its per-connection details table and the Zoho posting table now use a fixed layout with set
// column shares, headings may wrap, and numbers stay right-aligned under right-aligned headings (user request 7 Dec 2026).
const fs = require('fs');
const F = 'mms-home.html';
let h = fs.readFileSync(F, 'utf8');
if (h.includes('.abv .ab-ovt{table-layout:fixed')) { console.log('fix135 already applied'); process.exit(1); }
const must = (c, m) => { if (!c) { console.error('fix135: ' + m); process.exit(2); } };
const cols = (cls, w) => { must(Math.abs(w.reduce((a, b) => a + b, 0) - 100) < 0.01, cls + ' widths'); return `.abv .${cls}{table-layout:fixed;width:100%}\n.abv .${cls} th,.abv .${cls} td{white-space:normal}\n` + w.map((x, i) => `.abv .${cls}>thead>tr>th:nth-child(${i + 1}){width:${+x.toFixed(3)}%}\n`).join(''); };
const css = cols('ab-ovt', [11, 8, 7.5, 7.5, 7.5, 7.5, 7.5, 7.5, 7, 6, 6, 11, 6])
  + cols('ab-dett', [18, 10, 8, 9, ...Array(6).fill(55 / 6)])
  + cols('ab-zt', [8, 16, 8, 8, 9, 8, 8, 5, 7, 23])
  + '.abv .ab-ovt td:last-child{text-align:right}\n.abv .ab-ovt>thead>tr>th:nth-child(12),.abv .ab-ovt>tbody>tr>td:nth-child(12),.abv .ab-ovt>tfoot>tr>td:nth-child(12){padding-left:18px !important}\n.abv .ab-ovt .num,.abv .ab-dett .num,.abv .ab-zt .num{white-space:nowrap}\n';
const anchor = '.abv .ab-bt{table-layout:fixed;width:100%}\n';
must(h.split(anchor).length === 2, 'css anchor');
h = h.replace(anchor, css + anchor);
fs.writeFileSync(F, h);
console.log('fix135 done');
