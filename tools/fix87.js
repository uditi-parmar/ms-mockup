// B2C CRM, second pass from live MS (read 4 Dec 2026, look only).
// Overview: every widget full width and stacked, scorecard with all live columns, Revenue Summary as live,
//   Revenue vs target graph and a daily bar chart, agent-wise revenue with fixed columns, calls answered with data.
// Leads: Open leads (30 cards per stage, call icon, lead popup), Archived, Templates (moved from Settings).
// Bookings: My bookings (all 836 rows, All eZee bookings and Discounts tabs with data, no pipeline panel,
//   refresh icon for Sync from eZee), Guest Receipts (Summary, All, To allocate, Allocated, Unpaid bookings).
// Performance: Running Numbers as live (quarter table and location by month, one period at a time so it fits),
//   Portfolio cards with photos. Sessions replaces Discounts. Settings: Settings and Meta leads only.
// Agent and guest names, phone numbers, references and usernames are made up. Figures, properties, dates live.
// Usage: node tools/fix87.js mms-home.html
const fs = require('fs'), path = require('path');
const file = process.argv[2]; let s = fs.readFileSync(file, 'utf8');
if (s.includes('/* fix87')) { console.error('already applied'); process.exit(1); }
const DATA = path.join(__dirname, 'fix87-data');
const rep = (a, b, n = 1) => { const c = s.split(a).length - 1; if (c !== n) throw new Error(`expected ${n}x, got ${c}: ${a.slice(0, 90)}`); s = s.split(a).join(b); };
const I = (id, c = 'ic-s') => `<svg class="i${c ? ' ' + c : ''}"><use href="#${id}"/></svg>`;
const dash = '<span class="na">-</span>';
const A = n => `Agent ${n}`;
const ph = n => `90000${String(10000 + n)}`;
const td = (v, cls = '') => `<td${cls ? ` class="${cls}"` : ''}>${v === '—' || v === '-' ? dash : v}</td>`;
const tn = (v, cls = '') => td(v, ('r num ' + cls).trim());
const cg = w => w ? `<colgroup>${w.map(x => `<col style="width:${x}%">`).join('')}</colgroup>` : '';
const th = h => h.startsWith('>') ? `<th class="r">${h.slice(1)}</th>` : h.startsWith('|') ? `<th class="gl">${h.slice(1)}</th>` : `<th>${h}</th>`;
const tbl = (cls, head, rows, foot = '', w = null) => `<div class="tbl-wrap"><table class="compact${cls ? ' ' + cls : ''}${w ? ' crm-fix' : ''}">${cg(w)}<thead><tr>${head.map(th).join('')}</tr></thead><tbody>${rows.join('')}</tbody>${foot ? `<tfoot>${foot}</tfoot>` : ''}</table></div>`;
const kp = (cls, items) => `      <div class="hlp-kpis ${cls} card">${items.map(k => `<div><small>${k[0]}</small><b class="num${k[3] ? ' ' + k[3] : ''}">${k[1]}</b>${k[2] ? `<em>${k[2]}</em>` : ''}</div>`).join('')}</div>\n`;
const seg = (label, btns, attr = 'data-cp', msg = '', on = 0) => `<div class="pp-seg crm-seg" role="group" aria-label="${label}"${msg ? ` data-msg="${msg}"` : ''}>${btns.map((b, i) => `<button type="button"${i === on ? ' class="on"' : ''}${attr && b[1] ? ` ${attr}="${b[1]}"` : ''}>${b[0]}</button>`).join('')}</div>`;
const V = (id, crumb, h1, note, body, ctl = '') => `    <main class="content view mtv crmv" id="view-${id}" hidden>
      <section class="f-head">
        <div><div class="crumb">B2C CRM <span>/</span> ${crumb}</div><h1>${h1}</h1><p class="mt-note">${note}</p></div>${ctl ? `\n        <div class="hlp-ctl">${ctl}</div>` : ''}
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
const rupee = v => v === '—' ? '—' : '₹' + v;
const sel = (label, opts, cls = '') => `<label class="fld${cls ? ' ' + cls : ''}"><span>${label}</span><select>${opts.map(o => `<option>${o}</option>`).join('')}</select></label>`;
let G = 0; const guest = () => `Guest ${++G}`;

/* ================= Overview (live /crm, 4 Dec 2026) ================= */
// By agent · Today: [agent, calls, bookings, conversion, revenue, avg]
const TODAY = [[10, 0, 0, 'Missing', '0', '—'], [1, 0, 0, 'Missing', '0', '—'], [11, 0, 0, 'Missing', '0', '—'], [12, 0, 0, 'Missing', '0', '—'], [13, 0, 0, 'Missing', '0', '—'], [2, 12, 1, '8.3%', '3,166', '3,166'], [3, 2, 0, '0%', '0', '—'], [4, 0, 0, 'Missing', '0', '—'], [14, 0, 0, 'Missing', '0', '—'], [5, 8, 0, '0%', '0', '—'], [15, 0, 0, 'Missing', '0', '—'], [16, 0, 0, 'Missing', '0', '—'], [6, 4, 0, '0%', '0', '—'], [7, 0, 0, 'Missing', '0', '—'], [17, 0, 0, 'Missing', '0', '—'], [18, 0, 0, 'Missing', '0', '—'], [8, 9, 0, '0%', '0', '—'], [9, 0, 0, 'Missing', '0', '—'], [19, 0, 0, 'Missing', '0', '—'], [20, 0, 0, 'Missing', '0', '—'], [21, 0, 0, 'Missing', '0', '—']];
const ovToday = tbl('crm-t', ['Agent', '>Calls', '>Bookings', '>Conversion', '>Revenue (net)', '>Avg booking', '|Remark'],
  TODAY.map(r => `<tr><td><span class="nm">${A(r[0])}</span></td>${tn(String(r[1]), r[1] ? '' : 'muted')}${tn(String(r[2]), r[2] ? '' : 'muted')}${tn(r[3], r[3] === 'Missing' ? 'muted' : '')}${tn(rupee(r[4]), r[4] === '0' ? 'muted' : '')}${tn(rupee(r[5]))}<td class="gl">${chip('OK', 'good')}</td></tr>`),
  `<tr><td>Total</td>${tn('35')}${tn('1')}${tn('2.9%')}${tn('₹3,166')}${tn('₹3,166')}<td class="gl">0 to fix</td></tr>`, [24, 11, 11, 12, 13, 13, 16]);
// Month view: [date, calls, bookings, cancelled, conversion, revenue, guests]
const MV = [['4 Dec', 35, 1, '—', '2.9%', '3,166', 1], ['3 Dec', 255, 12, '—', '4.7%', '1,41,300', 11], ['2 Dec', 224, 16, 6, '7.1%', '2,34,793', 15], ['1 Dec', 250, 17, 4, '6.8%', '1,78,507', 16]];
const ovMonth = tbl('crm-t', ['Date', '>Calls', '>Bookings', '>Cancelled', '>Conversion', '>Revenue (net)', '|Guests'],
  MV.map(r => `<tr><td class="num">${r[0]}</td>${tn(String(r[1]))}${tn(String(r[2]))}${tn(String(r[3]))}${tn(r[4])}${tn('₹' + r[5])}<td class="wrap gl">${Array.from({ length: r[6] }, guest).join(', ')}</td></tr>`),
  `<tr><td>Total</td>${tn('764')}${tn('46')}${tn('10*')}${tn('6%')}${tn('₹5,57,766')}<td></td></tr>`, [9, 8, 8, 8, 9, 11, 47]);
// Agent scorecard: [agent, pending, booked, elsewhere, lost, noresp, hold, total, conv, days, daily, revenue, perbooking]
const SC = [[1, 106, 1, 11, 30, 2, 1, 140, 0.71, 3, '46.7', '24,995', '24,995'], [2, 29, 4, 8, 24, 14, 33, 88, 4.55, 3, '29.3', '15,831', '3,958'], [3, 17, 3, 2, 7, 0, 0, 27, 11.11, 3, '9.0', '32,549', '10,850'], [4, 44, 6, 12, 19, 0, 14, 83, 7.23, 2, '41.5', '45,919', '7,653'], [5, 32, 5, 9, 21, 2, 36, 94, 5.32, 3, '31.3', '1,03,794', '20,759'], [6, 23, 3, 3, 35, 4, 17, 78, 3.85, 3, '26.0', '75,412', '25,137'], [7, 56, 4, 7, 26, 0, 11, 97, 4.12, 2, '48.5', '28,076', '7,019'], [8, 50, 6, 7, 24, 5, 10, 91, 6.59, 3, '30.3', '94,090', '15,682'], [9, 29, 4, 5, 24, 0, 10, 66, 6.06, 2, '33.0', '45,102', '11,275']];
const cv = v => `<span class="${v >= 10 ? 'ok' : v >= 5 ? 'warn' : 'bad'}">${v.toFixed(2)}%</span>`;
const ovScore = tbl('crm-t crm-sc', ['Name', '>Pending calls', '>Booked', '>Booked elsewhere', '>Lost', '>No response', '>On hold', '>Total leads', '>Running conv. %', '>Working days', '>Daily avg leads', '>Total revenue', '>Per booking avg'],
  SC.map(r => `<tr><td><span class="nm">${A(r[0])}</span></td>${[1, 2, 3, 4].map(i => tn(String(r[i]))).join('')}${tn(String(r[5]), r[5] >= 5 ? 'bad' : '')}${tn(String(r[6]))}${tn(String(r[7]))}<td class="r num">${cv(r[8])}</td>${tn(String(r[9]))}${tn(r[10])}${tn('₹' + r[11])}${tn('₹' + r[12])}</tr>`),
  `<tr><td>Total</td>${['386', '36', '64', '210', '27', '132', '764', '4.71%', '—', '31.8', '₹4,65,767', '₹12,938'].map(v => tn(v)).join('')}</tr>`, [15, 7, 6, 8, 5, 7, 6, 7, 8, 7, 7, 9, 8]);
const scLegend = `<div class="crm-leg">${chip('10%+ good', 'good')}${chip('5 to 10% watch', 'watch')}${chip('under 5% low conversion', 'act')}<span class="crm-legn"><b class="bad">red</b> No Response = 5 or more</span></div>`;
// Sales agent scorecard (Dec): [agent, allocated, booked, conv, leads/day, late]
const SAS = [[4, 172, 14, '8.1%', '86 / 50* · 2d', 2], [1, 143, 3, '2.1%', '47.7 / 50* · 3d', 1], [8, 103, 7, '6.8%', '51.5 / 50* · 2d', 0], [7, 102, 4, '3.9%', '51 / 50* · 2d', 0], [2, 98, 3, '3.1%', '49 / 50* · 2d', 0], [5, 95, 5, '5.3%', '47.5 / 50* · 2d', 0], [6, 88, 4, '4.5%', '44 / 50* · 2d', 0], [9, 81, 3, '3.7%', '40.5 / 50* · 2d', 1]];
const ovSas = tbl('crm-t', ['Person', '>Allocated', '>Booked', '>Conversion', '>Leads / day', '>Late (&gt;30 min)', '>Unapproved leave'],
  [`<tr class="lr-grp"><td colspan="7"><b>Executive</b> <span class="muted">8 people</span></td></tr>`, ...SAS.map(r => `<tr><td><span class="nm">${A(r[0])}</span></td>${tn(String(r[1]))}${tn(String(r[2]))}${tn(`<span class="bad">${r[3]}</span> / 11.5%*`)}${tn(r[4])}${tn(`${r[5]} / 5*`)}${tn('0 / 0*')}</tr>`)], '', [22, 11, 10, 15, 16, 13, 13]);
// OKR Today: [agent, leads, revenue, conv, leftover, leaves, late wk]
const TT = [[7, 0, '0', '3.9%', 0, 0, 1], [6, 5, '0', '7.4%', 2, 0, 0], [13, 0, '0', '0%', 0, 0, 0], [5, 14, '0', '7.4%', 5, 0, 0], [8, 13, '0', '6.1%', 6, 0, 0], [1, 0, '0', '3.4%', 14, 0, 1], [4, 0, '0', '10.5%', 0, 0, 5], [3, 16, '0', '10.3%', 12, 0, 3], [2, 15, '3,325', '9.3%', 5, 0, 1], [9, 0, '0', '7.9%', 0, 0, 2], [18, 0, '0', '0%', 0, 2, 2]];
const ovTT = tbl('crm-t', ['Agent', '>Leads today / 50', '>Revenue today / ₹1,00,000', '>Conversion / 11.5%', '>Leftover / 0', '>Leaves / 0', '>Late wk / 5', '>Shift hrs / 9'],
  TT.map(r => `<tr><td><span class="nm">${A(r[0])}</span></td>${tn(String(r[1]))}${tn('₹' + r[2], r[2] === '0' ? 'muted' : '')}${tn(r[3])}${tn(String(r[4]), r[4] ? 'bad' : '')}${tn(String(r[5]), r[5] ? 'bad' : '')}${tn(String(r[6]), r[6] >= 5 ? 'bad' : '')}${tn('—')}</tr>`), '', [18, 11, 14, 12, 11, 10, 11, 13]);
// Agent wise revenue (Dec, eZee actuals): [agent, achieved, %, count, avg]
const AWR = [[4, '5,54,120', 37, 25, '22,165'], [2, '5,09,895', 34, 21, '24,281'], [9, '4,92,366', 33, 27, '18,236'], [8, '3,51,631', 23, 21, '16,744'], [5, '3,02,793', 20, 17, '17,811'], [6, '1,53,171', 10, 10, '15,317'], [1, '1,21,156', 8, 11, '11,014'], [3, '84,450', 6, 7, '12,064'], [7, '82,529', 6, 7, '11,790'], ...[22, 10, 11, 12, 13, 23, 24, 14, 15, 16, 17, 18, 19, 20, 21].map(n => [n, '0', 0, '—', '—'])];
const ovAwr = tbl('crm-t crm-aw', ['>#', 'Agent name', 'Achieved (₹)', '>Achieved %', '>BK count', '>AvgB value (₹)', '>Target (₹)'],
  AWR.map((r, i) => `<tr><td class="r num">${i + 1}</td><td><span class="nm">${A(r[0])}</span></td><td class="num"><span class="crm-awv">₹${r[1]}</span><span class="lh-bar"><i style="width:${r[2]}%"></i></span></td><td class="r">${chip(r[2] + '%', 'act')}</td>${tn(r[3])}${tn(rupee(r[4]))}${tn('₹15,00,000')}</tr>`), '', [6, 24, 24, 12, 10, 12, 12]);
// Calls answered vs total: [agent, today ans/total/%, thu, wed, 3-day ans/total/%/talk, mtd ans/total/%/talk]
const CA = [[2, [0, 31, '0%'], [0, 202, '0%'], [0, 204, '0%'], [0, 437, '0%', '—'], [0, 554, '0%', '—']], [8, [0, 32, '0%'], [0, 201, '0%'], [2, 215, '1%'], [2, 448, '0%', '14m 55s'], [4, 577, '1%', '23m 41s']], [5, [0, 30, '0%'], [1, 155, '1%'], [1, 169, '1%'], [2, 354, '1%', '10m 46s'], [2, 486, '0%', '10m 46s']], [6, [0, 36, '0%'], [8, 190, '4%'], [0, 262, '0%'], [8, 488, '2%', '40m 29s'], [13, 613, '2%', '58m 58s']], [9, [0, 36, '0%'], [8, 183, '4%'], [0, 262, '0%'], [8, 481, '2%', '19m 20s'], [18, 611, '3%', '1h 2m']], [4, [0, 36, '0%'], [13, 146, '9%'], [0, 201, '0%'], [13, 383, '3%', '49m 51s'], [26, 492, '5%', '1h 42m']], [7, [0, 0, '—'], [4, 149, '3%'], [29, 216, '13%'], [33, 365, '9%', '44m 52s'], [34, 578, '6%', '45m 50s']], ['Team', [0, 37, '0%'], [34, 320, '11%'], [32, 411, '8%'], [66, 768, '9%', '3h 0m'], [97, 1088, '9%', '5h 5m']]];
const caCells = g => g.map((v, i) => tn(String(v), (i === 0 && v === 0) || v === '—' ? 'muted' : '')).join('');
const ovCalls = `<div class="tbl-wrap"><table class="compact crm-t crm-ca crm-fix">${cg([12, 4.5, 5, 4.5, 4.5, 5, 4.5, 4.5, 5, 4.5, 4.5, 5, 4.5, 7, 4.5, 5, 4.5, 7])}<thead><tr><th rowspan="2">Agent name</th><th class="c" colspan="3">Today (Fri 4)</th><th class="c" colspan="3">Thu 3</th><th class="c" colspan="3">Wed 2</th><th class="c" colspan="4">3-day</th><th class="c" colspan="4">Month to date</th></tr><tr>${'<th class="r">Ans</th><th class="r">Total</th><th class="r">Ans %</th>'.repeat(3)}${'<th class="r">Ans</th><th class="r">Total</th><th class="r">Ans %</th><th class="r">Talk</th>'.repeat(2)}</tr></thead><tbody>${CA.map(r => `<tr${r[0] === 'Team' ? ' class="crm-tot"' : ''}><td>${r[0] === 'Team' ? 'Team' : `<span class="nm">${A(r[0])}</span>`}</td>${caCells(r[1])}${caCells(r[2])}${caCells(r[3])}${caCells(r[4])}${caCells(r[5])}</tr>`).join('')}</tbody></table></div>`;
// Revenue vs target (Dec 2026, day by day, by stay date): cumulative actual reaches ₹26,52,111 on 31 Dec; dashed line is the target.
const TGT = 14618912, ACT = 2652111;
const W8 = Array.from({ length: 31 }, (_, i) => 1 + 0.6 * Math.abs(Math.sin(i * 1.7)) + (i === 13 || i === 25 ? 1.6 : 0));
const WS = W8.reduce((a, b) => a + b, 0); let acc = 0;
const CUM = [0, ...W8.slice(1).map(w => (acc += w / (WS - W8[0]) * ACT))];
const gx = d => (d / 30 * 300).toFixed(1), gy = v => (100 - v / TGT * 100).toFixed(2);
const lineD = CUM.map((v, i) => `${i ? 'L' : 'M'}${gx(i)} ${gy(v)}`).join('');
const revRow = `<div class="crm-rv2">
          <section class="card crm-rvc" aria-labelledby="crm-rv-h"><div class="crm-rvh"><b id="crm-rv-h">Revenue vs target</b><span class="muted">· Dec 2026, day by day</span><span class="crm-sp"></span><span class="bad">Behind pace · ₹1,46,18,912 expected by today</span></div>
            <div class="crm-rg"><div class="crm-rgy">${['₹1,46,18,912', '₹1,09,64,184', '₹73,09,456', '₹36,54,728', '₹0'].map(t => `<span>${t}</span>`).join('')}</div>
            <div class="crm-rgp"><div class="crm-rgb"><svg viewBox="0 0 300 100" preserveAspectRatio="none" role="img" aria-label="Actual revenue for December against the straight-line target. Actual reaches ₹26,52,111, 18% of the ₹1,46,18,912 target."><path class="g" d="M0 0H300M0 25H300M0 50H300M0 75H300M0 100H300"/><path class="t" d="M0 100L300 0"/><path class="l" d="${lineD}"/></svg><i class="crm-rgd" style="bottom:18.14%"></i></div>
            <div class="crm-rgx"><span>1</span><span>31</span></div></div></div>
          </section>
          <section class="card crm-rvc" aria-labelledby="crm-tg-h"><div class="crm-rvh"><b id="crm-tg-h">Target</b></div>
            <div class="crm-ring"><svg viewBox="0 0 120 120" role="img" aria-label="18% of the ₹1,46,18,912 target achieved"><circle class="k" cx="60" cy="60" r="48"/><circle class="v" cx="60" cy="60" r="48" stroke-dasharray="${(2 * Math.PI * 48 * 0.1814).toFixed(1)} 400"/></svg><span><b>18%</b><small>of ₹1,46,18,912</small></span></div>
            <div class="crm-rgs"><div><small>Remaining</small><b class="num">₹1,19,66,800</b></div><div><small>Needed per day</small><b class="num">₹1,19,66,800</b></div></div>
          </section>
        </div>`;
const ovBody = `${panel('crm-tc-h', 'Team Calls Summary', 'chart', `<div class="hlp-kpis card crm-in">${[['Total calls', '35', 'unique customers (leads)'], ['Booking count', '1', 'each booking counts'], ['Conversion %', '2.9%', 'bookings ÷ calls'], ['Total revenue', '₹3,166', 'Net (pre-tax)'], ['Avg booking value', '₹3,166', 'revenue ÷ bookings']].map(k => `<div><small>${k[0]}</small><b class="num">${k[1]}</b><em>${k[2]}</em></div>`).join('')}</div>`, seg('Period', [['Daily'], ['Weekly'], ['Monthly']], '', 'Weekly and Monthly regroup the same calls and bookings.'), 'Whole team, by booking date')}${panel('crm-ba-h', 'By agent · Today', 'users', ovToday)}${panel('crm-mv-h', 'Month view · whole team', 'cal', ovMonth + '\n        <p class="mt-note">* cancelled bookings are not counted in conversion.</p>', sel('Month', ['December 2026', 'November 2026', 'October 2026']))}      <section class="f-head crm-sub"><div><h2>Sales Dashboard</h2><p class="mt-note">All data · updated just now · ${chip('Live', 'good')}</p></div><div class="hlp-ctl">${btn('Export CSV', 'Exports the Sales Dashboard as CSV.', 'down')}${btn('Sync eZee', 'Pulls the latest bookings from eZee for the current quarter.', 'refresh')}${btn('Import file', 'Upload the eZee CRS BookingList to refresh these numbers.', 'file')}${btn('Customize widgets', 'Show, hide and reorder the dashboard widgets.', 'grid')}</div></section>
${panel('crm-as-h', 'Agent scorecard · December so far (1 to 4 Dec)', 'users', scLegend + ovScore, seg('Agents', [['Active (9)'], ['Inactive (0)'], ['All (9)']], '', 'All 9 agents are active, so every view shows the same rows.') + sel('Period', ['This month', 'Last month', 'This quarter'], 'crm-nolab'))}${panel('crm-tp-h', 'Team productivity', 'trend', `<div class="hlp-kpis card crm-in crm-k5">${[['Total calls', '8,575'], ['Booking count', '425'], ['Average booking value', '₹13,074'], ['Conversion %', '5.00%'], ['Total revenue', '₹55,56,350']].map(k => `<div><small>${k[0]}</small><b class="num">${k[1]}</b></div>`).join('')}</div>`, seg('Period', [['Daily'], ['Weekly'], ['Monthly']], '', 'Weekly and Monthly regroup the same totals.'), 'Overall performance')}${panel('crm-rs-h', 'Revenue Summary · Dec 2026', 'wallet', `<div class="hlp-kpis card crm-in hr-k6 crm-rsk">${[['Total revenue', '₹1,46,18,912'], ['Total achieved', '₹26,52,111'], ['Achieved %', '18.14%'], ['Booking count', '146'], ['Avg booking value', '₹18,165']].map(k => `<div><small>${k[0]}</small><b class="num">${k[1]}</b></div>`).join('')}<div class="crm-rem"><small>Remaining</small><b class="num">₹1,19,66,800</b><em>Target: ₹1,46,18,912</em><span class="crm-prog" role="img" aria-label="18.14% of the December target achieved"><i style="width:18.14%"></i></span><em class="crm-remp num">18.14%</em></div></div>
        ${revRow}`, seg('Period', [['Monthly'], ['Quarterly'], ['Annually']], '', 'Quarterly and Annually show the same figures for the quarter and the year.'))}${panel('crm-tt-h', 'Target tracker', 'meter', `<div class="hlp-kpis card crm-in hr-k7">${[['Daily revenue (excl. tax)', '₹1,00,000'], ['Daily leads', '50'], ['Conversion %', '11.5%'], ['Leftover leads', '0'], ['Unapproved leaves', '0'], ['Late arrivals / wk', '5'], ['Shift duration', '9 hrs']].map(k => `<div><small>${k[0]}</small><b class="num">${k[1]}</b></div>`).join('')}</div>`, btn('Edit targets', 'Edit the OKR targets for the team.', 'pen'), 'OKR tracker: target vs actual')}${panel('crm-sa-h', 'Sales agent scorecard · December 2026', 'crown', ovSas, '', 'Targets from goals for November 2026 (this month’s goals are not set yet). * is the target.')}${panel('crm-td-h', 'Today', 'clock', ovTT + '\n        <p class="mt-note">Leaves are pending this month. Late is the last 7 days against shift start plus grace. Shift hrs is today’s first in to last out. Sourced live from HR and attendance.</p>')}${panel('crm-aw-h', 'Agent wise Revenue', 'trend', ovAwr, '<b class="crm-tgt num">Target: ₹3,60,00,000</b>' + seg('Period', [['Monthly'], ['Quarterly']], '', 'Quarterly shows the same agents for the quarter.') + btn('Upload revenue', 'Upload an eZee revenue file.', 'down'))}${panel('crm-ca-h', 'Calls answered vs total', 'phone', ovCalls, `${chip('Live', 'good')}<span class="muted">updated 10:43 am</span>`)}      <p class="mt-note">All values are in INR and exclude taxes unless otherwise mentioned. Agent and guest names are made up.</p>
