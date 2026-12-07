// fix107: P&L Analysis. Properties, Cost structure and Monthly trend views get their live data
// (captured 5 Dec 2026, look-only), the Overview gets the "Revenue and profit by year" chart, and the
// sheet tab strips (Unit P&L, Restaurant P&L, ...) line up in even columns on P&L Sheet, Variance and
// P&L Analysis. Budget vs actual and Data sources stay as notes (not asked for).
const fs = require('fs'); const F = 'mms-home.html'; let h = fs.readFileSync(F, 'utf8');
if (h.includes('aria-label="P&L Analysis views" data-fn-sw')) { console.log('fix107 already applied'); process.exit(1); }
const must = (c, m) => { if (!c) { console.error('fix107: ' + m); process.exit(2); } };

const s0 = h.indexOf('id="view-bp-ana"'); must(s0 > 0, 'bp-ana');
const e0 = h.indexOf('\n    </main>', s0) + 1; let v = h.slice(s0, e0);

// ---------- helpers ----------
const N = x => x === '—' || x === '-' ? null : +x.replace(/[,%+]/g, '').replace('−', '-');
const D = x => x === '—' ? '-' : x;
const esc = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const tip = (t, lines) => ` data-tip="${esc([t, ...lines].join('|'))}" tabindex="0"`;
const cr = v => { const a = Math.abs(v); const s = a >= 1e7 ? (a / 1e7).toFixed(2) + ' Cr' : (a / 1e5).toFixed(2) + ' L'; return (v < 0 ? '-' : '') + '₹' + s; };
const lg = items => `<div class="bp-lg">${items.map(([c, t]) => `<span><i class="${c}"></i>${t}</span>`).join('')}</div>`;
const card = (title, inner, note) => `      <section class="card panel">\n        <div class="mod-h"><div><h3>${title}</h3>${note ? `<p class="mt-note">${note}</p>` : ''}</div></div>\n${inner}      </section>\n`;
const th = t => typeof t === 'string' ? `<th>${t}</th>` : `<th class="r">${t[0]}</th>`;
const tbl = (cls, ths, rows) => `        <div class="tbl-wrap"><table class="compact fn-t fn-dense${cls ? ' ' + cls : ''}"><thead><tr>${ths.map(th).join('')}</tr></thead>\n          <tbody>${rows.join('\n          ')}</tbody></table></div>\n`;
const tc = x => `<td class="r num${/^[-−]\d/.test(x) ? ' bad' : ''}${x === '—' ? ' miss' : ''}">${D(x)}</td>`;
// line chart: cats on x, series [[cls,label,[values|null]]], y range [lo,hi,step], fmt for axis
function lineChart(label, cats, series, [lo, hi, step], axf) {
  const W = 900, H = 280, L = 70, R = 880, T = 14, B = 240;
  const X = i => L + (R - L) * (cats.length === 1 ? 0.5 : i / (cats.length - 1));
  const Y = v => T + (hi - v) / (hi - lo) * (B - T);
  let g = '';
  for (let t = lo; t <= hi + 1e-9; t += step) g += `<line class="grid${Math.abs(t) < 1e-9 ? ' zero' : ''}" x1="${L}" x2="${R}" y1="${Y(t).toFixed(1)}" y2="${Y(t).toFixed(1)}"/><text class="ax" x="${L - 8}" y="${(Y(t) + 4).toFixed(1)}" text-anchor="end">${axf(t)}</text>`;
  cats.forEach((c, i) => g += `<text class="ax" x="${X(i).toFixed(1)}" y="${B + 22}" text-anchor="middle">${c}</text>`);
  for (const [cls, , vals] of series) {
    let d = '', pen = false; vals.forEach((val, i) => { if (val == null) { pen = false; return; } d += `${pen ? 'L' : 'M'}${X(i).toFixed(1)} ${Y(val).toFixed(1)}`; pen = true; });
    g += `<path class="ln ${cls}" d="${d}"/>`;
  }
  cats.forEach((c, i) => { const ls = series.filter(s => s[2][i] != null).map(s => `${s[1]}: ${s[3] ? s[3][i] : cr(s[2][i])}`); if (!ls.length) return;
    series.forEach(([cls, , vals]) => { if (vals[i] != null) g += `<circle class="pt ${cls}" cx="${X(i).toFixed(1)}" cy="${Y(vals[i]).toFixed(1)}" r="4"/>`; });
    g += `<rect class="hit" x="${(X(i) - 30).toFixed(1)}" y="${T}" width="60" height="${B - T}"${tip(c, ls)}/>`; });
  return `        <div class="bp-chw"><svg class="bp-ch" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">${g}</svg></div>\n`;
}

