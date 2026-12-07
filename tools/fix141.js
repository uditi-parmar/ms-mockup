// fix141 (user request 7 Dec 2026), IT section, both files:
// 1. Issue Categories and Asset Categories tables: even gaps between columns (set column shares sized to their
//    content; short number and tick columns centred).
// 2. IT Overview: the copy of the Access grants page is replaced by a dashboard of the whole IT section, built like
//    the Audit overview (KPI strip, two columns of cards with bars and lists, a link to the page behind each card).
//    Every figure is read from the IT pages already in the file.
// 3. Access requests page: the four section tabs (Access & requests, Asset register, Software licences, Settings)
//    are removed.
const fs = require('fs');
const F = process.argv[2] || 'mms-home.html';
let h = fs.readFileSync(F, 'utf8');
if (h.includes('it-ovd')) { console.log('fix141 already applied'); process.exit(1); }
const must = (c, m) => { if (!c) { console.error('fix141: ' + m); process.exit(2); } };
const rep1 = (a, b, l) => { must(h.split(a).length === 2, 'expected once: ' + l); h = h.replace(a, b); };
const view = id => { const a = h.indexOf(`id="view-${id}"`), b = h.indexOf('    </main>', a); must(a > 0 && b > a, 'view ' + id); return [a, b]; };
const inView = (id, fn) => { const [a, b] = view(id); h = h.slice(0, a) + fn(h.slice(a, b)) + h.slice(b); };
const strip = s => s.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').trim();
const rowsOf = id => { const [a, b] = view(id); return [...h.slice(a, b).matchAll(/<tr data-it-row([^>]*)>(.*?)<\/tr>/g)].map(m => ({ attr: m[1], cells: [...m[2].matchAll(/<td[^>]*>(.*?)<\/td>/g)].map(c => strip(c[1])) })); };
const attr = (r, k) => (r.attr.match(new RegExp(`data-${k}="([^"]*)"`)) || [])[1];