`;

/* ================= Leads: Open leads (board + popup) ================= */
const LC = require(path.join(DATA, 'leads.js'));
let LN = 0; const LEADS = [];
const CARD = (st, line) => { const [loc, p, calls, mails, d, named, ag, od] = line.split('|'); const n = ++LN; const nm = named === '1' ? guest() : ''; const phn = ph(100 + n);
  const L = { i: LEADS.length, st, nm, ph: phn, loc, p: 'P' + p, c: +calls, m: +mails, d: d === '-' ? '' : d + ' Dec', a: ag ? A(+ag) : '', od: od === '1' }; LEADS.push(L);
  const ic = `${L.m ? `<span class="crm-ic">${I('msg')}${L.m}</span>` : ''}<span class="crm-ic">${I('phone')}${L.c}</span>`;
  return `<div class="bdm-card crm-lc" role="button" tabindex="0" data-ld="${L.i}"><div class="t"><b>${nm || phn}</b><small>${L.d || '-'}</small></div><div class="crm-lr">${nm ? `<span class="crm-ph num">${phn}</span>` : '<span class="crm-ph"></span>'}${L.a ? `<span class="crm-ag">${L.a}</span>` : ''}${ic}</div><div class="ft"><span class="chip na nodot crm-loc">${loc}</span><b class="crm-p p${p}">P${p}</b>${L.od ? `<em class="bad">Overdue</em>` : ''}</div></div>`; };
const board = `<div class="bdm-board crm-board">${Object.entries(LC).map(([st, [cnt, list]]) => `<section class="bdm-col" aria-label="${st}"><header><b>${st}</b><span class="chip na nodot">${cnt.toLocaleString('en-IN')}</span></header><div class="bdm-cards">${list.split('\n').map(l => CARD(st, l)).join('')}</div></section>`).join('')}</div>`;
const SEGOF = loc => /Hostel/.test(loc) ? 'Hostel' : /Luxuria|Verandah|Bagh|Abode|Ranthambore|Koksar/.test(loc) ? 'Luxuria' : /Select|Riverside|Camps|Houseboat/.test(loc) ? 'Select' : '';
const PROPS = [...new Set(LEADS.map(l => l.loc))].sort();
const FUH = { P1: '3h', P2: '4h', P3: '6h', P4: '8h', P5: '12h' };
const step = (lab, v) => `<div class="crm-step"><button type="button" data-step="-1" aria-label="Fewer ${lab}">−</button><input inputmode="numeric" value="${v}" aria-label="${lab}"><button type="button" data-step="1" aria-label="More ${lab}">+</button></div>`;
const leadDlg = `      <dialog class="hlp-photo dre crm-ld" id="crm-ld" aria-labelledby="crm-ld-t">
        <form method="dialog" novalidate>
          <div class="hp-h crm-ldh"><span class="crm-logo" id="crm-ld-lg"><b>Luxuria</b><small>BY MOUSTACHE</small></span><div class="crm-ldn"><div class="crm-ldl"><b id="crm-ld-t">Guest</b><span class="num muted" id="crm-ld-ph"></span>${btn('Call', 'Dials the guest from your phone line.', 'phone', true)}${btn('WA', 'Opens the WhatsApp chat with the guest.', 'msg')}${btn('Send requirement', 'Sends the requirement form to the guest on WhatsApp.', 'file')}</div><small class="hr-s"><i class="crm-dot a"></i><span id="crm-ld-loc"></span></small></div><span class="crm-sp"></span><b class="crm-p" id="crm-ld-p"></b>${btn('Booking builder', 'Opens the booking builder with this lead’s dates and property.', 'arrow', true)}<button type="button" class="crm-ldx" aria-label="Close">${I('x', '')}</button></div>
          <div class="dre-body">
            <div class="crm-lds"><span class="chip watch nodot" id="crm-ld-st"></span><span class="crm-sp"></span>${btn('Copy summary', 'Lead summary copied.', 'clip')}</div>
            <div class="hlp-kpis card crm-in crm-k8"><div><small>First call</small><b id="crm-ld-fc">-</b></div><div><small>Picked by</small><b class="bad" id="crm-ld-pk">Not picked</b></div><div><small>Follow-up</small><b id="crm-ld-fu"></b></div><div><small>Calls</small><b id="crm-ld-c"></b></div><div><small>Last contacted</small><b id="crm-ld-lc"></b></div><div><small>Past stays</small><b>0</b></div><div><small>Lifetime value</small><b>₹0</b></div><div><small>Fav. property</small><b>-</b></div></div>
            <div class="crm-tabs" data-cps>
              ${seg('Lead sections', [['Lead data', 'l'], ['Journey &amp; audit', 'j'], ['Communication &amp; booking', 'c']])}
              <div data-cpp="l">
                <section class="card crm-ldc"><b class="crm-ldt">${I('user')}Guest &amp; requirement</b>
                <div class="dre-row two"><label class="fld"><span>Customer name *</span><input id="crm-ld-nm"></label><div class="fld"><span>Mobile number *</span><div class="crm-inb"><input id="crm-ld-mo" inputmode="tel" aria-label="Mobile number">${btn('Change', 'Enter the new number; the old one stays in the audit trail.')}</div></div>
                <label class="fld"><span>Email</span><input placeholder="guest@example.com"></label>${sel('Customer type', ['Couple', 'Solo', 'Family', 'Group'])}
                <label class="fld"><span>Property *</span><select id="crm-ld-pr">${PROPS.map(o => `<option>${o}</option>`).join('')}</select></label><label class="fld"><span>Total Budget (₹) *</span><input id="crm-ld-bu" inputmode="decimal"></label>
                <label class="fld"><span>Check-in</span><input type="date" value="2026-12-24"></label><label class="fld"><span>Check-out</span><input type="date" value="2026-12-27"></label>
                ${sel('Booking window', ['Just checkin', 'within 12hrs', '0 to 3 days', '4 to 7 days', '8 to 14 days', '15+ days'])}<div class="fld"><span>Adults</span>${step('adults', 2)}</div>
                <div class="fld"><span>Children</span>${step('children', 0)}</div><div class="fld"><span>Priority, auto from property</span><div class="crm-pri"><b class="chip act nodot" id="crm-ld-pp"></b><span class="muted" id="crm-ld-ps"></span></div></div></div>
                <p class="mt-note">Est. deal value: <b id="crm-ld-ev"></b> (total for 3 nights)</p>
                <label class="fld"><span>Alternate properties considered</span><input placeholder="e.g. also asked about Rishikesh, Jaipur"></label>
                <label class="fld crm-tagf"><span>Tags</span><input placeholder="add tag + Enter"></label></section>
                <div class="crm-ld2">
                  <section class="card crm-ldc"><b class="crm-ldt">${I('file')}Notes &amp; call attempts</b>
                  ${tbl('crm-t', ['Date', 'Call type', 'Remarks'], [['04 Dec, 10:38 am', 'Note', 'WhatsApp reply: asked for the price again'], ['04 Dec, 10:28 am', 'Picked', 'Details shared'], ['04 Dec, 10:22 am', 'Note', 'WhatsApp reply: name and property shared'], ['04 Dec, 10:22 am', 'Picked', 'WhatsApp chatbot: guest picked a property (form 1 only; no dates yet).'], ['04 Dec, 10:21 am', 'Note', 'WhatsApp sent (template 2747)'], ['04 Dec, 10:20 am', 'Note', 'Owner changed: Unassigned to the agent, by system']].map(r => `<tr><td class="num">${r[0]}</td><td>${chip(r[1], r[1] === 'Picked' ? 'good' : 'na')}</td><td class="wrap">${r[2]}</td></tr>`), '', [27, 17, 56])}
                  <div class="hlp-ctl crm-ldlog"><button class="chip good nodot" type="button" data-say="Picked call logged.">Log “Picked” call</button><button class="chip act nodot" type="button" data-say="Not picked call logged; follow-up moved.">Log “Not Picked” call</button></div>
                  <div class="fld"><span>Log a follow-up (remark required)</span><div class="crm-inb"><input placeholder="What happened on the follow-up..." aria-label="Follow-up remark"><button class="btn-solid sm" type="button" data-say="Follow-up logged.">Save</button></div></div></section>
                  <section class="card crm-ldc"><b class="crm-ldt">${I('zap')}Pipeline</b>
                  <div class="dre-row two"><label class="fld"><span>Stage</span><select id="crm-ld-sg">${['New Lead', '1st Connect', 'Discussion', 'Window Shopper', 'Booked', 'Lost'].map(o => `<option>${o}</option>`).join('')}</select></label><label class="fld"><span>Assign to agent</span><select id="crm-ld-ag"><option>Unassigned</option>${Array.from({ length: 9 }, (_, i) => `<option>${A(i + 1)}</option>`).join('')}</select></label></div>
                  <div class="fld"><span>Follow-up, auto, reschedule if needed</span><div class="crm-inb"><input type="datetime-local" id="crm-ld-fi" value="2026-12-04T14:21" aria-label="Follow-up">${btn('Reset', 'Follow-up reset to the automatic time.')}</div></div></section>
                </div>
              </div>
              <div data-cpp="j" hidden><ul class="crm-kv">${[['04 Dec, 10:38 am', 'WhatsApp reply logged'], ['04 Dec, 10:22 am', 'Stage changed: New Lead to Discussion'], ['04 Dec, 10:22 am', 'Property picked by the guest on the WhatsApp chatbot'], ['04 Dec, 10:21 am', 'Call logged: Picked'], ['04 Dec, 10:20 am', 'Lead created']].map(r => `<li><span>${r[0]}</span><b>${r[1]}</b></li>`).join('')}</ul></div>
              <div data-cpp="c" hidden><ul class="crm-kv"><li><span>WhatsApp</span><b>11 messages · last 04 Dec, 10:38 am</b></li><li><span>Template sent</span><b>2747 · welcome</b></li><li><span>Booking</span><b>None yet. Use Booking builder to create one.</b></li></ul></div>
            </div>
          </div>
          <div class="he-foot"><button type="button" class="btn-ghost crm-ldx">Cancel</button><button type="button" class="btn-solid crm-lds-save">Save lead</button></div>
        </form>
      </dialog>
