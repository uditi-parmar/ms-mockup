// B2B CRM section, built from live MS (read 4 Dec 2026, look only).
// Sidebar group B2B CRM: Overview, Sales (Leads, Follow-ups, Bookings, Manage agents, Check-in alerts),
// Money (Guest receipts, GCM & P&L), Events & marketing (Broadcasts, Marketing collateral),
// Performance (Revenue, Revenue tracker, Portfolio, Running Numbers, Team scorecard, Lead reports),
// Settings (Settings, Lead data, Targets, Terms, Thresholds, Seasons, Report schedules, Meta leads, Templates, All modules).
// Executives, agencies, contacts, guests, phone numbers, emails and usernames are made up.
// Figures, properties, cities, dates and statuses are as on live. Long lists are shortened and say so.
// Usage: node tools/fix88.js mms-home.html
const fs = require('fs');
const file = process.argv[2]; let s = fs.readFileSync(file, 'utf8');
if (s.includes('/* fix88')) { console.error('already applied'); process.exit(1); }
const rep = (a, b, n = 1) => { const c = s.split(a).length - 1; if (c !== n) throw new Error(`expected ${n}x, got ${c}: ${a.slice(0, 90)}`); s = s.split(a).join(b); };
const I = (id, c = 'ic-s') => `<svg class="i${c ? ' ' + c : ''}"><use href="#${id}"/></svg>`;
const dash = '<span class="na">-</span>';
const E = n => `Executive ${n}`;
const AG = n => `Agency ${n}`;
const td = (v, cls = '') => `<td${cls ? ` class="${cls}"` : ''}>${v === '—' || v === '-' || v === '' ? dash : v}</td>`;
const tn = (v, cls = '') => td(v, ('r num ' + cls).trim());
const cg = w => w ? `<colgroup>${w.map(x => `<col style="width:${x}%">`).join('')}</colgroup>` : '';
const th = h => h.startsWith('>') ? `<th class="r">${h.slice(1)}</th>` : h.startsWith('|') ? `<th class="gl">${h.slice(1)}</th>` : `<th>${h}</th>`;
const tbl = (cls, head, rows, foot = '', w = null) => `<div class="tbl-wrap"><table class="compact crm-t${cls ? ' ' + cls : ''}${w ? ' crm-fix' : ''}">${cg(w)}<thead><tr>${head.map(th).join('')}</tr></thead><tbody>${rows.join('')}</tbody>${foot ? `<tfoot>${foot}</tfoot>` : ''}</table></div>`;
const kp = (cls, items) => `      <div class="hlp-kpis ${cls} card">${items.map(k => `<div><small>${k[0]}</small><b class="num${k[3] ? ' ' + k[3] : ''}">${k[1]}</b>${k[2] ? `<em>${k[2]}</em>` : ''}</div>`).join('')}</div>\n`;
const seg = (label, btns, attr = 'data-cp', msg = '', on = 0) => `<div class="pp-seg crm-seg" role="group" aria-label="${label}"${msg ? ` data-msg="${msg}"` : ''}>${btns.map((b, i) => `<button type="button"${i === on ? ' class="on"' : ''}${attr && b[1] ? ` ${attr}="${b[1]}"` : ''}>${b[0]}</button>`).join('')}</div>`;
const sel = (label, opts, cls = '') => `<label class="fld${cls ? ' ' + cls : ''}"><span>${label}</span><select>${opts.map(o => `<option>${o}</option>`).join('')}</select></label>`;
const inp = (label, val = '', ph = '', type = 'text', cls = '') => `<label class="fld${cls ? ' ' + cls : ''}"><span>${label}</span><input type="${type}" value="${val}"${ph ? ` placeholder="${ph}"` : ''}></label>`;
const V = (id, crumb, h1, note, body, ctl = '') => `    <main class="content view mtv crmv b2bv" id="view-${id}" hidden>
      <section class="f-head">
        <div><div class="crumb">B2B CRM <span>/</span> ${crumb}</div><h1>${h1}</h1><p class="mt-note">${note}</p></div>${ctl ? `\n        <div class="hlp-ctl">${ctl}</div>` : ''}
      </section>
${body}    </main>

`;
const panel = (hid, title, icon, inner, right = '', sub = '') => `      <section class="card panel" aria-labelledby="${hid}">
        <div class="mod-h"><div><h3 id="${hid}">${I(icon, '')}${title}</h3>${sub ? `<p class="mt-note">${sub}</p>` : ''}</div>${right ? `<div class="hlp-ctl">${right}</div>` : ''}</div>
        ${inner}
      </section>
`;
const btn = (label, say, icon = '', solid = false) => `<button class="${solid ? 'btn-solid' : 'btn-ghost'} sm" type="button" data-say="${say}">${icon ? I(icon) : ''}${label}</button>`;
const chip = (t, c) => `<span class="chip ${c} nodot">${t}</span>`;
const note = t => `      <p class="mt-note">${t}</p>\n`;
const flag = t => `      <p class="mt-note tk-flag">${I('info')}${t}</p>\n`;
const bar = (pct, cls = '') => `<span class="crm-prog${cls ? ' ' + cls : ''}"><i style="width:${pct}%"></i></span>`;
const range = `<div class="b2b-rng">${seg('Date basis', [['Booking date'], ['Stay date']], '', 'Switches which date the figures are counted by.')}${seg('Period', [['Today'], ['This week'], ['This month'], ['Last month'], ['Quarter'], ['Year']], '', 'Recounts every figure for the period you picked.', 2)}<label class="fld crm-nolab"><span>From</span><input type="date" value="2026-12-01"></label><label class="fld crm-nolab"><span>To</span><input type="date" value="2026-12-31"></label></div>`;

/* ================= Overview (live /b2b-crm, Department dashboard) ================= */
const OVK = [['Total leads', '56', 'vs last period · ↓91.7%'], ['Failed leads', '13', '23.2% of leads · ↓97%'], ['Confirmed bookings', '17', '30.4% of leads · ↓71.7%'],
  ['Total revenue', '₹9,26,563', '+ ₹21,810 provisional · 3 not finished · ↓27.5%'], ['Repeat agent bookings', '6', '28.6% of all bookings · 4 agencies · ↓86.7%'],
  ['Pipeline revenue', '₹28,10,683', 'Open leads with a future check-in · not date-filtered'], ['Active agents', '19', 'vs last period · ↓74.7%'],
  ['New agents', '22', 'vs last period · ↓81.8%'], ['Total agents', '239', 'All time']];
const DAYREV = [117084, 569616, 143253, 96611];
const revChart = `<div class="b2b-bars" role="img" aria-label="Revenue by booking day, December 2026: 1 Dec ₹1,17,084, 2 Dec ₹5,69,616, 3 Dec ₹1,43,253, 4 Dec ₹96,611, no bookings after 4 Dec yet">${Array.from({ length: 31 }, (_, i) => { const v = DAYREV[i] || 0; return `<span class="b2b-bar"><i style="height:${v ? Math.max(3, Math.round(v / 569616 * 100)) : 0}%"></i>${v ? `<em>₹${v.toLocaleString('en-IN')}</em>` : ''}<small>${[0, 3, 6, 9, 12, 15, 18, 21, 24, 27, 30].includes(i) ? String(i + 1).padStart(2, '0') : ''}</small></span>`; }).join('')}</div>`;
const funnel = (rows) => `<div class="b2b-fun">${rows.map(r => `<div><span>${r[0]}</span><b class="num">${r[1]} <small>${r[2]}%</small></b>${bar(r[2])}</div>`).join('')}</div>`;
const FUN = [['Leads', 56, 100], ['Qualified', 35, 63], ['Proposals', 10, 18], ['Booked', 10, 18]];
const ovLoc = tbl('', ['State', '>Bookings', '>Revenue', '>Room nights', '>ADR', '>Share'],
  [['Rajasthan', 9, '₹7,32,045', 53, '₹13,812', '79%'], ['Uttarakhand', 5, '₹1,33,753', 26, '₹5,144', '14.4%'], ['Goa', 2, '₹52,381', 13, '₹4,029', '5.7%'], ['Himachal Pradesh', 1, '₹8,384', 16, '₹524', '0.9%']]
    .map(r => `<tr><td><b>${r[0]}</b></td>${tn(String(r[1]))}${tn(r[2])}${tn(String(r[3]))}${tn(r[4])}${tn(r[5])}</tr>`), '', [30, 13, 17, 14, 13, 13]);
const brand = (rows) => `<div class="b2b-brand">${rows.map(r => `<div class="b2b-bc"><b><i class="b2b-dot ${r[0].toLowerCase()}"></i>${r[0]}</b><strong class="num">${r[1]}</strong><small>${r[2]}</small></div>`).join('')}</div>`;
const BRAND = [['Hostel', '₹16,003', '2 bookings · 18 room nights · ADR ₹889 · 1.7%'], ['Select', '₹2,12,324.75', '7 bookings · 44 room nights · ADR ₹4,826 · 22.9%'], ['Luxuria', '₹6,98,235', '8 bookings · 46 room nights · ADR ₹15,179 · 75.4%']];
const NVR = `<div class="b2b-brand b2b-nr"><div class="b2b-bc"><small class="b2b-cap">New agents</small><strong class="num">₹7,52,668.25</strong><small>11 bookings · 78 RN · avg ₹68,424</small></div><div class="b2b-bc"><small class="b2b-cap">Returning</small><strong class="num">₹1,73,894.5</strong><small>6 bookings · 30 RN · avg ₹28,982</small></div></div>`;
const needs = `<ul class="b2b-need"><li><span>Bookings waiting for room &amp; rate</span>${chip('3', 'act')}</li><li><span>New leads today</span>${chip('6', 'blue')}</li><li><span>Payments overdue</span>${chip('0', 'good')}</li></ul>`;
const okTick = (t, u) => `<span class="chip good nodot">✓ ${t}</span><small class="hr-s">${E(u)}</small>`;
const cfm = btn('Confirm', 'Marks this stay as happened. A green tick can be clicked to undo it.');
const ciRows = [`<tr><td class="muted">not pushed</td><td>Guest 201</td><td>${AG(1)}</td><td class="wrap">Rishikesh Select Mohanchatti</td>${tn('1')}${tn('1')}${tn('₹3,809.5')}<td class="num">BK-2612-021</td><td>${cfm}</td></tr>`];
const coRows = [['1514', 202, 2, 'Jawai Luxuria', 2, 1, '₹45,335', 'Not in CRM', ''], ['6556', 203, 3, 'Mussoorie Select', 5, 1, '₹24,335', 'BK-2611-081', ['10:03 am', 3]], ['38', 204, 4, 'Moustache Camps Jaisalmer', 1, 2, '₹10,071', 'Not in CRM', ['10:54 am', 2]],
  ['73', 205, 4, 'Moustache Camps Jaisalmer', 1, 2, '₹10,000', 'BK-2611-069', ['10:54 am', 2]], ['5974', 206, 5, 'Koksar Luxuria', 1, 1, '₹6,000', 'BK-2611-064', ['10:55 am', 2]]]
  .map(r => `<tr><td class="num">${r[0]}</td><td>Guest ${r[1]}</td><td>${AG(r[2])}</td><td class="wrap">${r[3]}</td>${tn(String(r[4]))}${tn(String(r[5]))}${tn(r[6])}<td class="${r[7] === 'Not in CRM' ? 'muted' : 'num'}">${r[7]}</td><td>${r[8] ? okTick(r[8][0], r[8][1]) : cfm}</td></tr>`);
const ciHead = (last) => ['eZee res. no', 'Guest', 'Agency', 'Property', '>Nights', '>Rooms', '>Value (pre-tax)', 'In CRM', last];
const ciW = [10, 11, 11, 20, 8, 8, 12, 10, 10];
const ciBox = `<h4 class="b2b-h4">Check-ins <span class="bad">1 to confirm</span></h4>${tbl('b2b-cit', ciHead('Arrived?'), ciRows, `<tr><td colspan="5">Total · 1 reservation</td>${tn('1')}${tn('₹3,809.5')}<td></td><td></td></tr>`, ciW)}
        <h4 class="b2b-h4">Check-outs <span class="bad">1 to confirm</span></h4>${tbl('b2b-cit', ciHead('Departed?'), coRows, `<tr><td colspan="5">Total · 5 reservations</td>${tn('7')}${tn('₹95,741')}<td></td><td></td></tr>`, ciW)}
        <p class="mt-note">Read from eZee (sources B2B and B2B Old) and the CRM. eZee data refreshes every 3 hours (last 11:45 am). Confirm each one as it actually happens; a CRM booking still unconfirmed at 20:00 IST is reported to the manager and above. Click a green tick to undo it.</p>`;
const TOP5 = [[1, 0, '-', 1, '₹4,68,192', 20], [2, 1, '1 (100%)', 1, '₹96,611', 6], [3, 0, '-', 2, '₹78,572', 18], [4, 1, '1 (100%)', 1, '₹38,095', 10], [5, 0, '-', 1, '₹37,143', 6]];
const ovTop = tbl('', ['Top 5 travel agents', '>Leads', '>Conversion', '>Bookings', '>Revenue', '>Room nights'],
  TOP5.map((r, i) => `<tr><td><span class="b2b-rk">${i + 1}</span>${AG(10 + i)}</td>${tn(String(r[1]))}${tn(r[2])}${tn(String(r[3]))}${tn(r[4])}${tn(String(r[5]))}</tr>`), '', [30, 12, 15, 13, 16, 14]);
const TEAM = [[1, 20, '4 (20%)', '₹5,52,386', 28, '92.1%', '20%'], [2, 17, '3 (17.6%)', '₹2,92,420', 48, '60.4%', '50%'], [3, 18, '3 (16.7%)', '₹81,757', 32, '82.5%', '25%'], [4, 1, '0 (0%)', '₹0', 0, '-', '-']];
const ovTeam = tbl('', ['B2B team', '>Leads', '>Conversion', '>Revenue', '>Room nights', '>New-agent rev', '>F&amp;B rate'],
  TEAM.map(r => `<tr><td><span class="nm">${E(r[0])}</span></td>${tn(String(r[1]))}${tn(r[2])}${tn(r[3])}${tn(String(r[4]))}${tn(r[5])}${tn(r[6])}</tr>`), '', [22, 10, 14, 15, 13, 14, 12]);
const fnb = `<div class="b2b-fnb"><div><b class="num b2b-big">94.1%</b><small>16 of 17 bookings · target 30%</small><span class="b2b-fnbar">${bar(94.1)}<i class="b2b-tgt" style="left:30%"></i></span><span class="b2b-fnl"><small>0%</small><small>target 30%</small><small>100%</small></span></div>${tbl('', ['Meal plan', '>Bookings', '>Revenue'], [['MAP', 4, '₹1,96,134'], ['AP', 2, '₹58,640'], ['APAI', 0, '₹0'], ['MAPAI', 0, '₹0']].map(r => `<tr><td>${r[0]}</td>${tn(String(r[1]), r[1] ? '' : 'muted')}${tn(r[2], r[1] ? '' : 'muted')}</tr>`))}</div>`;
const AWR = [['₹4,68,192', 100], ['₹1,52,542', 33], ['₹1,07,143', 23], ['₹1,05,713', 23], ['₹96,611', 21], ['₹72,191', 15], ['₹61,905', 13], ['₹59,322', 13]];
const widgets = `<div class="b2b-w3">
        <section class="card b2b-wc"><small class="b2b-cap">Quarter pace</small><b class="num b2b-big">₹22,10,092</b><small>confirmed this quarter · 1 Oct to 31 Dec</small>${bar(70.3)}<small class="muted">70.3% of the quarter elapsed · set targets to see attainment</small></section>
        <section class="card b2b-wc"><small class="b2b-cap">Agent-wise revenue</small><ul class="b2b-awr">${AWR.map((r, i) => `<li><span>${AG(10 + i)}</span><b class="num">${r[0]}</b>${bar(r[1])}</li>`).join('')}</ul></section>
        <section class="card b2b-wc"><small class="b2b-cap">Call activity</small><b class="num b2b-big">0</b><small>click-to-call attempts since 2026-10-01</small><small class="muted">Counted from the activity log, so it starts at zero and stays there until an IVR provider is connected.</small></section>
      </div>
`;


/* ---- Overview figures for every date basis and period (live, read 4 Dec 2026), see tools/b2b-ov-data.js ---- */
const OD = require('./b2b-ov-data.js');
const ODP = ['Today', 'This week', 'This month', 'Last month', 'Quarter', 'Year'];
const odGet = key => { let d = OD[key]; if(d.same) d = Object.assign({}, OD[d.same], d); d = Object.assign({}, d); for(const f in d) if(d[f] === 'W') d[f] = OD.WEEK[f]; return d; };
const agName = a => typeof a === 'number' ? AG(a) : a;
const chartOf = key => { const [n, ax, s2] = OD.CH[key]; const bars = new Array(n).fill(null);
  s2.split(' ').filter(Boolean).forEach(x => { const [i, h, v] = x.split('-'); bars[+i] = [+h, v]; });
  return `<div class="b2b-bars" style="grid-template-columns:repeat(${n},minmax(0,1fr));gap:${n > 40 ? 1 : 3}px" role="img" aria-label="Revenue by day">${bars.map(b => `<span class="b2b-bar">${b ? `<i style="height:${Math.max(1, Math.round(b[0] / 96 * 100))}%">${b[1] ? `<em class="${b[0] >= 20 ? 'in' : 'out'}">₹${(+b[1]).toLocaleString('en-IN')}</em>` : ''}</i>` : ''}</span>`).join('')}</div><div class="b2b-ax">${ax.split(' ').map(a => `<small>${a}</small>`).join('')}</div>`; };
const ovKp = d => { const k = d.k; const it = [['Total leads', k[0], 'vs last period · ' + k[1]], ['Failed leads', k[2], k[3] + ' · ' + k[4]], ['Confirmed bookings', k[5], k[6] + ' · ' + k[7]], ['Total revenue', k[8], k[9] + ' · ' + k[10]], ['Repeat agent bookings', k[11], k[12] + ' · ' + k[13]]];
  if(k[14]) it.push(['Pipeline revenue', k[14], 'Open leads with a future check-in · not date-filtered']);
  it.push(['Active agents', k[15], 'vs last period · ' + k[16]], ['New agents', k[17], 'vs last period · ' + k[18]], ['Total agents', '239', 'All time']); return kp('b2b-k5', it); };
