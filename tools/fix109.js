// fix109:
// - P&L Analysis: Budget vs actual and Data sources views with live data (captured 7 Dec 2026, look-only).
// - Variance: sheet tabs (Unit PL ... Total IHPL) look like P&L Sheet (underlined in-card tabs); the
//   "Find a row" search moves into the page controls.
// - Zoho Mapping: the two row buttons (+ Add Zoho account..., Pull from table...) get space between them.
const fs = require('fs'); const F = 'mms-home.html'; let h = fs.readFileSync(F, 'utf8');
if (h.includes('data-fn-p="bv"')) { console.log('fix109 already applied'); process.exit(1); }
const must = (c, m) => { if (!c) { console.error('fix109: ' + m); process.exit(2); } };
const rep1 = (a, b, l) => { must(h.split(a).length === 2, 'expected once: ' + l); h = h.replace(a, b); };

// ---------- helpers ----------
const D = x => x === '—' ? '-' : x;
const tc = (x, cls) => `<td class="r num${x === '—' ? ' miss' : /^-\d/.test(x) ? ' bad' : ''}${cls ? ' ' + cls : ''}">${D(x)}</td>`;
const pctc = x => tc(x, x === '—' ? '' : parseFloat(x) >= 100 ? 'good' : 'bad');
const gapc = x => `<td class="r num${x === '—' ? ' miss' : x.startsWith('+') ? ' good' : ' bad'}">${D(x)}</td>`;
const th = t => typeof t === 'string' ? `<th>${t}</th>` : `<th class="r">${t[0]}</th>`;
const tbl = (ths, rows) => `        <div class="tbl-wrap"><table class="compact fn-t fn-dense"><thead><tr>${ths.map(th).join('')}</tr></thead>\n          <tbody>${rows.join('\n          ')}</tbody></table></div>\n`;
const card = (title, inner, note) => `      <section class="card panel">\n        <div class="mod-h"><div><h3>${title}</h3>${note ? `<p class="mt-note">${note}</p>` : ''}</div></div>\n${inner}      </section>\n`;
const rows = s => s.trim().split('\n').map(l => l.split('\t'));

// ---------- Budget vs actual ----------
const BY = rows(`FY22	1	52,75,000	52,55,032	99.6%	48,06,182	39,22,022	4,68,818	13,33,011	+8,64,192
FY23	4	4,10,36,912	5,95,76,990	145.2%	2,93,00,813	5,01,11,548	1,33,40,039	1,11,11,217	-22,28,823
FY24	7	9,00,50,909	8,85,27,170	98.3%	6,57,15,389	7,29,79,367	2,79,73,864	1,45,44,303	-1,34,29,561
FY25	8	12,33,39,201	8,92,51,529	72.4%	8,95,87,431	9,05,41,462	5,11,86,693	-42,84,054	-5,54,70,747
FY27	19	25,04,72,440	21,56,90,173	86.1%	19,70,13,308	15,25,60,326	5,38,35,699	6,39,24,124	+1,00,88,425`);
const BP = rows(`Jawai Luxuria	1,13,44,690	1,94,09,115	171.1%	1,02,10,221	2,17,89,205	+1,15,78,984
Koksar Luxuria	81,72,480	88,76,400	108.6%	20,14,040	1,13,33,166	+93,19,126
Goa Luxuria	2,01,61,365	2,29,36,237	113.8%	15,82,200	57,74,335	+41,92,135
Mcleodganj Select	1,36,79,220	1,40,68,864	102.8%	13,65,675	49,03,226	+35,37,551
Nainital Select	1,96,16,774	2,00,46,899	102.2%	13,62,402	36,40,105	+22,77,703
Gokarna Luxuria	53,37,451	18,91,683	35.4%	-15,54,843	4,03,487	+19,58,331
Rishikesh Riverside	1,39,93,083	1,34,19,490	95.9%	42,57,641	58,25,607	+15,67,966
Rishikesh Luxuria	1,37,30,627	1,81,37,576	132.1%	46,38,878	61,28,392	+14,89,514
Udaipur Luxuria	1,09,58,653	1,16,76,492	106.6%	44,60,352	49,22,094	+4,61,742
Moustache Luxuria Jim Corbett	—	0	—	—	1,395	—
Sisodia Bagh	69,46,227	23,14,982	33.3%	6,77,644	4,65,449	-2,12,195
Ranthambore	65,42,147	35,53,137	54.3%	-82,338	-15,83,646	-15,01,308
Udaipur Verandah	1,93,25,497	1,69,68,250	87.8%	80,56,921	62,00,165	-18,56,755
Kings Abode Ranakpur	94,74,235	36,36,511	38.4%	-18,67,828	-40,01,225	-21,33,398
Rishikesh Select Mohanchatti	1,31,71,673	48,25,555	36.6%	-20,73,955	-42,61,537	-21,87,583
Mussoorie Select	2,57,76,872	1,96,67,937	76.3%	63,96,655	41,89,882	-22,06,773
Jaipur Hostel	2,08,61,501	1,31,45,114	63.0%	41,65,569	6,22,708	-35,42,862
Udaipur Select Haridasji	1,61,00,662	1,04,50,905	64.9%	37,02,454	-13,69,892	-50,72,347
Rishikesh Select	1,52,79,284	1,06,65,025	69.8%	88,71,707	-10,58,791	-99,30,498`);
must(BY.length === 5 && BP.length === 19, 'bv rows');
const bvPane = card('Budget against actual by year', tbl(['Year', ['Properties'], ['Revenue budget'], ['Revenue actual'], ['Revenue achieved'], ['Expense budget'], ['Expense actual'], ['Profit budget'], ['Profit actual'], ['Profit gap']],
    BY.map(r => `<tr><td>${r[0]}</td>${r.slice(1, 4).map(x => tc(x)).join('')}${pctc(r[4])}${r.slice(5, 9).map(x => tc(x)).join('')}${gapc(r[9])}</tr>`)))
  + card('Budget against actual by property · FY27', tbl(['Property', ['Revenue budget'], ['Revenue actual'], ['Revenue achieved'], ['Profit budget'], ['Profit actual'], ['Profit gap']],
    BP.map(r => `<tr><td>${r[0]}</td>${tc(r[1])}${tc(r[2])}${pctc(r[3])}${tc(r[4])}${tc(r[5])}${gapc(r[6])}</tr>`)));