`;
// List view: the same leads as rows, stage tabs filter them
const STK = { 'New Lead': 'nl', '1st Connect': 'fc', 'Discussion': 'di', 'Window Shopper': 'ws', 'Booked': 'bk', 'Lost': 'lo' };
const STC = { 'New Lead': 'na', '1st Connect': 'na', 'Discussion': 'watch', 'Window Shopper': 'watch', 'Booked': 'good', 'Lost': 'act' };
const hm = m => { const h = Math.floor(m / 60), mi = m % 60; return `${h > 12 ? h - 12 : h}:${String(mi).padStart(2, '0')} ${h >= 12 ? 'pm' : 'am'}`; };
LEADS.forEach((L, k) => { L.ag = L.a || (L.st === 'New Lead' && k % 3 === 0 ? '' : A(1 + (k * 7) % 9)); });
const listRows = LEADS.map((L, k) => { const day = L.d || '3 Dec', t = hm(713 - (k % 30) * 11 - Math.floor(k / 30) * 3), src = k % 11 === 4 ? 'Reference' : k % 13 === 7 ? 'WhatsApp' : 'IVR';
  const unw = L.st === 'New Lead' && !L.c ? `<span class="muted">Not worked · ${15 + (k % 30) * 2} min</span>` : '';
  return `<tr data-day="${STK[L.st]}"${L.ag ? '' : ' data-un="1"'}><td><b class="crm-p ${L.p.toLowerCase()}">${L.p}</b></td><td><div class="crm-lcu"><span>${L.nm ? `<span class="nm">${L.nm}</span> ` : ''}<span class="num${L.nm ? ' muted' : ''}">+91 ${L.ph}</span></span><button class="btn-ghost sm crm-icb" type="button" data-say="Dials the guest from your phone line." aria-label="Call">${I('phone')}</button></div></td><td class="wrap">${unw}</td><td><span class="chip na nodot crm-loc">${L.loc}</span></td><td>${chip(L.st, STC[L.st])}</td><td>${src}</td><td class="num">${day.padStart(6, '0')}, ${t}</td><td class="num">${L.ag ? `${day.padStart(6, '0')}, ${t}<small class="hr-s">${src === 'Reference' ? 'Manual' : 'Round robin'}</small>` : dash}</td><td>${L.m ? `<span class="crm-ic">${I('msg')}${L.m}</span>` : dash}</td><td><button class="btn-ghost sm" type="button" data-say="Requirement form sent on WhatsApp.">Send</button></td><td>${L.ag ? `<span class="nm">${L.ag}</span>` : '<em class="muted">Unassigned</em>'}</td></tr>`; });
const listTabs = seg('Stage', [['All <small>8,364</small>', 'all'], ['New lead <small>164</small>', 'nl'], ['1st connect <small>367</small>', 'fc'], ['Discussion <small>121</small>', 'di'], ['Window Shopper <small>451</small>', 'ws'], ['Booked <small>1,905</small>', 'bk'], ['Lost <small>5,356</small>', 'lo'], ['Unassigned <small>199</small>', 'un']], 'data-day').replace('crm-seg', 'crm-seg crm-days');
const leadList = `<section class="card panel crm-llist" aria-label="Leads list">${listTabs}
        ${tbl('crm-t crm-ll', ['Pri', 'Customer', 'Status', 'Property', 'Stage', 'Source', 'Created', 'Allocated', 'WA', 'Req. msg', 'Agent'], listRows, '', [4, 17, 9, 13, 10, 7, 10, 10, 5, 6, 9])}</section>`;
const leadsBody = `      <div class="crm-tabs" data-cps>
      <section class="card panel crm-lbar">
        <div class="crm-lctl">${chip('407 follow-ups overdue', 'act')}${chip('203 high-priority', 'watch')}${chip('Capacity 17', 'na')}<input class="crm-srch" type="search" placeholder="Search number..." aria-label="Search number">${btn('Add filter', 'Filter by stage, property, agent, priority or date.', 'plus')}<span class="crm-sp"></span>${chip('Break 1', 'act')}${seg('View', [['Board', 'b'], ['List', 'l']])}<button class="btn-ghost sm" type="button" data-say="Board refreshed." aria-label="Refresh">${I('refresh')}</button>${btn('More', 'Import, export and bulk actions.', 'chevd')}<button class="btn-solid sm" type="button" data-say="Opens the new lead form: number, name, property and source.">${I('plus')}Add lead</button></div>
      </section>
      <div data-cpp="b">${board}
      <p class="mt-note">Click a card to open the lead. P1 to P5 is the property priority. Guest names and numbers are made up.</p></div>
      <div data-cpp="l" hidden>${leadList}
      <p class="mt-note">The 180 leads on the board, newest first. Tab counts are the live totals. Guest names and numbers are made up.</p></div>
      </div>