const fnbOf = d => `<div class="b2b-fnb"><div class="b2b-fnbs"><small class="b2b-cap">Attach rate</small><b class="num b2b-big">${d.fb[0]}</b><small>${d.fb[1]}</small><span class="b2b-fnbar">${bar(d.fb[2])}<i class="b2b-tgt" style="left:30%"></i></span><span class="b2b-fnl"><small>0%</small><small>target 30%</small><small>100%</small></span></div>${tbl('b2b-mp', ['Meal plan', '>Bookings', '>Revenue'], ['MAP', 'AP', 'APAI', 'MAPAI', 'Custom'].map((n, i) => { const r = d.mp[i], z = r[0] ? '' : 'muted'; return `<tr><td${z ? ' class="muted"' : ''}><b>${n}</b></td>${tn(String(r[0]), z)}${tn(r[1], z)}</tr>`; }), '', [40, 25, 35])}</div>`;
const ovVar = (key, x) => { const d = odGet(key), basis = key[0], tot = d.tot;
  return `      <div class="b2b-ov" data-ov="${key}"${key === 'b:This month' ? '' : ' hidden'}>
${ovKp(d)}      <div class="b2b-g21">
${panel('b2b-ro-h' + x, 'Revenue overview', 'chart', chartOf(key), `<b class="num">${tot} total</b>`)}${panel('b2b-cf-h' + x, 'Conversion funnel', 'trend', funnel([['Leads', d.fn[0].toLocaleString('en-IN'), 100], ['Qualified', d.fn[1], d.fn[2]], ['Proposals', d.fn[3], d.fn[4]], ['Booked', d.fn[5], d.fn[6]]]))}      </div>
      <div class="b2b-g21">
${panel('b2b-lw-h' + x, 'Location-wise performance', 'building', d.loc.length ? tbl('', ['State', '>Bookings', '>Revenue', '>Room nights', '>ADR', '>Share'], d.loc.map(r => `<tr><td><b>${r[0]}</b></td>${tn(String(r[1]))}${tn(r[2])}${tn(String(r[3]))}${tn(r[4])}${tn(r[5])}</tr>`), '', [30, 13, 17, 14, 13, 13]) : `<div class="mt-empty">${d.locEmpty}</div>`, sel('Group by', ['By state', 'By property', 'By city'], 'crm-nolab'))}${panel('b2b-na-h' + x, 'Needs action now', 'bell', needs)}      </div>
      <div class="b2b-g21">
${panel('b2b-bw-h' + x, 'Brand-wise sales', 'grid', brand(['Hostel', 'Select', 'Luxuria'].map((n, i) => [n, d.br[i][0], d.br[i][1]])))}${panel('b2b-nv-h' + x, 'New vs returning agents', 'users', `<div class="b2b-brand b2b-nr"><div class="b2b-bc"><small class="b2b-cap">New agents</small><strong class="num">${d.nv[0][0]}</strong><small>${d.nv[0][1]}</small></div><div class="b2b-bc"><small class="b2b-cap">Returning</small><strong class="num">${d.nv[1][0]}</strong><small>${d.nv[1][1]}</small></div></div>`)}      </div>
${panel('b2b-ci-h' + x, 'Today’s check-in / check-out', 'calcheck', ciBox, '<span class="muted">04 Dec 2026 · 2 still to confirm</span>')}${panel('b2b-aw-h' + x, 'Agent-wise performance', 'users', (d.top.length ? tbl('', ['Top 5 travel agents', '>Leads', '>Conversion', '>Bookings', '>Revenue', '>Room nights'], d.top.map((r, i) => `<tr><td><span class="b2b-rk">${i + 1}</span>${agName(r[0])}</td>${tn(String(r[1]))}${tn(r[2])}${tn(String(r[3]))}${tn(r[4])}${tn(String(r[5]))}</tr>`), '', [30, 12, 15, 13, 16, 14]) : `<div class="mt-empty">${d.topEmpty}</div>`) + note((d.oth ? `Other agencies with bookings: ${d.oth}. ` : '') + 'Ranked by confirmed revenue. Leads and conversion are this period’s enquiries from that agency, so an agency whose bookings predate the window shows a dash rather than 0%.'), `<span class="muted">New agents <b>${d.aw[0]}</b> · Active agents <b>${d.aw[1]}</b> · Repeat agents <b>${d.aw[2]}</b></span>`)}${panel('b2b-tm-h' + x, 'Sales by team member', 'people3', tbl('', ['B2B team', '>Leads', '>Conversion', '>Revenue', '>Room nights', '>New-agent rev', '>F&amp;B rate'], d.tm.map(r => `<tr><td><span class="nm">${E(r[0])}</span></td>${tn(String(r[1]))}${tn(r[2])}${tn(r[3])}${tn(String(r[4]))}${tn(r[5])}${tn(r[6])}</tr>`), '', [22, 10, 14, 15, 13, 14, 12]) + note('Revenue is confirmed bookings only, on the date basis selected above. Provisional is bookings created but not yet confirmed in the booking builder, shown beside revenue and never counted in it. Conversion is leads won ÷ leads in this period. New-agent rev is the share of that seller’s revenue from agencies onboarded in this period. F&amp;B rate counts only MAP, AP, MAPAI, APAI and Custom meal plans.'))}${panel('b2b-fb-h' + x, 'F&amp;B attach rate', 'cart', fnbOf(d))}<div class="b2b-w3${basis === 's' ? ' b2b-w2' : ''}">
${basis === 'b' ? `        <section class="card b2b-wc"><small class="b2b-cap">Quarter pace</small><b class="num b2b-big">₹22,63,312</b><small>confirmed this quarter · 1 Oct to 31 Dec</small>${bar(70.3)}<small class="muted">70.3% of the quarter elapsed · set targets to see attainment</small></section>\n` : ''}        <section class="card b2b-wc"><small class="b2b-cap">Agent-wise revenue</small><ul class="b2b-awr">${AWR.map((r, i) => `<li><span>${AG(10 + i)}</span><b class="num">${r[0]}</b>${bar(r[1])}</li>`).join('')}</ul></section>
        <section class="card b2b-wc"><small class="b2b-cap">Call activity</small><b class="num b2b-big">0</b><small>click-to-call attempts since 2026-10-01</small><small class="muted">Counted from the activity log, so it starts at zero and stays there until an IVR provider is connected.</small></section>
      </div>
      </div>
`; };
const ovRange = `<div class="b2b-rng">${seg('Date basis', [['Booking date', 'b'], ['Stay date', 's']], 'data-ob')}${seg('Period', ODP.map(p => [p, p]), 'data-op', '', 2)}<label class="fld crm-nolab"><span>From</span><input type="date" value="2026-12-01"></label><label class="fld crm-nolab"><span>To</span><input type="date" value="2026-12-31"></label></div>`;

const ovBody = `      <div class="crm-tbar">${ovRange}<span class="crm-sp"></span>${chip('FY 2026-27', 'na')}${chip('PEAK season in force', 'good')}</div>
${['b', 's'].flatMap(bs => ODP.map(p => bs + ':' + p)).map((k, x) => ovVar(k, x ? '-' + x : '')).join('')}${flag('Every period and both date bases show the live figures read on 4 Dec 2026. Executive and agency names are made up.')}`;

/* ================= Leads (board and list) ================= */
// Board cards: [name, value, brand, size, executive, old, idle]
let agn = 30; const nm = n => ['b2b', 'Wedding', 'Reference', 'Owner', 'Self-Employed'].includes(n) ? n : AG(agn++);
const COLS = [
  ['New', '13', '₹16,487.77', [['TREVI', '₹0', '', '', 2, 0, 0], ['PAKHARE', '₹0', '', '', 1, 0, 0], ['Self-Employed', '₹0', '', '', 3, 0, 0], ['x', '₹0', '', '', 3, 0, 0], ['x', '₹0', 'Select', '4 pax', 1, 0, 0], ['x', '₹0', '', '', 3, 0, 0], ['x', '₹0', 'Luxuria', '2 pax', 8, 30, 30], ['x', '₹16,487.77', 'Luxuria', '2 rooms · 4 pax', 6, 31, 31]], '+5 more, use List or narrow the search'],
  ['Ongoing', '226', '₹18.0L', [['x', '₹0', '', '10 rooms · 20 pax', 3, 11, 0], ['x', '₹0', 'Luxuria', '', 3, 12, 0], ['x', '₹0', 'Select', '', 3, 11, 0], ['x', '₹0', '', '2 pax', 3, 6, 0], ['b2b', '₹0', 'Hostel', '2 pax', 3, 0, 0], ['x', '₹31,500', 'Luxuria', '2 pax', 2, 1, 0], ['x', '₹8,000', 'Luxuria', '1 rooms · 2 pax', 3, 0, 0], ['x', '₹0', 'Luxuria', '5 rooms · 10 pax', 2, 0, 0], ['x', '₹9,000', 'Select', '1 rooms · 2 pax', 2, 0, 0], ['x', '₹18,882', 'Select', '1 rooms · 2 pax', 1, 0, 0]], '+216 more, use List or narrow the search'],
  ['Negotiating', '2', '₹11.6L', [['x', '₹0', '', '', 2, 2, 2], ['x', '₹0', '', '', 2, 3, 3]]],
  ['B2B rates', '40', '₹0', [['x', '₹0', '', '2 pax', 2, 0, 0], ['x', '₹0', '', '', 2, 0, 0], ['x', '₹0', '', '', 2, 2, 2], ['x', '₹0', '', '', 2, 3, 3], ['x', '₹0', '', '', 2, 3, 3], ['x', '₹0', '', '', 2, 4, 4], ['x', '₹0', '', '', 2, 4, 4], ['x', '₹0', 'Select', '2 pax', 3, 41, 6]], '+32 more, use List or narrow the search'],
  ['Success', '191', '₹51.6L', [['x', '₹17,400', 'Select', '1 rooms · 2 pax', 1, 0, 0], ['x', '₹15,000', 'Luxuria', '1 rooms · 2 pax', 3, 0, 0], ['x', '₹4,000', 'Select', '1 rooms · 2 pax', 1, 0, 0]], '+188 more, use List or narrow the search'],
  ['Failed', '718', '₹22.8L', [['x', '₹0', 'Select', '1 rooms · 2 pax', 1, 0, 0], ['b2b', '₹11,200', 'Select', '2 rooms · 4 pax', 3, 8, 0], ['b2b', '₹0', 'Luxuria', '2 pax', 3, 7, 0], ['x', '₹0', '', '3 pax', 2, 1, 0]], '+714 more, use List or narrow the search']];
let ldn = 3128; const LCARD = (c, st) => { const n = nm(c[0]); return `<div class="bdm-card b2b-lc" role="button" tabindex="0" aria-haspopup="dialog" data-ld="${[n, c[1], c[2], c[3], E(c[4]), c[5], c[6], st, 'LD-2026-' + (ldn--)].join('|')}"><div class="t"><b>${n}</b><b class="num">${c[1]}</b></div><div class="b2b-lr">${c[2] ? chip(c[2], 'na') : '<span class="muted">no brand</span>'}<span class="num muted">${c[3] || '-'}</span></div><div class="ft"><span class="b2b-ex">${E(c[4])}</span><span class="b2b-age"><em class="${c[5] >= 10 ? 'bad' : ''}">${c[5]}d old</em> <em class="${c[6] >= 3 ? 'bad' : ''}">${c[6]}d idle</em></span></div></div>`; };
const board = `<div class="bdm-board b2b-board">${COLS.map(c => `<section class="bdm-col" aria-label="${c[0]}"><header><b>${c[0].toUpperCase()}</b><span class="chip na nodot">${c[1]}</span></header><p class="b2b-cv num">${c[2]}</p><div class="bdm-cards">${c[3].map(x => LCARD(x, c[0])).join('')}${c[4] ? `<p class="mt-note b2b-more">${c[4]}</p>` : ''}</div></section>`).join('')}</div>`;
// List: [agency, brand, property, city, stage, rooms, pax, quoted, idle, exec]
const LL = [['x', 'Luxuria', 'Udaipur Luxuria', 'Unspecified', 'Ongoing', 1, 2, '₹8,000', 2], ['x', 'Select', 'Rishikesh Select Mohanchatti', 'Rishikesh', 'Failed', 1, 2, '₹0', 1], ['x', '', '', 'Not provided', 'Ongoing', '', '', '₹0', 2],
  ['-', '', '', 'Not provided', 'New', '', '', '₹0', 3], ['x', '', '', 'Noida', 'Ongoing', 10, 20, '₹0', 3], ['-', 'Luxuria', 'Kings Abode Ranakpur', 'Vashi', 'Ongoing', '', '', '₹0', 3], ['x', 'Select', 'Rishikesh Select Mohanchatti', 'New Delhi', 'Ongoing', '', '', '₹0', 3],
  ['x', '', '', 'Udaipur Verandah', 'Ongoing', '', 2, '₹0', 3], ['b2b', 'Select', 'Manali Select', 'Manali', 'Failed', 2, 4, '₹11,200', 3], ['b2b', 'Luxuria', 'Koksar Luxuria', 'Koksar', 'Failed', '', 2, '₹0', 3], ['x', 'Select', 'Rishikesh Select Mohanchatti', 'Sahibabad', 'Success', 1, 2, '₹4,000', 1],
  ['x', 'Select', 'Srinagar Houseboat Select', 'Srinagar', 'Ongoing', '', 2, '₹0', 3], ['x', '', '', 'Not provided', 'New', '', '', '₹0', 1]];
const stC = { New: 'blue', Ongoing: 'watch', Negotiating: 'watch', Success: 'good', Failed: 'act' };
const leadList = tbl('b2b-ll', ['Agency', 'Brand', 'Property', 'City', 'Stage', '>Rooms', '>Pax', '>Revenue quoted', '>Idle days', 'Executive'],
  LL.map(r => `<tr>${td(r[0] === '-' ? '-' : `<b>${nm(r[0])}</b>`)}${td(r[1] ? chip(r[1], 'na') : '-')}${td(r[2], 'wrap')}${td(r[3], 'wrap')}<td>${chip(r[4], stC[r[4]])}</td>${tn(String(r[5]))}${tn(String(r[6]))}${tn(r[7])}${tn('0d')}<td>${E(r[8])}</td></tr>`), '', [15, 8, 17, 11, 9, 6, 5, 10, 7, 12]);

const kvb = (t, icon, rows) => `<section class="card b2b-lds"><b class="crm-ldt">${I(icon)}${t}</b><div class="b2b-kv">${rows.map(r => `<div><small>${r[0]}</small><b${r[1] ? ` id="${r[1]}"` : ''}>${r[2] || '-'}</b></div>`).join('')}</div></section>`;
const leadDlg = `      <dialog class="hlp-photo dre b2b-ld" id="b2b-ld" aria-labelledby="b2b-ld-t">
        <form method="dialog" novalidate>
          <div class="hp-h b2b-ldh"><div><div class="crm-ldl"><b id="b2b-ld-t">Agency</b><span class="chip blue nodot" id="b2b-ld-st">New</span></div><small class="muted"><span class="num" id="b2b-ld-id"></span> Lead ID · <span id="b2b-ld-cy">-</span></small></div><span class="crm-sp"></span><button class="btn-ghost sm" type="button" data-say="Opens the lead fields to edit.">${I('pen')}Edit</button><button class="btn-ghost sm b2b-ldx" type="button">Close</button></div>
          <div class="dre-body">
            <div class="hlp-kpis card b2b-k6 b2b-ldk"><div><small>Revenue quoted</small><b class="num" id="b2b-ld-rv"></b></div><div><small>Rooms</small><b class="num" id="b2b-ld-rm"></b></div><div><small>Pax</small><b class="num" id="b2b-ld-px"></b></div><div><small>Room nights</small><b class="num">-</b></div><div><small>Executive</small><b id="b2b-ld-ex"></b></div><div><small>Source</small><b>-</b></div></div>
            <div class="crm-tabs" data-cps>
              ${seg('Lead sections', [['Lead data', 'l'], ['Journey &amp; audit', 'j'], ['Communication &amp; booking', 'c']], 'data-cp')}
              <div data-cpp="l">
${kvb('Agency &amp; contact', 'users', [['Agency', 'b2b-ld-ag'], ['POC', 'b2b-ld-poc'], ['Phone', '', '90000 00000'], ['Email', '', 'agent@example.com'], ['City'], ['State'], ['Agent code'], ['Agent tier']])}
${kvb('Requirement', 'building', [['Lead type'], ['Property requested'], ['Brand', 'b2b-ld-br'], ['Guest name'], ['Meal plan'], ['Check-in'], ['Check-out'], ['Rooms', 'b2b-ld-rm2'], ['Pax', 'b2b-ld-px2']])}
${kvb('Pipeline', 'trend', [['Stage', 'b2b-ld-sg'], ['Status', 'b2b-ld-ss'], ['Revenue quoted', 'b2b-ld-rv2'], ['B2B rates', 'b2b-ld-b2'], ['Created', 'b2b-ld-cr'], ['Last activity', 'b2b-ld-la'], ['Won at'], ['Failure reason']])}
                <section class="card b2b-lds"><b class="crm-ldt">${I('file')}Notes</b><p class="mt-note">Notes on the lead show here.</p></section>
              </div>
              <div data-cpp="j" hidden><section class="card b2b-lds"><b class="crm-ldt">${I('clock')}Journey</b><ul class="b2b-jr"><li><b>Lead created</b><small class="num" id="b2b-ld-jc"></small><small>reconstructed from the record</small></li></ul><p class="mt-note">Built from the lead, its follow-ups, WhatsApp and bookings. Entries marked reconstructed are derived from those records; the audit trail only covers changes made since it was switched on and does not backfill.</p></section></div>
              <div data-cpp="c" hidden>
                <section class="card b2b-lds"><b class="crm-ldt">${I('msg')}WhatsApp ${chip('24h window closed', 'na')}</b><div class="mt-empty">No messages yet.</div><p class="mt-note">Inbound WhatsApp is captured from now on; earlier messages were never stored.</p><div class="crm-inb">${sel('Message', ['Free text (24-hour window only)'], 'crm-nolab')}${btn('Send', 'Window closed: choose an approved template.', 'arrow', true)}</div><p class="mt-note">Window closed, choose an approved template.</p></section>
                <section class="card b2b-lds"><b class="crm-ldt">${I('bell')}Log a follow-up</b><div class="crm-tbar">${inp('Next follow-up', '', '', 'datetime-local')}${sel('Type', ['Call', 'WhatsApp', 'Email', 'Meeting'])}${btn('Log follow-up', 'Follow-up logged on the lead.', '', true)}</div><p class="mt-note">With a next date it stays open as a reminder; without one it is logged as done.</p><a class="mt-note" href="#b2b-leads" data-say="Opens reassign: executive, agency or property.">Reassign · relink agency or property</a></section>
                <section class="card b2b-lds"><b class="crm-ldt">${I('phone')}Other channels</b><div class="crm-tbar">${btn('Call POC', 'Dials the agent POC from your phone line.', 'phone')}${btn('Email', 'Opens an email to the agent POC.', 'msg')}</div></section>
                <section class="card b2b-lds"><b class="crm-ldt">${I('cal')}Booking</b><div class="mt-empty">No Hotel Confirmation yet.</div><p class="mt-note">Creating one copies the agency, POC, property, dates, rooms, pax, meal plan and quote from this lead.</p>${btn('Create Hotel Confirmation', 'Creates a Hotel Confirmation from this lead.', 'plus', true)}</section>
              </div>
            </div>
          </div>
        </form>
      </dialog>
`;
const leadsBody = `      <div class="crm-tabs" data-cps>
      <section class="card panel b2b-lbar"><div class="crm-tbar">${seg('View', [[I('grid') + 'Board', 'b'], [I('tasklist') + 'List', 'l']])}<input class="crm-srch b2b-ls" type="search" placeholder="Search agency, contact, phone, lead ID, city" aria-label="Search leads">${btn('Filters', 'Opens filters for stage, brand, property, city, source and dates.', 'grid')}${sel('Executive', ['All executives', E(1), E(2), E(3), E(4)], 'crm-nolab')}${btn('Reference (18)', 'Shows the 18 leads that came by reference.')}${btn('New lead', 'Opens a blank lead: agency, contact, city, property, stay and quote.', 'plus', true)}<span class="crm-sp"></span><span class="muted">1,190 leads · ₹104.1L · click any lead</span></div></section>
        <div data-cpp="b">${board}</div>
        <div data-cpp="l" hidden><section class="card panel"><div class="crm-tbar">${btn('Columns (10)', 'Pick which of the lead columns to show.', 'grid')}${btn('Export CSV', 'Downloads the leads list as CSV.', 'down')}<span class="crm-sp"></span><span class="muted">1,190 rows</span></div>${leadList}</section>${flag('Shortened: 1,190 leads on live; the first 13 are shown. Agency and contact names are made up.')}</div>
      </div>
${leadDlg}`;