// ---------- Overview chart: Revenue and profit by year (values from the by-year table) ----------
const FYS = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26', 'FY27'];
const NR = ['1,76,10,610', '5,95,76,990', '8,85,27,170', '8,92,51,529', '—', '6,12,44,828'];
const TE = ['1,51,82,795', '5,01,11,548', '7,29,79,367', '9,05,41,462', '—', '3,98,86,507'];
const NP = ['20,18,195', '1,11,11,217', '1,45,44,303', '-42,84,054', '—', '2,48,84,560'];
const crAx = t => t === 0 ? '0' : (t / 1e7).toFixed(2) + ' Cr';
const ovChart = card('Revenue and profit by year', lineChart('Net revenue, total expenses and net profit by financial year', FYS,
  [['s1', 'Net revenue', NR.map(N)], ['s2', 'Total expenses', TE.map(N)], ['s3', 'Net profit', NP.map(N)]], [-3.5e7, 10.5e7, 3.5e7], crAx)
  + `        ${lg([['s1', 'Net revenue'], ['s2', 'Total expenses'], ['s3', 'Net profit']])}\n`, 'FY26 has no complete figures, so the lines break there.');

// ---------- Properties ----------
const PR = `Jawai Luxuria	Luxuria	1,94,10,301	+644.0%	20,82,630	2,17,90,273	—	112.3%	0.0%	0.7%	+1,15,80,052	MS P&L
Koksar Luxuria	Luxuria	88,76,400	+36.9%	10,29,240	1,13,33,166	—	127.7%	0.0%	1.6%	+93,19,126	MS P&L
Udaipur Verandah	Luxuria	1,69,68,224	-6.8%	1,20,31,552	62,10,149	—	36.6%	14.0%	23.9%	-18,46,772	MS P&L
Rishikesh Luxuria	Luxuria	1,81,37,576	-41.4%	81,79,642	61,28,392	—	33.8%	18.4%	5.2%	+14,89,514	MS P&L
Rishikesh Riverside	Select	1,34,19,490	+9.4%	84,29,915	58,25,607	—	43.4%	17.9%	7.6%	+15,67,966	MS P&L
Goa Luxuria	Luxuria	2,29,36,237	+25.5%	1,84,51,654	57,74,335	—	25.2%	25.1%	20.0%	+41,92,135	MS P&L
Udaipur Luxuria	Luxuria	1,16,76,492	+2.7%	66,90,835	49,03,294	—	42.0%	12.1%	13.2%	+4,42,942	MS P&L
Mcleodganj Select	Select	1,40,68,864	—	92,42,684	49,03,226	—	34.9%	28.5%	10.2%	+35,37,551	MS P&L
Mussoorie Select	Select	1,96,67,937	+35.3%	1,58,84,240	41,89,882	—	21.3%	33.1%	14.1%	-22,06,773	MS P&L
Nainital Select	Select	2,00,46,899	—	1,58,11,737	36,40,105	—	18.2%	40.5%	12.3%	+22,77,703	MS P&L
Jaipur Hostel	Hostel	1,31,45,114	+18.3%	1,05,53,295	6,22,708	—	4.7%	18.5%	18.0%	-35,42,862	MS P&L
Gokarna Luxuria	Luxuria	18,91,683	—	13,27,054	4,95,987	—	26.2%	0.0%	28.4%	+20,50,830	MS P&L
Sisodia Bagh	Luxuria	23,14,982	—	17,78,227	4,75,450	—	20.5%	0.0%	32.6%	-2,02,195	MS P&L
Moustache Luxuria Jim Corbett	Luxuria	0	—	0	1,395	—	—	—	—	—	MS P&L
Rishikesh Select	Select	1,06,63,480	+210.8%	1,03,87,288	-10,60,181	—	-9.9%	47.1%	16.0%	-99,31,888	MS P&L
Udaipur Select Haridasji	Select	1,04,50,905	+83.5%	1,00,56,337	-13,69,892	—	-13.1%	35.9%	21.1%	-50,72,347	MS P&L
Ranthambore	Luxuria	35,53,137	-8.2%	47,18,810	-15,85,146	—	-44.6%	42.2%	35.5%	-15,02,808	MS P&L
Kings Abode Ranakpur	Luxuria	38,61,493	—	74,71,873	-37,98,742	—	-98.4%	108.8%	20.0%	-19,30,914	MS P&L
Rishikesh Select Mohanchatti	Select	48,25,555	—	83,87,261	-42,48,865	—	-88.0%	78.0%	41.1%	-21,74,910	MS P&L`.split('\n').map(l => l.split('\t'));
must(PR.length === 19, 'property rows');
const prTable = tbl('bp-pr', ['Property', 'Segment', ['Net revenue'], ['Revenue vs FY26'], ['Total expenses'], ['Net profit'], ['Profit vs FY26'], ['Net margin'], ['Rent % of revenue'], ['Salaries % of revenue'], ['Profit vs budget'], 'Source'],
  PR.map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td>${r.slice(2, 11).map(tc).join('')}<td><span class="chip nodot">${r[11].replace('&', '&amp;')}</span></td></tr>`));
function hbar() {
  const lo = -75e5, hi = 225e5, L = 230, R = 880, rowH = 24, T = 8, n = PR.length, H = T + n * rowH + 30;
  const X = val => L + (val - lo) / (hi - lo) * (R - L); let g = '';
  for (let t = lo; t <= hi; t += 75e5) g += `<line class="grid${t === 0 ? ' zero' : ''}" x1="${X(t).toFixed(1)}" x2="${X(t).toFixed(1)}" y1="${T}" y2="${T + n * rowH}"/><text class="ax" x="${X(t).toFixed(1)}" y="${T + n * rowH + 20}" text-anchor="middle">${t === 0 ? '0' : Math.abs(t) >= 1e7 ? (t / 1e7).toFixed(2) + ' Cr' : (t / 1e5).toFixed(2) + ' L'}</text>`;
  PR.forEach((r, i) => { const val = N(r[5]), y = T + i * rowH; const a = X(Math.min(0, val)), b = X(Math.max(0, val));
    g += `<text class="lb" x="${L - 10}" y="${y + 16}" text-anchor="end">${r[0]}</text><rect class="bp-bar${val < 0 ? ' neg' : ''}" x="${a.toFixed(1)}" y="${y + 5}" width="${Math.max(1, b - a).toFixed(1)}" height="${rowH - 10}" rx="3"${tip(r[0], ['Net profit: ₹' + r[5], 'Net margin: ' + D(r[7])])}/>`; });
  return `        <div class="bp-chw"><svg class="bp-ch" viewBox="0 0 900 ${H}" role="img" aria-label="Net profit by property, FY27">${g}</svg></div>\n`;
}
const pPane = card('Properties · FY27 · Apr–Nov', prTable) + card('Net profit by property · FY27', hbar());

// ---------- Cost structure ----------
const CS = `Rent	33.4%	26.0%	24.6%	28.7%	25.3%	-3.4 pts
Salaries	10.4%	12.1%	13.8%	20.2%	14.2%	-6.0 pts
Direct expenses	12.2%	16.1%	16.4%	15.7%	8.9%	-6.8 pts
Utilities	8.3%	6.4%	6.1%	9.1%	5.9%	-3.2 pts
Other indirect expenses	12.9%	13.5%	11.1%	16.3%	6.4%	-9.9 pts
Corporate cost / franchise fee	9.0%	9.9%	10.5%	11.4%	10.0%	-1.4 pts
of which repairs & maintenance	1.9%	4.3%	2.2%	8.9%	1.9%	-7.0 pts
Total expenses	86.2%	84.1%	82.4%	101.4%	70.6%	-30.8 pts
Net margin	11.5%	18.7%	16.4%	-4.8%	29.7%	+34.5 pts`.split('\n').map(l => l.split('\t'));
const CY = ['FY22', 'FY23', 'FY24', 'FY25', 'FY27'];
const csTable = tbl('', ['Cost', ...CY.map(y => [y]), ['Change on the year before']],
  CS.map(r => `<tr${/^(Total|Net margin)/.test(r[0]) ? ' class="bp-sum"' : ''}><td${r[0].startsWith('of which') ? ' class="bp-ind"' : ''}>${r[0].replace('&', '&amp;')}</td>${r.slice(1, 6).map(tc).join('')}<td class="r num${/^-/.test(r[6]) ? ' good' : ' bad'}">${r[6]}</td></tr>`));
function stack() {
  const cats = CS.slice(0, 6), L = 70, R = 880, T = 14, B = 240, hi = 120, Y = v => B - v / hi * (B - T); let g = '';
  for (let t = 0; t <= hi; t += 30) g += `<line class="grid" x1="${L}" x2="${R}" y1="${Y(t).toFixed(1)}" y2="${Y(t).toFixed(1)}"/><text class="ax" x="${L - 8}" y="${(Y(t) + 4).toFixed(1)}" text-anchor="end">${t}%</text>`;
  const slot = (R - L) / CY.length, bw = 64;
  CY.forEach((y, j) => { const cx = L + slot * (j + .5); let acc = 0;
    cats.forEach((c, k) => { const val = N(c[j + 1]); g += `<rect class="bp-bar c${k + 1}" x="${(cx - bw / 2).toFixed(1)}" y="${Y(acc + val).toFixed(1)}" width="${bw}" height="${(Y(acc) - Y(acc + val)).toFixed(1)}"${tip(y + ' · ' + c[0], [c[j + 1] + ' of net revenue'])}/>`; acc += val; });
    g += `<text class="ax" x="${cx.toFixed(1)}" y="${B + 22}" text-anchor="middle">${y}</text>`; });
  return `        <div class="bp-chw"><svg class="bp-ch" viewBox="0 0 900 280" role="img" aria-label="Where each ₹100 of revenue went, by year">${g}</svg></div>\n        ${lg(cats.map((c, k) => ['c' + (k + 1), c[0]]))}\n`;
}
const cPane = card('Each cost as a share of net revenue · Apr–Nov', csTable) + card('Where each ₹100 of revenue went', stack());

// ---------- Monthly trend ----------
const MT = `Apr	1,25,26,161	1,24,22,134	—	2,87,38,140
May	1,11,08,880	1,09,88,454	—	3,54,49,914
Jun	1,18,03,391	1,06,68,462	—	3,37,72,546
Jul	79,75,967	86,83,056	—	1,90,12,075
Aug	87,32,647	96,93,917	—	1,78,19,584
Sep	91,50,276	93,98,652	—	1,90,77,686
Oct	1,33,42,850	1,12,53,459	—	2,65,66,949
Nov	1,38,86,999	1,61,43,396	—	3,54,77,878
Dec	1,76,44,886	1,87,04,978	11,55,571	—
Jan	1,66,07,314	1,62,05,793	13,20,830	—
Feb	1,38,90,136	1,38,70,698	5,58,107	—
Mar	1,60,80,903	1,79,06,925	30,78,439	—`.split('\n').map(l => l.split('\t'));
const MY = ['FY24', 'FY25', 'FY26', 'FY27'], MYC = ['c1', 'c2', 'c4', 's1'];
const mtAx = t => t === 0 ? '0' : t >= 1e7 ? (t / 1e7).toFixed(2) + ' Cr' : (t / 1e5).toFixed(2) + ' L';
const mPane = card('Net revenue by month', `        <div class="bp-row"><label class="fld bp-fig"><span>Figure</span><select><option>Net revenue</option></select></label></div>\n`
  + lineChart('Net revenue by month, FY24 to FY27', MT.map(r => r[0]), MY.map((y, k) => [MYC[k], y, MT.map(r => N(r[k + 1])), MT.map(r => '₹' + D(r[k + 1]))]), [0, 3.6e7, 0.9e7], mtAx)
  + `        ${lg(MY.map((y, k) => [MYC[k], y]))}\n`)
  + card('Net revenue by month', tbl('', ['Month', ...MY.map(y => [y])], MT.map(r => `<tr><td>${r[0]}</td>${r.slice(1).map(tc).join('')}</tr>`)));

// ---------- rebuild the view ----------
const segA = v.indexOf('      <div class="pp-seg opx-seg fn-seg fn-wrap" role="group" aria-label="P&L Analysis views">'); must(segA > 0, 'views seg');
const segB = v.indexOf('</div>\n', segA) + 7;
const noteA = v.indexOf('      <p class="mt-note">The "Revenue and profit by year" chart on live is not copied.</p>\n'); must(noteA > 0, 'chart note');
const noteB = noteA + '      <p class="mt-note">The "Revenue and profit by year" chart on live is not copied.</p>\n'.length;
const say = (t, w) => `<button type="button" aria-pressed="false" data-say="${w}">${t}</button>`;
const sw = `      <div class="pp-seg opx-seg fn-seg fn-wrap" role="group" aria-label="P&L Analysis views" data-fn-sw>${[['ov', 'Overview'], ['pr', 'Properties'], ['cs', 'Cost structure'], ['mt', 'Monthly trend']].map(([k, t], i) => `<button type="button" data-fn-k="${k}"${i ? '' : ' class="on"'} aria-pressed="${!i}">${t}</button>`).join('')}${say('Budget vs actual', 'The Budget vs actual view was not captured from live.')}${say('Data sources', 'The Data sources view was not captured from live.')}</div>\n`;
const pane = (k, on, inner) => `      <div class="fn-pane" data-fn-p="${k}"${on ? '' : ' hidden'}>\n${inner}      </div>\n`;
v = v.slice(0, segA) + sw + pane('ov', 1, v.slice(segB, noteA) + ovChart) + pane('pr', 0, pPane) + pane('cs', 0, cPane) + pane('mt', 0, mPane) + v.slice(noteB);
must(!/—/.test(v.replace(/<!--[\s\S]*?-->/g, '')), 'em dash in P&L Analysis');
h = h.slice(0, s0) + v + h.slice(e0);

// ---------- even sheet tab strips ----------
let k = 0; h = h.replace(/class="pp-seg opx-seg fn-seg fn-wrap" role="group" aria-label="P&L (sections|lines)"/g, m => { k++; return m.replace('fn-wrap"', 'fn-wrap bp-lines"'); });
must(k === 3, 'sheet tab strips ' + k);

// ---------- hover tips ----------
const js = `/* ---------- Budget and P&L chart tips (fix107) ---------- */
(() => { const show = e => { const w = e.target.closest && e.target.closest('.bp-chw'); if (!w) return; let t = w.querySelector('.tip');
    const el = e.target.closest('[data-tip]'); if (!el) { if (t) t.hidden = true; return; }
    if (!t) { t = document.createElement('div'); t.className = 'tip'; w.appendChild(t); }
    const [b, ...ls] = el.dataset.tip.split('|'); t.innerHTML = '<b>' + MS.esc(b) + '</b>' + ls.map(l => '<span>' + MS.esc(l) + '</span>').join(''); t.hidden = false;
    const r = el.getBoundingClientRect(), wr = w.getBoundingClientRect(); let x = r.left - wr.left + r.width / 2 + 12, y = r.top - wr.top;
    if (x + t.offsetWidth > wr.width) x = r.left - wr.left + r.width / 2 - t.offsetWidth - 12; t.style.left = Math.max(0, x) + 'px'; t.style.top = Math.max(0, Math.min(y, wr.height - t.offsetHeight)) + 'px'; };
  document.addEventListener('mouseover', show); document.addEventListener('focusin', show);
  document.addEventListener('mouseout', e => { const w = e.target.closest && e.target.closest('.bp-chw'); if (w && !w.contains(e.relatedTarget)) { const t = w.querySelector('.tip'); if (t) t.hidden = true; } });
})();
`;
const si = h.lastIndexOf('</script>'); h = h.slice(0, si) + js + h.slice(si);

// ---------- CSS ----------
const css = `/* fix107: P&L Analysis charts and even sheet tab strips (page-scoped .bpv, tokens only) */
.bpv .bp-lines{display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));width:100%;gap:2px}
.bpv .bp-lines>button{width:100%;padding:0 10px}
.bpv .bp-chw{position:relative;width:100%}
.bpv .bp-ch{display:block;width:100%;height:auto}
.bpv .bp-ch .grid{stroke:var(--chart-grid);stroke-width:1}
.bpv .bp-ch .grid.zero{stroke:var(--chart-guide)}
.bpv .bp-ch .ax{fill:var(--chart-axis);font-size:var(--fs-12)}
.bpv .bp-ch .lb{fill:var(--text);font-size:var(--fs-12)}
.bpv .bp-ch .ln{fill:none;stroke-width:2.5}
.bpv .bp-ch .hit{fill:transparent;cursor:pointer}
.bpv .bp-ch .hit:hover,.bpv .bp-ch .hit:focus{fill:var(--chart-grid);opacity:.35;outline:none}
.bpv .bp-ch .bp-bar{fill:var(--chart-1);cursor:pointer}
.bpv .bp-ch .bp-bar.neg{fill:var(--chart-neg)}
.bpv .bp-ch .bp-bar:hover,.bpv .bp-ch .bp-bar:focus{opacity:.8;outline:none}
.bpv .bp-ch .s1{stroke:var(--chart-1);fill:var(--chart-1)}
.bpv .bp-ch .s2{stroke:var(--chart-2);fill:var(--chart-2)}
.bpv .bp-ch .s3{stroke:var(--chart-3);fill:var(--chart-3)}
.bpv .bp-ch .ln.s1,.bpv .bp-ch .ln.s2,.bpv .bp-ch .ln.s3{fill:none}
.bpv .bp-ch .c1,.bpv .bp-lg .c1{stroke:var(--cat-1);fill:var(--cat-1);background:var(--cat-1)}
.bpv .bp-ch .c2,.bpv .bp-lg .c2{stroke:var(--cat-2);fill:var(--cat-2);background:var(--cat-2)}
.bpv .bp-ch .c3,.bpv .bp-lg .c3{stroke:var(--cat-3);fill:var(--cat-3);background:var(--cat-3)}
.bpv .bp-ch .c4,.bpv .bp-lg .c4{stroke:var(--cat-4);fill:var(--cat-4);background:var(--cat-4)}
.bpv .bp-ch .c5,.bpv .bp-lg .c5{stroke:var(--cat-5);fill:var(--cat-5);background:var(--cat-5)}
.bpv .bp-ch .c6,.bpv .bp-lg .c6{stroke:var(--cat-6);fill:var(--cat-6);background:var(--cat-6)}
.bpv .bp-ch .ln.c1,.bpv .bp-ch .ln.c2,.bpv .bp-ch .ln.c3,.bpv .bp-ch .ln.c4{fill:none}\n.bpv .bp-ch .bp-bar.c1,.bpv .bp-ch .bp-bar.c2,.bpv .bp-ch .bp-bar.c3,.bpv .bp-ch .bp-bar.c4,.bpv .bp-ch .bp-bar.c5,.bpv .bp-ch .bp-bar.c6{stroke:var(--surface);stroke-width:1}
.bpv .bp-lg{display:flex;flex-wrap:wrap;gap:6px 16px;font-size:var(--fs-12);color:var(--muted)}
.bpv .bp-lg span{display:inline-flex;align-items:center;gap:6px}
.bpv .bp-lg i{width:10px;height:10px;border-radius:var(--r-pill)}
.bpv .bp-lg .s1{background:var(--chart-1)}
.bpv .bp-lg .s2{background:var(--chart-2)}
.bpv .bp-lg .s3{background:var(--chart-3)}
.bpv .bp-fig select{min-width:180px}
.bpv .bp-chw .tip[hidden]{display:none}
`;
const ci = h.indexOf('</style>'); h = h.slice(0, ci) + css + h.slice(ci);
fs.writeFileSync(F, h); console.log('fix107 done');