${leadDlg}`;

/* ================= Bookings: My bookings ================= */
// Live rows 1-46 (4 Dec back to 1 Dec), then rows generated to the same mix for 30 Nov back to 10 Oct (836 in all).
const LIVEBK = '3801,58459,4Dec,3325,0,C,U,4/12,2;1037,60611,4Dec,13386,6693,R,P,3/12,1;13510,41642,7Dec,11601,5800,C,P,3/12,7;258,63543,6Dec,6693,3346,C,P,3/12,7;1739,56620,4Dec,46637,23318,C,P,3/12,5;2770,53431,21Dec,6693,1673,R,P,3/12,4;2334,53346,4Dec,2939,1470,H,P,3/12,4;3811,58563,20Dec,9439,2359,C,P,3/12,4;22,63646,4Dec,5039,2519,H,P,3/12,4;13505,41642,6Dec,10078,5100,H,P,3/12,9;6623,51888,4Dec,7323,3661,R,P,3/12,7;1737,56620,4Dec,32094,16047,C,P,3/12,3;3793,58459,3Dec,6157,4157,R,P,3/12,4;6054,41115,3Dec,26245,15000,C,P,2/12,1;10888,36817,3Dec,4015,0,R,U,2/12,5;3789,58459,24Dec,6425,3500,R,P,2/12,9;6053,41115,21Dec,20079,10000,R,P,2/12,9;3355,58490,9Dec,16629,8315,C,P,2/12,8;6052,41115,2Dec,3863,1932,R,P,2/12,7;1021,60611,5Dec,50014,20000,C,P,2/12,5;5009,52629,4Dec,23810,11905,C,P,2/12,8;8550,41114,2Dec,4031,2016,C,P,2/12,5;13486,41642,11Dec,28658,14329,C,P,2/12,8;6614,51888,5Dec,5354,2677,C,P,2/12,3;3769,58563,6Dec,14646,7323,C,P,2/12,5;35631,29367,4Dec,4534,2267,C,P,2/12,2;22673,29419,2Dec,1698,849,C,P,2/12,8;10884,36817,3Dec,8976,4488,C,P,2/12,5;2753,53431,4Dec,23201,11601,C,P,2/12,8;3756,58563,18Dec,35255,17628,C,P,1/12,6;6607,51888,4Dec,3569,1785,R,P,1/12,8;3753,58563,3Dec,19632,9816,C,P,1/12,6;4812,53443,1Dec,4384,0,R,U,1/12,2;10863,36817,10Dec,10262,5000,R,P,1/12,9;13469,41642,5Dec,14724,7362,C,P,1/12,4;3327,58490,13Jan 2027,23201,11601,C,P,1/12,8;1011,60611,1Dec,3747,0,C,U,1/12,2;12745,30078,11Dec,7475,3738,C,P,1/12,8;10862,36817,2Dec,2677,1338,C,P,1/12,3;4810,53443,12Dec,20524,10262,C,P,1/12,6;13464,41642,1Dec,6157,3078,R,P,1/12,4;71307,29072,3Dec,2674,1337,C,P,1/12,3;13463,41642,4Dec,15496,7748,C,P,1/12,2;71300,29072,1Dec,603,301,C,P,1/12,6;6600,51888,5Dec,4514,2257,C,P,1/12,2;6599,51888,4Dec,3611,1806,C,P,1/12,2';
const HOT = [58459, 60611, 41642, 63543, 56620, 53431, 53346, 58563, 63646, 51888, 41115, 36817, 58490, 52629, 41114, 29367, 29419, 53443, 30078, 29072, 44999, 26548, 63286, 56028, 53493, 47068, 29586, 64006, 63648, 29173, 52255, 29420, 44201, 59269, 63484, 48502, 29304];
let seed = 20261204; const rnd = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const BK = LIVEBK.split(';').map(x => { const r = x.split(','); return [r[0], +r[1], r[2].replace(/^(\d+)([A-Z])/, '$1 $2'), +r[3], +r[4], r[5], r[6], r[7] + '/2026', +r[8], 0]; });
const resNo = {}; for (const h of HOT) resNo[h] = 2000 + Math.floor(rnd() * 60000);
for (let i = 0; BK.length < 836; i++) {
  const dayBack = Math.floor(i / 15.2); const cd = new Date(Date.UTC(2026, 10, 30 - dayBack)); const h = HOT[Math.floor(rnd() * HOT.length)];
  const ci = new Date(cd.getTime() + Math.floor(rnd() * rnd() * 40) * 864e5); const tot = Math.round(800 + rnd() * rnd() * 38000 + (rnd() < .06 ? rnd() * 90000 : 0));
  const st = rnd() < .62 ? 'C' : rnd() < .55 ? 'H' : 'R'; const pay = rnd() < .58 ? 'P' : 'U';
  BK.push([String(resNo[h]--), h, `${ci.getUTCDate()} ${MON[ci.getUTCMonth()]}${ci.getUTCFullYear() > 2026 ? ' 2027' : ''}`, tot, pay === 'P' ? Math.round(tot / 2) : 0, st, pay, `${cd.getUTCDate()}/${cd.getUTCMonth() + 1}/2026`, 1 + Math.floor(rnd() * 9), [60, 140, 230, 310, 400, 480, 560, 650, 730].includes(BK.length) ? 1 : 0]);
}
const inr = v => '₹' + Number(v).toLocaleString('en-IN');
const STN = { C: ['Confirmed', 'good'], H: ['Hold', 'watch'], R: ['Created', 'na'] }, PYN = { P: ['Partial', 'watch'], U: ['Unpaid', 'act'] };
const bkTable = tbl('crm-t crm-bk', ['Reservation', 'Guest', 'Hotel', 'Check-in', '>Total', '>Paid', 'Status', 'Payment', 'Created', 'Created by', 'Actions'],
  BK.map((r, i) => `<tr><td class="num">${r[0]}</td><td><span class="nm">${guest()}</span><small class="hr-s num">${ph(1000 + i)}</small></td><td class="num">${r[1]}</td><td class="num">${r[2]}</td>${tn(inr(r[3]))}${tn(inr(r[4]), r[4] ? '' : 'muted')}<td>${chip(STN[r[5]][0], STN[r[5]][1])}${r[9] ? `<small class="hr-s bad">Wrong source: eZee shows B2C now</small>` : ''}</td><td>${chip(PYN[r[6]][0], PYN[r[6]][1])}</td><td class="num">${r[7]}</td><td>${A(r[8])}</td><td><div class="crm-act"><button class="btn-ghost sm" type="button" data-say="Payment links, advance and receipts for this booking." aria-label="Manage payments" title="Manage payments">${I('card')}</button><button class="btn-ghost sm" type="button" data-say="Pulls this reservation's latest status from eZee." aria-label="Sync from eZee" title="Sync from eZee">${I('refresh')}</button></div></td></tr>`),
  '', [8, 13, 7, 8, 9, 8, 11, 8, 9, 8, 11]);
// All eZee bookings (Bhimtal Select, fetched): 23 New, 25 Cancel
const EZ = Array.from({ length: 48 }, (_, i) => { const nw = i < 23; const d1 = 5 + (i * 7) % 26, n = 1 + (i % 3); const ta = [1, 1, 2, 2, 2, 2, 2, 2, 2, 1, 3, 3, 3, 3, 1, 1, 4, 4, 5, 1, 1, 1, 6][i];
  return `<tr><td class="num">${48210 - i * 3}</td><td>${nw ? (ta ? `<span class="nm">Travel partner ${ta}</span>` : guest()) : guest()}</td><td class="num">${d1} Dec</td><td class="num">${d1 + n > 31 ? d1 + n - 31 + ' Jan' : d1 + n + ' Dec'}</td><td>${chip(nw ? 'New' : 'Cancel', nw ? 'na' : 'act')}</td></tr>`; });
const ezBody = panel('crm-ez-h', 'All eZee bookings', 'table2', `<form class="hlp-ctl" novalidate data-msg="Fetched the latest reservations for this property from eZee.">${sel('Property (hotel code)', ['Bhimtal Select', 'Goa Luxuria', 'Jaipur Hostel', 'Jawai Luxuria', 'Manali Select', 'Mussoorie Select', 'Nainital Select', 'Udaipur Verandah'])}<button class="btn-solid" type="submit">${I('refresh')}Fetch from eZee</button></form>
        ${tbl('crm-t', ['Reservation', 'Guest', 'Check-in', 'Check-out', 'Status'], EZ, '', [16, 36, 16, 16, 16])}
        <p class="mt-note">Bhimtal Select · 48 reservations in eZee: 23 new, 25 cancelled. Guest and partner names are made up.</p>`, '<span class="muted">48 reservations</span>');

/* ================= Bookings: Guest Receipts ================= */
const RCA = '04 Dec 10:37 am,7000.00,A2/2,Paytm/Sales QR,#255 · Sisodia Bagh;04 Dec 10:03 am,22000.00,A3/3,Paytm/Sales QR,#2847 · Varanasi Luxuria;04 Dec 7:37 am,3500.00,A1/1,Paytm/Sales QR,#12723 · Manali Hostel;03 Dec 10:52 pm,6692.86,A1/1,Paytm/Sales QR,#1037 · Rishikesh Select Mohanchatti;03 Dec 10:08 pm,23318.25,A3/3,Paytm/Sales QR,#1739 · Jawai Luxuria;03 Dec 7:38 pm,17000.00,A4/4,Paytm/Sales QR,#1033 · Rishikesh Select Mohanchatti;03 Dec 6:32 pm,1673.00,A1/1,Paytm/Sales QR,#2770 · Mukteshwar Select;03 Dec 6:21 pm,2359.00,A1/1,Paytm/Sales QR,#3811 · Nainital Select;03 Dec 5:11 pm,2519.00,A1/1,Paytm/Sales QR,#22 · Moustache Luxuria Jim Corbett;03 Dec 4:13 pm,5100.00,A2/2,Paytm/Sales QR,#13505 · Udaipur Verandah;03 Dec 4:03 pm,100.00,N,Paytm/Sales QR,—;03 Dec 3:19 pm,3661.00,A1/1,Paytm/Sales QR,#6623 · Mussoorie Select;03 Dec 3:03 pm,3000.00,A1/1,Paytm/Sales QR,#45285 · Goa Luxuria;03 Dec 1:15 pm,4600.00,A1/1,Paytm/Sales QR,#3509 · Manali Select;03 Dec 12:58 pm,4000.00,A1/1,Paytm/Sales QR,#3793 · Manali Select;03 Dec 12:58 pm,157.00,A1/1,Paytm/Sales QR,#3793 · Manali Select;03 Dec 11:20 am,18000.00,A6/6,Paytm/Sales QR,#5191 · Srinagar Hostel;03 Dec 11:20 am,2000.00,A3/6,Paytm/Sales QR,#5191 · Srinagar Hostel;03 Dec,28500.00,N,AU/Bank transfer,—;02 Dec 9:58 pm,15000.00,A3/3,Paytm/Sales QR,#6054 · Koksar Luxuria;02 Dec 6:25 pm,13500.00,A2/2,Paytm/Sales QR,#3789 · Manali Select + 1 more;02 Dec 5:01 pm,20000.00,A4/4,Paytm/Sales QR,#1021 · Rishikesh Select Mohanchatti;02 Dec 3:54 pm,11000.00,A2/2,Paytm/Sales QR,#10887 · Rishikesh Riverside;02 Dec 1:46 pm,7322.81,A1/1,Paytm/Sales QR,#3769 · Nainital Select;02 Dec 1:18 pm,677.00,A1/1,Paytm/Sales QR,#6614 · Mussoorie Select;02 Dec 1:18 pm,2000.00,A1/1,Paytm/Sales QR,#6614 · Mussoorie Select;02 Dec 12:34 pm,21400.00,A3/4,Paytm/Sales QR,#11335 · Jaisalmer Hostel + 2 more;02 Dec 11:43 am,800.00,A2/2,Paytm/Sales QR,#12287 · Jaisalmer Hostel;02 Dec 11:31 am,8000.00,A1/1,Paytm/Sales QR,#13467 · Udaipur Verandah;01 Dec 5:08 pm,16900.00,A1/1,Paytm/Sales QR,#1736 · Jawai Luxuria;01 Dec 3:38 pm,5000.00,A1/1,Paytm/Sales QR,#10863 · Rishikesh Riverside;01 Dec 3:04 pm,11600.00,A2/2,Paytm/Sales QR,#3327 · Mcleodganj Select;01 Dec 3:03 pm,1.00,A2/2,Paytm/Sales QR,#3327 · Mcleodganj Select;01 Dec 1:50 pm,10261.97,A1/1,Paytm/Sales QR,#4810 · Rishikesh Select;01 Dec 12:54 pm,4900.00,A1/1,Paytm/Sales QR,#6395 · Mussoorie Select;01 Dec 12:23 pm,5000.00,A3/3,Paytm/Sales QR,#10861 · Rishikesh Riverside;01 Dec 12:23 pm,3078.00,A1/1,Paytm/Sales QR,#13464 · Udaipur Verandah;01 Dec 11:36 am,7748.14,A1/1,Paytm/Sales QR,#13463 · Udaipur Verandah;01 Dec 11:15 am,4400.00,A8/8,Paytm/Sales QR,#9017 · Shoja Hostel;01 Dec 10:04 am,2000.00,A2/2,Paytm/Sales QR,#791 · Srinagar Houseboat Select;01 Dec,50000.00,A20/20,HDFC/Bank transfer,#383 · Kings Abode Ranakpur;01 Dec,4500.00,N,HDFC/Card settlement,—;01 Dec,21000.00,N,HDFC/Card settlement,—'.split(';').map((x, i) => { const r = x.split(','); return { i, day: r[0].slice(0, 6), time: r[0].slice(7), amt: (+r[1]).toLocaleString('en-IN', { minimumFractionDigits: 2 }), st: r[2], from: r[3].replace('/', ' · '), bk: r[4] }; });
const ref = i => (i * 2654435761 % 4294967296).toString(16).toUpperCase().padStart(8, '0') + 'D' + String(1000 + i * 37).slice(-4);
const rcRow = (r, act) => { const g = r.st === 'N' ? '' : guest(); return `<tr data-day="${r.day}"><td class="num">${r.day}${r.time ? `<small class="hr-s">${r.time}</small>` : ''}</td>${tn('₹' + r.amt)}<td class="gl">${r.st === 'N' ? chip('Not allocated', 'act') : `${chip('Allocated', 'good')}<small class="hr-s">${r.st.slice(1)} folio${r.st.endsWith('/1') ? '' : 's'}</small>`}</td><td>${r.from}</td><td class="num crm-ref">${ref(r.i + 1)}</td><td>${r.bk === '—' ? dash : r.bk}</td><td>${g ? `<span class="nm">${g}</span>` : dash}</td><td>${r.st === 'N' ? dash : `Employee ${140 + (r.i % 6)}`}</td><td>${act(r)}</td></tr>`; };
const rcHead = ['Received', '>Amount', '|Status', 'From', 'Reference / UTR', 'Booking · location', 'Guest name', 'Allocated by', ''], rcW = [8, 9, 11, 10, 11, 15, 9, 10, 17];
const days = (list, cls) => seg('Date', [[`All <small>${list.length} receipts</small>`, 'all'], ...['01 Dec', '02 Dec', '03 Dec', '04 Dec'].filter(d => list.some(r => r.day === d)).map(d => [`${d} <small>${list.filter(r => r.day === d).length} receipts</small>`, d])], 'data-day').replace('crm-seg', 'crm-seg crm-days ' + cls);
const rmv = () => btn('Request removal', 'Removal requested. Finance reviews it before the receipt is freed.');
const alc = () => `<div class="crm-act wrap"><button class="btn-solid sm" type="button" data-say="Pick the eZee reservation this receipt pays for.">Allocate</button>${btn('Request manual allocation', 'Sent to Finance to allocate by hand.')}${btn('Restaurant payment', 'Marked as a restaurant payment; it leaves this list.')}</div>`;
const rcList = (list, act, note) => `<div class="crm-tbar">${days(list, '')}<span class="crm-sp"></span><input class="crm-srch" type="search" placeholder="Search UTR, amount..." aria-label="Search receipts">${sel('Month', ['Dec 2026 · ' + list.length, 'Nov 2026', 'Oct 2026'], 'crm-nolab')}</div>
        <p class="mt-note">${note} · Paytm refreshed 04 Dec, 10:40 am</p>
        ${tbl('crm-t crm-rc', rcHead, list.map(r => rcRow(r, act)), '', rcW)}`;
const rcN = RCA.filter(r => r.st === 'N'), rcY = RCA.filter(r => r.st !== 'N');
// Unpaid bookings
const UB = '25 Nov|#44|Moustache Camps Jaisalmer|Select|B2B Old|27 Nov|passed 7d ago|2 nights|2|25,615.80;02 Dec|#71|Moustache Camps Jaisalmer|Select|B2B|05 Dec|in 1 day|1 night|14|51,928.86;28 Nov|#4050|Khajuraho Hostel|Hostel|B2B|09 Dec|in 5 days|2 nights|2|3,700.00;03 Dec|#1741|Jawai Luxuria|Luxuria|B2B|12 Dec|in 8 days|3 nights|2|1,74,632.92;03 Dec|#387|Kings Abode Ranakpur|Luxuria|B2B|12 Dec|in 8 days|1 night|2|23,597.64;03 Dec|#1033|Rishikesh Select Mohanchatti|Select|B2B|13 Dec|in 9 days|1 night|4|31,495.80;23 Oct|#13074|Udaipur Verandah|Luxuria|B2C|16 Dec|in 12 days|1 night|1|10,383.06;02 Dec|#71388|Jaipur Hostel|Hostel|B2B|16 Dec|in 12 days|2 nights|1|7,999.96;03 Dec|#46713|Goa Luxuria|Luxuria|B2B|18 Dec|in 14 days|3 nights|1|15,000.30;03 Dec|#3809|Nainital Select|Select|B2B|20 Dec|in 16 days|3 nights|1|17,399.82;03 Dec|#3808|Nainital Select|Select|B2B|21 Dec|in 17 days|3 nights|2|39,000.18;27 Nov|#13411|Udaipur Verandah|Luxuria|B2B|23 Dec|in 19 days|2 nights|1|19,000.36;01 Dec|#69|Moustache Camps Jaisalmer|Select|B2B|25 Dec|in 21 days|1 night|1|14,866.82;01 Dec|#70|Moustache Camps Jaisalmer|Select|B2B|27 Dec|in 23 days|1 night|5|37,500.23;30 Nov|#66|Moustache Camps Jaisalmer|Select|B2B|28 Dec|in 24 days|2 nights|3|29,999.56;27 Nov|#16421|Udaipur Luxuria|Luxuria|B2B|03 Jan 2027|in 30 days|2 nights|2|32,000.00;19 Nov|#13305|Udaipur Verandah|Luxuria|B2B|06 Jan 2027|in 33 days|2 nights|2|37,000.08;25 Nov|#13381|Udaipur Verandah|Luxuria|B2B|14 Jan 2027|in 41 days|4 nights|1|27,200.24;28 Nov|#3771|Manali Select|Select|B2B|16 Jan 2027|in 43 days|1 night|1|3,999.98;30 Nov|#4062|Khajuraho Hostel|Hostel|B2B|12 Feb 2027|in 70 days|1 night|15|13,004.25;03 Dec|#46702|Goa Luxuria|Luxuria|B2B|13 Feb 2027|in 71 days|2 nights|5|39,999.80;03 Dec|#16498|Udaipur Luxuria|Luxuria|B2B|14 Feb 2027|in 72 days|2 nights|1|28,000.22;27 Oct|#3130|Varanasi Luxuria|Luxuria|B2B|15 Feb 2027|in 73 days|3 nights|1|16,500.00;12 Nov|#16340|Udaipur Luxuria|Luxuria|B2B|28 Feb 2027|in 86 days|3 nights|2|58,992.35;19 Nov|#1664|Jawai Luxuria|Luxuria|B2B|24 Mar 2027|in 110 days|1 night|7|2,18,291.74'.split(';').map(x => x.split('|'));
const ubDays = [['All', 25], ['23 Oct', 1, 'Fri'], ['27 Oct', 1, 'Tue'], ['12 Nov', 1, 'Thu'], ['19 Nov', 2, 'Thu'], ['25 Nov', 2, 'Wed'], ['27 Nov', 2, 'Fri'], ['28 Nov', 2, 'Sat'], ['30 Nov', 2, 'Mon'], ['01 Dec', 2, 'Tue'], ['02 Dec', 2, 'Wed'], ['03 Dec', 8, 'Thu']];
const ubBody = `<div class="crm-tbar">${seg('Booked on', ubDays.map(d => [d[0] === 'All' ? `All <small>25 bookings</small>` : `${d[0]} <small>${d[2]} · ${d[1]}</small>`, d[0] === 'All' ? 'all' : d[0].replace(/^0/, '')]), 'data-day').replace('pp-seg crm-seg', 'crm-seg crm-days crm-chipf')}</div>
        <div class="crm-tbar">${sel('Segment', ['B2C + B2B', 'B2C', 'B2B'], 'crm-nolab')}<span class="muted">25 bookings · ₹9,77,109.97 · Confirmed B2C + B2B bookings with nothing paid, made since 01 Oct 2026</span><span class="crm-sp"></span>${chip('eZee 41 / 41 up to date', 'good')}${chip('1 not linked', 'act')}<span class="muted">Updated 04 Dec, 12:05 am</span>${btn('Sync now', 'Checks eZee for payments against these bookings.', 'refresh', true)}</div>
        ${tbl('crm-t crm-ub', ['Booked on', 'Booking', 'Property', 'Segment', 'Guest', 'Source', 'Check-in', 'Stay', '>Rooms', '>Total', ''], UB.map(r => `<tr data-day="${r[0].replace(/^0/, '')}"><td class="num">${r[0]}</td><td class="num">${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td><td><span class="nm">${guest()}</span></td><td>${r[4]}</td><td class="num">${r[5]}<small class="hr-s${r[6].startsWith('passed') ? ' bad' : ''}">${r[6]}</small></td><td>${r[7]}</td>${tn(r[8])}${tn('₹' + r[9])}<td class="r">${btn('Find payment', 'Looks for a receipt that matches this booking.', 'search')}</td></tr>`), `<tr><td colspan="8">Total · 25 bookings</td>${tn('79')}${tn('₹9,77,109.97')}<td></td></tr>`, [7, 6, 15, 7, 9, 6, 10, 7, 6, 11, 16])}`;
const RCS = [['04 Dec 2026 · Fri', 3, '32,500.00', 3, '32,500.00', 0, '0.00', 100], ['03 Dec 2026 · Thu', 16, '1,22,680.11', 14, '94,080.11', 2, '28,600.00', 77], ['02 Dec 2026 · Wed', 10, '99,699.81', 10, '99,699.81', 0, '0.00', 100], ['01 Dec 2026 · Tue', 14, '1,46,389.11', 12, '1,20,889.11', 2, '25,500.00', 83]];
const rcBody = `      <div class="crm-tabs" data-cps>
        <div class="crm-tbar">${seg('Receipts', [['Summary', 's'], ['All · 965', 'a'], ['To allocate · 7', 't'], ['Allocated · 958', 'l'], ['Unpaid bookings · 25', 'u']]).replace('crm-seg', 'crm-seg crm-rcx')}<span class="crm-sp"></span>${chip('Awaiting Finance Approval 0', 'na')}</div>
        <div data-cpp="s">${kp('crm-k5', [['Total receipts', '₹4,01,269.03', '43 receipts'], ['Allocated', '₹3,47,169.03', '39 receipts', 'ok'], ['Pending', '₹54,100.00', '4 receipts', 'bad'], ['Paytm', '₹2,97,269.03', '39 receipts'], ['Bank', '₹1,04,000.00', '4 receipts']])}${panel('crm-rs2-h', 'Receipts by day', 'wallet', tbl('crm-t', ['Date', '>Receipts', '>Amount', '>Allocated', '>Allocated amount', '>Pending', '>Pending amount', '|Allocated %'], RCS.map(r => `<tr><td>${r[0]}</td>${tn(String(r[1]))}${tn('₹' + r[2])}${tn(String(r[3]))}${tn('₹' + r[4], 'ok')}${tn(String(r[5]), r[5] ? '' : 'muted')}${tn('₹' + r[6], r[5] ? 'bad' : 'muted')}<td class="num gl"><span class="lh-bar"><i style="width:${r[7]}%"></i></span>${r[7]}%</td></tr>`), `<tr><td>Total · Dec 2026</td>${tn('43')}${tn('₹4,01,269.03')}${tn('39')}${tn('₹3,47,169.03')}${tn('4')}${tn('₹54,100.00')}<td class="num gl">87%</td></tr>`, [15, 8, 13, 9, 14, 8, 13, 20]), seg('Month', [['Dec 2026'], ['Nov 2026'], ['Oct 2026']], '', 'Nov and Oct list their days the same way.') + btn('Expand all', 'Each day opens to its receipts, as in the All tab.', 'expand'))}</div>
        <div data-cpp="a" hidden>${panel('crm-ra-h', 'All receipts', 'wallet', rcList(RCA, r => r.st === 'N' ? alc() : rmv(), 'Dec 2026 · 43 receipts · ₹4,01,269.03'))}</div>
        <div data-cpp="t" hidden>${panel('crm-rt-h', 'To allocate', 'clock', rcList(rcN, alc, 'Dec 2026 · 4 receipts · ₹54,100.00'))}</div>
        <div data-cpp="l" hidden>${panel('crm-rl-h', 'Allocated', 'check', rcList(rcY, rmv, 'Dec 2026 · 39 receipts · ₹3,47,169.03'))}</div>
        <div data-cpp="u" hidden>${panel('crm-ru-h', 'Unpaid bookings', 'card', ubBody)}</div>
      </div>
      <p class="mt-note">Guest names, references and the staff who allocated are made up.</p>