/* ================= Follow-ups ================= */
const FU = [['BHARAT', 'LD-2026-3101', 'WhatsApp', 'Need to follow-up', 1], ['b2b', 'LD-2026-3078', 'Call', 'Need to take follow-up', 1], ['b2b', 'LD-2026-3045', 'Call', 'Need to take update', 1], ['x', 'LD-2026-3034', 'WhatsApp', 'Need to follow-up', 1]];
const FUD = [['05 Mar 26', '-', 'LD-2026-3115', 'WhatsApp', 'Quotation shared. 1st follow-up done', 2], ['02 Nov 26', 'x', 'LD-2026-2544', 'WhatsApp', 'Need to follow-up', 1], ['04 Nov 26', '-', 'LD-2026-2203', 'Call', 'Call tomorrow @ 3:30', 4], ['24 Nov 26', 'x', 'LD-2026-2422', 'Call', 'Need to take follow-up', 3], ['24 Nov 26', 'x', 'LD-2026-2468', 'Call', 'Follow-up regarding enquiry', 1]];
const fuDone = FUD.map(r => `<tr><td class="num">${r[0]}</td><td>${r[1] === '-' ? dash : `<b>${nm(r[1])}</b>`}<small class="hr-s num">${r[2]}</small></td><td class="wrap">${r[3]}: follow-up<small class="hr-s">${r[4]}</small></td><td>${r[3]}</td>${td('-')}<td>${E(r[5])}</td><td>${chip('done', 'good')}</td><td class="r">${btn('Reopen', 'Reopens the follow-up.', 'refresh')}</td></tr>`);
const fuW = [10, 20, 22, 9, 8, 12, 8, 11], fuH = ['Due', 'Agency / lead', 'Task', 'Type', 'Outcome', 'Owner', 'Status', ''];
const fuBody = `      <div class="crm-tabs" data-cps>
      <div class="crm-tbar">${seg('Show', [['Open', 'o'], ['Done', 'd'], ['All', 'a']])}<span class="crm-sp"></span>${btn('New follow-up', 'Adds a general reminder, assigned to you.', 'plus', true)}</div>
      <p class="mt-note">A follow-up on a lead is logged from the lead, in Communication &amp; booking. A lead needs two logged follow-ups and a reason before it can be marked Failed, and that gate reads these rows. New follow-up here is a general reminder, assigned to you.</p>
        <div data-cpp="o"><section class="card panel">${tbl('', ['Due', 'Agency / lead', 'Task', 'Type', 'Outcome', 'Owner', 'Status', ''],
  FU.map(r => `<tr><td class="num">04 Dec 26</td><td><b>${nm(r[0])}</b><small class="hr-s num">${r[1]}</small></td><td class="wrap">${r[2]}: follow-up<small class="hr-s">${r[3]}</small></td><td>${r[2]}</td>${td('-')}<td>${E(r[4])}</td><td>${chip('open', 'watch')}</td><td class="r">${btn('Done', 'Marks the follow-up done and logs it on the lead.', 'check')}</td></tr>`), '', [10, 20, 22, 9, 8, 12, 8, 11])}</section>${flag('Shortened: 34 shown on live; 4 are shown.')}</div>
        <div data-cpp="d" hidden><section class="card panel">${tbl('', fuH, fuDone, '', fuW)}</section>${flag('Shortened: 193 shown on live; the first 5 are shown. Agency names are made up.')}</div>
        <div data-cpp="a" hidden><section class="card panel">${tbl('', fuH, fuDone, '', fuW)}</section>${flag('Shortened: 228 shown on live (open and done, oldest due first); the first 5 are shown. Agency names are made up.')}</div>
      </div>
`;

/* ================= Bookings ================= */
// [ref, agency, contact, exec, property, in, out, pax, value, note, pending, status, push]
const BK = [['HC-2026-0256', 1, 207, 1, 'Rishikesh Select Mohanchatti', '04 Dec 2026', '05 Dec 2026', 2, '₹3,809.5', '', '₹3,809.5', 'Advance Received', 1],
  ['HC-2026-0241', 'PREVIEW-TEST Travels (TA Gold)', 'Preview Owner 3', 5, 'Bir Hostel', '12 Dec 2026', '14 Dec 2026', 2, '-', '', '₹0', 'Enquiry', 0],
  ['HC-2026-0235', 40, 208, 1, 'Mussoorie Select', '12 Dec 2026', '13 Dec 2026', 1, '₹3,809.05', 'eZee ₹4,999 · 23.8% off', '₹3,809.05', 'Advance Received', 1],
  ['HC-2026-0232', 40, 208, 1, 'Mussoorie Select', '12 Dec 2026', '13 Dec 2026', 1, '₹3,809.05', 'approved by ' + E(5), '₹3,809.05', 'Advance Received', 1],
  ['HC-2026-0227', 41, 209, 2, 'Jodhpur Hostel', '24 Dec 2026', '26 Dec 2026', 2, '₹10,000', '', '₹10,000', 'Enquiry', 0],
  ['HC-2026-0224', 'PREVIEW-TEST DMC (DMC)', 'Preview Owner 4', 5, 'Bhimtal Select', '28 Nov 2026', '29 Nov 2026', 1, '-', '', '₹0', 'Enquiry', 0],
  ['HC-2026-0205', 42, 210, 1, 'Udaipur Luxuria', '09 Jan 2027', '12 Jan 2027', 2, '₹24,075.15', 'eZee ₹31,497 · 28.6% off · approved by ' + E(5), '₹24,075.15', 'Advance Received', 1],
  ['HC-2026-0201', 43, 211, 2, 'Manali Select', '01 Dec 2026', '02 Dec 2026', 3, '₹5,800', '', '₹5,800', 'Enquiry', 0],
  ['HC-2026-0195', 44, 212, 3, 'Moustache Camps Jaisalmer', '25 Nov 2026', '26 Nov 2026', 2, '₹4,286', 'eZee ₹5,099 · 15.9% off', '₹2,086', 'Advance Received', 1],
  ['HC-2026-0184', 45, 213, 1, 'Udaipur Verandah', '16 Dec 2026', '19 Dec 2026', 8, '₹81,600', '', '₹81,600', 'Enquiry', 0]];
const bkRows = BK.map(r => `<tr><td class="num"><b>${r[0]}</b></td><td><b>${typeof r[1] === 'number' ? AG(r[1]) : r[1]}</b><small class="hr-s">${typeof r[2] === 'number' ? 'Contact ' + r[2] : r[2]} · ${E(r[3])}</small></td><td class="wrap">${r[4]}</td><td class="num">In ${r[5]}<small class="hr-s">Out ${r[6]}</small></td>${tn(String(r[7]))}<td class="r num">${r[8] === '-' ? dash : r[8]}${r[9] ? `<small class="hr-s b2b-wrap">${r[9]}</small>` : ''}</td>${tn(r[10])}<td>${sel('Status', ['Enquiry', 'Advance Received', 'Confirmed', 'Completed', 'Cancelled', 'Refunding'].map(o => o), 'crm-nolab b2b-st').replace(`<option>${r[11]}</option>`, `<option selected>${r[11]}</option>`)}<small class="hr-s bad">${r[12] ? 'Push to eZee' : 'Needs room and rate'}</small></td><td class="b2b-act">${btn('Open to push', 'Opens the booking to push.', '')}<button class="btn-ghost sm b2b-icb" type="button" aria-label="Edit ${r[0]}" data-say="Opens the booking to edit.">${I('pen')}</button>${btn('PDF', 'Downloads the agent voucher.', 'down')}<button class="btn-ghost sm b2b-icb" type="button" aria-label="More for ${r[0]}" data-say="More: duplicate, cancel or view history.">⋮</button></td></tr>`);
const bkBody = `      <div class="crm-tabs" data-cps>
      <div class="crm-tbar">${seg('Pushed', [['Not pushed to eZee <small>96</small>', 'n'], ['Pushed to eZee <small>90</small>', 'p']])}${sel('Status', ['All statuses', 'Enquiry', 'Advance Received', 'Confirmed', 'Completed', 'Cancelled', 'Refunding'], 'crm-nolab')}${sel('Amount', ['Any booking amount', 'Under ₹10,000', '₹10,000 to ₹50,000', 'Over ₹50,000'], 'crm-nolab')}${sel('Pending', ['Any pending', 'Fully paid', 'Pending amount'], 'crm-nolab')}<span class="crm-sp"></span><span class="muted">96 bookings · ₹23,84,063.75</span></div>
        <div data-cpp="n"><section class="card panel">${tbl('b2b-bk', ['Booking', 'Company / contact', 'Property', 'Dates', '>Pax', '>Value', '>Pending', 'Status', 'Actions'], bkRows, '', [10, 14, 11, 11, 4, 10, 8, 15, 17])}</section>${flag('Shortened: 96 bookings not pushed on live (10 per page, 10 pages); the first 10 are shown. Agency, contact and executive names are made up.')}</div>
        <div data-cpp="p" hidden><div class="mt-empty">90 bookings already pushed to eZee, laid out the same way.</div></div>
      </div>
`;

/* ================= Manage agents ================= */
// [uin, agency, segs, rev, bkg, type, contact, city, owner, created, first, last, status, tier, perf]
const AGT = [['AGT-2612-022', 1, 'Leisure Agent, Corporate, MICE, Student', '₹0.0L', 0, 'Leisure Agent', 207, 'Sahibabad', 1, '04 Dec 26', '', '', 'New', 'TA New', ''],
  ['AGT-2612-021', 46, 'Leisure Agent, Corporate, MICE, Student, Wedding', '₹0.0L', 0, 'Leisure Agent', 214, 'Mumbai', 1, '04 Dec 26', '', '', 'New', 'TA New', ''],
  ['AGT-2612-020', 47, 'Leisure Agent, Corporate', '₹0.0L', 0, 'Leisure Agent', 215, 'Kolkata', 3, '04 Dec 26', '', '', 'New', 'TA New', ''],
  ['MH-OTH-0669', 11, '', '₹1.0L', 1, '', 216, 'Rajkot', 2, '03 Dec 26', '04 Dec 26', '04 Dec 26', 'Active', 'Missing', 'Bronze'],
  ['AGT-2612-018', 48, 'Leisure Agent, TMC', '₹0.0L', 0, 'Leisure Agent', 217, 'Surat', 2, '03 Dec 26', '', '', 'New', 'TA New', ''],
  ['AGT-2612-017', 49, 'Leisure Agent, TMC', '₹0.0L', 0, 'Leisure Agent', 217, 'Rajasthan', 2, '03 Dec 26', '', '', 'New', 'TA New', ''],
  ['MH-OTH-0666', 50, '', '₹0.0L', 0, '', 218, 'Surat', 2, '03 Dec 26', '', '', 'New', 'Missing', ''],
  ['AGT-2612-015', 51, 'Leisure Agent, Corporate, MICE, Student', '₹0.2L', 1, 'Leisure Agent', 219, 'Ahmedabad', 1, '03 Dec 26', '03 Dec 26', '03 Dec 26', 'Active', 'TA New', 'Bronze'],
  ['AGT-2612-014', 52, 'Leisure Agent, Corporate, Student, MICE', '₹0.2L', 1, 'Leisure Agent', 220, 'Udaipur', 1, '03 Dec 26', '03 Dec 26', '03 Dec 26', 'Active', 'TA New', 'Bronze'],
  ['AGT-2612-013', 53, 'Leisure Agent', '₹0.1L', 1, 'Leisure Agent', 221, 'Delhi', 2, '03 Dec 26', '03 Dec 26', '03 Dec 26', 'Active', 'TA New', 'Bronze']];
const agRows = AGT.map((r, i) => `<tr><td class="num">${r[0]}</td><td><b>${AG(r[1])}</b><small class="hr-s b2b-wrap">${r[2] || '-'} · ${r[3]} · ${r[4]} bkg</small>${r[5] ? `<small class="hr-s">${r[5]}</small>` : ''}</td><td>Contact ${r[6]}<small class="hr-s num">90000 ${String(20100 + i)}</small></td>${td(r[7], 'wrap')}<td>${E(r[8])}</td>${td(r[9], 'num')}${td(r[10], 'num')}${td(r[11], 'num')}<td>${chip(r[12], r[12] === 'Active' ? 'good' : 'blue')}</td><td>${chip(r[13], r[13] === 'Missing' ? 'act' : 'na')}</td>${td(r[14] ? chip(r[14], 'watch') : '-')}<td class="r b2b-ia"><button class="btn-ghost sm b2b-icb" type="button" aria-label="Call ${AG(r[1])}" data-say="Dials the agent POC from your phone line.">${I('phone')}</button><button class="btn-ghost sm b2b-icb" type="button" aria-label="Edit ${AG(r[1])}" data-say="Opens the agent to edit details or, for heads, change the owner.">${I('pen')}</button></td></tr>`);
const agBody = `      <section class="card panel b2b-af"><div class="crm-tbar">${sel('Cities / regions operating in', ['All', 'Rajasthan', 'Uttarakhand', 'Delhi', 'Gujarat', 'Maharashtra'])}${sel('Status', ['All', 'New', 'Active', 'Dormant', 'Lost'])}${sel('Guest type', ['All', 'Leisure Agent', 'Corporate', 'MICE', 'Student', 'Wedding', 'TMC'])}${sel('Revenue', ['Any', 'Under ₹1L', '₹1L to ₹5L', 'Over ₹5L'])}${inp('Created from', '', '', 'date')}${inp('Created to', '', '', 'date')}</div></section>
      <section class="card panel"><div class="crm-tbar"><span class="muted">239 of 239</span><span class="crm-sp"></span>${btn('CSV', 'Downloads the agent list as CSV.', 'down')}${btn('PDF', 'Downloads the agent list as PDF.', 'down')}</div>${tbl('b2b-ag', ['UIN', 'Agency', 'POC', 'City', 'Owner', 'Created', 'First bkg', 'Last bkg', 'Status', 'Tier', 'Perf.', ''], agRows, '', [9, 17, 11, 8, 9, 7, 7, 7, 6, 7, 5, 7])}</section>
${flag('Shortened: 239 agents on live (24 pages); the first 10 are shown. Agency, contact and owner names, phone numbers and emails are made up.')}`;

/* ================= Check-in alerts ================= */
const pciBody = `${panel('b2b-pp-h', 'Arrivals digest preview', 'msg', `<label class="fld crm-nolab b2b-pd"><span>Check-in date</span><input type="date" value="2026-12-05"></label><ul class="b2b-need">${[['Moustache Luxuria Jim Corbett', 1], ['Moustache Camps Jaisalmer', 1], ['Udaipur Verandah', 2]].map(r => `<li><span><b>${r[0]}</b> <span class="muted">${r[1]} booking(s)</span></span>${chip('No WhatsApp number configured', 'act')}</li>`).join('')}</ul><p class="mt-note">The daily job sends tomorrow’s digests automatically each evening. Send now is a manual override.</p>`, btn('Send now', 'Sends tomorrow’s digests now to every property with a number.', 'msg', true))}${panel('b2b-pl-h', 'Notification log', 'clock', tbl('b2b-nl', ['Check-in', 'Property', '>Bookings', 'Number', 'Status', 'When', 'By'],
  [['05 Dec 2026', 'Udaipur Verandah', 2, '04 Dec 2026, 04:30 am'], ['05 Dec 2026', 'Moustache Camps Jaisalmer', 1, '04 Dec 2026, 04:30 am'], ['05 Dec 2026', 'Moustache Luxuria Jim Corbett', 1, '04 Dec 2026, 04:30 am'], ['03 Dec 2026', 'Moustache Camps Jaisalmer', 1, '02 Dec 2026, 04:30 am']]
    .map(r => `<tr><td class="num">${r[0]}</td><td>${r[1]}</td>${tn(String(r[2]))}${td('-')}<td>${chip('skipped', 'watch')}<small class="hr-s">No WhatsApp number configured</small></td><td class="num">${r[3]}</td><td>auto</td></tr>`), '', [12, 24, 10, 10, 20, 16, 8]))}${flag('Shortened: 31 log rows on live; 4 are shown.')}`;

/* ================= Guest receipts ================= */

/* Guest receipts summary (live, December 2026): day rows open to the receipts of that day */
const RCD = [['04 Dec 2026 · Fri', 5, '₹39,788.42', 4, '₹36,528.64', 1, '₹3,259.78', 92, [['2:00 pm', 'UTR-2612-0405', '₹3,259.78', '', '', ''], ['11:34 am', 'UTR-2612-0404', '₹4,028.64', '₹4,028.64', '#9066 · Shoja Hostel', 6], ['10:37 am', 'UTR-2612-0403', '₹7,000.00', '₹7,000.00', '#255 · Sisodia Bagh', 2], ['10:03 am', 'UTR-2612-0402', '₹22,000.00', '₹22,000.00', '#2847 · Varanasi Luxuria', 3], ['7:37 am', 'UTR-2612-0401', '₹3,500.00', '₹3,500.00', '#12723 · Manali Hostel', 2]]],
  ['03 Dec 2026 · Thu', 16, '₹1,22,680.11', 16, '₹1,22,680.11', 0, '₹0.00', 100], ['02 Dec 2026 · Wed', 10, '₹99,699.81', 10, '₹99,699.81', 0, '₹0.00', 100], ['01 Dec 2026 · Tue', 14, '₹1,46,389.11', 12, '₹1,20,889.11', 2, '₹25,500.00', 83]];
const rcPct = v => `<span class="b2b-rcp">${bar(v, 'good')}<b class="num">${v}%</b></span>`;
const rcRows = RCD.map((d, i) => `<tr class="b2b-rcd"><td colspan="3"><button class="b2b-rcx" type="button" aria-expanded="${i ? 'false' : 'true'}" data-rcd="${i}">${I('chevd')}<b>${d[0]}</b></button></td>${tn(String(d[1]))}${tn(d[2])}${tn(String(d[3]))}${tn(d[4], 'good')}${tn(String(d[5]))}${tn(d[6], d[5] ? 'bad' : '')}<td colspan="3" class="r">${rcPct(d[7])}</td></tr>` + (d[8] || []).map(r => `<tr data-rcr="${i}"${i ? ' hidden' : ''}><td class="num">${r[0]}</td><td>Paytm · UPI</td><td class="num b2b-utr">${r[1]}</td>${td('-', 'r')}${tn(r[2])}${td('-', 'r')}${tn(r[3] || '-', 'good')}${td('-', 'r')}${tn(r[3] ? '-' : r[2], r[3] ? '' : 'bad')}<td>${r[3] ? chip('Allocated', 'good') : chip('Not allocated', 'na')}</td><td class="wrap">${r[4] || dash}</td><td>${r[5] ? E(r[5]) : dash}</td></tr>`).join('')).join('');
const rcTable = `<div class="tbl-wrap"><table class="compact crm-t crm-fix b2b-rct">${cg([7, 9, 15, 4, 9, 4, 9, 4, 8, 10, 12, 9])}<thead><tr class="b2b-rcg"><th colspan="3">Date / receipt</th><th colspan="2" class="r">Total receipts</th><th colspan="2" class="r">Allocated</th><th colspan="2" class="r">Pending</th><th colspan="3">Allocation</th></tr><tr><th>Time</th><th>Source / sender</th><th>Reference / UTR</th><th class="r">No.</th><th class="r">Amount</th><th class="r">No.</th><th class="r">Amount</th><th class="r">No.</th><th class="r">Amount</th><th>% / status</th><th>Booking</th><th>Allocated by</th></tr></thead><tbody>${rcRows}</tbody><tfoot><tr><td colspan="3"><b>Total · Dec 2026</b></td>${tn('45')}${tn('₹4,08,557.45')}${tn('42')}${tn('₹3,79,797.67', 'good')}${tn('3')}${tn('₹28,759.78', 'bad')}<td colspan="3" class="r">${rcPct(93)}</td></tr></tfoot></table></div>`;
const rcBody = `      <div class="crm-tabs" data-cps>
      <div class="crm-tbar">${seg('Receipts', [['Summary', 's'], ['All · 967', 'a'], ['To allocate · 6', 't'], ['Allocated · 961', 'd'], ['Unpaid bookings · 25', 'u']])}<span class="crm-sp"></span>${chip('Awaiting Finance Approval 0', 'na')}</div>
        <div data-cpp="s"><div class="crm-tbar b2b-rck">${kp('b2b-k3r', [['Total receipts', '₹4,08,557.45', '45 receipts'], ['Allocated', '₹3,79,797.67', '42 receipts', 'good'], ['Pending', '₹28,759.78', '3 receipts', 'bad']])}${kp('b2b-k2r', [['Paytm', '₹3,04,557.45', '41 receipts'], ['Bank', '₹1,04,000.00', '4 receipts']])}<span class="crm-sp"></span>${seg('Month', [['Dec 2026'], ['Nov 2026'], ['Oct 2026']], '', 'Only December 2026 was read from live.')}${btn('Expand all', 'Opens every day to its receipts.', 'expand')}</div><section class="card panel">${rcTable}</section>${flag('Read from live for December 2026. Reference numbers are replaced with made-up ones and the people who allocated are shown as executives.')}</div>
        <div data-cpp="a" hidden><div class="mt-empty">967 receipts on live, listed one per row. Not captured; the Summary tab shows December 2026 day by day.</div></div>
        <div data-cpp="t" hidden><div class="mt-empty">6 receipts waiting to be allocated on live. Not captured; the pending ones for December are in the Summary tab.</div></div>
        <div data-cpp="d" hidden><div class="mt-empty">961 allocated receipts on live. Not captured; December’s are in the Summary tab.</div></div>
        <div data-cpp="u" hidden><div class="mt-empty">25 confirmed bookings with nothing paid. The full list is in B2C CRM, Bookings, Guest Receipts, Unpaid bookings, with the segment set to B2B.</div></div>
      </div>
`;