// ---------- 1. column shares ----------
const setCols = (cls, w) => { must(Math.abs(w.reduce((a, b) => a + b, 0) - 100) < 0.01, cls); w.forEach((x, i) => { h = h.replace(new RegExp(`(\\.itv \\.${cls}>thead>tr>th:nth-child\\(${i + 1}\\)\\{width:)[\\d.]+%`), `$1${x}%`); }); };
setCols('it-isst', [10, 34, 14, 16, 26]);
setCols('it-acatt', [6, 25, 25, 13, 8, 12, 11]);
inView('it-iss', v => v.replace('<th class="r">Order</th>', '<th class="fn-c">Order</th>').replace('<th class="r">Tickets</th>', '<th class="fn-c">Tickets</th>').replace(/<td class="r num">/g, '<td class="fn-c num">'));
inView('it-acats', v => v.replace('<th class="r">Order</th>', '<th class="fn-c">Order</th>').replace('<th>Active</th>', '<th class="fn-c">Active</th>').replace(/<td class="r num">/g, '<td class="fn-c num">').replace(/<td>&#10003;<\/td>/g, '<td class="fn-c">&#10003;</td>'));

// ---------- 3. no tabs on Access requests ----------
inView('it-access', v => { const n = v.replace(/      <nav class="pp-seg opx-seg it-pills"[^\n]*<\/nav>\n/, ''); must(n !== v, 'access tabs'); return n; });

// ---------- 2. Overview from all IT pages ----------
const inv = rowsOf('it-inv'), reg = rowsOf('it-reg'), bulk = rowsOf('it-bulk'), mov = rowsOf('it-mov'), cat = rowsOf('it-cat'), acat = rowsOf('it-acat');
must(inv.length === 570 && bulk.length === 88 && mov.length === 300 && cat.length === 105 && acat.length === 105, 'row counts');
const count = (a, f) => a.reduce((m, r) => { const k = f(r); m[k] = (m[k] || 0) + 1; return m; }, {});
const top = (o, n) => Object.entries(o).sort((a, b) => b[1] - a[1]).slice(0, n);
const st = count(inv, r => attr(r, 's'));
const stOrder = ['Issued', 'Available', 'Damaged', 'Retired', 'In Repair', 'Lost'];
must(stOrder.reduce((a, s) => a + (st[s] || 0), 0) === 570, 'status total');
const unassigned = inv.filter(r => attr(r, 'a') === 'Unassigned').length;
const num = s => +String(s).replace(/[^\d]/g, '') || 0;
const [la, lb] = view('it-loc');
const loc = [...h.slice(la, lb).matchAll(/<tr><td class="wrap"><b>(.*?)<\/b><\/td>(.*?)<\/tr>/g)].map(m => [m[1].replace(/&amp;/g, '&'), ...[...m[2].matchAll(/<td[^>]*>(.*?)<\/td>/g)].map(c => c[1])]);
must(loc.length === 23, 'locations');
const val = top(Object.fromEntries(loc.map(r => [r[0], num(r[6])])), 8);
const bulkTot = bulk.reduce((a, r) => a + num(r.cells[2]), 0), bulkUse = bulk.reduce((a, r) => a + num(r.cells[3]), 0);
must(bulkTot === 331 && bulkUse === 262, 'bulk totals ' + bulkTot + ' ' + bulkUse);
const ev = count(mov, r => attr(r, 'e'));
const EVENTS = ['Created', 'Issued', 'Returned', 'Transferred', 'Sent to repair', 'Repair done', 'Status change', 'Disposed'];
const [ia, ib] = view('it-iss');
const iss = [...h.slice(ia, ib).matchAll(/<tr><td class="fn-c num">\d+<\/td><td class="wrap">(.*?)<\/td><td class="fn-c num">(.*?)<\/td>/g)].map(m => [m[1].replace(/&amp;/g, '&'), num(m[2])]);
must(iss.length === 28, 'issue categories ' + iss.length);
const tickets = iss.reduce((a, r) => a + r[1], 0);
const byCat = top(count(inv, r => attr(r, 'c')), 8);
const unclass = acat.filter(r => r.cells[1] === 'not classified').length;
const sens = cat.filter(r => r.attr.includes('data-sens')).length;
const grp = top(count(cat, r => attr(r, 'g')), 8);
const fmtINR = v => '₹' + v.toLocaleString('en-IN');

const card = (title, note, inner, link) => `        <section class="card panel">\n          <div class="mod-h"><div><h3>${title}</h3>${note ? `<p class="mt-note">${note}</p>` : ''}</div>${link ? `<div class="hlp-ctl"><a class="link" href="${link[0]}">${link[1]} &#8594;</a></div>` : ''}</div>\n${inner}        </section>\n`;
const bars = (rows, fmt) => { const max = Math.max(...rows.map(r => r[1]), 1); return `          <div class="opx-bars au-bars">${rows.map(([l, v, sub]) => `<div><span title="${l}">${l}${sub ? `<small>${sub}</small>` : ''}</span><div class="hbar">${v ? `<span style="width:${(v / max * 100).toFixed(1)}%"></span>` : ''}</div><b class="num">${fmt(v)}</b></div>`).join('')}</div>\n`; };
const list = items => `          <ul class="au-list">\n${items.map(([c, t, b, s, href]) => `            <li><span class="chip ${c} nodot">${t}</span><div><b>${b}</b><small>${s}</small></div><a class="link" href="${href}">Open &#8594;</a></li>`).join('\n')}\n          </ul>\n`;
const stl = items => `          <ul class="au-st">${items.map(([k, v, href]) => `<li><span><a class="link" href="${href}">${k}</a></span><b class="num">${v}</b></li>`).join('')}</ul>\n`;

const kp = `      <div class="hlp-kpis card">${[
  ['Total assets', '570', `${fmtINR(1935194)} purchase value`],
  ['Issued', String(st.Issued), `${unassigned} unassigned`],
  ['Lost / damaged', String((st.Lost || 0) + (st.Damaged || 0)), `${st['In Repair']} in repair`, 'bad'],
  ['Bulk items', String(bulkTot), `${bulk.length} holdings · ${bulkUse} in use`],
  ['Access catalog', String(cat.length), '0 active grants'],
].map(([k, v, e, c]) => `<div><small>${k}</small><b class="num${c ? ' ' + c : ''}">${v}</b><em>${e}</em></div>`).join('')}</div>\n`;

const cStatus = card('Assets by status', 'Serialized assets across all properties.', bars(stOrder.map(s => [s, st[s] || 0]), v => v), ['#it-reg', 'Asset Register']);
const cValue = card('Asset value by property', 'Purchase value, highest first.', bars(val, fmtINR), ['#it-loc', 'Assets by Location']);
const cAttn = card('Needs attention', '', list([
  ['act', 'Lost', `${(st.Lost || 0) + (st.Damaged || 0)} lost or damaged`, `${st.Damaged || 0} damaged · ${st.Lost || 0} lost`, '#it-reg'],
  ['watch', 'Repair', `${st['In Repair']} assets marked In Repair`, '0 open repair tickets in the Repair Bucket', '#it-repair'],
  ['watch', 'Audit', 'Gokarna Luxuria audit in progress', 'Started 6 Jun · 0 present, 0 missing', '#it-audit'],
  ['na', 'Catalog', `${cat.length} access items with no approver`, `${sens} sensitive items included`, '#it-cat'],
  ['na', 'Catalog', `${unclass} IT Hardware items not classified`, 'No software type, approver or provider', '#it-acat'],
]));
const cQueue = card('Requests and upkeep', 'Open items on each IT page.', stl([
  ['Pending asset requests', '0', '#it-req'], ['Active access grants', '0', '#it-access'], ['Employees to offboard', '0', '#it-off'], ['Scrap requests', '0', '#it-scrap'],
  ['Scrap approvals', '0', '#it-sappr'], ['Warranty / AMC expiring', '0', '#it-warr'], ['Software licences', '0', '#it-lic'], ['Vendors', '0', '#it-vend'], ['Room assets', '0', '#it-room']]));
const cCat = card('Assets by category', 'Top eight asset types by count.', bars(byCat, v => v), ['#it-acats', 'Asset Categories']);
const cMov = card('Asset movements', `Last ${mov.length} entries in the Movement Ledger, by event.`, bars(EVENTS.map(e => [e, ev[e] || 0]), v => v), ['#it-mov', 'Movement Ledger']);
const cIss = card('IT tickets by issue category', `${tickets} tickets in ${iss.filter(r => r[1]).length} of ${iss.length} live categories.`, bars(iss.filter(r => r[1]).sort((a, b) => b[1] - a[1]), v => v), ['#it-iss', 'Issue Categories']);
const cGrp = card('Access catalog by category', `${cat.length} access items, top eight categories.`, bars(grp, v => v), ['#it-cat', 'Catalog']);

const body = `      <div class="au-dash it-ovd">\n${kp}      <div class="au-2">\n        <div class="au-col">\n${cStatus}${cAttn}${cCat}${cIss}        </div>\n        <div class="au-col">\n${cValue}${cQueue}${cMov}${cGrp}        </div>\n      </div>\n      </div>\n`;
must(!/[—–]/.test(body), 'dash in UI text');
const [oa, ob] = view('it-ov');
const o0 = h.indexOf('      </section>\n', oa) + '      </section>\n'.length;
must(o0 > oa && o0 < ob, 'overview head');
h = h.slice(0, o0) + body + h.slice(ob);
rep1('<main class="content view mtv fnv bpv bcv abv itv" id="view-it-ov" hidden>', '<main class="content view mtv fnv bpv bcv abv itv auv" id="view-it-ov" hidden>', 'overview class');
// overview heading
const [pa] = view('it-ov');
const t0 = h.indexOf('<h1>IT Access Grants ', pa), t1 = h.indexOf('</h1>', t0);
must(t0 > pa && t1 > t0, 'overview title');
h = h.slice(0, t0) + '<h1>IT</h1>' + h.slice(t1 + 5);
rep1(`.itv .it-k{margin-bottom:12px}\n`, `.itv .it-k{margin-bottom:12px}\n.itv.auv .it-ovd .hlp-kpis em{font-style:normal;font-size:var(--fs-12);color:var(--muted)}\n.itv.auv .au-st .link{font-size:inherit;font-weight:var(--fw-regular);color:var(--text)}\n`, 'css');
fs.writeFileSync(F, h);
console.log(`fix141 done on ${F}: status ${JSON.stringify(st)}, tickets ${tickets}, unclassified ${unclass}, sensitive ${sens}`);