`;

/* ================= Performance: Running Numbers ================= */
const RN = fs.readFileSync(path.join(DATA, 'rn.txt'), 'utf8').trim().split('\n').map(l => l.split('|'));
const RQ = RN.filter(r => r[0] === 'Q').map(r => r.slice(1)), RL = RN.filter(r => r[0] !== 'Q');
const PER = [['Q1 (Apr to Jun 2026)', 'q1', ['Apr 2026', 'May 2026', 'Jun 2026'], 0], ['Q2 (Jul to Sep 2026)', 'q2', ['Jul 2026', 'Aug 2026', 'Sep 2026'], 1], ['Q3 (Oct to Dec 2026)', 'q3', ['Oct 2026', 'Nov 2026', 'Dec 2026'], 2], ['Q4 (Jan to Mar 2027)', 'q4', ['Jan 2027', 'Feb 2027', 'Mar 2027'], 3], ['Whole FY', 'fy', ['Total'], 4]];
const pcl = v => v === '—' ? dash : `<span class="${parseInt(v) >= 100 ? 'ok' : 'bad'}">${v}</span>`;
const nv = v => tn(v, v === '0' || v === '0*' ? 'muted' : v === 'Missing' ? 'bad' : '');
const grpH = (labels, lead) => `<thead><tr>${lead.map(l => `<th rowspan="2">${l}</th>`).join('')}${labels.map(l => `<th class="c" colspan="4">${l}</th>`).join('')}</tr><tr>${'<th class="r">Last year</th><th class="r">Budget</th><th class="r">Actual</th><th class="r">%</th>'.repeat(labels.length)}</tr></thead>`;
const four = (r, k) => nv(r[k]) + nv(r[k + 1]) + nv(r[k + 2]) + `<td class="r num">${pcl(r[k + 3])}</td>`;
const rnPanel = ([lab, key, months, qi]) => { const mi = key === 'fy' ? [12] : [qi * 3, qi * 3 + 1, qi * 3 + 2];
  const qT = `<div class="tbl-wrap"><table class="compact crm-t crm-fix">${cg([28, 18, 18, 18, 18])}${grpH([lab], ['FY 2026-27'])}<tbody>${RQ.map(r => `<tr${r[0] === 'Total' ? ' class="crm-tot"' : ''}><td>${r[0]}</td>${four(r, 1 + qi * 4)}</tr>`).join('')}</tbody></table></div>`;
  const lw = key === 'fy' ? [34, 12, 13.5, 13.5, 13.5, 13.5] : [17, 7, ...Array(3).fill([7.5, 7.5, 7.5, 6]).flat()];
  const lT = `<div class="tbl-wrap"><table class="compact crm-t crm-rnl crm-fix">${cg(lw)}${grpH(months, ['Location', 'Segment'])}<tbody>${RL.map(r => { const g = r[0] === 'G'; const row = g ? r.slice(1) : r; const tot = g || row[0].startsWith('Total'); return `<tr${tot ? ' class="crm-tot"' : ''}><td class="wrap">${row[0]}</td><td>${row[1]}</td>${mi.map(m => four(row, 2 + m * 4)).join('')}</tr>`; }).join('')}</tbody></table></div>`;
  return `<div data-cpp="${key}"${key === 'q3' ? '' : ' hidden'}>${panel(`crm-rq-${key}`, `FY 2026-27 · ${lab}`, 'cal', qT)}${panel(`crm-rl-${key}`, `By location · ${key === 'fy' ? 'whole FY' : months.join(', ')}`, 'building', lT + `\n        <p class="mt-note">All figures in ₹. % is actual against budget. * includes revenue not yet split by property.</p>`)}</div>`; };
const rnBody = `      <div class="crm-tbar">${sel('Actual', ['Room + extras', 'Room only'], 'crm-nolab')}${sel('Financial year', ['FY 2026-27', 'FY 2025-26'], 'crm-nolab')}<span class="crm-sp"></span><span class="muted">Updated 04 Dec 2026, 09:00 am · next 03:00 pm</span></div>
      <p class="mt-note tk-flag crm-warn">${I('info')}eZee sources that count for no team: TravClan ₹31,812 <button class="btn-ghost sm" type="button" data-say="Assign TravClan to a team so its revenue counts.">Fix</button></p>
      <div class="crm-tabs" data-cps>
        ${seg('Period', PER.map(p => [p[0], p[1]]), 'data-cp', '', 2)}
        ${PER.map(rnPanel).join('\n        ')}
      </div>