/* ================= GCM & P&L ================= */
const MON = ['Apr 26', 'May 26', 'Jun 26', 'Jul 26'];
const ci = (v = '') => `<input class="b2b-ci num" type="text" inputmode="decimal" value="${v}" aria-label="Amount">`;
const pnlRows = MON.map((m, i) => { const rv = '₹0.00L'; return `<tr><td>${m}</td>${tn(rv)}<td>${ci()}</td><td>${ci()}</td><td>${ci()}</td><td>${ci()}</td>${tn(rv)}${tn(rv)}${tn(rv === '₹0.00L' ? '-' : '100%')}<td class="r">${btn('Save', `Saves the costs for ${m}.`)}</td></tr>`; });
const mon = (l, v) => `<label class="fld"><span>${l}</span><span class="b2b-dtw"><input type="month" value="${v}">${I('cal')}</span></label>`;
const pnlBody = `      <div class="crm-tbar">${mon('From month', '2026-04')}${mon('To month', '2027-01')}${btn('Apply', 'Reloads the months in range.', '', true)}<span class="crm-sp"></span>${btn('Excel', 'Downloads the P&amp;L as Excel.', 'down')}</div>
${panel('b2b-pn-h', 'Monthly contribution margin', 'wallet', tbl('', ['Month', '>Revenue', '>Commissions', '>FAM', '>F&amp;B cost', '>Discounts', '>Net Rev', '>GCM', '>GCM %', ''], pnlRows, '', [8, 10, 11, 11, 11, 11, 10, 10, 8, 10]) + note('Shortened: 10 months on live; the first 4 were captured and are shown. Revenue = Confirmed/Completed bookings by booking date (auto). Edit a month’s costs, then Save. Totals and the Revenue tracker GCM column update on refresh.'))}${kp('b2b-k4', [['Operating GCM', '₹22.10L'], ['Franchise alloc @ 2.5%', '₹0.00L'], ['Total B2B contribution', '₹22.10L'], ['GCM % (net rev)', '100%']])}      <section class="card panel"><div class="mod-h"><div><h3>${I('wallet', '')}Annual rollup · FY 2026-27</h3></div></div><div class="crm-tbar">${inp('Total franchise fees this FY (₹)', '', '0')}${btn('Save franchise fees', 'Saves the FY franchise fees.', '', true)}</div><p class="mt-note">2.5% of this is credited to B2B in the rollup above (after refresh).</p></section>
`;

/* ================= Broadcasts ================= */
const bcBody = `      <div class="b2b-g21">
      <section class="card panel"><div class="mod-h"><div><h3>${I('msg', '')}Compose</h3></div>${seg('Channel', [['WhatsApp'], ['Email']], '', 'Switches the channel. Email adds a subject line.')}</div>
        <p class="mt-note">Sends via CampaignHQ as free text, so it only reaches agents who messaged us in the last 24 hours.</p>
        ${inp('Subject (email only)', '', 'Subject')}<label class="fld"><span>Message</span><textarea rows="5" placeholder="Write the message"></textarea></label>
        <div class="crm-tbar">${btn('Send now (0)', 'Pick an audience first: nobody is selected.', 'msg', true)}${btn('Schedule', 'Pick a date and time to send.', 'clock')}</div></section>
      <section class="card panel"><div class="mod-h"><div><h3>${I('users', '')}Audience</h3></div><div class="hlp-ctl">${btn('Select 0', 'Selects every reachable agent in the filter.')}${btn('Reset', 'Clears the filters.')}</div></div>
        <p class="b2b-cap">Performance</p><div class="b2b-chips">${['Bronze', 'Silver', 'Gold', 'Platinum'].map(t => `<label class="pp-chk"><input type="checkbox"><span>${t}</span></label>`).join('')}</div>
        <p class="b2b-cap">Status</p><div class="b2b-chips">${['New', 'Active', 'Dormant', 'Lost'].map(t => `<label class="pp-chk"><input type="checkbox"><span>${t}</span></label>`).join('')}</div>
        <div class="crm-tbar"><span class="muted">0 reachable · 0 selected</span><span class="crm-sp"></span>${btn('Clear selection', 'Clears the selected agents.')}</div><div class="mt-empty">No agents with a phone match.</div></section>
      </div>
${panel('b2b-bh-h', 'History &amp; results', 'clock', '<div class="mt-empty">No broadcasts yet.</div>' + note('Delivered, Read and Replied are not synced for WhatsApp yet. Bookings = recipients who booked within 30 days of send.'))}`;

/* ================= Marketing collateral ================= */
const colBody = `      <div class="crm-tbar">${sel('Type', ['All types', 'Partner kit', 'Rate card', 'Photos', 'Video', 'Deck'], 'crm-nolab')}${sel('Status', ['All statuses', 'Draft', 'Live', 'Retired'], 'crm-nolab')}<span class="crm-sp"></span>${btn('Excel', 'Downloads the tracker as Excel.', 'down')}${btn('New asset', 'Adds an asset: title, type, version, channel, status and link.', 'plus', true)}</div>
      <section class="card panel">${tbl('', ['Asset', 'Type', 'Version', 'Sent to', 'Channel', 'Status', 'Link', ''], [`<tr><td colspan="8"><div class="mt-empty">No collateral yet.</div></td></tr>`])}</section>
`;

/* ================= Revenue ================= */
const REX = [[2, 291, 59, '20%', '₹16.8L', '₹17.2L', '−₹33,399', '₹54,900', 642], [1, 430, 59, '14%', '₹16.8L', '₹16.2L', '+₹56,169', '₹50,000', 183], [3, 398, 61, '15%', '₹15.5L', '₹14.3L', '+₹1.3L', '₹1.8L', 229], [5, 13, 8, '62%', '₹1.3L', '₹2.8L', '−₹1.5L', '₹1.2L', 10]];
const revBody = `      <div class="crm-tbar">${seg('Range', [['All time'], ['Last 30 days'], ['Last 90 days'], ['Last 12 months']], '', 'Recounts revenue for that range.')}<span class="crm-sp"></span><a class="btn-ghost sm" href="#b2b-trk">Full tracker · Excel export ${I('arrow')}</a></div>
      <p class="mt-note">Dated by won date, falling back to created date. Records with no date are excluded from a dated view.</p>
${kp('b2b-k4', [['Revenue from won leads', '₹51.0L', '190 won of 1182 leads · 16% conversion'], ['Booked value (booking records)', '₹50.9L', '191 bookings'], ['Variance', '+₹4,046', 'won-lead value minus booked value'], ['Advance received', '₹4.0L', '1,073 room nights won']])}${flag(`The two figures disagree by ₹4,046. Revenue quoted on a won lead and the value on its booking record are entered separately, so a gap means one of them was never updated, largest on ${E(5)} (₹1.5L). Neither number is corrected here; both are shown as recorded.`)}${panel('b2b-rx-h', 'By executive', 'people3', tbl('', ['Executive', '>Leads', '>Won', '>Conv.', '>Revenue (won leads)', '>Booked value', '>Variance', '>Advance', '>Room nights'],
  REX.map(r => `<tr><td><span class="nm">${E(r[0])}</span></td>${tn(String(r[1]))}${tn(String(r[2]))}${tn(r[3])}${tn(r[4])}${tn(r[5])}${tn(`<span class="${r[6].startsWith('−') ? 'bad' : 'ok'}">${r[6]}</span>`)}${tn(r[7])}${tn(String(r[8]))}</tr>`), '', [18, 8, 7, 8, 13, 12, 11, 11, 12]) + note('Shortened: 8 executives on live; the 4 with revenue are shown.'))}`;

/* ================= Revenue tracker ================= */
const TRM = [['Apr 26', '₹100.00L'], ['May 26', '₹100.00L'], ['Jun 26', '₹100.00L'], ['Jul 26', '₹85.00L']];
const trkBody = `      <div class="crm-tbar">${inp('From month', '2026-04', '', 'month')}${inp('To month', '2026-12', '', 'month')}${btn('Apply', 'Reloads the months in range.', '', true)}<span class="crm-sp"></span><span class="muted">GCM: ✓ = actual (GCM &amp; P&amp;L); else est. revenue × 0%</span>${btn('Excel', 'Downloads the tracker as Excel.', 'down')}</div>
${kp('b2b-k6', [['Total revenue', '₹22.10L', 'Apr 26 to Dec 26'], ['Total target', '₹900.00L', 'Apr 26 to Dec 26'], ['Achievement', '2.5%', 'vs target', 'bad'], ['Total bookings', '78', 'Apr 26 to Dec 26'], ['Total room nights', '334', 'Apr 26 to Dec 26'], ['Avg. ADR', '₹6,600', 'Apr 26 to Dec 26']])}${panel('b2b-tm2-h', 'Monthly performance', 'chart', tbl('', ['Month', '>Revenue', '>Target', '>Ach. %', '>Bookings', '>Room nights', '>ADR', '>F&amp;B rev', '>F&amp;B %', '>GCM (est.)', 'Trend'],
  TRM.map(r => `<tr><td>${r[0]}</td>${tn(r[2] || '₹0.00L')}${tn(r[1])}${tn(`<span class="bad">${r[3] || '0%'}</span>`)}${tn(String(r[4] || 0))}${tn(String(r[5] || 0))}${tn('-')}${tn('-')}${tn('-')}${tn('-')}<td>${bar(r[3] ? parseFloat(r[3]) : 0, 'b2b-mini')}</td></tr>`), '', [8, 10, 10, 8, 9, 10, 8, 9, 8, 10, 10]) + note('Shortened: 10 rows on live (Apr 26 to Dec 26 and a total); the first 4 were captured and are shown.'), `<span class="b2b-lg"><i class="good"></i>Target met / exceeded <i class="watch"></i>On track <i class="act"></i>Below target</span>`)}      <div class="b2b-g11">
${panel('b2b-bs-h', 'Brand split (revenue)', 'grid', tbl('', ['Month', '>Hostel', '>Luxuria', '>Select'], TRM.map(r => `<tr><td>${r[0]}</td>${tn('-')}${tn('-')}${tn('-')}</tr>`), '', [25, 25, 25, 25]) + note('Shortened: 9 rows on live; the first 4 are shown.'))}${panel('b2b-ea-h', 'Executive achievement % (revenue / target)', 'people3', tbl('', ['Executive', '>Oct 26', '>Nov 26', '>Dec 26', '>Total'], [[1, '0.3%', '14.1%', '31.6%', '6%'], [2, '0%', '26.3%', '19.5%', '6.1%'], [3, '0%', '39.5%', '5.5%', '6%'], [4, '0%', '4.4%', '0%', '0.5%']].map(r => `<tr><td>${E(r[0])}</td>${tn(r[1])}${tn(r[2])}${tn(r[3])}${tn(`<b>${r[4]}</b>`)}</tr>`), '', [32, 17, 17, 17, 17]) + note('Apr to Sep 26 are 0% for every executive and are left out.'))}      </div>
      <div class="b2b-g11">
${panel('b2b-iq-h', 'Incentive, quarterly (≥100% of quarter target)', 'crown', '<div class="mt-empty">No quarterly target hit in this range yet.</div>')}${panel('b2b-im-h', 'Incentive, monthly (≥100% of month target)', 'crown', '<div class="mt-empty">No monthly target hit in this range yet.</div>')}      </div>
${note('Confirmed/Completed bookings only, by booking date. GCM is an estimate (revenue × margin %); it becomes actual once GCM &amp; P&amp;L is filled in.')}`;

/* ================= Portfolio (cards copied at load from the B2C Portfolio, same catalogue) ================= */
const portBody = `      <div id="b2b-pf-host" class="b2b-pf-host" data-src="view-crm-port"><div class="mt-empty">Loading the property catalogue.</div></div>
`;

/* ================= Running Numbers ================= */
const RNQ = [['IHPL', [['33,30,908', '76,53,029', '81,90,991*', '107%'], ['13,40,921', '47,88,129', '42,09,553*', '88%'], ['48,70,985', '1,18,72,535', '66,40,906*', '56%'], ['51,36,939', '1,04,30,466', '33,55,824*', '32%'], ['1,46,79,753', '3,47,44,159', '2,23,97,274*', '64%']]],
  ['Franchise', [['6,84,103', '49,93,471', '31,83,964', '64%'], ['2,58,670', '15,06,299', '7,81,092', '52%'], ['7,04,534', '38,67,238', '15,26,648', '39%'], ['10,41,866', '35,58,801', '3,04,783', '9%'], ['26,89,174', '1,39,25,808', '57,96,486', '42%']]],
  ['Total', [['40,15,011', '1,26,46,499', '1,13,74,954*', '90%'], ['15,99,591', '62,94,428', '49,90,645*', '79%'], ['55,75,519', '1,57,39,773', '81,67,554*', '52%'], ['61,78,805', '1,39,89,267', '36,60,607*', '26%'], ['1,73,68,927', '4,86,69,967', '2,81,93,760*', '58%']]]];
const PER = [['q1', 'Q1 (Apr to Jun 2026)', [0, 1, 2]], ['q2', 'Q2 (Jul to Sep 2026)', [3, 4, 5]], ['q3', 'Q3 (Oct to Dec 2026)', [6, 7, 8]], ['q4', 'Q4 (Jan to Mar 2027)', [9, 10, 11]], ['fy', 'Whole FY', [12]]];
const MN = ['Apr 2026', 'May 2026', 'Jun 2026', 'Jul 2026', 'Aug 2026', 'Sep 2026', 'Oct 2026', 'Nov 2026', 'Dec 2026', 'Jan 2027', 'Feb 2027', 'Mar 2027', 'Total'];
const RNL = [['Luxuria Jim Corbett', 'Luxuria', '0,0,0,—;0,0,0,—;0,0,0,—;0,0,0,—;0,0,0,—;0,0,0,—;0,0,0,—;0,0,0,—;0,0,22380,—;0,0,0,—;0,0,0,—;0,0,0,—;0,0,22380,—'],
  ['Rishikesh Luxuria', 'Luxuria', '211827,191476,389047,203%;203134,218489,374950,172%;237824,195054,117238,60%;114315,0,0,—;115221,0,0,—;83080,0,0,—;94473,0,0,—;77635,0,0,—;91978,0,0,—;95466,0,0,—;91592,0,0,—;166818,0,0,—;1583362,605019,881235,146%'],
  ['Bhimtal Select', 'Select', '55501,70557,27429,39%;62063,87324,170145,195%;68346,91482,72480,79%;26482,38275,19619,51%;21188,38275,9143,24%;15813,37040,4190,11%;21967,33826,12190,36%;25936,40893,12000,29%;34926,48436,0,0%;37280,45992,0,0%;27010,41541,16762,40%;43035,54733,80476,147%;439548,628373,424435,68%'],
  ['Mukteshwar Select', 'Select', '1979,133538,40286,30%;7260,170598,259098,152%;148828,188673,256002,136%;2955,57711,117333,203%;2983,57711,0,0%;1567,55849,44333,79%;32433,99554,91489,92%;44750,105101,0,0%;55612,147846,5714,4%;30088,90688,0,0%;15022,81912,0,0%;30041,137989,0,0%;373518,1327171,814255,61%']];
const inr = v => Number(v).toLocaleString('en-IN');
const pc = p => p === '—' ? dash : `<span class="${parseInt(p) >= 100 ? 'ok' : parseInt(p) >= 70 ? '' : 'bad'}">${p}</span>`;
const rnPanels = PER.map(([k, lab, ms]) => `        <div data-cpp="${k}"${k === 'q3' ? '' : ' hidden'}>${panel('b2b-rq-' + k, `FY 2026-27 · ${lab}`, 'cal', `<div class="tbl-wrap"><table class="compact crm-t crm-fix">${cg([28, 18, 18, 18, 18])}<thead><tr><th rowspan="2">FY 2026-27</th><th class="c" colspan="4">${lab}</th></tr><tr><th class="r">Last year</th><th class="r">Budget</th><th class="r">Actual</th><th class="r">%</th></tr></thead><tbody>${RNQ.map(r => { const q = r[1][PER.findIndex(p => p[0] === k)]; return `<tr${r[0] === 'Total' ? ' class="crm-tot"' : ''}><td>${r[0]}</td>${tn(q[0])}${tn(q[1])}${tn(q[2])}${tn(pc(q[3]))}</tr>`; }).join('')}</tbody></table></div>`)}${panel('b2b-rl-' + k, `By location · ${ms.map(i => MN[i]).join(', ')}`, 'building', `<div class="tbl-wrap"><table class="compact crm-t crm-fix">${cg([17, 7, ...ms.flatMap(() => [7.5, 7.5, 7.5, 6].map(x => x * 3 / ms.length))])}<thead><tr><th rowspan="2">Location</th><th rowspan="2">Segment</th>${ms.map(i => `<th class="c" colspan="4">${MN[i]}</th>`).join('')}</tr><tr>${ms.map(() => '<th class="r">Last year</th><th class="r">Budget</th><th class="r">Actual</th><th class="r">%</th>').join('')}</tr></thead><tbody>${RNL.map(r => { const g = r[2].split(';').map(x => x.split(',')); return `<tr><td class="wrap">${r[0]}</td><td>${r[1]}</td>${ms.map(i => g[i].slice(0, 3).map(v => tn(inr(v), v === '0' ? 'muted' : '')).join('') + tn(pc(g[i][3]))).join('')}</tr>`; }).join('')}</tbody></table></div>` + note('Shortened: 71 location rows on live; 4 are shown.'))}</div>`).join('\n');
const runBody = `      <div class="crm-tbar">${sel('Actual', ['Room + extras', 'Room only'], 'crm-nolab')}${sel('Financial year', ['FY 2026-27', 'FY 2025-26'], 'crm-nolab')}<span class="crm-sp"></span><span class="muted">Updated 04 Dec 2026, 09:00 am · next 03:00 pm</span></div>
      <p class="mt-note tk-flag crm-warn">${I('info')}eZee sources that count for no team: TravClan ₹31,812 ${btn('Fix', 'Assign TravClan to a team so its revenue counts.')}</p>
      <div class="crm-tabs" data-cps>
        ${seg('Period', PER.map(p => [p[1], p[0]]), 'data-cp', '', 2)}
${rnPanels}
      </div>
`;