// ---------- Data sources ----------
const DS = rows(`Goa Luxuria	Workbook · 7 mo	Workbook · 12 mo	Workbook · 12 mo	Workbook · 12 mo	MS revenue only · 12 mo	MS P&L · 8 mo
Gokarna Luxuria	—	—	—	—	—	MS P&L · 4 mo
Jaipur Hostel	Workbook · 12 mo	Workbook · 12 mo	Workbook · 12 mo	Workbook · 12 mo	MS revenue only · 12 mo	MS P&L · 8 mo
Jawai Luxuria	—	—	—	—	MS revenue only · 7 mo	MS P&L · 8 mo
Kings Abode Ranakpur	—	—	—	—	—	MS P&L · 4 mo
Koksar Luxuria	—	—	Workbook · 10 mo	Workbook · 12 mo	MS revenue only · 11 mo	MS P&L · 8 mo
Mcleodganj Select	—	—	—	—	Workbook · 4 mo	MS P&L · 8 mo
Moustache Hostel Tapovan, Rishikesh	—	—	—	—	—	MS revenue only · 0 mo
Moustache Luxuria Jim Corbett	—	—	—	—	—	MS P&L · 1 mo
Mussoorie Select	—	—	—	Workbook · 2 mo	MS revenue only · 12 mo	MS P&L · 8 mo
Nainital Select	—	—	—	—	Workbook · 4 mo	MS P&L · 8 mo
Ranthambore	—	—	—	Workbook · 12 mo	MS revenue only · 12 mo	MS P&L · 8 mo
Rishikesh Luxuria	Workbook · 9 mo	Workbook · 12 mo	Workbook · 12 mo	Workbook · 12 mo	MS revenue only · 12 mo	MS P&L · 8 mo
Rishikesh Riverside	—	—	Workbook · 12 mo	Workbook · 12 mo	MS revenue only · 12 mo	MS P&L · 8 mo
Rishikesh Select	—	—	—	—	MS revenue only · 10 mo	MS P&L · 8 mo
Rishikesh Select Mohanchatti	—	—	—	—	—	MS P&L · 8 mo
Sisodia Bagh	—	—	—	—	—	MS P&L · 8 mo
Udaipur Luxuria	Workbook · 4 mo	Workbook · 12 mo	Workbook · 12 mo	Workbook · 12 mo	MS revenue only · 12 mo	MS P&L · 8 mo
Udaipur Select Haridasji	—	—	—	Workbook · 1 mo	MS revenue only · 12 mo	MS P&L · 8 mo
Udaipur Verandah	—	—	Workbook · 12 mo	Workbook · 12 mo	MS revenue only · 12 mo	MS P&L · 8 mo`);
must(DS.length === 20, 'ds rows');
const dsc = x => x === '—' ? '<td class="miss">-</td>' : `<td>${x.replace('&', '&amp;')}</td>`;
const dsPane = card('Where each year comes from', tbl(['Property', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26', 'FY27'], DS.map(r => `<tr><td>${r[0]}</td>${r.slice(1).map(dsc).join('')}</tr>`)),
  "Earlier years come from the finance team's monthly P&amp;L workbooks; this year comes live from the P&amp;L Sheet.");

// ---------- wire into P&L Analysis ----------
rep1('<button type="button" aria-pressed="false" data-say="The Budget vs actual view was not captured from live.">Budget vs actual</button>', '<button type="button" data-fn-k="bv" aria-pressed="false">Budget vs actual</button>', 'bv button');
rep1('<button type="button" aria-pressed="false" data-say="The Data sources view was not captured from live.">Data sources</button>', '<button type="button" data-fn-k="ds" aria-pressed="false">Data sources</button>', 'ds button');
{ const s = h.indexOf('id="view-bp-ana"'); const e = h.indexOf('\n    </main>', s) + 1; must(s > 0 && e > s, 'bp-ana');
  const pane = (k, inner) => `      <div class="fn-pane" data-fn-p="${k}" hidden>\n${inner}      </div>\n`;
  h = h.slice(0, e) + pane('bv', bvPane) + pane('ds', dsPane) + h.slice(e); }

// ---------- Variance sheet tabs ----------
{ const s = h.indexOf('id="view-bp-var"'); const e = h.indexOf('\n    </main>', s) + 1; let v = h.slice(s, e);
  const a = v.indexOf('      <div class="bp-row"><input class="opx-in bp-find" type="search" placeholder="Find a row" aria-label="Find a row">'); must(a > 0, 'var row');
  const b = v.indexOf('</div></div>\n', a) + '</div></div>\n'.length;
  const seg = v.slice(a, b); must(seg.includes('aria-label="P&L sections"'), 'var seg');
  const btns = [...seg.matchAll(/<button type="button"( class="on" aria-pressed="true"| aria-pressed="false" data-say="([^"]*)")>([^<]*)<\/button>/g)];
  must(btns.length === 11, 'var tabs ' + btns.length);
  const tabs = `      <section class="card panel bp-tabcard">\n        <div class="as-tabs bp-tabs" role="tablist" aria-label="P&amp;L sections">${btns.map(m => m[2] ? `<button type="button" role="tab" aria-selected="false" data-say="${m[2]}">${m[3]}</button>` : `<button type="button" role="tab" class="on" aria-selected="true">${m[3]}</button>`).join('')}</div>\n      </section>\n`;
  v = v.slice(0, a) + tabs + v.slice(b);
  const ctl = '<div class="hlp-ctl"><label class="fld"><span>Property</span>';
  must(v.split(ctl).length === 2, 'var ctl');
  v = v.replace(ctl, '<div class="hlp-ctl"><label class="fld bp-findf"><span>Find a row</span><input class="opx-in bp-find" type="search" placeholder="Row name" aria-label="Find a row"></label><label class="fld"><span>Property</span>');
  h = h.slice(0, s) + v + h.slice(e); }

// ---------- Zoho Mapping row buttons ----------
const MB = '<td><button class="btn-ghost sm" type="button" data-rvm-x="Add Zoho account">+ Add Zoho account...</button> <button class="btn-ghost sm" type="button" data-rvm-x="Pull from table">&#8627; Pull from table...</button></td>';
const nMB = h.split(MB).length - 1; must(nMB === 72, 'mapping buttons ' + nMB);
h = h.split(MB).join('<td><div class="bp-rbtns"><button class="btn-ghost sm" type="button" data-rvm-x="Add Zoho account">+ Add Zoho account...</button><button class="btn-ghost sm" type="button" data-rvm-x="Pull from table">&#8627; Pull from table...</button></div></td>');

const css = `/* fix109: Variance search field, Zoho Mapping row buttons (page-scoped .bpv, tokens only) */
.bpv .bp-findf .bp-find{width:200px}
.bpv .bp-rbtns{display:flex;flex-direction:column;align-items:flex-start;gap:12px;padding:6px 0}
`;
const ci = h.indexOf('</style>'); h = h.slice(0, ci) + css + h.slice(ci);
must(!/—/.test(bvPane + dsPane), 'em dash');
fs.writeFileSync(F, h); console.log('fix109 done');