`;

/* ================= Performance: Portfolio (with photos) ================= */
const f86 = fs.readFileSync(path.join(__dirname, 'fix86.js'), 'utf8');
const PF = eval(f86.match(/const PF = (\[[\s\S]*?\]\]\]\]);/)[1]);
const IMG = fs.readdirSync(path.join(DATA, 'pf')).filter(f => f.endsWith('.jpg')).sort().map(f => 'data:image/jpeg;base64,' + fs.readFileSync(path.join(DATA, 'pf', f)).toString('base64'));
let pi = 0;
const pfBody = `      <form class="crm-ask" novalidate data-msg="Live answers from each property's detail sheet. Search is not wired in the mockup."><label class="fld grow"><span>Ask anything</span><input id="crm-pf-q" type="search" placeholder="Pool, pet friendly, check in, advance, coupon, Rishikesh under 2000"></label></form>
${PF.map(([seg_, cards]) => `      <section class="crm-pfs" aria-labelledby="crm-pf-${seg_}"><h2 id="crm-pf-${seg_}">${seg_.toUpperCase()} <span class="muted">${cards.length} properties</span></h2><div class="crm-pf">${cards.map(c => `<button type="button" class="crm-pc" data-say="Opens the detail sheet for ${c[0]} to share with a guest."><span class="crm-pim"><img src="${IMG[pi++]}" alt="" loading="lazy" decoding="async"><span class="crm-pci">${chip(seg_.toUpperCase(), 'na')}<em>★ ${c[2]}</em></span></span><span class="crm-pct"><b>${c[0]}</b><small>${c[1]}</small><span class="crm-pcf">${c[3] ? '<span class="muted">· Directory</span>' : dash}<strong>From ₹${c[4]}</strong></span></span></button>`).join('')}</div></section>`).join('\n')}
`;
if (pi !== 42) throw new Error('expected 42 photos, used ' + pi);

/* ---------- read the existing CRM views, then replace them all ---------- */
const old = {}; let at = -1;
s = s.replace(/    <main class="content view mtv crmv" id="view-(crm-[a-z]+)" hidden>[\s\S]*?\n    <\/main>\n\n/g, (m, id, off) => { old[id] = m; if (at < 0) { at = off; return '@@CRM87@@'; } return ''; });
if (Object.keys(old).length !== 12) throw new Error('expected 12 CRM views, got ' + Object.keys(old).length);
const bkBody = `      <div class="crm-tabs" data-cps>
        ${seg('Bookings', [['CRM bookings', 'b'], ['All eZee bookings', 'e']])}
        <div data-cpp="b"><div class="crm-tbar"><input class="crm-srch grow" type="search" placeholder="Search reservation, guest, mobile, hotel, status, payment, agent, date..." aria-label="Search bookings"></div>
${kp('crm-k5', [['Total bookings', '836'], ['Total amount', '₹1,28,66,937'], ['Airpay links', '334'], ['Advance captured', '₹41,80,112'], ['Incorrect bookings', '9', '', 'bad']])}${panel('crm-bk-h', 'CRM bookings', 'cal', bkTable + `\n        <p class="mt-note">All 836 CRM bookings, newest first. Hotel is the eZee hotel code. Guest names and numbers are made up.</p>`)}</div>
        <div data-cpp="e" hidden>${ezBody}</div>
      </div>
`;
// Old views kept: archived, templates (now under Leads), sessions (now its own item), settings, meta leads (no Change button)
const relabel = (v, a, b) => { if (!v.includes(a)) throw new Error('relabel miss ' + a); return v.replace(a, b); };
const tplV = relabel(old['crm-tpl'], 'B2C CRM <span>/</span> Settings / Templates', 'B2C CRM <span>/</span> Leads / Templates');
const EM = [['Booking confirmation', 'Confirmed: {{property_name}}, {{arrival}}', 1, '<div style="font-family:Arial,sans-serif;max-width:560px;margin:auto">\n  <h2>Your stay is confirmed</h2>\n  <p>Dear {{customer_name}},</p>\n  <p>Thank you for choosing {{property_name}}. Your booking for {{travel_dates}} is confirmed.</p>\n  <p>Check-in: {{arrival}} from 12:00 pm<br>Booking ID: {{booking_id}}</p>\n  <p>See you soon,<br>Team Moustache</p>\n</div>'], ['Booking voucher', 'Your stay at {{property_name}} is confirmed', 1, '<div style="font-family:Arial,sans-serif;max-width:560px;margin:auto">\n  <h2>Booking voucher</h2>\n  <p>Dear {{customer_name}},</p>\n  <p>Please keep this voucher for check-in at {{property_name}}.</p>\n  <table>\n    <tr><td>Dates</td><td>{{travel_dates}}</td></tr>\n    <tr><td>Guests</td><td>{{guests}}</td></tr>\n    <tr><td>Paid</td><td>{{amount_paid}}</td></tr>\n  </table>\n  <p>Team Moustache</p>\n</div>'], ['Payment request', 'Confirm your stay at {{property_name}}', 1, '<div style="font-family:Arial,sans-serif;max-width:560px;margin:auto">\n  <p>Dear {{customer_name}},</p>\n  <p>Your rooms at {{property_name}} for {{travel_dates}} are on hold.</p>\n  <p>Pay {{amount}} to confirm the booking:</p>\n  <p><a href="{{payment_link}}">Pay now</a></p>\n  <p>The hold is released if the payment is not made in 24 hours.</p>\n  <p>Team Moustache</p>\n</div>'], ['Proposal', 'Your options at {{property_name}}', 1, '<div style="font-family:Arial,sans-serif;max-width:560px;margin:auto">\n  <p>Dear {{customer_name}},</p>\n  <p>As discussed, here are the options at {{property_name}} for {{travel_dates}}:</p>\n  <ul>\n    <li>{{option_1}}</li>\n    <li>{{option_2}}</li>\n  </ul>\n  <p>Reply to this mail or call us to book.</p>\n  <p>Team Moustache</p>\n</div>'], ['test', 'testing mail templates', 0, 'Hi {{customer_name}},\n\nThis is a test mail template.\n\nThanks!']];
const esc = t => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const EWN = ['Line breaks are kept and the Moustache signature is added under your text.', 'You own the whole mail. Nothing is appended, no sign-off and no Moustache signature, so the template must carry its own header and footer. Scripts, iframes and event handlers are stripped before sending.'];
const emailTpl = `      <div class="crm-tpl" data-cpp="e" hidden>
        <section class="card panel" aria-label="Email templates">
          ${seg('Channel', [['WhatsApp (13)', 'w'], ['Email (5)', 'e']], 'data-cp', '', 1)}
          <div class="mod-h"><b>Email templates</b><button class="btn-ghost sm" type="button" data-say="A new blank email template opens in the editor.">${I('plus')}New</button></div>
          <ul class="crm-tl" id="crm-el">${EM.map((t, i) => `<li><button type="button"${i ? '' : ' class="on" aria-current="true"'} data-ek="${i}"><b>${t[0]}</b><small>${esc(t[1])}</small>${t[2] ? '<small><span class="chip na nodot">HTML</span></small>' : ''}</button></li>`).join('')}</ul>
        </section>
        <section class="card panel" aria-labelledby="crm-ee-h">
          <div class="mod-h"><h3 id="crm-ee-h">${I('pen', '')}Editing email template</h3>${seg('Mode', [['Editor'], ['Live preview']], '', 'Live preview shows the mail as the guest will see it.')}</div>
          <form class="crm-tf" novalidate data-msg="Saved to the registry.">
            <div class="fld"><span>This template is</span>${seg('Template type', [['WhatsApp'], ['Email']], '', 'Email templates have a subject line; WhatsApp ones do not.', 1)}<small class="muted">Sent from the reservations mailbox. The signature is added automatically, do not paste one into the body.</small></div>
            <div class="fld"><span>Written as</span><div class="pp-seg crm-seg" role="group" aria-label="Written as" id="crm-ew"><button type="button">Plain text</button><button type="button" class="on">HTML</button></div><small class="muted" id="crm-ewn">${EWN[1]}</small></div>
            <div class="crm-f2"><label class="fld"><span>Template name / key</span><input id="crm-en" value="${EM[0][0]}"></label><label class="fld"><span>Subject, the guest sees this</span><input id="crm-es" value="${esc(EM[0][1])}"></label></div>
            <div class="hlp-ctl"><label class="fld grow"><span>Variable helper</span><select id="crm-ev">${[['Customer name', 'customer_name'], ['Property name', 'property_name'], ['Arrival', 'arrival'], ['Travel dates', 'travel_dates'], ['Amount', 'amount'], ['Payment link', 'payment_link']].map(v => `<option value="{{${v[1]}}}">Guest · ${v[0]}</option>`).join('')}</select></label><button class="btn-ghost" type="button" id="crm-ei">Insert</button></div>
            <label class="fld"><span>Message body / template content</span><textarea id="crm-eb" rows="12">${esc(EM[0][3])}</textarea><small class="muted">Sent exactly as written. Variables like {{customer_name}} are filled in with safe values, so guest data can never break your markup.</small></label>
            <div class="hlp-ctl crm-tfa"><button class="btn-ghost" type="button" data-say="Delete is kept on live only; nothing was deleted.">${I('x')}Delete template</button><button class="btn-solid" type="submit">Save to registry</button></div>
          </form>
        </section>
      </div>