/* ================= Team scorecard ================= */
const scK = [['Total revenue', '₹9.3L', 'vs Nov 2026 · ↓27.5%'], ['Confirmed bookings', '17', 'vs Nov 2026 · ↓71.7%'], ['Pipeline revenue', '₹28.1L', 'vs Nov 2026 · ↑0%'], ['Failed bookings', '13', 'vs Nov 2026 · ↓97%'], ['Active agents', '19', 'vs Nov 2026 · ↓74.7%'], ['New agents', '22', 'vs Nov 2026 · ↓81.8%']];
const SCLT = [['Kings Abode Ranakpur', '₹4.7L', '51%', 20, '₹23,410'], ['Jawai Luxuria', '₹1.3L', '14%', 7, '₹17,894'], ['Moustache Camps Jaisalmer', '₹0.8L', '8%', 18, '₹4,365'], ['Nainital Select', '₹0.5L', '6%', 9, '₹5,968']];
const SCL = [['Kings Abode Ranakpur', '₹4.7L', '51%', 20, '₹23,410'], ['Jawai Luxuria', '₹1.3L', '14%', 7, '₹17,894'], ['Moustache Camps Jaisalmer', '₹0.8L', '8%', 18, '₹4,365'], ['Nainital Select', '₹0.5L', '6%', 9, '₹5,968'], ['Goa Luxuria', '₹0.5L', '5%', 13, '₹4,029']];
const MODS = [['Agents', 'Corporate travel partners management.', 'Active', 'b2b-agents'], ['Leads', 'Sales enquiries and pipeline.', 'Active', 'b2b-leads'], ['Follow-ups', 'Tasks and reminders.', 'Updated', 'b2b-fu'], ['Bookings', 'FIT &amp; group reservations.', 'Live', 'b2b-book'], ['Credit Notes', 'Agent credit notes and adjustments.', 'Pending', ''], ['MICE &amp; Wedding', 'Corporate events and weddings.', 'Active', ''], ['Travel Fairs', 'Events and exhibitions.', 'Upcoming', ''], ['Revenue', 'Business performance and targets.', 'Updated', 'b2b-rev'], ['Feedback', 'Customer feedback and experience.', 'Monitoring', ''], ['Issues', 'Support and escalations.', 'Attention', ''], ['Analytics', 'Reports and business insights.', 'Healthy', 'b2b-lr']];
const ACT = [['New lead assigned', 'Enquiry', '4m ago'], [`New lead: ${AG(1)}`, '₹4,000 potential', '51m ago'], [`Agent onboarded: ${AG(1)}`, 'New travel partner', '53m ago'], [`New lead: ${AG(54)}`, '₹34,000 potential', '2h ago'], [`Agent onboarded: ${AG(46)}`, 'New travel partner', '2h ago'], [`New lead: ${AG(47)}`, '₹62,800 potential', '2h ago']];

/* Scorecard charts, drawn the way live draws them. Sparklines and the new/returning line chart trace the shape of the live charts (their points are not shown as numbers on live). */
const spark = (d, cls = '') => `<svg class="b2b-spk${cls ? ' ' + cls : ''}" viewBox="0 0 100 30" preserveAspectRatio="none" aria-hidden="true"><path d="${d}"/></svg>`;
const SPK = ['M0 29 L6 29 L8 4 L10 22 L14 29 L100 29', 'M0 28 L4 28 L6 4 L10 26 L16 29 L100 29', 'M0 29 L2 25 L4 6 L8 24 L12 29 L100 29', 'M0 4 L8 28 L14 29 L100 29', 'M0 26 L4 26 L6 6 L10 26 L16 29 L100 29', 'M0 28 L2 18 L4 26 L6 6 L10 26 L16 29 L100 29'];
const scKs = [['Total revenue', '₹9.3L', '↓27.5%', 'shield'], ['Confirmed bookings', '17', '↓71.7%', 'check'], ['Pipeline revenue', '₹28.1L', '↑0%', 'card'], ['Failed bookings', '13', '↓97%', 'x'], ['Active agents', '19', '↓74.7%', 'user'], ['New agents', '22', '↓81.8%', 'users']];
const scKpis = `      <div class="b2b-sk">${scKs.map((k, i) => `<section class="card b2b-skc"><div class="b2b-skt">${I(k[3])}<em class="${k[2].startsWith('↑') ? 'good' : 'bad'}">${k[2]}</em></div><small>${k[0]}</small><b class="num">${k[1]}</b><div class="b2b-skf"><small>vs Nov 2026</small>${spark(SPK[i], i === 1 ? 'g' : '')}</div></section>`).join('')}</div>
`;
const donut = (segs, big, sub, size = 120) => { let o = 0; const C = 2 * Math.PI * 40; return `<div class="b2b-dn" style="width:${size}px;height:${size}px"><svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="40" class="k"/>${segs.map(g => { const l = g[0] / 100 * C, c = `<circle cx="50" cy="50" r="40" class="${g[1]}" stroke-dasharray="${l.toFixed(2)} ${(C - l).toFixed(2)}" stroke-dashoffset="${(-o).toFixed(2)}"/>`; o += l; return c; }).join('')}</svg><span><b class="num">${big}</b><small>${sub}</small></span></div>`; };
const legend = rows => `<ul class="b2b-lg">${rows.map(r => `<li><i class="b2b-dot ${r[0]}"></i><span>${r[1]}</span><b class="num">${r[2]}</b></li>`).join('')}</ul>`;
const BRS = [[75.4, 'luxuria'], [22.9, 'select'], [1.7, 'hostel']];
const scRev = `<div class="b2b-srv"><div><small class="muted">Total revenue</small><b class="num b2b-big">₹9.3L</b>${spark('M0 2 L2 28 L100 28', 'b2b-srl')}</div><div class="b2b-srs"><small class="muted">Revenue split</small>${donut(BRS, '₹9.3L', 'Total')}</div></div>`;
const scFun = `<div class="b2b-sfn"><div class="b2b-sfb">${[100, 63, 20, 20].map((w, i) => `<i style="width:${w}%"${i === 3 ? ' class="l"' : ''}></i>`).join('')}</div><ul class="b2b-lg">${FUN.map(f => `<li><span>${f[0]}</span><b class="num">${f[1]} <small>${f[2]}%</small></b></li>`).join('')}</ul></div>`;
const scBrand = `<div class="b2b-sbd">${donut(BRS, '75.4%', 'Luxuria')}${legend([['luxuria', 'Luxuria', '₹7.0L · 75.4%'], ['select', 'Select', '₹2.1L · 22.9%'], ['hostel', 'Hostel', '₹0.2L · 1.7%']])}</div>`;
const scNvr = `${NVR.replace('>New agents<', '>New agents<').replace('>Returning<', '>Returning agents<')}<svg class="b2b-nvl" viewBox="0 0 200 70" preserveAspectRatio="none" aria-hidden="true"><path class="r" d="M0 62 L110 62 C130 62 140 6 160 6 C175 6 185 40 200 52"/><path class="n" d="M0 62 L150 62 C170 62 185 40 200 30"/></svg><div class="b2b-nvx"><small>Aug</small><small>Sep</small><small>Oct</small><small>Nov</small><small>Dec</small></div><ul class="b2b-lg b2b-lgi"><li><i class="b2b-dot select"></i><span>New</span></li><li><i class="b2b-dot luxuria"></i><span>Returning revenue</span></li></ul>`;
const gauge = v => { const L = Math.PI * 40; return `<div class="b2b-gg"><svg viewBox="0 0 100 56" aria-hidden="true"><path class="k" d="M10 50 A40 40 0 0 1 90 50"/><path class="v" d="M10 50 A40 40 0 0 1 90 50" stroke-dasharray="${(v / 100 * L).toFixed(2)} ${L.toFixed(2)}"/></svg><span><b class="num">${v}%</b><small>Achieved</small></span></div>`; };
const scFnb = `${gauge(94.1)}<div class="b2b-brand b2b-gk">${[['Plans', '16'], ['Revenue', '₹2.5L']].map(k => `<div class="b2b-bc"><small class="b2b-cap">${k[0]}</small><strong class="num">${k[1]}</strong></div>`).join('')}</div>${btn('View F&amp;B report', 'Opens the F&amp;B report.', '')}`;
const scBs = `<div class="b2b-sbd">${donut([[56.7, 'conf'], [43.3, 'fail']], '30', 'Total')}${legend([['luxuria', 'Confirmed', '17'], ['hostel', 'Failed', '13']])}</div>`;
const scBody = `      <div class="crm-tbar">${seg('Scope', [['Department'], ['Team']], '', 'Switches between the whole department and your team.')}${range}</div>
${scKpis}      <div class="b2b-g21">
${panel('b2b-sr-h', 'Revenue overview', 'chart', scRev)}${panel('b2b-sf-h', 'Pipeline funnel', 'trend', scFun)}      </div>
      <div class="b2b-g21">
${panel('b2b-sl-h', 'Location-wise performance', 'building', tbl('', ['Property', '>Revenue', '>% of total', '>Room nights', '>ADR', '>Ach %'], SCLT.map(r => `<tr><td>${r[0]}</td>${tn(r[1])}<td class="r"><span class="b2b-rcp">${bar(parseFloat(r[2]))}<b class="num">${r[2]}</b></span></td>${tn(String(r[3]))}${tn(r[4])}${tn('-')}</tr>`), '', [32, 13, 13, 14, 15, 13]) + note('Shortened: 13 properties on live; the top 4 are shown.'), '<a class="btn-ghost sm" href="#b2b-run">View full report</a>')}${panel('b2b-st-h', 'Top performing agent', 'crown', `<div class="b2b-top"><span class="b2b-av">A1</span><div><b>${AG(10)}</b><small>Top performer</small></div></div><div class="b2b-brand b2b-k3">${[['Revenue', '₹4.7L'], ['Room nights', '20'], ['Bookings', '1']].map(k => `<div class="b2b-bc"><small class="b2b-cap">${k[0]}</small><strong class="num">${k[1]}</strong></div>`).join('')}</div>`, '<a class="btn-ghost sm" href="#b2b-agents">View all agents</a>')}      </div>
      <div class="b2b-g3">
${panel('b2b-sb-h', 'Brand-wise sales', 'grid', scBrand)}${panel('b2b-sn-h', 'New vs returning agents', 'users', scNvr)}${panel('b2b-sfb-h', 'F&amp;B attach rate', 'cart', scFnb, '<span class="muted">Target 30%</span>')}      </div>
      <div class="b2b-g3">
${panel('b2b-sbs-h', 'Booking status', 'calcheck', scBs)}${panel('b2b-sa-h', 'Recent activity', 'clock', `<ul class="b2b-act-l">${ACT.map(a => `<li><b>${a[0]}</b><small>${a[1]}</small><em>${a[2]}</em></li>`).join('')}</ul>`)}${panel('b2b-sp-h', 'Top properties', 'building', `<ol class="b2b-tp">${SCL.map(r => `<li><b>${r[0]}</b><small class="num">${r[1]} · ${r[3]} RN</small></li>`).join('')}</ol>`)}      </div>
${panel('b2b-ar-h', 'Alerts &amp; reminders', 'bell', `<ul class="b2b-need"><li><span>3 Bookings pending</span>${dash}</li><li><span>0 Payments overdue</span>${dash}</li><li><span>6 New leads assigned</span><a class="btn-ghost sm" href="#b2b-leads">View</a></li></ul>`)}${panel('b2b-mo-h', 'Business modules', 'grid', `<div class="b2b-mods">${MODS.map(m => `<a class="b2b-mod" href="${m[3] ? '#' + m[3] : '#b2b-more'}"><span class="chip ${['Attention', 'Pending'].includes(m[2]) ? 'watch' : 'good'} nodot">${m[2]}</span><b>${m[0]}</b><small>${m[1]}</small><em>Open workspace ${I('arrow')}</em></a>`).join('')}</div>`, '', 'Access every operational workspace from a single place.')}`;

/* ================= Lead reports ================= */
const STALE = [['LD-2026-2203', '30d'], ['LD-2026-2234', '30d'], ['LD-2026-2231', '30d'], ['LD-2026-2237', '29d'], ['LD-2026-2154', '22d'], ['LD-2026-2374', '17d'], ['LD-2026-2340', '17d'], ['LD-2026-2219', '15d']];
const NOFU = [['LD-2026-1899', '40d'], ['LD-2026-1923', '38d'], ['LD-2026-1929', '38d'], ['LD-2026-2073', '37d'], ['LD-2026-2084', '36d'], ['LD-2026-2124', '34d'], ['LD-2026-2130', '34d'], ['LD-2026-2154', '33d']];
const UNREG = [['LD-2026-1899', '3d'], ['LD-2026-2941', '3d'], ['LD-2026-2824', '1d'], ['LD-2026-2800', '1d'], ['LD-2026-2954', '2d'], ['LD-2026-3153', '0d'], ['LD-2026-2919', '4d'], ['LD-2026-2977', '4d']];
let ln = 60; const flagList = (title, n, sub, list) => `<section class="card panel b2b-fl"><div class="mod-h"><div><h3>${title} ${chip(n, 'act')}</h3><p class="mt-note">${sub}</p></div></div><ul>${list.map(r => `<li><span class="num">${r[0]}</span><span>Lead ${ln++}</span><b class="num">${r[1]}</b></li>`).join('')}</ul><p class="mt-note">${n} on live; 8 are shown.</p></section>`;
const lrBody = `${kp('b2b-k4', [['Conversion rate', '22.1%', 'Success ÷ closed'], ['Success (won)', '180'], ['Failed (lost)', '634'], ['Total closed', '814']])}      <div class="b2b-g21">
${panel('b2b-ce-h', 'Conversion by executive', 'people3', tbl('', ['Executive', '>Success', '>Failed', '>Closed', '>Conversion %'], [[5, 7, 2, 9, '77.8%'], [6, 2, 3, 5, '40%'], [2, 54, 147, 201, '26.9%'], [3, 60, 211, 271, '22.1%']].map(r => `<tr><td>${E(r[0])}</td>${tn(String(r[1]))}${tn(String(r[2]))}${tn(String(r[3]))}${tn(r[4])}</tr>`), '', [32, 17, 17, 17, 17]) + note('Shortened: 7 rows on live; 4 are shown.'))}${panel('b2b-fr-h', 'Failure reasons · this month', 'x', `<ul class="b2b-awr">${[['Other', 37], ['No response', 8], ['Client changed plan', 5], ['Rate issue', 1], ['Lost to competitor', 1], ['Dates unavailable', 1]].map(r => `<li><span>${r[0]}</span><b class="num">${r[1]}</b>${bar(r[1] / 37 * 100)}</li>`).join('')}</ul>`)}      </div>
      <div class="b2b-g11">
${panel('b2b-cs-h', 'Conversion by source', 'radar', tbl('', ['Source', '>Leads', '>Closed', '>Conv %'], [['Email', 1, 1, '100%'], ['Reference', 178, 139, '79.1%'], ['Walk-in/Website', 25, 18, '38.9%'], ['Website', 81, 69, '21.7%']].map(r => `<tr><td>${r[0]}</td>${tn(String(r[1]))}${tn(String(r[2]))}${tn(r[3])}</tr>`), '', [40, 20, 20, 20]) + note('Shortened: 9 sources on live; 4 are shown.'))}${panel('b2b-lw2-h', 'Leads worked (follow-ups) per executive', 'tasklist', tbl('', ['Executive', '>Today', '>This week'], [3, 2, 1, 5].map(n => `<tr><td>${E(n)}</td>${tn('0', 'muted')}${tn('0', 'muted')}</tr>`), '', [50, 25, 25]))}      </div>
      <div class="b2b-g3">
${flagList('Stale leads · 7d+', '17', 'Ongoing/Negotiating, no update in 7 days', STALE)}${flagList('No follow-up · 3d+', '124', 'Active lead, no follow-up in 3 days', NOFU)}${flagList('Unregistered agent', '121', 'Open lead with no Agent DB link', UNREG)}      </div>
`;

/* ================= Settings ================= */
const SETC = [['Lead data &amp; import', 'Allowed values, field registry, bulk spreadsheet upload', 'b2b-sleads', 'file'], ['Season slabs', 'season in force · FY 2026-27', 'b2b-sea', 'cal'], ['Auto reports', '6 schedules', 'b2b-rep', 'bell'], ['Thresholds &amp; city routing', 'Alert thresholds, city → executive rules', 'b2b-thr', 'gear'], ['Targets &amp; seasons', '96 target rows', 'b2b-tgt', 'trend'], ['Terms &amp; Conditions', 'Default T&amp;C + property-wise overrides, printed on the voucher', 'b2b-terms', 'file'], ['F&amp;B &amp; extra items', 'CGST + SGST eZee adds on F&amp;B and extras, per property: shown on the booking total and voucher', 'b2b-thr', 'cart']];
const setBody = `      <div class="b2b-sc">${SETC.map(c => `<a class="card b2b-scard" href="#${c[2]}">${I(c[3], '')}<span><b>${c[0]}</b><small>${c[1]}</small></span>${I('chev')}</a>`).join('')}</div>
${panel('b2b-ex-h', 'B2B executives · 6', 'people3', tbl('', ['Name', 'Sign-in email', 'Status', 'Owns'], [[5, '13 leads · 1 agents · 8 bookings'], [2, '291 leads · 69 agents · 59 bookings'], [6, '7 leads · 4 agents · 0 bookings'], [3, '398 leads · 84 agents · 62 bookings']].map(r => `<tr><td><span class="nm">${E(r[0])}</span></td><td class="muted">executive${r[0]}@example.com</td><td>${chip('Active', 'good')}</td><td>${r[1]}</td></tr>`), '', [24, 30, 12, 34]) + note('Shortened: 6 executives on live; 4 are shown. Names and emails are made up.'), '<span class="muted">synced 12:27:42 pm</span>' + btn('Refresh from PMS', 'Reloads who holds a B2B role in PMS.', 'refresh'))}${panel('b2b-nx-h', 'No B2B access, but still owns records · 2', 'lock', tbl('', ['Name', 'Sign-in email', 'Status', 'Owns', 'Action'], [`<tr><td>Employee 7</td><td class="muted">employee7@example.com</td><td>${chip('Active', 'good')}</td><td>0 leads · 0 agents · 1 bookings</td><td>${btn('Reassign', 'Moves these records to an active executive.')}</td></tr>`, `<tr><td>Employee 8</td><td class="muted">employee8@example.com</td><td>${chip('Not in PMS', 'act')}</td><td>1 leads · 0 agents · 0 bookings</td><td>${btn('Reassign', 'Moves these records to an active executive.')}</td></tr>`], '', [20, 28, 14, 24, 14]) + note('Access was removed in PMS, or the employee record is gone, but these records still point at them, so nobody active is working them. Reassign the records and the entry disappears on the next refresh.'))}${panel('b2b-in-h', 'Integrations', 'zap', `<ul class="b2b-need"><li><span>WhatsApp (CampaignHQ)</span>${chip('connected', 'good')}</li><li><span>eZee</span>${chip('not configured', 'watch')}</li><li><span>Telephony / IVR</span>${chip('not configured', 'watch')}</li></ul>` + note('Credentials are environment variables set on the server; they are never entered or stored here. While a transport is unconfigured its sends are recorded and skipped, not silently dropped.'))}`;

