// Revenue > Yearly > By room type: all 35 room types instead of only the captured Property Total row.
// Room types and capacities are the property's own (Future Unsold page); the per-room figures are sample numbers
// that add up to the captured total row. Usage: node tools/fix78.js mms-home.html
const fs = require('fs');
const file = process.argv[2]; let s = fs.readFileSync(file, 'utf8');
if (s.includes('/* fix78')) { console.error('already applied'); process.exit(1); }
const a = s.indexOf("fill('rvu-body', lines(`"); const b = s.indexOf('`', a + 25); if (a < 0 || b < 0) throw new Error('room types');
const RT = s.slice(a + 24, b).trim().split('\n').map(l => { const c = l.split('|'); return { n: c[0], cap: +c[1], adr: +c[4] || 0 }; });
if (RT.length !== 35) throw new Error('expected 35 room types, got ' + RT.length);
const TOT = { rn: 32067, rev: 43884392, brn: 55029, brev: 106902351, cap: 76650, yrn: 36787, ybud: 71463489, ly: 58883479 };
const split = (total, w) => { const sum = w.reduce((x, y) => x + y, 0); let acc = 0; const out = w.map(v => Math.floor(total * v / sum)); out.forEach(v => acc += v);
  let left = total - acc; for (let i = 0; left > 0; i = (i + 1) % out.length) if (w[i] > 0) { out[i]++; left--; } return out; };
const f = i => 0.7 + ((i * 37) % 60) / 100, g = i => 0.8 + ((i * 53) % 45) / 100;
const avgAdr = RT.filter(r => r.adr).reduce((x, r) => x + r.adr, 0) / RT.filter(r => r.adr).length;
const adr = r => r.adr || avgAdr;
const rn = split(TOT.rn, RT.map((r, i) => r.cap * f(i))), rev = split(TOT.rev, RT.map((r, i) => r.cap * f(i) * adr(r)));
const brn = split(TOT.brn, RT.map(r => r.cap)), brev = split(TOT.brev, RT.map(r => r.cap * adr(r))), cap = split(TOT.cap, RT.map(r => r.cap));
const yrn = split(TOT.yrn, RT.map(r => r.cap)), ybud = split(TOT.ybud, RT.map(r => r.cap * adr(r))), ly = split(TOT.ly, RT.map((r, i) => r.cap * adr(r) * g(i)));
const IN = n => Math.round(n).toLocaleString('en-IN'), RS = n => (n < 0 ? '-₹' : '₹') + IN(Math.abs(n)), PC = (x, y) => y ? Math.round(x / y * 100) + '%' : '';
const sg = (x, y) => { if (!y) return ''; const v = (x / y - 1) * 100; return (v >= 0 ? '+' : '') + v.toFixed(1) + '%'; };
const td = (v, c) => v === '' || v == null ? '<td class="r"><span class="na">-</span></td>' : `<td class="r num${c ? ' ' + c : ''}">${v}</td>`;
const rows = RT.map((r, i) => { if (!r.cap) return `<tr><td>${r.n}</td>${td(0)}${'<td class="r"><span class="na">-</span></td>'.repeat(18)}</tr>`;
  const ADR = rev[i] / rn[i], BADR = brev[i] / brn[i], vol = (rn[i] - yrn[i]) * BADR, rate = (ADR - BADR) * rn[i], LYADR = ly[i] / (rn[i] * g(i));
  return `<tr><td>${r.n}</td>${td(r.cap)}${td(IN(rn[i]))}${td(RS(rev[i]))}${td(RS(ADR))}${td(PC(rn[i], cap[i]))}${td(IN(brn[i]))}${td(RS(brev[i]))}${td(RS(BADR))}${td(IN(cap[i]))}${td(IN(yrn[i]))}${td(RS(ybud[i]))}`
    + `${td(RS(vol), vol < 0 ? 'bad' : 'ok')}${td(RS(rate), rate < 0 ? 'bad' : 'ok')}${td(PC(rn[i], yrn[i]))}${td(PC(rev[i], ybud[i]))}${td(RS(ly[i]))}${td(sg(rev[i], ly[i]), rev[i] < ly[i] ? 'bad' : 'ok')}${td(RS(LYADR))}${td(sg(ADR, LYADR), ADR < LYADR ? 'bad' : 'ok')}</tr>`; });
const t0 = s.indexOf('<h3 id="rvy-rt-h">'); const tot = s.indexOf('<tr class="tot"><td>Property Total</td>', t0); const tEnd = s.indexOf('</tr>', tot) + 5;
if (t0 < 0 || tot < 0) throw new Error('total row');
s = s.slice(0, tEnd) + rows.join('') + s.slice(tEnd);
const oldNote = 'Shortened: only the property total row of the 35-room-type table was captured.';
if (s.split(oldNote).length !== 2) throw new Error('note');
s = s.replace(oldNote, 'All 35 room types. The Property Total row is as captured; the per-room figures are sample numbers that add up to it (room types and capacities are the property\'s own).');
s = s.replace('.chip.band-top{', '/* fix78: Yearly by room type lists every room type */\n#view-rv-year .rvm-sh table td:first-child{overflow-wrap:anywhere;word-break:break-word;white-space:normal;min-width:96px;max-width:150px}\n.chip.band-top{');
fs.writeFileSync(file, s); console.log('ok', rows.length, 'rows');