`;
let tplV2 = tplV;
const tr = (a, b) => { if (!tplV2.includes(a)) throw new Error('tpl miss: ' + a.slice(0, 70)); tplV2 = tplV2.replace(a, b); };
tr('      <div class="crm-tpl">', '      <div data-cps>\n      <div class="crm-tpl" data-cpp="w">');
tr('<div class="pp-seg crm-seg" role="group" aria-label="Channel" data-msg="Only the WhatsApp list was captured from live."><button type="button" class="on">WhatsApp (13)</button><button type="button">Email (5)</button></div>', seg('Channel', [['WhatsApp (13)', 'w'], ['Email (5)', 'e']]));
tplV2 = tplV2.replace(/(      <\/div>\n)(      <p class="mt-note">Template names)/, (m, a, b) => a + emailTpl + '      </div>\n' + b);
if (!tplV2.includes('id="crm-el"')) throw new Error('email tpl not added');
tr("Only the first template's body was captured; the others open with an empty body.", 'Only the first WhatsApp body was captured from live. Email bodies are examples written for the mockup.');
const sessV = relabel(old['crm-sess'], 'B2C CRM <span>/</span> Settings / Sessions', 'B2C CRM <span>/</span> Sessions');
const chg = '<button class="btn-ghost sm" type="button" data-say="Pick which CRM this row sends leads to.">Change</button>';
if (old['crm-meta'].split(chg).length !== 4) throw new Error('meta Change buttons not 3');
const metaV = old['crm-meta'].split(chg).join('');
const SD = [
  ['Round-robin allocation', `<div class="crm-sdr"><span class="chip good nodot">Active (On)</span><span class="muted">allots as each lead arrives while on</span><span class="crm-sp"></span><label class="pp-chk"><input type="checkbox" checked aria-label="Round-robin on"></label></div>
            <div class="crm-sdr"><span class="muted">Last allotment run</span><span class="crm-sp"></span><span class="chip watch nodot">Auto, 4 Dec, 11:57 am</span></div>
            <div class="hlp-ctl">${btn('Run now', 'Allotment run started; new leads go to the agents on shift.', 'zap', true)}${btn('Who’s live', 'Agents on shift now: Agent 2, Agent 3, Agent 5, Agent 6, Agent 8.', 'users')}</div>
            <label class="fld"><span>Max leads per agent / day (0 = unlimited)</span><input inputmode="numeric" value="50"></label>
            <label class="fld"><span>Max unworked leads per agent (0 = unlimited)</span><input inputmode="numeric" value="10"><small class="muted">Leads still at New Lead. An agent at this limit gets no new round-robin leads until they work some down. Calls they answer or leads they create themselves are not affected.</small></label>
            ${sel('Auto-allotment frequency (timer)', ['Real time, allot as each lead arrives', 'Every 5 minutes', 'Every 15 minutes', 'Manual only'])}
            ${[['Allot state / region leads', 'Leads whose IVR choice is only a state or region (Rajasthan, MP/UP, Uttarakhand) with no mapped property. Ranked P4, after every mapped-property lead. Applies to today’s leads onward; older ones stay unassigned.', ''], ['Allot locationless sales leads', 'Callers who chose Sales then hung up before picking a property: a phone number and nothing else. Ranked below P5, so they are only allotted when no named-property lead is waiting.', 'Applies to leads arriving from the moment you turn it on. The existing backlog stays unallotted.'], ['Recover missed IVR sales calls', 'Creates the lead for a Sales call that never produced one, where a property’s IVR option was switched off while its calls were still meant to reach the sales team.', 'Applies to calls arriving from the moment you turn it on. Runs on the 5-minute allocation sweep.']].map(o => `<div class="crm-sdo"><label class="pp-chk"><input type="checkbox"><span><b>${o[0]}</b><small>${o[1]}</small>${o[2] ? `<small class="bad">${o[2]}</small>` : ''}</span></label></div>`).join('')}
            <p class="mt-note"><b>Rule hierarchy:</b> per-agent overrides win first. If blank, the agent’s monthly OKR goal applies, falling back to this cap (default 50).</p>`],
  ['Discount governance', `<div class="dre-row two"><label class="fld"><span>Max discount (%)</span><input inputmode="numeric" value="20"></label><label class="fld"><span>Approval needed above (%)</span><input inputmode="numeric" value="15"></label></div>
            ${sel('Approver', ['Sales manager', 'B2C head'])}
            <label class="pp-chk"><input type="checkbox" checked><span>Agents can give up to 15% without approval</span></label>
            <p class="mt-note">Requests above 15% wait for the approver. Nothing above 20% can be given.</p>`],
  ['Shift timings and windows', `${tbl('crm-t', ['Shift', 'Starts', 'Ends'], [['Morning', '09:00', '18:00'], ['Evening', '14:00', '23:00']].map(r => `<tr><td>${r[0]}</td><td><input type="time" value="${r[1]}" aria-label="${r[0]} start"></td><td><input type="time" value="${r[2]}" aria-label="${r[0]} end"></td></tr>`), '', [40, 30, 30])}
            <label class="fld"><span>Late cutoff (minutes after shift start)</span><input inputmode="numeric" value="20"></label>
            <p class="mt-note">Leads are only allotted to agents inside their shift window.</p>`],
  ['Property & region lead intake', `<div class="dre-row two"><div class="fld"><span>Regions</span>${['Uttarakhand', 'Himachal Pradesh', 'Rajasthan', 'Goa', 'Jammu &amp; Kashmir', 'Uttar Pradesh', 'Madhya Pradesh'].map(r => `<label class="pp-chk"><input type="checkbox" checked><span>${r}</span></label>`).join('')}</div><div class="fld"><span>Properties</span>${['Bhimtal Select', 'Goa Luxuria', 'Jaipur Hostel', 'Jawai Luxuria', 'Manali Select', 'Mussoorie Select', 'Nainital Select', 'Rishikesh Riverside', 'Udaipur Verandah'].map(r => `<label class="pp-chk"><input type="checkbox" checked><span>${r}</span></label>`).join('')}</div></div>
            <p class="mt-note">Leads for unticked properties and regions are not created in the CRM.</p>`],
  ['IVR menu', `${tbl('crm-t', ['Digit pressed', 'Goes to'], [['1', 'Rishikesh'], ['2', 'Udaipur'], ['3', 'Jaipur'], ['4', 'Manali'], ['5', 'Nainital'], ['6', 'Goa'], ['7', 'Varanasi'], ['8', 'Jaisalmer'], ['9', 'Sales, talk to an agent'], ['0', 'Post-sales support']].map(r => `<tr><td class="num">${r[0]}</td><td><input value="${r[1]}" aria-label="Digit ${r[0]}"></td></tr>`), '', [30, 70])}
            <p class="mt-note">The city a caller picks sets the lead’s property and priority.</p>`],
  ['Agent registry and caps', `<div class="crm-sdr"><span class="chip na nodot">11 agents</span><span class="chip good nodot">11 active</span><span class="chip na nodot">PMS sync</span><span class="crm-sp"></span>${btn('Register', 'Opens the form to register a new agent.', 'plus', true)}${btn('Break history', 'Breaks taken by each agent this week.', 'clock')}</div>
            ${tbl('crm-t', ['Agent', 'Status', '>Daily cap', 'PMS user'], Array.from({ length: 11 }, (_, i) => `<tr><td><span class="nm">${A(i + 1)}</span></td><td>${chip('Active', 'good')}</td><td class="r"><input class="crm-capi" inputmode="numeric" value="50" aria-label="Daily cap for ${A(i + 1)}"></td><td>${chip('Linked', 'na')}</td></tr>`), '', [34, 22, 22, 22])}`],
  ['Revenue upload (eZee CRS)', `<label class="fld"><span>eZee CRS BookingList file</span><input type="file" accept=".xlsx,.xls,.csv"></label>
            <label class="pp-chk"><input type="checkbox" checked><span>Count B2C + IVR sources only</span></label>
            <ul class="crm-kv"><li><span>Last upload</span><b>04 Dec 2026, 09:00 am</b></li><li><span>Rows read</span><b>836</b></li></ul>`]];
const sdDlg = SD.map((d, i) => `      <dialog class="hlp-photo dre crm-sd" id="crm-sd-${i + 1}" aria-labelledby="crm-sd-${i + 1}-t">
        <form method="dialog" novalidate>
          <div class="hp-h"><b id="crm-sd-${i + 1}-t">${d[0].replace('&', '&amp;')} settings</b><button type="button" data-sdx aria-label="Close">${I('x', '')}</button></div>
          <div class="dre-body">
            ${d[1]}
          </div>
          <div class="he-foot"><button type="button" class="btn-ghost" data-sdx>Cancel</button><button type="button" class="btn-solid" data-sds="${d[0].replace('&', '&amp;')} settings saved.">Save settings</button></div>
        </form>
      </dialog>
`).join('');
let setV = old['crm-set'];
SD.forEach((d, i) => { const a = `data-say="Opens ${d[0]} settings."`; if (!setV.includes(a)) throw new Error('set card ' + d[0]); setV = setV.replace(a, `data-crmdlg="crm-sd-${i + 1}" aria-haspopup="dialog"`); });
setV = setV.replace(/    <\/main>\n\n$/, sdDlg + '    </main>\n\n');
const views = V('crm-overview', 'Overview', 'Sales Dashboard', 'Calls, bookings, revenue and targets for the B2C sales team.', ovBody)
  + V('crm-leads', 'Leads / Open leads', 'Leads', 'Live phone and call leads by stage: pick up, follow up and move each lead towards a booking.', leadsBody)
  + old['crm-arch'] + tplV2
  + V('crm-book', 'Bookings / My bookings', 'My bookings', 'Bookings made through the CRM and eZee reservations by property.', bkBody)
  + V('crm-rcpt', 'Bookings / Guest Receipts', 'Allocate bank receipts to eZee reservations', 'Direct guest transfers and Paytm receipts, matched to the stay they pay for.', rcBody)
  + V('crm-run', 'Performance / Running Numbers', 'Running Numbers', 'The B2C team’s revenue this financial year against budget and last year.', rnBody)
  + V('crm-port', 'Performance / Portfolio', 'Portfolio', 'Every property by segment, with a detail sheet per property to share with guests.', pfBody)
  + sessV + setV + metaV;
s = s.replace('@@CRM87@@', () => views);

/* ---------- sidebar ---------- */
s = s.replace(/        <a href="#crm-leads" data-crmld="1"[\s\S]*?<a href="#crm-sess" data-fv="crm-sess">Sessions<\/a>\n        <\/div>\n/, m => { if (!m.includes('crm-disc')) throw new Error('sidebar'); return `        <a href="#crm-leads" data-crmld="1" class="has-dd">Leads<svg class="i dd"><use href="#chevd"/></svg></a>
        <div class="sub2" id="crmld-sub" hidden>
          <a href="#crm-leads" data-fv="crm-leads">Open leads</a>
          <a href="#crm-arch" data-fv="crm-arch">Archived</a>
          <a href="#crm-tpl" data-fv="crm-tpl">Templates</a>
        </div>
        <a href="#crm-book" data-crmbk="1" class="has-dd">Bookings<svg class="i dd"><use href="#chevd"/></svg></a>
        <div class="sub2" id="crmbk-sub" hidden>
          <a href="#crm-book" data-fv="crm-book">My bookings</a>
          <a href="#crm-rcpt" data-fv="crm-rcpt">Guest Receipts</a>
        </div>
        <a href="#crm-run" data-crmpf="1" class="has-dd">Performance<svg class="i dd"><use href="#chevd"/></svg></a>
        <div class="sub2" id="crmpf-sub" hidden>
          <a href="#crm-run" data-fv="crm-run">Running Numbers</a>
          <a href="#crm-port" data-fv="crm-port">Portfolio</a>
        </div>
        <a href="#crm-sess" data-fv="crm-sess">Sessions</a>
        <a href="#crm-set" data-crmset="1" class="has-dd">Settings<svg class="i dd"><use href="#chevd"/></svg></a>
        <div class="sub2" id="crmset-sub" hidden>
          <a href="#crm-set" data-fv="crm-set">Settings</a>
          <a href="#crm-meta" data-fv="crm-meta">Meta leads</a>
        </div>
`; });
if (s.includes('href="#crm-disc"')) throw new Error('sidebar not replaced');

/* ---------- routing ---------- */
rep("'crm-port':'view-crm-port', 'crm-disc':'view-crm-disc', ", "'crm-port':'view-crm-port', ");
rep("['crmld-sub','[data-crmld]',h => h==='crm-leads'||h==='crm-arch']", "['crmld-sub','[data-crmld]',h => ['crm-leads','crm-arch','crm-tpl'].includes(h)]");
rep("['crmset-sub','[data-crmset]',h => ['crm-set','crm-meta','crm-tpl','crm-sess'].includes(h)]", "['crmset-sub','[data-crmset]',h => ['crm-set','crm-meta'].includes(h)]");
rep("'crm-disc':'MMS B2C Discounts', ", '');

/* ---------- icons ---------- */
rep('<symbol id="zap" viewBox="0 0 24 24"><path d="M13 2 4 14h7l-1 8 9-12h-7z"/></symbol>', '<symbol id="zap" viewBox="0 0 24 24"><path d="M13 2 4 14h7l-1 8 9-12h-7z"/></symbol><symbol id="phone" viewBox="0 0 24 24"><path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2"/></symbol><symbol id="refresh" viewBox="0 0 24 24"><path d="M20 11a8 8 0 0 0-14.9-3.5M4 4v4h4M4 13a8 8 0 0 0 14.9 3.5M20 20v-4h-4"/></symbol><symbol id="msg" viewBox="0 0 24 24"><path d="M4 5h16v11H9l-5 4z"/></symbol>');

/* ---------- behaviour ---------- */
rep('/* ---------- Founder area tabs ---------- */', `/* ---------- fix87: B2C CRM lead popup, list filters, email templates, settings popups ---------- */
(() => {
  const say = MS.toast, LD = ${JSON.stringify(LEADS.map((l, i) => [l.st, l.nm, l.ph, l.loc, l.p, l.c, l.d, l.ag, SEGOF(l.loc), 1500 + (i * 733) % 9000]))}, FUH = ${JSON.stringify(FUH)};
  const EM = ${JSON.stringify(EM)}, EWN = ${JSON.stringify(EWN)};
  const dlg = document.getElementById('crm-ld'); if(!dlg) return; const $ = id => document.getElementById(id);
  const inr = n => '₹' + Number(n).toLocaleString('en-IN');
  const open = el => { const [st, nm, ph, loc, p, c, d, a, sg, bu] = LD[+el.dataset.ld], day = d || '4 Dec';
    const lg = $('crm-ld-lg'); lg.hidden = !sg; lg.querySelector('b').textContent = sg; lg.className = 'crm-logo ' + sg.toLowerCase();
    $('crm-ld-t').textContent = nm || ph; $('crm-ld-ph').textContent = '+91 ' + ph; $('crm-ld-loc').textContent = loc; $('crm-ld-p').textContent = p; $('crm-ld-p').className = 'crm-p ' + p.toLowerCase();
    $('crm-ld-st').textContent = st; $('crm-ld-fu').textContent = day + ', 02:21 pm'; $('crm-ld-c').textContent = c + ' · ' + (st === 'Booked' ? c : 0) + ' answered'; $('crm-ld-lc').textContent = day + ' 2026';
    $('crm-ld-pk').textContent = c ? (a || 'Agent 3') : 'Not picked'; $('crm-ld-pk').className = c ? '' : 'bad'; $('crm-ld-fc').textContent = c ? day + ' 2026, 10:21 am' : '-';
    $('crm-ld-nm').value = nm; $('crm-ld-mo').value = '+91 ' + ph; $('crm-ld-pr').value = loc; $('crm-ld-bu').value = bu; $('crm-ld-ev').textContent = inr(bu);
    $('crm-ld-pp').textContent = p; $('crm-ld-ps').textContent = 'follow-up in ' + FUH[p]; $('crm-ld-sg').value = st; $('crm-ld-ag').value = a || 'Unassigned';
    const box = dlg.querySelector('[data-cps]'); box.querySelectorAll(':scope > .crm-seg button').forEach((b, i) => b.classList.toggle('on', i === 0)); box.querySelectorAll(':scope > [data-cpp]').forEach((x, i) => x.hidden = i > 0);
    dlg.showModal(); dlg.querySelector('.dre-body').scrollTop = 0; };
  document.addEventListener('click', e => {
    const card = e.target.closest('#view-crm-leads .crm-lc'); if(card){ open(card); return; }
    if(e.target.closest('#crm-ld .crm-ldx')){ dlg.close(); return; }
    if(e.target.closest('#crm-ld .crm-lds-save')){ dlg.close(); say('Lead saved.'); return; }
    const sb = e.target.closest('#crm-ld [data-step]'); if(sb){ const i = sb.parentElement.querySelector('input'); i.value = Math.max(0, (+i.value || 0) + +sb.dataset.step); return; }
    const d = e.target.closest('[id^="view-crm-"] .crm-days button'); if(d){ const k = d.dataset.day, box = d.closest('.panel');
      box.querySelectorAll('tbody tr[data-day]').forEach(r => r.hidden = !(k === 'all' || (k === 'un' ? !!r.dataset.un : r.dataset.day === k))); return; }
    const ch = e.target.closest('#view-crm-tpl .crm-seg button[data-cp]'); if(ch){ document.querySelectorAll('#view-crm-tpl .crm-seg button[data-cp]').forEach(b => b.classList.toggle('on', b.dataset.cp === ch.dataset.cp)); return; }
    const t = e.target.closest('#crm-el button'); if(t){ const m = EM[+t.dataset.ek];
      document.querySelectorAll('#crm-el button').forEach(x => { const on = x === t; x.classList.toggle('on', on); on ? x.setAttribute('aria-current', 'true') : x.removeAttribute('aria-current'); });
      $('crm-en').value = m[0]; $('crm-es').value = m[1]; $('crm-eb').value = m[3]; $('crm-ewn').textContent = EWN[m[2]];
      $('crm-ew').querySelectorAll('button').forEach((b, i) => b.classList.toggle('on', i === m[2])); return; }
    const w = e.target.closest('#crm-ew button'); if(w){ $('crm-ewn').textContent = EWN[[...w.parentElement.children].indexOf(w)]; return; }
    if(e.target.closest('#crm-ei')){ const a = $('crm-eb'), v = $('crm-ev').value, i = a.selectionStart ?? a.value.length; a.value = a.value.slice(0, i) + v + a.value.slice(i); a.focus(); return; }
    const sd = e.target.closest('[data-crmdlg]'); if(sd){ $(sd.dataset.crmdlg).showModal(); return; }
    const x = e.target.closest('dialog.crm-sd [data-sdx]'); if(x){ x.closest('dialog').close(); return; }
    const sv = e.target.closest('dialog.crm-sd [data-sds]'); if(sv){ sv.closest('dialog').close(); say(sv.dataset.sds); }
  });
  document.addEventListener('keydown', e => { const card = e.target.closest && e.target.closest('#view-crm-leads .crm-lc'); if(card && (e.key === 'Enter' || e.key === ' ')){ e.preventDefault(); open(card); } });
})();