/* ================= Settings / Lead data & import ================= */
const LF = [['Agency &amp; contact'], ['Agency', 'company_name', 'text', '-', 'yes', 'yes'], ['POC', 'contact_name', 'text', '-', 'yes', 'yes'], ['Phone', 'phone', 'text', '-', 'yes', 'yes']];
const AV = [['Lead types', 7, ''], ['Brands', 3, 'Hostel\nSelect\nLuxuria'], ['Meal plans', 4, 'MAP\nAP\nAPAI\nMAPAI'], ['Lead sources', 8, 'Email\nReference\nWalk-in/Website\nWebsite'], ['Failure reasons', 6, 'No response\nClient changed plan\nRate issue\nLost to competitor\nDates unavailable\nOther']];
const sleadsBody = `${panel('b2b-bu-h', 'Bulk upload leads', 'file', `<ol class="b2b-steps"><li class="on"><b>1</b>Download sample</li><li><b>2</b>Upload filled sheet</li><li><b>3</b>Review &amp; import</li></ol><p class="mt-note">The sample’s headers are generated from the live lead fields, so it always matches what the importer expects. Download it fresh each time rather than reusing an old copy.</p><div class="crm-tbar">${btn('Download sample (.xlsx)', 'Downloads the sample sheet.', 'down', true)}${btn('.csv', 'Downloads the sample as CSV.', 'down')}<span class="crm-sp"></span>${btn('Next', 'Go to Upload filled sheet.', 'arrow')}</div>`)}${panel('b2b-av-h', 'Allowed values', 'tasklist', `<p class="mt-note">One value per line. These populate the dropdowns in the lead form and are accepted by the importer. A list cannot be saved empty. Only values seen on live are filled in: lead types were not captured and 4 of the 8 lead sources are shown.</p><div class="b2b-avg">${AV.map(a => `<label class="fld"><span>${a[0]} · ${a[1]}</span><textarea rows="6" placeholder="Not captured">${a[2]}</textarea></label>`).join('')}</div><p class="mt-note">Stages are deliberately not editable: the stage machine and the Failed-stage gate are enforced in code.</p>`, btn('Save values', 'Saves the allowed values.', '', true))}${panel('b2b-lf-h', 'Lead fields · 19', 'grid', tbl('', ['Sheet header', 'Column', 'Type', 'Required', 'In sample', 'Editable'], LF.map(r => r.length === 1 ? `<tr class="crm-tot"><td colspan="6">${r[0]}</td></tr>` : `<tr><td>${r[0]}</td><td class="num">${r[1]}</td><td>${r[2]}</td>${td(r[3])}<td>${r[4]}</td><td>${r[5]}</td></tr>`), '', [22, 22, 14, 14, 14, 14]) + note('Shortened: 19 fields in 23 rows on live; the first 3 are shown. This registry drives the sample sheet’s headers, the importer’s column map and the lead editor.'))}${panel('b2b-pp2-h', 'Process &amp; permissions', 'shield', `<ul class="b2b-rules"><li>City is mandatory on create, edit and import; it drives city → executive routing.</li><li>Failed needs at least 2 logged follow-ups and a reason, checked server-side. Leads cannot be imported as Failed.</li><li>Success creates the Hotel Confirmation, pre-filled from the lead.</li><li>eZee push is blocked until booking notes are complete and Accounts approves.</li><li>Row-level access: executives see only their own leads; Manager and Head see all.</li><li>Approving an advance and pushing to eZee are separate permissions from managing a booking, so Accounts can approve without edit rights.</li></ul>`)}`;

/* ================= Settings / Targets ================= */
const MO = ['Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar'], SEA = ['Mid', 'Mid', 'Mid', 'Off', 'Off', 'Off', 'Peak', 'Peak', 'Peak', 'Mid', 'Mid', 'Mid'];
const tgtBody = `      <div class="b2b-g11">
${panel('b2b-cr-h', 'Count revenue from', 'cal', `${inp('Date', '', '', 'date')}<p class="mt-note">Bookings before this date are kept but not counted in dashboards, targets or incentives. Now: every booking counts.</p>`)}${panel('b2b-fy-h', 'Financial year', 'cal', `<div class="crm-tbar">${sel('Year', ['2026-27', '2025-26'], 'crm-nolab')}${seg('Date basis', [['Booking date'], ['Stay date']], '', 'Switches the target basis.')}</div><p class="mt-note">Booking-date total 2026-27: <b>₹6.00Cr</b></p>`)}      </div>
${panel('b2b-sm-h', 'Season months · 2026-27', 'cal', `<p class="mt-note">Click a month to move it into that season. A month belongs to exactly one season, so a clash cannot be saved.</p>${['Peak', 'Mid', 'Off'].map(sz => `<div class="b2b-mrow"><b>${sz}</b>${MO.map((m, i) => `<button type="button" class="b2b-mo${SEA[i] === sz ? ' on' : ''}" data-say="Moves ${m} into ${sz} season.">${m}</button>`).join('')}</div>`).join('')}`)}${panel('b2b-te-h', 'Booking-date target per executive', 'trend', tbl('b2b-tg', ['Executive', ...MO.map((m, i) => `>${m}<small class="hr-s">${SEA[i]}</small>`), '>Year'], [[2, '₹1.50Cr'], [3, '₹1.50Cr'], [4, '₹1.20Cr'], [1, '₹1.80Cr']].map(r => `<tr><td>${E(r[0])}</td>${MO.map(() => `<td>${ci()}</td>`).join('')}${tn(`<b>${r[1]}</b>`)}</tr>`), '', [14, ...MO.map(() => 6.5), 8]) + note('The B2B row is the sum of the executives above; it is never typed separately. The B2B Head carries the team number and is excluded here, so they are not counted twice.'), '<span class="muted">₹ per month · blank clears</span>' + btn('Save targets', 'Saves the monthly targets.', '', true))}`;

/* ================= Settings / Terms ================= */
const PROPS = ['Bhimtal Select', 'Bir Hostel', 'Coimbatore Hostel', 'Daman Hostel', 'Delhi Cowork', 'Delhi Hostel', 'Gangtok Hostel', 'Goa Luxuria', 'Gokarna Luxuria', 'Jaipur Hostel', 'Jaisalmer Hostel', 'Jawai Luxuria', 'Jodhpur Hostel', 'Khajuraho Hostel', 'Kings Abode Ranakpur', 'Koksar Luxuria', 'Lonavala Hostel', 'Manali Hostel', 'Manali Select', 'Mcleodganj Select', 'Moustache Camps Jaisalmer', 'Moustache Hostel Palolem', 'Moustache Hostel Tapovan, Rishikesh', 'Moustache Luxuria Jim Corbett', 'Mukteshwar Select', 'Mussoorie Select', 'Nainital Hostel', 'Nainital Select', 'Naukuchiatal Select', 'Pahalgam Hostel', 'Pushkar Hostel', 'Ranthambore', 'Rishikesh Luxuria', 'Rishikesh Riverside', 'Rishikesh Select', 'Rishikesh Select Mohanchatti', 'Sales B2C', 'Shoja Hostel', 'Sisodia Bagh', 'Srinagar Hostel', 'Srinagar Houseboat Select', 'Udaipur Hostel', 'Udaipur Luxuria', 'Udaipur Select Haridasji', 'Udaipur Verandah', 'Varanasi Hostel', 'Varanasi Luxuria'];
const termsBody = `${panel('b2b-dt-h', 'Default Terms &amp; Conditions', 'file', `<p class="mt-note">Used when a property below has no T&amp;C of its own. Pre-filled into the booking and printed on the voucher; executives can still tweak per booking.</p><label class="fld"><span>Default T&amp;C</span><textarea rows="5" placeholder="Default T&amp;C text (not captured from live)"></textarea></label>`, btn('Save default', 'Saves the default T&amp;C.', '', true))}${panel('b2b-pt-h', 'Property-wise Terms &amp; Conditions', 'building', `<p class="mt-note">Custom T&amp;C per property. When a booking selects a property, its T&amp;C auto-fills (editable before the voucher). Leave a property blank to use the default.</p><p class="mt-note"><b>0 of 47</b> B2B-sellable properties have their own T&amp;C.</p><div class="b2b-plist">${PROPS.map(p => `<button type="button" class="b2b-prow" data-say="Opens the T&amp;C editor for ${p}."><b>${p}</b><span class="muted">Uses default</span>${I('chev')}</button>`).join('')}</div>`)}`;

/* ================= Settings / Thresholds ================= */
const THR = [['Follow-up idle (days)', 3], ['Payment overdue (days)', 7], ['Lead unactioned (hours)', 24], ['Team bookings below, per month', 30], ['Team revenue below, per day (₹)', 50000], ['Executive below target after the 20th (%)', 60], ['Lead stale (days)', 7], ['Agent dormant (days)', 90], ['Advance pending alert, days before check-in', 3], ['Booking still Enquiry (hours)', 48], ['Celebrate revenue in a single date (₹)', 500000], ['F&amp;B attach rate below (%)', 30], ['Conversion below (%)', 15]];
const thrBody = `${panel('b2b-ss-h', 'Seasons', 'cal', `<p class="mt-note">Named date windows (MM-DD), repeat every year. Used by analytics and targets.</p>${[1, 2, 3].map(() => `<div class="crm-tbar">${inp('Name', '')}${inp('From', '', 'MM-DD')}${inp('To', '', 'MM-DD')}${btn('Remove', 'Removes this season.', 'x')}</div>`).join('')}${btn('Add season', 'Adds a season window.', 'plus')}`)}${panel('b2b-mt-h', 'Monthly targets', 'trend', `<p class="mt-note">Department goals the dashboard measures against.</p><div class="b2b-th">${inp('Bookings / month', '')}<div class="fld"><span>Revenue / month (₹)</span><p class="mt-note">No target set · <a href="#b2b-tgt">Set in Targets &amp; seasons</a></p></div>${inp('New agents / month', '')}${inp('GCM margin % (est.)', '')}</div><p class="mt-note">GCM margin estimates the Revenue tracker’s GCM column (revenue × margin %). Replaced by real costs once GCM &amp; P&amp;L is filled in.</p>`)}${panel('b2b-at-h', 'Alert thresholds', 'bell', `<p class="mt-note">Every alert limit on the dashboard, the Team view and the alert emails. Nothing is fixed in code.</p><div class="b2b-th">${THR.map(t => inp(t[0], '', '', 'number')).join('')}</div><p class="mt-note">The values in these fields were not captured from live, so they are left blank here.</p>`)}${panel('b2b-cr2-h', 'City → executive routing', 'radar', `<p class="mt-note">New leads from a city auto-assign to its executive.</p><div class="mt-empty">No routing rules yet. Leads fall to manual assignment.</div>${btn('Add rule', 'Adds a city → executive rule.', 'plus')}`)}${panel('b2b-pw-h', 'Property WhatsApp numbers', 'phone', `<p class="mt-note">The day before a guest’s check-in, the property gets a WhatsApp digest of next-day arrivals on this number. Leave blank to skip a property.</p><div class="b2b-th">${PROPS.slice(0, 12).map(p => inp(p, '', '+91')).join('')}</div><p class="mt-note">Shortened: 49 properties on live; the first 12 are shown. Sending requires an approved WhatsApp template in CampaignHQ; until then it stays dormant and logs as skipped.</p>`)}${panel('b2b-fx-h', 'F&amp;B &amp; extra items, tax eZee adds', 'cart', `<p class="mt-note">F&amp;B and extra income go to eZee as the B2B Experience charge, and eZee adds the CGST and SGST set on that charge. Enter the same CGST % and SGST % for each property, so the booking screen total and the voucher show the amount eZee shows. Blank = no tax.</p>${tbl('', ['Property', '>CGST %', '>SGST %', '>Total'], PROPS.slice(0, 8).map(p => `<tr><td>${p}</td><td>${ci()}</td><td>${ci()}</td>${tn('-')}</tr>`), '', [46, 18, 18, 18])}<p class="mt-note">Example: Khajuraho CGST 6 + SGST 6 → ₹4,500 F&amp;B shows as ₹5,040, as in eZee. Each percentage 0 to 28. Shortened: 8 of 49 properties shown.</p>`)}${panel('b2b-wt-h', 'WhatsApp templates for alerts', 'msg', tbl('', ['Alert', 'WhatsApp template', 'Send by'], [['Rate health alert #35'], ['DMC search-intent alert #44'], ['Agent welcome #89'], ['Agent login details #32']].map((r, i) => `<tr><td>${r[0]}</td><td>${sel('Template', ['No Agent_Portal template yet'], 'crm-nolab')}</td><td>${i === 3 ? '<span class="muted">Chosen at Create login</span>' : seg('Send by', [['Email'], ['WhatsApp'], ['Both']], '', 'Sets how this alert is sent.')}</td></tr>`), '', [34, 36, 30]) + `<p class="mt-note">No CampaignHQ template starts with Agent_Portal yet. Alerts keep going by email until one is added. Suggested body for Rate health: Agent Portal rate health: {{1}} new alert(s). Properties: {{2}}. Open: {{3}}</p>`)}      <div class="crm-tbar"><span class="crm-sp"></span>${btn('Save settings', 'Saves seasons, targets, thresholds, routing, numbers and tax.', '', true)}</div>
`;

/* ================= Settings / Seasons ================= */
const seaBody = `${panel('b2b-sl2-h', 'Season slabs', 'cal', `<div class="crm-tbar">${sel('Financial year', ['2026-27', '2025-26'])}<span class="muted">Today is 2026-12-04 (IST) · PEAK in force</span></div>${tbl('', ['Slab', 'Start date', 'End date'], ['LOW', 'MID', 'PEAK'].map(n => `<tr><td><b>${n}</b></td><td><input class="b2b-ci" type="date" aria-label="${n} start"></td><td><input class="b2b-ci" type="date" aria-label="${n} end"></td></tr>`), '', [30, 35, 35])}<p class="mt-note">Leave a slab blank to remove it. Targets fall back to the season-agnostic figure wherever no slab applies, so an empty year changes nothing.</p>`, btn('Save season slabs', 'Saves the season slabs.', '', true))}`;

/* ================= Settings / Report schedules ================= */
const REPS = [['Daily summary', 'Daily at 20:00 IST · last sent 3/12/2026, 8:35:39 pm', 'failed: WhatsApp not sent to 2 number(s), blocked: no B2B_DashboardSnapshot template exists yet, and the 24-hour reply window is closed', '20:00', ''],
  ['Monthly preview', '25th of each month at 09:00 IST · last sent 25/11/2026, 9:35:39 am', '', '09:00', '25'], ['Dashboard snapshot, daily', 'Daily at 20:00 IST · last sent 3/12/2026, 8:35:39 pm', 'failed: WhatsApp not sent to 1 number(s), blocked: no B2B_DashboardSnapshot template exists yet', '20:00', ''],
  ['Dashboard snapshot, monthly', '1st of each month at 09:00 IST · last sent 1/12/2026, 9:35:39 am', '', '09:00', '1'], ['Dashboard snapshot, weekly', 'Mon at 09:00 IST · last sent 30/11/2026, 9:35:39 am', 'failed: WhatsApp not sent to 1 number(s), blocked: no B2B_DashboardSnapshot template exists yet', '09:00', ''],
  ['Weekly pipeline', 'Mon at 09:00 IST · last sent 30/11/2026, 9:35:39 am', '', '09:00', '']];
