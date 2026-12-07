// fix136: Admin Billing > Connections table had a wide empty gap in the middle: its "For" column was the only text
// column allowed to wrap, so the automatic table layout gave it all the spare width. It now uses the same fixed
// layout with set column shares as the other Admin Billing tables (fix135), so gaps are even (user request 7 Dec 2026).
const fs = require('fs');
const F = 'mms-home.html';
let h = fs.readFileSync(F, 'utf8');
if (h.includes('.abv .ab-ct{table-layout:fixed')) { console.log('fix136 already applied'); process.exit(1); }
const must = (c, m) => { if (!c) { console.error('fix136: ' + m); process.exit(2); } };
const w = [10, 9, 8, 9, 13, 9, 7, 7, 6, 8, 7, 7];
must(w.reduce((a, b) => a + b, 0) === 100, 'widths');
const css = '.abv .ab-ct{table-layout:fixed;width:100%}\n.abv .ab-ct>thead>tr>th:nth-child(10),.abv .ab-ct>tbody>tr>td:nth-child(10){padding-left:16px !important}\n.abv .ab-ct th,.abv .ab-ct td{white-space:normal}\n.abv .ab-ct .num{white-space:nowrap}\n'
  + w.map((x, i) => `.abv .ab-ct>thead>tr>th:nth-child(${i + 1}){width:${x}%}\n`).join('');
const anchor = '.abv .ab-bt{table-layout:fixed;width:100%}\n';
must(h.split(anchor).length === 2, 'css anchor');
h = h.replace(anchor, css + anchor);
fs.writeFileSync(F, h);
console.log('fix136 done');