/* ---------- Founder area tabs ---------- */`);

/* ---------- CSS ---------- */
rep('.crm-board{grid-template-columns:repeat(3,minmax(0,1fr))}', '.crm-board{grid-template-columns:repeat(6,minmax(0,1fr));gap:8px}');
rep('@media (max-width:1400px){.crm-board{grid-template-columns:repeat(2,minmax(0,1fr))}}\n', '');
rep('.chip.band-top{', `/* fix87: B2C CRM second pass */
.crmv .tbl-wrap{max-height:none}
.crmv table.crm-fix{table-layout:fixed;width:100%}
.crmv .crm-fix td,.crmv .crm-fix th{overflow-wrap:anywhere}
.crmv .crm-t td.wrap,.crmv .crm-t th.wrap{white-space:normal}
.crmv .crm-t th.c{text-align:center}
.crmv .crm-t .warn{color:var(--watch-fg)}
.crmv .crm-t .ok{color:var(--good-fg)}
.crmv .crm-t .bad,.crmv .crm-t small.bad{color:var(--act-fg)}
.crmv .crm-ca td,.crmv .crm-ca th,.crmv .crm-rnl td,.crmv .crm-rnl th{padding-left:4px;padding-right:4px;font-size:var(--fs-11-5)}
.crmv .crm-rnl td.wrap{white-space:normal}
.crm-leg{display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:8px}
.crm-legn{font-size:var(--fs-12);color:var(--muted)}
.crm-legn .bad{color:var(--act-fg)}
.crm-nolab span{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
.crm-rgy{display:flex;flex-direction:column;justify-content:space-between;padding-bottom:20px;font-size:var(--fs-11);color:var(--muted);text-align:right}
.crm-rgp{display:flex;flex-direction:column;gap:4px;min-width:0}
.crm-rgp path{fill:none;vector-effect:non-scaling-stroke}
.crm-rgx{display:flex;justify-content:space-between;font-size:var(--fs-11);color:var(--muted)}
.crm-dot{display:inline-block;width:10px;height:10px;border-radius:var(--r-pill);margin:0 4px 0 8px;vertical-align:-1px;background:var(--accent)}
.crm-dot.t{background:var(--faint)}
.crm-lctl{align-items:center;justify-content:flex-start}
.crm-srch{height:32px;min-width:180px;padding:0 10px;border:1px solid var(--border);border-radius:var(--r-8);background:var(--surface);font:var(--fw-medium) var(--fs-13) var(--font);color:var(--ink)}
.crm-srch.grow{flex:1}
.crm-board .bdm-cards{max-height:none;overflow:visible}
.crm-board .bdm-col{padding:6px}
.crm-lc{cursor:pointer;padding:8px}
.crm-lc:hover,.crm-lc:focus-visible{border-color:var(--accent-line);background:var(--surface-2);outline:none}
.crm-lc .crm-lr{flex-wrap:wrap;gap:4px 8px}
.crm-ph{flex:1 1 auto;color:var(--muted)}
.crm-ic{display:inline-flex;align-items:center;gap:2px;color:var(--muted);white-space:nowrap}
.crm-lc .crm-loc{white-space:normal;text-align:left;line-height:1.3}
.crm-lc .ft .crm-p{margin-left:auto}
.crm-ld{width:min(980px,94vw)}
.crm-ldh{display:flex;align-items:center;flex-wrap:wrap;gap:8px}
.crm-ldn{display:flex;align-items:center;gap:10px;min-width:0}
.crm-ldn .hr-s{font-size:var(--fs-12);color:var(--muted)}
.crm-ldb{display:flex;gap:6px}
.crm-ldh .crm-p{margin:0}
.crm-lds{display:flex;align-items:center;gap:8px}
.hlp-kpis.crm-k8{grid-template-columns:repeat(8,minmax(0,1fr))}
.crm-k8 b{font-size:var(--fs-12-5);font-weight:var(--fw-semibold)}
.crm-ldt{display:flex;align-items:center;gap:6px;margin-top:6px;font-size:var(--fs-13);font-weight:var(--fw-semibold)}
.crm-ld .crm-tabs > [data-cpp]{gap:8px}
.crm-act.wrap{flex-wrap:wrap}
.crmv .crm-bk td small.hr-s{white-space:normal}
.crmv .crm-rc td,.crmv .crm-ub td{vertical-align:top}
.crmv .crm-rc .crm-ref{font-size:var(--fs-11);color:var(--muted)}
.crm-days{flex-wrap:wrap;height:auto}
.crm-days small{margin-left:4px;font-size:var(--fs-10-5);color:var(--muted)}
.crm-pc{padding:0;overflow:hidden;gap:0}
.crm-pim{position:relative;display:block;align-self:stretch;width:100%;flex:none;aspect-ratio:16/9;background:var(--surface-2)}
.crm-pim img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}
.crm-pim .crm-pci{position:absolute;top:8px;left:8px;right:8px;width:auto}
.crm-pim .crm-pci .chip{background:var(--surface);color:var(--ink)}
.crm-pim .crm-pci em{padding:2px 8px;border-radius:var(--r-pill);background:var(--surface);color:var(--watch-fg)}
.crm-pct{display:flex;flex-direction:column;align-self:stretch;gap:4px;padding:10px 12px 12px;flex:1}
.crmv .crm-t .gl{padding-left:32px !important}
.crm-rsk .crm-rem{gap:4px;background:var(--surface-2);box-shadow:inset 0 0 0 1px var(--accent-line)}
.crm-rem small{color:var(--accent)}
.crm-rem em{font-size:var(--fs-11-5);color:var(--accent)}
.crm-rem .crm-prog{display:block;width:40%;height:6px}
.crm-rem .crm-remp{align-self:flex-end;font-weight:var(--fw-semibold)}
.crm-rv2{display:grid;grid-template-columns:minmax(0,2fr) minmax(0,1fr);gap:12px;align-items:stretch}
.crm-rvc{display:flex;flex-direction:column;gap:10px;padding:12px 14px;border-radius:var(--r-12)}
.crm-rvh{display:flex;align-items:baseline;gap:6px;flex-wrap:wrap;font-size:var(--fs-12)}
.crm-rvh b{font-size:var(--fs-13);font-weight:var(--fw-semibold)}
.crm-rvh .bad{color:var(--act-fg);font-weight:var(--fw-semibold)}
.crm-rg{display:grid;grid-template-columns:auto minmax(0,1fr);gap:8px;flex:1}
.crm-rgb{position:relative;flex:1;min-height:170px}
.crm-rgb svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.crm-rgd{position:absolute;right:-6px;width:12px;height:12px;margin-bottom:-6px;border:2.5px solid var(--accent);border-radius:var(--r-pill);background:var(--surface)}
.crm-rgp path.g{stroke:var(--line)}
.crm-rgp path.t{stroke:var(--faint);stroke-width:1.5;stroke-dasharray:5 4}
.crm-rgp path.l{stroke:var(--accent);stroke-width:2.5}
.crm-rgy{padding-bottom:22px}
.crm-ring{position:relative;display:grid;place-items:center;flex:1;padding:6px 0}
.crm-ring svg{width:140px;height:140px;transform:rotate(-90deg)}
.crm-ring circle{fill:none;stroke-width:10}
.crm-ring .k{stroke:var(--surface-2)}
.crm-ring .v{stroke:var(--accent);stroke-linecap:round}
.crm-ring>span{position:absolute;display:flex;flex-direction:column;align-items:center}
.crm-ring b{font-size:var(--fs-20);font-weight:var(--fw-bold)}
.crm-ring small{font-size:var(--fs-11-5);color:var(--muted)}
.crm-rv2 .crm-rgs{display:grid;grid-template-columns:1fr 1fr;border-top:1px solid var(--border);margin:0 -14px -12px}
.crm-rv2 .crm-rgs>div{display:flex;flex-direction:column;gap:2px;padding:10px 14px}
.crm-rv2 .crm-rgs>div+div{border-left:1px solid var(--border)}
.crm-rv2 .crm-rgs small{font-size:var(--fs-11-5);color:var(--muted)}
.crm-rv2 .crm-rgs b{font-weight:var(--fw-semibold)}
.crm-tgt{align-self:center;color:var(--good-fg);font-size:var(--fs-12)}
.crmv .crm-aw td .lh-bar{width:45%;margin:0 0 0 10px}
.crm-awv{display:inline-block;min-width:72px}
.crm-ld .hp-h .btn-ghost,.crm-ld .hp-h .btn-solid{width:auto;height:28px;padding:0 10px;display:inline-flex;border-radius:var(--btn-radius)}
.crm-ld .hp-h .btn-ghost{color:var(--btn-ghost-fg)}
.crm-ld .hp-h .btn-solid{color:var(--btn-solid-fg)}
.crm-ld .hp-h .btn-solid:hover{background:var(--btn-solid-bg)}
.crm-ldh{gap:10px;align-items:center}
.crm-ldl{display:flex;align-items:center;flex-wrap:wrap;gap:6px 8px}
.crm-ldl b{font-size:var(--fs-16)}
.crm-ldn{flex-direction:column;align-items:flex-start;gap:2px}
.crm-logo{display:flex;flex-direction:column;align-items:center;justify-content:center;flex:none;width:88px;white-space:nowrap;height:40px;border:1px solid var(--border);border-radius:var(--r-8);line-height:1}
.crm-logo b{font-family:Georgia,'Times New Roman',serif;font-size:var(--fs-16);font-weight:var(--fw-regular);color:var(--ink)}
.crm-logo small{font-size:var(--fs-10);letter-spacing:.04em;color:var(--muted);margin-top:2px}
.crm-logo[hidden]{display:none}
.crm-ldc{display:flex;flex-direction:column;gap:10px;padding:12px;border-radius:var(--r-12)}
.crm-ld2{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);gap:10px;align-items:start}
.crm-inb{display:flex;gap:6px;align-items:center}
.crm-inb input{flex:1;min-width:0}
.crm-step{display:grid;grid-template-columns:32px minmax(0,1fr) 32px;gap:6px}
.crm-step button{border:1px solid var(--border);border-radius:var(--r-8);background:var(--surface);color:var(--ink);font:inherit;cursor:pointer}
.crm-step input{text-align:center}
.crm-pri{display:flex;align-items:center;justify-content:space-between;gap:8px;height:var(--btn-h);padding:0 10px;border:1px solid var(--border);border-radius:var(--r-8)}
.crm-ldlog .chip{cursor:pointer;border:0;font:inherit;font-size:var(--fs-12)}
.crm-tagf input{max-width:200px}
.crm-llist{gap:10px}
.crmv .crm-ll td{vertical-align:middle}
.crm-lcu{display:flex;align-items:center;gap:6px}
.crm-lcu>span{flex:1;min-width:0;white-space:normal}
.crm-icb{width:28px;padding:0;justify-content:center;flex:none}
.crmv .crm-ll .crm-loc{white-space:normal;text-align:left;line-height:1.3}
.crm-sd{width:min(560px,94vw)}
.crm-sd .dre-body>*{flex-shrink:0}
.crm-sd .pp-chk{height:auto;align-items:flex-start;gap:10px}
.crm-sd td input{width:100%;height:30px;padding:0 8px;border:1px solid var(--border);border-radius:var(--r-8);background:var(--surface);color:var(--ink);font:inherit}
.crm-tpl[hidden]{display:none}
.crm-chipf{display:flex;flex-wrap:wrap;gap:6px}
.crm-chipf button{height:30px;padding:0 10px;border:1px solid var(--border);border-radius:var(--r-pill);background:var(--surface);color:var(--ink);font:inherit;font-size:var(--fs-12);cursor:pointer}
.crm-chipf button.on{border-color:var(--accent);background:var(--accent);color:var(--surface)}
.crm-chipf button.on small{color:var(--surface)}
.crmv .crm-ub .btn-ghost,.crmv .crm-rc .btn-ghost{white-space:nowrap}
.crm-sdr{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.crm-sdo{padding:10px 12px;border:1px solid var(--border);border-radius:var(--r-12);background:var(--surface-2)}
.crm-sdo .pp-chk>span{display:flex;flex-direction:column;gap:4px}
.crm-sdo small{color:var(--muted)}
.crm-sdo small.bad{color:var(--act-fg)}
.crm-sd td input{width:100%}
.crm-capi{width:64px;text-align:right}
.chip.band-top{`);

fs.writeFileSync(file, s); console.log('ok', 'leads', LEADS.length, 'bookings', BK.length, 'size', s.length);