const repBody = `      <p class="mt-note">Choose a report and when it goes out. All times are IST; right now it is 12:28.</p>
${REPS.map((r, i) => `      <section class="card panel b2b-rep"><div class="b2b-th">${sel('Report', [r[0], 'Daily summary', 'Monthly preview', 'Weekly pipeline'])}${sel('Trigger', ['At a time of day', 'Every few hours'])}${inp('Time (IST)', r[3], '', 'time')}${inp('Day of month', r[4], '')}<label class="pp-chk"><input type="checkbox" checked><span>Enabled</span></label></div>
        <div class="crm-tbar"><span class="b2b-cap">Days</span>${['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => `<label class="pp-chk"><input type="checkbox"${(r[0].includes('weekly') || r[0] === 'Weekly pipeline') && d === 'Mon' ? ' checked' : ''}><span>${d}</span></label>`).join('')}<span class="muted">none selected = every day</span><span class="crm-sp"></span><span class="b2b-cap">Channels</span><label class="pp-chk"><input type="checkbox" checked><span>Email</span></label><label class="pp-chk"><input type="checkbox"${i % 2 === 0 ? ' checked' : ''}><span>WhatsApp</span></label></div>
        ${inp('Recipients: emails and/or phone numbers, comma separated', '', 'Not captured from live')}<p class="mt-note">${r[1]}${r[2] ? ` · <span class="bad">${r[2]}</span>` : ''}</p><div class="crm-tbar"><span class="crm-sp"></span>${btn('Remove', 'Removes this schedule.', 'x')}</div></section>
`).join('')}      <div class="crm-tbar">${btn('Add report', 'Adds a report schedule.', 'plus')}<span class="crm-sp"></span>${btn('Save schedules', 'Saves every schedule.', '', true)}</div>
      <p class="mt-note">WhatsApp goes through CampaignHQ and needs the approved template B2B_DashboardSnapshot; until it is approved and synced those sends are not sent and the run log says why, never silently dropped.</p>
`;

/* ================= Settings / Meta leads ================= */
const metaBody = `      <p class="mt-note">Each row also says which CRM: BD pipeline for a hotel owner offering us a property, B2C CRM for a guest answering a booking campaign, B2B CRM for a travel agent or company enquiring (a New lead, source Meta Ads, given to the next present executive in the round robin). The most specific row wins: an Ad row beats a Lead Form row, which beats an Ad Set.</p>
${panel('b2b-mf-h', 'Add a filter', 'plus', `<form class="b2b-th" novalidate data-msg="Added to the allowlist. New leads from this Meta ID go to the CRM you picked.">${sel('Type', ['Ad Set', 'Lead Form', 'Ad'])}${inp('Meta ID *', '', 'Long number')}${inp('Label (optional)', '')}${inp('Notes (optional)', '')}${sel('Send leads to *', ['BD pipeline, a hotel owner offering us a property', 'B2C CRM, a guest answering a booking campaign', 'B2B CRM, a travel agent or company enquiring'])}<button class="btn-solid sm" type="submit">${I('plus')}Add to allowlist</button></form><p class="mt-note">Lands in the BD property-acquisition pipeline as an inbound lead.</p>`)}${panel('b2b-ml-h', 'Allowlist', 'shield', tbl('', ['Type', 'Meta ID', 'Label', 'Goes to', 'Notes', 'Added by', ''], [['1731210775002906', 'New year Sisodia-bagh', 'New year Sisodia Bagh Leads', 6, '3/12/2026'], ['1123107203477526', 'Ranakpur Wedding B2B', '', 9, '27/10/2026'], ['1439628667599984', 'Mohanchatti', '', 6, '23/10/2026']].map(r => `<tr><td>${chip('Lead Form', 'na')}</td><td class="num">${r[0]}</td><td>${r[1]}</td><td>B2B CRM ${btn('Change', 'Moves this row to another CRM.')}</td>${td(r[2], 'wrap')}<td>${E(r[3])}<small class="hr-s num">${r[4]}</small></td><td class="r">${btn('Remove', 'Removes this row from the allowlist.', 'x')}</td></tr>`), '', [10, 15, 17, 17, 16, 13, 12]))}${panel('b2b-mh-h', 'Where do I find these IDs?', 'info', `<ul class="b2b-rules"><li>Ad Set ID: Meta Ads Manager → Ad Sets tab → Customise Columns → enable Ad set ID → copy the long number.</li><li>Lead Form ID: Meta Business Suite → All tools → Instant Forms → click a form → the URL contains the form ID.</li><li>Ad ID: Meta Ads Manager → Ads tab → Customise Columns → enable Ad ID.</li></ul>`)}${panel('b2b-wh-h', 'Recent webhook activity', 'clock', tbl('', ['Received', 'Outcome', 'Went to', 'Lead', 'Owner', 'Meta IDs', 'Reason'], [['4 Dec, 10:33 am', 'BD pipeline', 'LEAD-2612-033', 'adset 52573445980911 · form 215248215870', '-'], ['4 Dec, 10:27 am', 'BD pipeline', 'LEAD-2612-032', 'adset 52573445980911 · form 215248215870', '-'], ['4 Dec, 07:34 am', '-', '-', 'adset 52566970919511 · form 143962866759', 'B2B lead LD-2026-3144 → ' + E(3)], ['4 Dec, 05:39 am', '-', '-', 'adset 52562808892311 · form 112310720347', 'B2B lead LD-2026-3143 → ' + E(3)]].map((r, i) => `<tr><td class="num">${r[0]}</td><td>${chip('accepted', 'good')}<small class="hr-s">Instagram</small></td>${td(r[1])}${td(r[2], 'num')}<td>Lead ${80 + i}<small class="hr-s num">90000 ${40100 + i}</small></td><td class="num wrap">${r[3]}</td>${td(r[4], 'wrap')}</tr>`), '', [11, 10, 10, 11, 12, 24, 22]) + note('Last 100 events received from Meta, including leads the allowlist rejected. Shortened: 4 of 100 shown. Lead names and phone numbers are made up.'))}`;

/* ================= Templates ================= */
const tplBody = `${panel('b2b-wt2-h', 'B2B WhatsApp templates · 1', 'msg', `<p class="mt-note">Shared CampaignHQ library. 12 non-B2B templates in the shared library are not listed here. They still exist and can be picked in a lead’s WhatsApp thread; this tab shows B2B inventory only.</p><div class="b2b-tpl"><div class="b2b-phone"><p>Hi {{1}},<br><br>I am a test template for Whatsapp integration.<br><br>Thanks!</p><small>now ✓✓</small></div><dl class="b2b-dl"><dt>Meta name</dt><dd>B2B_Test Template</dd><dt>Category</dt><dd>marketing</dd><dt>Approval</dt><dd>${chip('approved', 'good')}</dd></dl></div>`, btn('Sync from CampaignHQ', 'Pulls template status from CampaignHQ.', 'refresh'))}${panel('b2b-ds-h', 'Dashboard report on WhatsApp · setup', 'bell', `<p class="mt-note">${chip('B2B_DashboardSnapshot · not created yet', 'watch')} A scheduled report is a message we start, so Meta only allows it as an approved template. Until this one is approved and synced, WhatsApp reports are not sent and the run log says why. Email is not affected.</p><ol class="b2b-rules"><li>In CampaignHQ → WhatsApp → Templates, create a new template with the five fields below.</li><li>Paste the body exactly as shown. Do not reorder or remove a {{number}}.</li><li>Give a sample value for each variable when CampaignHQ asks, then submit for Meta approval.</li><li>When Meta approves it, press Sync from CampaignHQ on this page. The status here turns to approved.</li><li>Go to Settings → Auto reports → add Dashboard snapshot, daily, set the time (IST), tick WhatsApp, and add the phone numbers.</li><li>The next morning, check the run log on that page. It says sent, or the exact reason it was not.</li></ol><div class="b2b-tpl">${tbl('', ['Must match exactly', ''], [['Template name', 'B2B_DashboardSnapshot'], ['Category', 'Utility, not Marketing'], ['Language', 'English (US) · en_US'], ['Header / footer / buttons', 'None, body only']].map(r => `<tr><td>${r[0]}</td><td><b>${r[1]}</b></td></tr>`), '', [45, 55])}<div class="b2b-phone"><p>B2B {{1}} snapshot for {{2}}<br>Leads: {{3}}<br>Confirmed bookings: {{4}}<br>Failed leads: {{5}}<br>Revenue: {{6}}<br>Provisional revenue: {{7}}<br>Room nights: {{8}}<br>ADR: {{9}}<br>Open pipeline: {{10}}<br>Top agency: {{11}}<br><br>Open the B2B CRM dashboard for the full view.</p><small>now ✓✓</small></div></div>`)}${panel('b2b-sy-h', 'System messages', 'zap', `<ul class="b2b-need">${[['Agent welcome', 'On onboarding, once the agent code is issued'], ['Booking voucher', 'After the eZee push'], ['Follow-up reminder', 'Daily job, 09:00 IST'], ['Post-stay feedback', 'Daily job, 11:00 IST'], ['Check-in greeting', 'Daily job, 08:00 IST'], ['Pre-check-in to property', 'Daily job, 10:00 IST'], ['Scheduled reports', 'Settings → Auto reports']].map(r => `<li><span><b>${r[0]}</b> <span class="muted">${r[1]}</span></span></li>`).join('')}</ul>`)}      <div class="b2b-g11">
${panel('b2b-tc-h', 'Collateral · 0', 'image', '<div class="mt-empty">No collateral yet.</div>')}${panel('b2b-tb-h', 'Broadcasts · 0', 'msg', '<div class="mt-empty">No broadcasts sent.</div>')}      </div>
`;

/* ================= All modules ================= */
const MORE = [['Money', [['Payments &amp; invoices', 'Raise invoices, record payments, see what is overdue', 'wallet'], ['Advance approvals', 'Bookings waiting on Accounts before the eZee push', 'check'], ['Credit notes', 'Issue and track store credit, with expiry', 'card'], ['Guest receipts', 'Receipts recorded against B2B stays', 'pay', 'b2b-rcpt'], ['GCM &amp; P&amp;L', 'Commissions, FAM and F&amp;B cost against revenue', 'chart', 'b2b-pnl']]],
  ['Sales', [['MICE &amp; wedding', 'Group and event enquiries', 'people3'], ['Travel fairs', 'Events and exhibitions', 'cal'], ['GM Sales &amp; agent meetups', 'Meetups with agents and property GMs', 'users']]],
  ['Service', [['Feedback', 'Customer feedback and experience', 'msg'], ['Issues', 'Support and escalations', 'bell']]]];
const moreBody = MORE.map(g => `      <section class="b2b-mg"><h2 class="b2b-cap">${g[0]}</h2><div class="b2b-mods">${g[1].map(m => m[3] ? `<a class="b2b-mod" href="#${m[3]}">${I(m[2], '')}<b>${m[0]}</b><small>${m[1]}</small><em>Open ${I('arrow')}</em></a>` : `<button type="button" class="b2b-mod" data-say="${m[0].replace(/&amp;/g, 'and')} is not built in the mockup yet.">${I(m[2], '')}<b>${m[0]}</b><small>${m[1]}</small><em>Open ${I('arrow')}</em></button>`).join('')}</div></section>
`).join('') + flag('The Sales and Service groups were cut off in the live capture after Travel fairs; GM Sales &amp; agent meetups, Feedback and Issues are named from the module list on Team scorecard.');

/* ================= assemble views ================= */
const VIEWS = [
  ['overview', 'Overview', 'Department dashboard', 'B2B leads, bookings, revenue and agents for the period you pick.', ovBody, btn('Open the new dashboard', 'Opens the new B2B dashboard.', 'arrow')],
  ['leads', 'Sales / Leads', 'Leads', 'Travel-agent leads on a stage board or a list; executives see their own, managers see the whole team.', leadsBody],
  ['fu', 'Sales / Follow-ups', 'Follow-ups', 'Log and track follow-ups on B2B leads; two logged follow-ups are needed before a lead can be marked failed.', fuBody],
  ['book', 'Sales / Bookings', 'Bookings', 'Confirmed, completed, cancelled and refunding B2B bookings, laid out the same way as the B2C CRM.', bkBody],
  ['agents', 'Sales / Manage agents', 'Travel-trade agents', 'Your agent network: companies, contacts and relationship owners.', agBody, btn('New agent', 'Opens a blank agent: agency, segments, contact, city and owner.', 'plus', true)],
  ['pci', 'Sales / Check-in alerts', 'Pre-check-in WhatsApp alerts', 'The evening before, each property gets a WhatsApp digest of next-day arrivals. Configure numbers in Settings.', pciBody, '<a class="btn-ghost sm" href="#b2b-thr">Property numbers ' + I('arrow') + '</a>'],
  ['rcpt', 'Money / Guest receipts', 'Allocate bank receipts to eZee reservations', 'Direct guest transfers and Paytm receipts, matched to the stay(s) they paid for. On approval the amount is spread over every folio of that booking by its share of the charges, posted to eZee as IHPL (Moustache) Bank Transfer.', rcBody],
  ['pnl', 'Money / GCM &amp; P&amp;L', 'GCM &amp; P&amp;L', 'Monthly contribution margin: revenue auto from bookings, costs entered here. Annual rollup includes franchise-fee allocation.', pnlBody],
  ['bc', 'Events &amp; marketing / Broadcasts', 'WhatsApp &amp; email broadcasts', 'Target agents by city, tier, performance, status, segment, executive or brand. Send now or schedule. WhatsApp goes through CampaignHQ.', bcBody],
  ['col', 'Events &amp; marketing / Marketing collateral', 'Marketing collateral tracker', 'Partner kits, rate cards, photos, videos and decks: version, channel, status and link in one place.', colBody],
  ['rev', 'Performance / Revenue', 'Revenue', 'B2B revenue per executive, showing the value of won leads and the value of bookings side by side.', revBody],
  ['trk', 'Performance / Revenue tracker', 'Monthly revenue &amp; target tracker', 'Month-wise team revenue, brand split, ADR and F&amp;B, and per-executive achievement vs target.', trkBody],
  ['port', 'Performance / Portfolio', 'Portfolio', 'The property catalogue to sell from: every property with its brand, rooms and website details.', portBody],
  ['run', 'Performance / Running Numbers', 'Running Numbers', 'B2B team revenue this financial year against budget and last year, counted night by night from eZee.', runBody],
  ['sc', 'Performance / Team scorecard', 'Team scorecard', 'Confirmed and unconfirmed booking value, overdue confirmations, value by property, lead funnel and agents.', scBody],
  ['lr', 'Performance / Lead reports', 'Lead reports &amp; flags', 'Whole-team view: conversion by executive and by source, failure reasons, follow-ups done, and stale or neglected leads.', lrBody],
  ['set', 'Settings', 'Settings', 'The way into every B2B setup screen, plus the executive list and status of WhatsApp, eZee and phone links.', setBody],
  ['sleads', 'Settings / Lead data', 'Lead data &amp; import', 'Set the allowed values for each lead field, download the sample sheet and bulk-upload leads.', sleadsBody],
  ['tgt', 'Settings / Targets', 'Targets', 'Peak, mid and off months, each executive’s monthly target and the B2B total, plus the date revenue counts from.', tgtBody],
  ['terms', 'Settings / Terms', 'Terms &amp; Conditions', 'Edit the default booking terms and conditions, and any per-property version, printed on agent vouchers.', termsBody],
  ['thr', 'Settings / Thresholds', 'Thresholds &amp; routing', 'Seasons, monthly targets, alert windows and city-based lead routing.', thrBody],
  ['sea', 'Settings / Seasons', 'Season slabs', 'Off / Mid / Peak windows. Targets switch automatically on the boundary date.', seaBody],
  ['rep', 'Settings / Report schedules', 'Automated reports', 'Choose which automated B2B reports go out and when: at a set time of day or every few hours.', repBody],
  ['meta', 'Settings / Meta leads', 'Meta Lead Ads filters', 'Only leads from the ad sets, forms and ads listed below land in a CRM. Anything else is ignored.', metaBody],
  ['tpl', 'Settings / Templates', 'Templates', 'WhatsApp templates shown as they look on the phone, with their Meta approval status, plus marketing collateral and broadcasts.', tplBody],
  ['more', 'Settings / All modules', 'All modules', 'Tiles for every B2B module that is not in the tab row: payments, credit notes, approvals, MICE and more.', moreBody]];
const views = VIEWS.map(v => V('b2b-' + v[0], v[1], v[2], v[3], v[4], v[5] || '')).join('');
rep('    <main class="content view mtv crmv" id="view-crm-overview" hidden>', views + '    <main class="content view mtv crmv" id="view-crm-overview" hidden>');

/* ---------- sidebar ---------- */
const grp = (key, label, items) => `        <a href="#b2b-${items[0][0]}" data-b2b${key}="1" class="has-dd">${label}<svg class="i dd"><use href="#chevd"/></svg></a>
        <div class="sub2" id="b2b${key}-sub" hidden>
${items.map(i => `          <a href="#b2b-${i[0]}" data-fv="b2b-${i[0]}">${i[1]}</a>`).join('\n')}
        </div>
`;
const GRPS = [['sl', 'Sales', [['leads', 'Leads'], ['fu', 'Follow-ups'], ['book', 'Bookings'], ['agents', 'Manage agents'], ['pci', 'Check-in alerts']]],
  ['mo', 'Money', [['rcpt', 'Guest receipts'], ['pnl', 'GCM &amp; P&amp;L']]],
  ['ev', 'Events &amp; marketing', [['bc', 'Broadcasts'], ['col', 'Marketing collateral']]],
  ['pf', 'Performance', [['rev', 'Revenue'], ['trk', 'Revenue tracker'], ['port', 'Portfolio'], ['run', 'Running Numbers'], ['sc', 'Team scorecard'], ['lr', 'Lead reports']]],
  ['st', 'Settings', [['set', 'Settings'], ['sleads', 'Lead data'], ['tgt', 'Targets'], ['terms', 'Terms'], ['thr', 'Thresholds'], ['sea', 'Seasons'], ['rep', 'Report schedules'], ['meta', 'Meta leads'], ['tpl', 'Templates'], ['more', 'All modules']]]];
rep('      <a href="#"><svg class="i"><use href="#table"/></svg>B2B CRM</a>\n', `      <a href="#b2b-overview" class="parent" data-view="b2b" aria-expanded="false"><svg class="i"><use href="#table"/></svg>B2B CRM<svg class="i caret"><use href="#chev"/></svg></a>
      <div class="subnav" id="b2b-sub" aria-label="B2B CRM sections" hidden>
        <a href="#b2b-overview" data-fv="b2b-overview">Overview</a>
${GRPS.map(g => grp(g[0], g[1], g[2])).join('')}      </div>
`);

/* ---------- routing ---------- */
const ids = VIEWS.map(v => v[0]);
rep('const SECTIONS = [', `const B2BVIEWS = {${ids.map(i => `'b2b-${i}':'view-b2b-${i}'`).join(', ')}};\nconst SECTIONS = [`);
rep("['crm','crm-sub',CRMVIEWS]];", "['crm','crm-sub',CRMVIEWS], ['b2b','b2b-sub',B2BVIEWS]];");
rep('BDVIEWS, CRMVIEWS), inSec', 'BDVIEWS, CRMVIEWS, B2BVIEWS), inSec');
rep('const SUBS = [', `const SUBS = [${GRPS.map(g => `['b2b${g[0]}-sub','[data-b2b${g[0]}]',h => ${JSON.stringify(g[2].map(i => 'b2b-' + i[0]))}.includes(h)]`).join(', ')}, `);
rep("'crm-sess':'MMS B2C Sessions'", `'crm-sess':'MMS B2C Sessions', ${VIEWS.map(v => `'b2b-${v[0]}':'MMS B2B ${v[2].replace(/&amp;/g, '&').replace(/'/g, '’')}'`).join(', ')}`);

/* ---------- behaviour ---------- */
rep('/* ---------- Founder area tabs ---------- */', `/* ---------- fix88: B2B CRM ---------- */
(() => {
  const say = MS.toast;
  document.addEventListener('click', e => {
    const b = e.target.closest('[id^="view-b2b-"] .crm-seg button'); if(b){ const g = b.parentElement;
      g.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b));
      if(b.dataset.ob || b.dataset.op){ const v = b.closest('[id^="view-b2b-"]'), ob = v.querySelector('[data-ob].on'), op = v.querySelector('[data-op].on');
        v.querySelectorAll('.b2b-ov').forEach(x => x.hidden = x.dataset.ov !== ob.dataset.ob + ':' + op.dataset.op); return; }
      if(b.dataset.cp){ const box = g.closest('[data-cps]'); box.querySelectorAll(':scope > [data-cpp]').forEach(p => p.hidden = p.dataset.cpp !== b.dataset.cp); }
      else if(g.dataset.msg) say(g.dataset.msg); return; }
    const lc = e.target.closest('#view-b2b-leads .b2b-lc'); if(lc){ const [n, v, br, sz, ex, old, idle, st, id] = lc.dataset.ld.split('|'), $ = x => document.getElementById('b2b-ld-' + x);
      const rm = (sz.match(/(\d+) rooms/) || [])[1] || '-', px = (sz.match(/(\d+) pax/) || [])[1] || '-', day = d => { const t = new Date(2026, 11, 4 - d); return t.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }); };
      $('t').textContent = n; $('st').textContent = st; $('id').textContent = id; $('rv').textContent = v; $('rv2').textContent = v; $('rm').textContent = rm; $('rm2').textContent = rm; $('px').textContent = px; $('px2').textContent = px;
      $('ex').textContent = ex; $('ag').textContent = n; $('poc').textContent = n; $('br').textContent = br || '-'; $('sg').textContent = st; $('ss').textContent = ['Success', 'Failed'].includes(st) ? st.toLowerCase() : 'open';
      $('b2').textContent = st === 'B2B rates' ? 'Yes' : 'No'; $('cr').textContent = day(+old); $('la').textContent = day(+idle); $('jc').textContent = day(+old);
      const dlg = document.getElementById('b2b-ld'), box = dlg.querySelector('[data-cps]'); box.querySelectorAll(':scope > .crm-seg button').forEach((x, i) => x.classList.toggle('on', !i)); box.querySelectorAll(':scope > [data-cpp]').forEach((x, i) => x.hidden = i > 0);
      dlg.showModal(); dlg.querySelector('.dre-body').scrollTop = 0; return; }
    if(e.target.closest('#b2b-ld .b2b-ldx')){ document.getElementById('b2b-ld').close(); return; }
    const rx = e.target.closest('.b2b-rcx'); if(rx){ const rows = document.querySelectorAll('#view-b2b-rcpt [data-rcr="' + rx.dataset.rcd + '"]');
      if(!rows.length){ say('The receipts of this day were not read from live; 04 Dec 2026 is shown open.'); return; }
      const open = rx.getAttribute('aria-expanded') !== 'true'; rx.setAttribute('aria-expanded', open); rows.forEach(r => r.hidden = !open); return; }
    const m = e.target.closest('[id^="view-b2b-"] .b2b-mo'); if(m){ const i = [...m.parentElement.children].indexOf(m);
      m.closest('.panel').querySelectorAll('.b2b-mrow').forEach(r => r.children[i] && r.children[i].classList.toggle('on', r === m.parentElement)); say(m.dataset.say); }
  });
  document.addEventListener('submit', e => { const f = e.target.closest('[id^="view-b2b-"] form'); if(!f) return; e.preventDefault(); if(f.dataset.msg) say(f.dataset.msg); });
  document.addEventListener('keydown', e => { const c = e.target.closest && e.target.closest('.b2b-lc'); if(c && (e.key === 'Enter' || e.key === ' ')){ e.preventDefault(); c.click(); } });
  /* Portfolio: the same catalogue as the B2C Portfolio, so its cards are copied in once */
  const host = document.getElementById('b2b-pf-host'), src = document.getElementById('view-crm-port');
  if(host && src){ host.innerHTML = ''; src.querySelectorAll(':scope > .crm-pfs').forEach(sec => { const c = sec.cloneNode(true);
    c.querySelectorAll('[id]').forEach(x => { x.id = 'b2b-' + x.id; }); const h = c.getAttribute('aria-labelledby'); if(h) c.setAttribute('aria-labelledby', 'b2b-' + h);
    c.querySelectorAll('[data-say]').forEach(x => x.dataset.say = x.dataset.say.replace('to share with a guest', 'to share with an agent')); host.appendChild(c); }); }
})();

/* ---------- Founder area tabs ---------- */`);

/* ---------- CSS ---------- */
rep('.chip.band-top{', `/* fix88: B2B CRM */
.b2bv .hlp-kpis em{font-style:normal;font-size:var(--fs-11-5);color:var(--muted)}
.hlp-kpis.b2b-k5{grid-template-columns:repeat(5,minmax(0,1fr))}
.hlp-kpis.b2b-k5 div:nth-child(n+6){border-top:1px solid var(--border)}
.hlp-kpis.b2b-k5 div:nth-child(6){border-left:0}
.hlp-kpis.b2b-k4{grid-template-columns:repeat(4,minmax(0,1fr))}
.hlp-kpis.b2b-k6{grid-template-columns:repeat(6,minmax(0,1fr))}
.b2b-rng{display:flex;align-items:flex-end;gap:8px;flex-wrap:wrap}
.b2b-rng .crm-seg{height:var(--control-h)}
.b2b-g21{display:grid;grid-template-columns:minmax(0,2fr) minmax(0,1fr);gap:12px;align-items:stretch}
.b2b-g11{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;align-items:start}
.b2b-g3,.b2b-w3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;align-items:stretch}
.b2b-g21>.panel,.b2b-g11>.panel,.b2b-g3>.panel{margin:0;min-width:0}
.b2b-bars{display:grid;grid-template-columns:repeat(31,minmax(0,1fr));gap:3px;align-items:end;height:320px;padding-top:64px;border-bottom:1px solid var(--border)}
.b2b-bar{position:relative;display:flex;flex-direction:column;justify-content:flex-end;height:100%;border-bottom:1px solid var(--border)}
.b2b-bar i{display:block;background:var(--accent);border-radius:var(--r-4) var(--r-4) 0 0;min-height:0}
.b2b-bar i{position:relative;width:100%;max-width:48px;margin:0 auto}
.b2b-bar em{position:absolute;left:50%;transform:translateX(-50%) rotate(180deg);writing-mode:vertical-rl;white-space:nowrap;font-style:normal;font-size:var(--fs-10);font-weight:var(--fw-semibold);line-height:1}
.b2b-bar em.in{bottom:6px;color:var(--on-accent)}
.b2b-bar em.out{bottom:calc(100% + 4px);color:var(--muted)}
.b2b-ax{display:flex;justify-content:space-between;margin-top:4px}
.b2b-ax small{font-size:var(--fs-10);color:var(--muted)}
.b2b-bar small{position:absolute;top:100%;left:50%;transform:translateX(-50%);margin-top:4px;font-size:var(--fs-10);color:var(--muted)}
.b2bv .crm-prog{display:block}
.b2b-lc .t b+b{margin-left:auto;flex:none}
.b2b-fun{display:flex;flex-direction:column;gap:12px}
.b2b-fun>div{display:grid;grid-template-columns:1fr auto;gap:4px 8px}
.b2b-fun .crm-prog{grid-column:1 / -1}
.b2b-fun small{color:var(--muted);font-weight:var(--fw-regular)}
.b2b-need{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:6px}
.b2b-need li{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:8px 10px;border:1px solid var(--border);border-radius:var(--r-10)}
.b2b-brand{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:8px}
.b2b-bc{display:flex;flex-direction:column;gap:2px;padding:10px 12px;border:1px solid var(--border);border-radius:var(--r-10);min-width:0}
.b2b-bc strong{font-size:var(--fs-18);font-weight:var(--fw-semibold)}
.b2b-bc small{font-size:var(--fs-11-5);color:var(--muted)}
.b2b-bc b{display:flex;align-items:center;gap:6px}
.b2b-dot{width:8px;height:8px;border-radius:var(--r-pill);background:var(--accent)}
.b2b-dot.hostel{background:var(--act-fg)}.b2b-dot.select{background:var(--good-fg)}.b2b-dot.luxuria{background:var(--accent)}
.b2b-cap{margin:0;font-size:var(--fs-10);font-weight:var(--fw-semibold);letter-spacing:.06em;text-transform:uppercase;color:var(--muted)}
.b2b-h4{display:flex;justify-content:space-between;margin:10px 0 6px;font-size:var(--fs-11);font-weight:var(--fw-semibold);letter-spacing:.06em;text-transform:uppercase;color:var(--muted)}
.b2b-h4 .bad,.b2bv .bad{color:var(--act-fg)}
.b2bv .ok{color:var(--good-fg)}
.b2b-rk{display:inline-grid;place-items:center;width:20px;height:20px;margin-right:8px;border-radius:var(--r-5);background:var(--surface-2);font-size:var(--fs-11)}
.b2b-fnb{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:16px;align-items:start}
.b2b-fnb>div:first-child{display:flex;flex-direction:column;gap:6px}
.b2b-big{font-size:var(--fs-24);font-weight:var(--fw-bold);color:var(--ink)}
.b2b-fnbar{position:relative;display:block}
.b2b-tgt{position:absolute;top:-3px;bottom:-3px;width:2px;background:var(--ink)}
.b2b-fnl{display:flex;justify-content:space-between;font-size:var(--fs-11);color:var(--muted)}
.b2b-wc{display:flex;flex-direction:column;gap:6px;padding:14px;border-radius:var(--r-12)}
.b2b-wc small{font-size:var(--fs-12);color:var(--muted)}
.b2b-awr{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:8px}
.b2b-awr li{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:3px 8px;font-size:var(--fs-12-5)}
.b2b-awr .crm-prog{grid-column:1 / -1;height:5px}
.b2b-board{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:8px}
.b2b-board .bdm-cards{max-height:none;overflow:visible}
.b2b-board .bdm-col{padding:6px;min-width:0}
.b2b-cv{margin:0 4px 6px;font-size:var(--fs-12);font-weight:var(--fw-semibold);color:var(--muted)}
.b2b-lc{cursor:pointer;padding:8px;display:flex;flex-direction:column;gap:4px}
.b2b-lc .t{display:flex;justify-content:space-between;gap:6px}
.b2b-lc .t b:first-child{min-width:0;overflow-wrap:anywhere}
.b2b-lr,.b2b-lc .ft{display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;font-size:var(--fs-11-5)}
.b2b-ex{color:var(--accent);font-weight:var(--fw-semibold)}
.b2b-age em{font-style:normal;color:var(--muted)}
.b2b-age em.bad{padding:0 4px;border-radius:var(--r-4);background:var(--act-bg);color:var(--act-fg)}
.b2b-more{margin:4px 2px}
.b2b-ls{flex:1 1 240px}
.b2bv .panel > .btn-ghost,.b2bv .panel > .btn-solid{align-self:flex-start}
.b2b-icb{width:30px;padding:0;justify-content:center}
.b2bv .crm-t td.wrap,.b2bv .crm-t td .b2b-wrap{white-space:normal}
.b2bv .crm-t td small.hr-s{display:block;white-space:normal}
.b2b-bk .b2b-act{display:flex;flex-wrap:wrap;gap:4px;justify-content:flex-start}
.b2b-st select{height:30px;padding-right:28px;background-position:right 8px center}
.b2bv .crm-t td,.b2bv .crm-t th{white-space:normal}
.b2bv .crm-t td.num,.b2bv .crm-t td.r{white-space:nowrap}
.b2b-af .fld{flex:1 1 150px}
.b2b-ci{width:100%;height:30px;padding:0 8px;border:1px solid var(--border);border-radius:var(--r-8);background:var(--surface);font:var(--fw-medium) var(--fs-12-5) var(--font);color:var(--ink);text-align:right}
.b2b-lg{display:flex;align-items:center;gap:6px;font-size:var(--fs-11-5);color:var(--muted)}
.b2b-lg i{width:10px;height:10px;border-radius:var(--r-pill)}
.b2b-lg i.good{background:var(--good-fg)}.b2b-lg i.watch{background:var(--watch-fg)}.b2b-lg i.act{background:var(--act-fg)}
.crm-prog.b2b-mini{height:5px}
.b2b-top{display:flex;align-items:center;gap:10px;margin-bottom:10px}
.b2b-top>div{display:flex;flex-direction:column}
.b2b-top small{color:var(--muted)}
.b2b-av{display:grid;place-items:center;width:40px;height:40px;border-radius:var(--r-pill);background:var(--surface-2);font-weight:var(--fw-semibold)}
.b2b-act-l,.b2b-tp{margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:6px}
.b2b-act-l li{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:0 8px;padding:6px 0;border-bottom:1px solid var(--border)}
.b2b-act-l small{grid-column:1;color:var(--muted)}
.b2b-act-l em{grid-row:1 / span 2;grid-column:2;align-self:center;font-style:normal;font-size:var(--fs-11-5);color:var(--muted)}
.b2b-tp{counter-reset:tp}
.b2b-tp li{display:flex;justify-content:space-between;gap:8px;padding:6px 0;border-bottom:1px solid var(--border)}
.b2b-tp small{color:var(--muted)}
.b2b-mods{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:10px}
.b2b-mod{display:flex;flex-direction:column;align-items:flex-start;gap:4px;padding:12px;border:1px solid var(--border);border-radius:var(--r-12);background:var(--surface);color:var(--ink);text-decoration:none;font:inherit;text-align:left;cursor:pointer}
.b2b-mod small{color:var(--muted)}
.b2b-mod em{display:flex;align-items:center;gap:4px;margin-top:auto;font-style:normal;font-size:var(--fs-12);color:var(--accent);font-weight:var(--fw-semibold)}
.b2b-mg{display:flex;flex-direction:column;gap:8px}
.b2b-fl{margin:0}
.b2b-fl h3{display:flex;align-items:center;gap:8px}
.b2b-fl ul{list-style:none;margin:0;padding:0}
.b2b-fl li{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:8px;padding:6px 0;border-bottom:1px solid var(--border);font-size:var(--fs-12-5)}
.b2b-sc{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:10px}
.b2b-scard{display:flex;align-items:center;gap:10px;padding:14px;border-radius:var(--r-12);color:var(--ink);text-decoration:none}
.b2b-scard>span{display:flex;flex-direction:column;gap:2px;flex:1;min-width:0}
.b2b-scard small{color:var(--muted)}
.b2b-steps{display:flex;gap:8px;margin:0 0 8px;padding:0;list-style:none;flex-wrap:wrap}
.b2b-steps li{display:flex;align-items:center;gap:6px;padding:6px 10px;border:1px solid var(--border);border-radius:var(--r-pill);font-size:var(--fs-12-5)}
.b2b-steps li.on{border-color:var(--accent);color:var(--accent)}
.b2b-steps b{display:grid;place-items:center;width:20px;height:20px;border-radius:var(--r-pill);background:var(--surface-2)}
.b2b-av{flex:none}
.b2b-av,.b2b-steps b{font-size:var(--fs-11)}
.b2b-avg{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:10px}
.b2bv textarea{width:100%;padding:8px 10px;border:1px solid var(--border);border-radius:var(--r-10);background:var(--surface);font:var(--fw-medium) var(--fs-13) var(--font);color:var(--ink);resize:vertical}
.b2b-rules{margin:0;padding-left:18px;display:flex;flex-direction:column;gap:6px;font-size:var(--fs-13)}
.b2b-mrow{display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-top:8px}
.b2b-mrow>b{width:48px}
.b2b-mo{height:30px;min-width:44px;border:1px solid var(--border);border-radius:var(--r-8);background:var(--surface);color:var(--muted);font:var(--fw-medium) var(--fs-12-5) var(--font);cursor:pointer}
.b2b-mo.on{border-color:var(--accent);background:var(--accent);color:var(--btn-solid-fg)}
.b2b-tg td,.b2b-tg th{padding-left:2px !important;padding-right:2px !important}
.b2b-plist{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:6px}
.b2b-prow{display:flex;align-items:center;gap:8px;padding:8px 10px;border:1px solid var(--border);border-radius:var(--r-10);background:var(--surface);font:inherit;color:var(--ink);text-align:left;cursor:pointer}
.b2b-prow b{flex:1;min-width:0;font-weight:var(--fw-semibold);font-size:var(--fs-12-5)}
.b2b-prow span{font-size:var(--fs-11-5)}
.b2b-th{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:10px;align-items:end}
.b2b-th .fld input{width:100%}
.b2b-rep{gap:10px}
.b2b-rep .crm-tbar .pp-chk{height:auto}
.b2b-chips{display:flex;gap:12px;flex-wrap:wrap}
.b2b-tpl{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:16px;align-items:start}
.b2b-phone{padding:12px;border-radius:var(--r-12);background:var(--surface-2)}
.b2b-phone p{margin:0;padding:10px 12px;border-radius:var(--r-10);background:var(--surface);font-size:var(--fs-13);line-height:1.5}
.b2b-phone small{display:block;text-align:right;margin-top:4px;font-size:var(--fs-11);color:var(--muted)}
.b2b-dl{display:grid;grid-template-columns:auto 1fr;gap:6px 14px;margin:0;font-size:var(--fs-13)}
.b2b-dl dt{color:var(--muted)}
.b2b-dl dd{margin:0;font-weight:var(--fw-semibold)}
.b2b-pf-host{display:flex;flex-direction:column;gap:14px}
.hlp-kpis.b2b-k5 > div:nth-child(-n+5){border-bottom:1px solid var(--border)}
.hlp-kpis.b2b-k5 > div:nth-child(n+6){border-top:0}
.b2b-w3.b2b-w2{grid-template-columns:repeat(2,minmax(0,1fr))}
.crm-t.b2b-cit th:nth-child(8),.crm-t.b2b-cit td:nth-child(8){padding-left:20px}
.b2b-fnb{grid-template-columns:minmax(0,2fr) minmax(0,3fr);align-items:stretch}
.b2b-fnbs{justify-content:center;padding:16px;border-radius:var(--r-12);background:var(--surface-2)}
.b2b-fnbs small{font-size:var(--fs-12);color:var(--muted)}
.b2b-mp td.muted b{font-weight:var(--fw-medium)}
.b2b-lbar .crm-tbar{align-items:center}
.crm-t.b2b-ll th:last-child,.crm-t.b2b-ll td:last-child{padding-left:28px}
.b2b-ld{width:min(960px,94vw)}
.b2b-ldh{gap:8px}
.b2b-ld .hp-h .btn-ghost{width:auto;height:28px;padding:0 10px;display:inline-flex;border-radius:var(--btn-radius);color:var(--btn-ghost-fg)}
.b2b-ldh small{display:block;margin-top:2px;font-size:var(--fs-12)}
.b2b-lds{display:flex;flex-direction:column;gap:10px;padding:12px;border-radius:var(--r-12)}
.b2b-kv{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}
.b2b-kv>div{display:flex;flex-direction:column;gap:2px;padding:8px 10px;border-radius:var(--r-8);background:var(--surface-2);min-width:0}
.b2b-kv small{font-size:var(--fs-11);font-weight:var(--fw-semibold);letter-spacing:.04em;text-transform:uppercase;color:var(--muted)}
.b2b-kv b{font-size:var(--fs-13);overflow-wrap:anywhere}
.b2b-jr{margin:0;padding:0;list-style:none}
.b2b-jr li{display:flex;flex-direction:column;gap:2px;padding:6px 0 6px 12px;border-left:2px solid var(--accent-line)}
.b2b-jr small{font-size:var(--fs-12);color:var(--muted)}
.b2b-lds .crm-inb{flex-wrap:wrap;align-items:flex-end}
.b2b-lds > .btn-solid,.b2b-lds > .btn-ghost{align-self:flex-start}
.b2b-ia{white-space:nowrap}
.b2b-ia .b2b-icb+.b2b-icb,.b2b-act .b2b-icb{margin-left:4px}
.crm-t.b2b-nl th:nth-child(3),.crm-t.b2b-nl td:nth-child(3){padding-right:20px}
.crm-t.b2b-nl th:nth-child(4),.crm-t.b2b-nl td:nth-child(4){padding-left:28px}
.b2b-pd{max-width:240px}
.b2b-dtw{position:relative;display:block}
.b2b-dtw input{width:100%;padding-right:36px}
.b2b-dtw svg{position:absolute;right:12px;top:50%;transform:translateY(-50%);color:var(--muted);pointer-events:none}
.b2b-dtw input::-webkit-calendar-picker-indicator{position:absolute;right:0;width:40px;height:100%;opacity:0;cursor:pointer}
.b2b-rck{align-items:center}
.b2b-rck .hlp-kpis{display:inline-grid;margin:0}
.hlp-kpis.b2b-k3r{grid-template-columns:repeat(3,auto)}
.hlp-kpis.b2b-k2r{grid-template-columns:repeat(2,auto)}
.b2b-rcg th{text-align:center;border-bottom:1px solid var(--border)}
.b2b-rcd td{background:var(--surface-2)}
.b2b-rcx{display:inline-flex;align-items:center;gap:6px;padding:0;border:0;background:none;font:inherit;color:var(--ink);cursor:pointer}
.b2b-rcx[aria-expanded="false"] svg{transform:rotate(-90deg)}
.b2b-rcp{display:inline-flex;align-items:center;justify-content:flex-end;gap:6px;width:100%}
.b2b-rcp .crm-prog{display:block;flex:none;width:56px}
.b2b-rcp .crm-prog.good i{background:var(--good-fg)}
.b2b-rct td.good{color:var(--good-fg)}
.b2b-rct td.bad{color:var(--act-fg)}
.b2b-utr{overflow-wrap:anywhere}
.b2b-sk{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:12px}
.b2b-skc{display:flex;flex-direction:column;gap:4px;padding:12px 14px;border-radius:var(--r-12);min-width:0}
.b2b-skt{display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;color:var(--accent)}
.b2b-skt em{font-style:normal;font-size:var(--fs-12);font-weight:var(--fw-semibold)}
.b2b-skt em.good{color:var(--good-fg)}
.b2b-skt em.bad{color:var(--act-fg)}
.b2b-skc>small{font-size:var(--fs-12);color:var(--muted)}
.b2b-skc>b{font-size:var(--fs-18);font-weight:var(--fw-bold)}
.b2b-skf{display:flex;align-items:flex-end;justify-content:space-between;gap:8px}
.b2b-skf small{font-size:var(--fs-11-5);color:var(--muted);white-space:nowrap}
.b2b-spk{flex:none;width:55%;height:30px}
.b2b-spk path{fill:none;stroke:var(--accent);stroke-width:1.5;vector-effect:non-scaling-stroke}
.b2b-spk.g path{stroke:var(--good-fg)}
.b2b-srv{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:16px;align-items:center}
.b2b-srv>div:first-child{display:flex;flex-direction:column;gap:4px}
.b2b-srl{width:100%;height:120px;margin-top:12px}
.b2b-srs{display:flex;flex-direction:column;align-items:center;gap:6px}
.b2b-dn{position:relative;display:grid;place-items:center;flex:none}
.b2b-dn svg{position:absolute;inset:0;width:100%;height:100%;transform:rotate(-90deg)}
.b2b-dn circle{fill:none;stroke-width:16}
.b2b-dn .k{stroke:var(--surface-2)}
.b2b-dn .luxuria,.b2b-dn .conf{stroke:var(--accent)}
.b2b-dn .select{stroke:var(--good-fg)}
.b2b-dn .hostel,.b2b-dn .fail{stroke:var(--act-fg)}
.b2b-dn span{position:relative;display:flex;flex-direction:column;align-items:center;line-height:1.2}
.b2b-dn b{font-size:var(--fs-14);font-weight:var(--fw-bold)}
.b2b-dn small{font-size:var(--fs-11);color:var(--muted)}
.b2b-sfn{display:grid;grid-template-columns:minmax(0,1.6fr) minmax(0,1fr);gap:12px;align-items:center}
.b2b-sfb{display:flex;flex-direction:column;align-items:center;gap:6px}
.b2b-sfb i{display:block;height:24px;min-width:40px;border-radius:var(--r-4);background:var(--accent)}
.b2b-lg{margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:8px}
.b2b-lg li{display:flex;align-items:center;gap:8px;font-size:var(--fs-12-5)}
.b2b-lg li b{margin-left:auto}
.b2b-lg small{color:var(--muted);font-weight:var(--fw-medium)}
.b2b-lg.b2b-lgi{flex-direction:row;gap:14px}
.b2b-sbd{display:flex;align-items:center;gap:16px}
.b2b-sbd .b2b-lg{flex:1;min-width:0}
.b2b-nvl{width:100%;height:70px;margin-top:10px}
.b2b-nvl path{fill:none;stroke-width:2;vector-effect:non-scaling-stroke}
.b2b-nvl .n{stroke:var(--good-fg)}
.b2b-nvl .r{stroke:var(--accent)}
.b2b-nvx{display:flex;justify-content:space-between}
.b2b-nvx small{font-size:var(--fs-11);color:var(--muted)}
.b2b-gg{position:relative;width:160px;margin:0 auto}
.b2b-gg svg{display:block;width:100%}
.b2b-gg path{fill:none;stroke-width:9;stroke-linecap:round}
.b2b-gg .k{stroke:var(--surface-2)}
.b2b-gg .v{stroke:var(--good-fg)}
.b2b-gg span{position:absolute;left:0;right:0;bottom:0;display:flex;flex-direction:column;align-items:center}
.b2b-gg b{font-size:var(--fs-20);font-weight:var(--fw-bold)}
.b2b-gg small{font-size:var(--fs-11-5);color:var(--muted)}
@media (max-width:1400px){.b2b-sk{grid-template-columns:repeat(3,minmax(0,1fr))}.b2b-kv{grid-template-columns:repeat(3,minmax(0,1fr))}.hlp-kpis.b2b-k6{grid-template-columns:repeat(3,minmax(0,1fr))}.hlp-kpis.b2b-k6 div:nth-child(n+4){border-top:1px solid var(--border)}.hlp-kpis.b2b-k6 div:nth-child(4){border-left:0}.b2b-avg{grid-template-columns:repeat(3,minmax(0,1fr))}}
.chip.band-top{`);

fs.writeFileSync(file, s);
console.log('ok views', VIEWS.length, 'size', s.length);
