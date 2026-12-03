// B2C CRM section, built from live MS (read 3 Dec 2026, look only).
// Sidebar group B2C CRM: Overview, Leads (Open leads, Archived), Bookings (My bookings, Guest Receipts),
// Performance (Running Numbers, Portfolio), Discounts, Settings (Settings, Meta leads, Templates, Sessions).
// Agent and guest names, phone numbers and usernames are made up. Figures, properties, dates and statuses are live.
// Usage: node tools/fix86.js mms-home.html
const fs = require('fs');
const file = process.argv[2]; let s = fs.readFileSync(file, 'utf8');
if (s.includes('/* fix86')) { console.error('already applied'); process.exit(1); }
const rep = (a, b, n = 1) => { const c = s.split(a).length - 1; if (c !== n) throw new Error(`expected ${n}x, got ${c}: ${a.slice(0, 90)}`); s = s.split(a).join(b); };
const I = (id, c = 'ic-s') => `<svg class="i${c ? ' ' + c : ''}"><use href="#${id}"/></svg>`;
const dash = '<span class="na">-</span>';
const A = n => `Agent ${n}`;
const ph = n => `90000 ${String(10000 + n)}`;
const td = (v, cls = '') => `<td${cls ? ` class="${cls}"` : ''}>${v === '—' || v === '-' ? dash : v}</td>`;
const tn = (v, cls = '') => td(v, ('r num ' + cls).trim());
const tbl = (cls, head, rows, foot = '') => `<div class="tbl-wrap"><table class="compact${cls ? ' ' + cls : ''}"><thead><tr>${head.map(h => h.startsWith('>') ? `<th class="r">${h.slice(1)}</th>` : `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.join('')}</tbody>${foot ? `<tfoot>${foot}</tfoot>` : ''}</table></div>`;
const kp = (cls, items) => `      <div class="hlp-kpis ${cls} card">${items.map(k => `<div><small>${k[0]}</small><b class="num${k[3] ? ' ' + k[3] : ''}">${k[1]}</b>${k[2] ? `<em>${k[2]}</em>` : ''}</div>`).join('')}</div>\n`;
const seg = (label, btns, attr = 'data-cp', msg = '') => `<div class="pp-seg crm-seg" role="group" aria-label="${label}"${msg ? ` data-msg="${msg}"` : ''}>${btns.map((b, i) => `<button type="button"${i === 0 ? ' class="on"' : ''}${attr && b[1] ? ` ${attr}="${b[1]}"` : ''}>${b[0]}</button>`).join('')}</div>`;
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

/* ================= Overview (live /crm, Sales Dashboard) ================= */
// By agent today: [agent no, calls, bookings, conversion, revenue, avg]
const TODAY = [[1, 34, 3, '8.8%', '₹18,663', '₹6,221'], [2, 0, 0, 'Missing', '₹0', '—'], [3, 25, 1, '4%', '₹9,598', '₹9,598'], [4, 0, 0, 'Missing', '₹0', '—'], [5, 36, 0, '0%', '₹0', '—'], [6, 29, 0, '0%', '₹0', '—'], [7, 10, 0, '0%', '₹0', '—'], [8, 1, 1, '100%', '₹27,198', '₹27,198'], [9, 11, 1, '9.1%', '₹6,974', '₹6,974'], [10, 0, 0, 'Missing', '₹0', '—'], [11, 0, 0, 'Missing', '₹0', '—'], [12, 0, 0, 'Missing', '₹0', '—'], [13, 0, 0, 'Missing', '₹0', '—'], [14, 0, 0, 'Missing', '₹0', '—'], [15, 0, 0, 'Missing', '₹0', '—'], [16, 0, 0, 'Missing', '₹0', '—'], [17, 0, 0, 'Missing', '₹0', '—'], [18, 0, 0, 'Missing', '₹0', '—'], [19, 0, 0, 'Missing', '₹0', '—'], [20, 0, 0, 'Missing', '₹0', '—'], [21, 0, 0, 'Missing', '₹0', '—']];
const ovToday = tbl('crm-t', ['Agent', '>Calls', '>Bookings', '>Conversion', '>Revenue (net)', '>Avg booking', 'Remark'],
  TODAY.map(r => `<tr><td><span class="nm">${A(r[0])}</span></td>${tn(String(r[1]), r[1] ? '' : 'muted')}${tn(String(r[2]), r[2] ? '' : 'muted')}${tn(r[3], r[3] === 'Missing' ? 'muted' : '')}${tn(r[4])}${tn(r[5])}<td>${chip('OK', 'good')}</td></tr>`),
  `<tr><td>Total</td>${tn('146')}${tn('6')}${tn('4.1%')}${tn('₹62,433')}${tn('₹10,406')}<td>0 to fix</td></tr>`);
const ovMonth = tbl('crm-t', ['Date', '>Calls', '>Bookings', '>Cancelled', '>Conversion', '>Revenue (net)', '>Guests'],
  [['3 Dec', 146, 6, '—', '4.1%', '₹62,433', 6], ['2 Dec', 224, 16, 6, '7.1%', '₹2,34,793', 15], ['1 Dec', 250, 17, 4, '6.8%', '₹1,78,507', 16]].map(r => `<tr><td>${r[0]}</td>${tn(String(r[1]))}${tn(String(r[2]))}${tn(String(r[3]))}${tn(r[4])}${tn(r[5])}${tn(r[6] + ' guests')}</tr>`),
  `<tr><td>Total</td>${tn('620')}${tn('39')}${tn('10*')}${tn('6.3%')}${tn('₹4,75,733')}<td></td></tr>`);
// Agent scorecard Dec so far: [agent, pending, booked, lost, noResp, hold, total, conv, days, daily, rev, perBk]
const SC = [[7, 82, 1, 21, 2, 0, 105, '0.95%', 3, '35.0', '₹24,995', '₹24,995'], [2, 20, 3, 22, 14, 30, 73, '4.11%', 2, '36.5', '₹12,665', '₹4,222'], [8, 1, 3, 4, 0, 0, 8, '37.50%', 2, '4.0', '₹32,549', '₹10,850'], [1, 43, 5, 16, 0, 14, 78, '6.41%', 2, '39.0', '₹39,544', '₹7,909'], [5, 27, 4, 16, 2, 34, 81, '4.94%', 2, '40.5', '₹64,271', '₹16,068'], [6, 24, 3, 32, 4, 13, 72, '4.17%', 2, '36.0', '₹75,412', '₹25,137'], [9, 41, 2, 15, 0, 4, 62, '3.23%', 2, '31.0', '₹10,653', '₹5,327'], [4, 39, 6, 23, 5, 9, 78, '7.69%', 2, '39.0', '₹94,090', '₹15,682'], [3, 29, 4, 22, 0, 9, 63, '6.35%', 2, '31.5', '₹45,102', '₹11,275']];
const ovScore = tbl('crm-t crm-sc', ['Name', '>Pending', '>Booked', '>Lost', '>No resp.', '>On hold', '>Leads', '>Conv. %', '>Days', '>Daily avg', '>Revenue', '>Per booking'],
  SC.map(r => `<tr><td><span class="nm">${A(r[0])}</span></td>${r.slice(1).map(v => tn(String(v))).join('')}</tr>`),
  `<tr><td>Total</td>${['306', '31', '171', '27', '113', '620', '5.00%', '—', '32.6', '₹3,99,282', '₹12,880'].map(v => tn(v)).join('')}</tr>`);
// Sales agent scorecard (Executive, 8 people): [agent, allocated, booked, conv, leadsDay, late, leave]
const SAS = [[1, 162, 10, '6.2%', '162 · 1d', 1], [7, 106, 2, '1.9%', '53 · 2d', 1], [4, 90, 7, '7.8%', '45 · 2d', 0], [2, 83, 2, '2.4%', '41.5 · 2d', 0], [5, 82, 4, '4.9%', '82 · 1d', 0], [6, 82, 4, '4.9%', '82 · 1d', 0], [3, 78, 3, '3.8%', '78 · 1d', 0], [9, 63, 2, '3.2%', '63 · 1d', 0]];
const ovSas = tbl('crm-t', ['Person', '>Allocated', '>Booked', '>Conversion / 11.5%', '>Leads per day / 50', '>Late (&gt;30 min) / 5', '>Unapproved leave / 0'],
  [`<tr class="lr-grp"><td colspan="7"><b>EXECUTIVE</b> <span class="muted">8 people</span></td></tr>`, ...SAS.map(r => `<tr><td><span class="nm">${A(r[0])}</span></td>${tn(String(r[1]))}${tn(String(r[2]))}${tn(r[3], 'bad')}${tn(r[4])}${tn(String(r[5]))}${tn('0')}</tr>`)]);
// Today vs targets: [agent, leads, revenue, conv, leftover, leaves, lateWk]
const TT = [[9, 12, '₹7,323', '3.9%', 1, 0, 1], [6, 32, '₹0', '7.5%', 2, 0, 0], [10, 0, '₹0', '0%', 0, 0, 0], [5, 36, '₹0', '7.4%', 3, 0, 0], [4, 0, '₹0', '6.2%', 4, 0, 0], [7, 11, '₹0', '3.5%', 1, 0, 2], [1, 37, '₹20,636', '10.4%', 3, 0, 6], [8, 7, '₹32,094', '10.3%', 0, 0, 3], [2, 0, '₹0', '9.3%', 1, 0, 1], [3, 27, '₹10,078', '7.9%', 1, 0, 2], [11, 0, '₹0', '0%', 0, 2, 3]];
const ovTT = tbl('crm-t', ['Agent', '>Leads / 50', '>Revenue / ₹1,00,000', '>Conversion / 11.5%', '>Leftover / 0', '>Leaves / 0', '>Late wk / 5', '>Shift hrs / 9'],
  TT.map(r => `<tr><td><span class="nm">${A(r[0])}</span></td>${tn(String(r[1]))}${tn(r[2])}${tn(r[3])}${tn(String(r[4]), r[4] ? 'bad' : '')}${tn(String(r[5]), r[5] ? 'bad' : '')}${tn(String(r[6]), r[6] > 5 ? 'bad' : '')}${tn('—')}</tr>`));
// Agent wise revenue (Dec): [agent, achieved, pct, count, avg]
const AWR = [[1, '₹5,54,120', 37, 25, '₹22,165'], [2, '₹5,09,895', 34, 21, '₹24,281'], [3, '₹4,92,366', 33, 27, '₹18,236'], [4, '₹3,51,631', 23, 21, '₹16,744'], [5, '₹3,02,793', 20, 17, '₹17,811'], [6, '₹1,53,171', 10, 10, '₹15,317'], [7, '₹1,21,156', 8, 11, '₹11,014'], [8, '₹84,450', 6, 7, '₹12,064'], [9, '₹82,529', 6, 7, '₹11,790']];
const ovAwr = tbl('crm-t', ['#', 'Agent name', '>Achieved', 'Achieved %', '>Bookings', '>Avg booking', '>Target'],
  AWR.map((r, i) => `<tr><td class="num">${i + 1}</td><td><span class="nm">${A(r[0])}</span></td>${tn(r[1])}<td class="num"><span class="lh-bar"><i style="width:${r[2]}%"></i></span>${r[2]}%</td>${tn(String(r[3]))}${tn(r[4])}${tn('₹15,00,000')}</tr>`),
  `<tr><td></td><td>15 more agents</td>${tn('₹0')}<td class="num">0%</td>${tn('—')}${tn('—')}${tn('₹15,00,000 each')}</tr>`);
const ovBody = `      <section class="card panel crm-tcs" aria-labelledby="crm-tc-h">
        <div class="mod-h"><div><h3 id="crm-tc-h">${I('chart', '')}Team Calls Summary</h3><p class="mt-note">Whole team, by booking date</p></div>${seg('Period', [['Daily'], ['Weekly'], ['Monthly']], '', 'Only the Daily view was captured from live.')}</div>
        <div class="hlp-kpis card crm-in">${[['Total calls', '146', 'unique customers (leads)'], ['Booking count', '6', 'each booking counts'], ['Conversion %', '4.1%', 'bookings ÷ calls'], ['Total revenue', '₹62,433', 'Net (pre-tax)'], ['Avg booking value', '₹10,406', 'revenue ÷ bookings']].map(k => `<div><small>${k[0]}</small><b class="num">${k[1]}</b><em>${k[2]}</em></div>`).join('')}</div>
      </section>
      <div class="mt-g2">
${panel('crm-ba-h', 'By agent · Today', 'users', ovToday)}${panel('crm-mv-h', 'Month view · December 2026', 'cal', ovMonth + '\n        <p class="mt-note">Guests booked each day are listed by name on live; here only the count is shown.</p>')}      </div>
      <section class="f-head crm-sub"><div><h2>Sales Dashboard</h2><p class="mt-note">All data · updated just now · ${chip('Live', 'good')}</p></div><div class="hlp-ctl">${btn('Export CSV', 'Exports the Sales Dashboard as CSV.', 'down')}${btn('Sync eZee', 'Pulls the latest bookings from eZee for the current quarter.', 'zap')}${btn('Import file', 'Upload the eZee CRS BookingList to refresh these numbers.', 'file')}${btn('Customize widgets', 'Show, hide and reorder the dashboard widgets.', 'grid')}</div></section>
${panel('crm-as-h', 'Agent scorecard · December so far (1 to 3 Dec)', 'users', ovScore, seg('Agents', [['Active (9)'], ['Inactive (0)'], ['All (9)']], '', 'All 9 agents are active, so every view shows the same rows.'))}${panel('crm-tp-h', 'Team productivity', 'trend', `<div class="hlp-kpis card crm-in crm-k5">${[['Total calls', '8,552'], ['Booking count', '439'], ['Avg booking value', '₹12,899'], ['Conversion %', '5.10%'], ['Total revenue', '₹56,62,794']].map(k => `<div><small>${k[0]}</small><b class="num">${k[1]}</b></div>`).join('')}</div>`, seg('Period', [['Daily'], ['Weekly'], ['Monthly']], '', 'Only the Daily view was captured from live.'), 'Overall performance')}${panel('crm-rs-h', 'Revenue Summary · Dec 2026', 'wallet', `<div class="hlp-kpis card crm-in hr-k6">${[['Target', '₹1,46,18,912'], ['Achieved', '₹26,52,111', '18.14%'], ['Remaining', '₹1,19,66,800'], ['Booking count', '146'], ['Avg booking value', '₹18,165'], ['Needed per day', '₹1,19,66,800']].map(k => `<div><small>${k[0]}</small><b class="num">${k[1]}</b>${k[2] ? `<em>${k[2]}</em>` : ''}</div>`).join('')}</div>
        <div class="crm-prog" role="img" aria-label="18% of the December target achieved"><i style="width:18%"></i></div>
        <p class="mt-note">${chip('Behind pace', 'act')} ₹1,46,18,912 expected by today.</p>`, seg('Period', [['Monthly'], ['Quarterly'], ['Annually']], '', 'Only the Monthly view was captured from live.'))}${panel('crm-tt-h', 'Target tracker', 'meter', `<div class="hlp-kpis card crm-in hr-k7">${[['Daily revenue (excl. tax)', '₹1,00,000'], ['Daily leads', '50'], ['Conversion %', '11.5%'], ['Leftover leads', '0'], ['Unapproved leaves', '0'], ['Late arrivals / wk', '5'], ['Shift duration', '9 hrs']].map(k => `<div><small>${k[0]}</small><b class="num">${k[1]}</b></div>`).join('')}</div>`, btn('Edit targets', 'Edit the OKR targets for the team.', 'pen'), 'OKR tracker: target vs actual')}${panel('crm-sa-h', 'Sales agent scorecard · December 2026', 'crown', ovSas, '', 'Targets from goals for November 2026 (this month’s goals are not set yet).')}${panel('crm-td-h', 'Today', 'clock', ovTT + '\n        <p class="mt-note">Leaves are pending this month. Late is the last 7 days against shift start plus grace. Shift hrs is today’s first in to last out. Sourced live from HR and attendance.</p>')}${panel('crm-aw-h', 'Agent wise revenue', 'trend', ovAwr + '\n        <p class="mt-note">Dec 2026 · eZee actuals. 15 more agents on live have ₹0 achieved against the same ₹15,00,000 target.</p>', seg('Period', [['Monthly'], ['Quarterly']], '', 'Only the Monthly view was captured from live.') + btn('Upload revenue', 'Upload an eZee revenue file.', 'down'), 'Target: ₹3,60,00,000')}${panel('crm-ca-h', 'Calls answered vs total', 'zap', `<div class="mt-empty">No calls in the last 3 days.</div>`, chip('Live', 'good'))}      <p class="mt-note">All values are in INR and exclude taxes unless otherwise mentioned. Agent names are made up.</p>
`;

/* ================= Leads: Open leads (board) ================= */
const CARD = (c) => `<div class="bdm-card crm-lc"><div class="t"><b>${c[0]}</b><small>${c[1] === '—' ? '-' : c[1]}</small></div><div class="crm-lr"><span class="muted">${I('zap')}${c[2]}</span>${c[3] ? `<span class="crm-ag">${A(c[3])}</span>` : ''}</div><div class="ft"><span class="chip na nodot">${c[4]}</span><b class="crm-p p${c[5].slice(1)}">${c[5]}</b>${c[6] ? `<em class="bad">Overdue</em>` : ''}</div></div>`;
let g = 0; const G = () => `Guest ${++g}`; let p = 100; const P = () => ph(++p);
const COLS = [
  ['New Lead', '143', [[P(), '3 Dec', 1, 0, 'MP/UP', 'P5'], [P(), '3 Dec', 1, 0, 'Rajasthan', 'P5'], [P(), '3 Dec', 1, 0, 'Rishikesh Select', 'P1'], [G(), '—', 0, 0, 'Goa Luxuria', 'P3'], [P(), '3 Dec', 1, 0, 'Rishikesh', 'P3'], [P(), '3 Dec', 1, 0, 'Rishikesh Riverside', 'P3']]],
  ['1st Connect', '311', [[P(), '3 Dec', 2, 0, 'Udaipur Luxuria', 'P2'], [P(), '3 Dec', 1, 0, 'Jaipur Hostel', 'P2'], [P(), '3 Dec', 1, 0, 'Ranthambore', 'P3'], [G(), '—', 0, 0, 'Udaipur Select Haridasji', 'P1'], [G(), '3 Dec', 1, 0, 'Jawai Luxuria', 'P2'], [P(), '3 Dec', 1, 0, 'Udaipur Select Haridasji', 'P1', 1]]],
  ['Discussion', '112', [[G(), '3 Dec', 2, 6, 'Mussoorie Select', 'P2'], [G(), '3 Dec', 2, 3, 'Udaipur Verandah', 'P3'], [G(), '3 Dec', 2, 0, 'Mukteshwar Select', 'P3'], [G(), '3 Dec', 1, 0, 'Udaipur Select Haridasji', 'P1'], [G(), '3 Dec', 2, 1, 'Jawai Luxuria', 'P2'], [G(), '3 Dec', 1, 0, 'Udaipur Select Haridasji', 'P1', 1]]],
  ['Window Shopper', '455', [[G(), '—', 0, 0, 'Udaipur Select Haridasji', 'P1'], [G(), '3 Dec', 2, 1, 'Udaipur Select Haridasji', 'P1'], [G(), '3 Dec', 2, 1, 'Jaipur Hostel', 'P2'], [G(), '3 Dec', 1, 0, 'Jaipur Hostel', 'P2'], [G(), '3 Dec', 2, 1, 'Nainital Select', 'P3'], [G(), '3 Dec', 1, 0, 'Nainital Select', 'P3']]],
  ['Booked', '1,897', []], ['Lost', '5,466', []]];
const board = `<div class="bdm-board crm-board">${COLS.map(c => `<section class="bdm-col" aria-label="${c[0]}"><header><b>${c[0]}</b><span class="chip na nodot">${c[1]}</span></header><div class="bdm-cards">${c[2].length ? c[2].map(CARD).join('') + `<button class="btn-ghost sm crm-more" type="button" data-say="Live loads 30 more cards at a time.">Show 30 more</button>` : `<div class="mt-empty">${c[1]} leads. Live loads these cards when you open the column.</div>`}</div></section>`).join('')}</div>`;
const leadsBody = `      <section class="card panel crm-lbar">
        <div class="hlp-ctl crm-lctl"><span class="chip act nodot">297 follow-ups overdue</span><span class="chip watch nodot">143 high-priority</span><span class="chip na nodot">Capacity 32</span><label class="fld"><span>Search</span><input type="search" placeholder="Search number..."></label>${btn('Add filter', 'Filter by stage, property, agent, priority or date.', 'plus')}<span class="crm-sp"></span><span class="chip na nodot">Break 0</span>${seg('View', [['Board'], ['List']], '', 'Only the Board view was captured from live.')}${btn('More', 'Import, export and bulk actions.', 'chevd')}<button class="btn-solid sm" type="button" data-say="Opens the new lead form: number, name, property and source.">${I('plus')}Add lead</button></div>
      </section>
      ${board}
      <p class="mt-note tk-flag">${I('info')}Shortened: 6 cards per stage are shown (live shows 30 and loads more). Stage counts are live. Guest names and numbers are made up. P1 to P5 is the property priority.</p>
`;

/* ================= Leads: Archived ================= */
const ARCH = [['Guest 31', 'Jaipur Hostel', 'Window Shopper', 7, '14 Nov 26'], ['—', '—', 'New Lead', 0, '25 Nov 26'], ['—', '—', 'New Lead', 0, '25 Nov 26'], ['—', 'Goa/Delhi', 'Lost', 5, '30 Oct 26'], ['Guest 32', 'Moustache Koksar Luxuria', 'Window Shopper', 7, '24 Nov 26'], ['—', '—', 'New Lead', 0, '25 Nov 26'], ['Guest 33', 'Jawai Luxuria', 'Window Shopper', 6, '30 Oct 26'], ['—', 'MP/UP', 'Lost', 8, '01 Nov 26'], ['—', 'Vallora Retreat Jawai Luxuria By Moustache', 'Lost', 1, '02 Nov 26'], ['Guest 34', 'Moustache Udaipur Luxuria', 'Lost', 7, '02 Nov 26'], ['Guest 35', 'Udaipur Verandah', 'Lost', 6, '31 Oct 26'], ['—', 'Kings Abode Ranakpur', 'Lost', 5, '31 Oct 26'], ['—', '—', 'New Lead', 0, '25 Nov 26'], ['—', '—', 'New Lead', 0, '25 Nov 26'], ['—', 'Jaipur Hostel', 'Lost', 5, '31 Oct 26']];
const archBody = panel('crm-ar-h', 'Archived leads', 'file', `<form class="hlp-ctl" novalidate data-msg="Search runs on live; this list is the first page as captured."><label class="fld grow"><span>Search</span><input type="search" placeholder="Search number..."></label><button class="btn-solid" type="submit">Search</button></form>
        ${tbl('crm-t', ['Number', 'Customer', 'Property', 'Stage', 'Agent', 'Created', 'Archived', ''], ARCH.map((r, i) => `<tr><td class="num">${ph(300 + i)}</td>${td(r[0] === '—' ? '—' : `<span class="nm">${r[0]}</span>`)}${td(r[1])}<td>${chip(r[2], r[2] === 'Lost' ? 'act' : r[2] === 'New Lead' ? 'na' : 'watch')}</td><td>${r[3] ? A(r[3]) : '<i class="muted">Unassigned</i>'}</td><td class="num">${r[4]}</td><td class="num">03 Dec 26</td><td>${btn('Put back on board', 'The lead goes back to its stage on the board.')}</td></tr>`))}
        <div class="crm-pg"><span class="muted">26,820 archived · Page 1 of 54</span>${btn('Previous', 'This is the first page.')}${btn('Next', 'Only the first page was captured from live.')}</div>`, '', 'Taken off the working board after 7 days with no activity. Nothing is deleted: every one of these can go back.');

/* ================= Bookings: My bookings ================= */
const BK = [['—', 53346, '4 Dec', '₹2,939', '₹0', 'PENDING APPROVAL', 'UNPAID', '3/12/2026', 1], ['3811', 58563, '20 Dec', '₹9,439', '₹0', 'CONFIRMED', 'UNPAID', '3/12/2026', 1], ['22', 63646, '4 Dec', '₹5,039', '₹2,519', 'HOLD', 'PARTIAL', '3/12/2026', 1], ['13505', 41642, '6 Dec', '₹10,078', '₹5,100', 'HOLD', 'PARTIAL', '3/12/2026', 3], ['6623', 51888, '4 Dec', '₹7,323', '₹3,661', 'CREATED', 'PARTIAL', '3/12/2026', 9], ['1737', 56620, '4 Dec', '₹32,094', '₹16,047', 'CONFIRMED', 'PARTIAL', '3/12/2026', 8], ['3793', 58459, '3 Dec', '₹6,157', '₹4,157', 'CREATED', 'PARTIAL', '3/12/2026', 1], ['6054', 41115, '3 Dec', '₹26,245', '₹15,000', 'CONFIRMED', 'PARTIAL', '2/12/2026', 7], ['10888', 36817, '3 Dec', '₹4,015', '₹0', 'CREATED', 'UNPAID', '2/12/2026', 5], ['3789', 58459, '24 Dec', '₹6,425', '₹3,500', 'CREATED', 'PARTIAL', '2/12/2026', 3], ['6053', 41115, '21 Dec', '₹20,079', '₹10,000', 'CREATED', 'PARTIAL', '2/12/2026', 3], ['3355', 58490, '9 Dec', '₹16,629', '₹8,315', 'CONFIRMED', 'PARTIAL', '2/12/2026', 4], ['6052', 41115, '2 Dec', '₹3,863', '₹1,932', 'CREATED', 'PARTIAL', '2/12/2026', 9], ['1021', 60611, '5 Dec', '₹50,014', '₹20,000', 'CONFIRMED', 'PARTIAL', '2/12/2026', 5], ['5009', 52629, '4 Dec', '₹23,810', '₹11,905', 'CONFIRMED', 'PARTIAL', '2/12/2026', 4], ['8550', 41114, '2 Dec', '₹4,031', '₹2,016', 'CONFIRMED', 'PARTIAL', '2/12/2026', 5], ['13486', 41642, '11 Dec', '₹28,658', '₹14,329', 'CONFIRMED', 'PARTIAL', '2/12/2026', 4], ['6614', 51888, '5 Dec', '₹5,354', '₹2,677', 'CONFIRMED', 'PARTIAL', '2/12/2026', 8], ['3769', 58563, '6 Dec', '₹14,646', '₹7,323', 'CONFIRMED', 'PARTIAL', '2/12/2026', 5], ['35631', 29367, '4 Dec', '₹4,534', '₹2,267', 'CONFIRMED', 'PARTIAL', '2/12/2026', 2]];
const stc = { 'PENDING APPROVAL': 'watch', CONFIRMED: 'good', HOLD: 'watch', CREATED: 'na', UNPAID: 'act', PARTIAL: 'watch' };
const bkBody = `      <div class="crm-tbar">${seg('Bookings', [['CRM bookings'], ['All eZee bookings'], ['Discounts']], '', 'Only CRM bookings was captured from live. Discounts has its own page.')}<label class="fld grow"><span>Search</span><input type="search" placeholder="Reservation, guest, mobile, hotel, status, payment, agent, date..."></label></div>
${kp('crm-k5', [['Total bookings', '832'], ['Total amount', '₹1,27,91,092'], ['Airpay links', '329'], ['Advance captured', '₹41,35,453'], ['Incorrect bookings', '9', '', 'bad']])}${panel('crm-pl-h', 'Pipeline: 1 booking not in eZee yet', 'clock', tbl('crm-t', ['Guest', 'Hotel', 'Stay', '>Total', '>Discount', '>Waiting', 'Raised by', 'Status', ''], [`<tr><td><span class="nm">Guest 41</span></td><td class="num">53346</td><td>4 to 5 Dec</td>${tn('₹2,939')}${tn('20%')}${tn('1m')}<td>${A(1)}</td><td>${chip('Waiting for approval', 'watch')}</td><td>${btn('Cancel request', 'The discount request is withdrawn; nothing was booked.')}</td></tr>`]) + `\n        <p class="mt-note tk-flag">${I('info')}None of these is booked. No room is held until it is approved; if the room sells first, the booking will fail at approval.</p>`, btn('Decide', 'Opens the discount approval for this booking.', '', true))}${panel('crm-bk-h', 'CRM bookings', 'cal', tbl('crm-t crm-bk', ['Reservation', 'Guest', 'Hotel', 'Check-in', '>Total', '>Paid', 'Status', 'Payment', 'Created', 'Created by', ''], BK.map((r, i) => `<tr><td class="num">${r[0] === '—' ? dash : r[0]}</td><td><span class="nm">Guest ${41 + i}</span><small class="hr-s num">${ph(400 + i)}</small></td><td class="num">${r[1]}</td><td>${r[2]}</td>${tn(r[3])}${tn(r[4], r[4] === '₹0' ? 'muted' : '')}<td>${chip(r[5].charAt(0) + r[5].slice(1).toLowerCase(), stc[r[5]])}</td><td>${chip(r[6].charAt(0) + r[6].slice(1).toLowerCase(), stc[r[6]])}</td><td class="num">${r[7]}</td><td>${A(r[8])}</td><td><div class="crm-act"><button class="btn-ghost sm" type="button" data-say="Payment links, advance and receipts for this booking.">${I('card')}Manage</button><button class="btn-ghost sm" type="button" data-say="Pulls this reservation's latest status from eZee." aria-label="Sync from eZee">${I('zap')}</button></div></td></tr>`)) + `\n        <p class="mt-note">Showing the 20 newest of 832 CRM bookings. Hotel is the eZee hotel code. Guest names and numbers are made up.</p>`)}`;

/* ================= Bookings: Guest Receipts ================= */
const RC = [['03 Dec 2026 · Thu', 10, '₹43,137.00', 8, '₹41,037.00', 2, '₹2,100.00', 95], ['02 Dec 2026 · Wed', 10, '₹99,699.81', 10, '₹99,699.81', 0, '₹0.00', 100], ['01 Dec 2026 · Tue', 14, '₹1,46,389.11', 12, '₹1,20,889.11', 2, '₹25,500.00', 83]];
const rcBody = `      <div class="crm-tbar">${seg('Receipts', [['Summary'], ['All · 956'], ['To allocate · 7'], ['Allocated · 949'], ['Unpaid bookings · 20']], '', 'Only the Summary was captured from live.')}<span class="crm-sp"></span><span class="chip na nodot">Awaiting Finance Approval 0</span></div>
${kp('crm-k5', [['Total receipts', '₹2,89,225.92', '34 receipts'], ['Allocated', '₹2,61,625.92', '30 receipts', 'ok'], ['Pending', '₹27,600.00', '4 receipts', 'bad'], ['Paytm', '₹2,13,725.92', '31 receipts'], ['Bank', '₹75,500.00', '3 receipts']])}${panel('crm-rc-h', 'Receipts by day', 'wallet', tbl('crm-t', ['Date', '>Receipts', '>Amount', '>Allocated', '>Allocated amount', '>Pending', '>Pending amount', 'Allocated %'], RC.map(r => `<tr><td>${r[0]}</td>${tn(String(r[1]))}${tn(r[2])}${tn(String(r[3]))}${tn(r[4], 'ok')}${tn(String(r[5]))}${tn(r[6], r[5] ? 'bad' : 'muted')}<td class="num"><span class="lh-bar"><i style="width:${r[7]}%"></i></span>${r[7]}%</td></tr>`), `<tr><td>Total · Dec 2026</td>${tn('34')}${tn('₹2,89,225.92')}${tn('30')}${tn('₹2,61,625.92')}${tn('4')}${tn('₹27,600.00')}<td class="num"><span class="lh-bar"><i style="width:90%"></i></span>90%</td></tr>`) + `\n        <p class="mt-note">Direct guest transfers and Paytm receipts, matched to the stays they paid for. On approval the amount is spread over every folio of the booking by its share of the charges and posted to eZee as IHPL (Moustache) Bank Transfer. One receipt can also cover several bookings or properties.</p>`, seg('Month', [['Dec 2026'], ['Nov 2026'], ['Oct 2026']], '', 'Only December was captured from live.') + btn('Expand all', 'Each day opens into its receipts: time, sender, reference and the booking it was allocated to.', 'expand'))}`;

/* ================= Performance: Running Numbers ================= */
const QD = { IHPL: [['1,09,54,924', '2,02,38,046', '2,69,42,537*', 133], ['56,47,519', '1,22,65,362', '1,63,13,864*', 133], ['1,40,55,599', '2,69,28,781', '1,62,47,712*', 60], ['1,29,66,267', '2,46,20,963', '4,73,780*', 2], ['4,36,24,308', '8,40,53,152', '5,99,77,892*', 71]],
  Franchise: [['37,74,321', '84,90,010', '87,35,185', 103], ['23,79,248', '24,91,354', '31,54,056', 127], ['55,51,474', '64,86,834', '41,89,053', 65], ['59,44,228', '58,16,074', '3,47,911', 6], ['1,76,49,271', '2,32,84,272', '1,64,26,206', 71]],
  Total: [['1,47,29,245', '2,87,28,056', '3,56,77,722*', 124], ['80,26,766', '1,47,56,717', '1,94,67,919*', 132], ['1,96,07,073', '3,34,15,614', '2,04,36,765*', 61], ['1,89,10,494', '3,04,37,038', '8,21,691*', 3], ['6,12,73,578', '10,73,37,424', '7,64,04,098*', 71]] };
const QN = ['Q1 (Apr to Jun 2026)', 'Q2 (Jul to Sep 2026)', 'Q3 (Oct to Dec 2026)', 'Q4 (Jan to Mar 2027)', 'Whole FY'];
const pc = v => v === '—' ? dash : `<span class="${+v >= 100 ? 'ok' : +v < 50 ? 'bad' : ''}">${v}%</span>`;
const rnQ = tbl('crm-t', ['Period', '>Last year', '>Budget', '>Actual', '>%'], Object.entries(QD).flatMap(([k, rows]) => [`<tr class="lr-grp"><td colspan="5"><b>${k.toUpperCase()}</b></td></tr>`, ...rows.map((r, i) => `<tr${i === 4 ? ' class="crm-tot"' : ''}><td>${QN[i]}</td>${tn(r[0])}${tn(r[1])}${tn(r[2])}<td class="r num">${pc(String(r[3]))}</td></tr>`)]));
const RG = [['Uttarakhand', [['Luxuria Jim Corbett', 'Luxuria', '0', '0', '13,173', '—'], ['Rishikesh Luxuria', 'Luxuria', '76,79,735', '25,71,332', '33,11,423', '129'], ['Bhimtal Select', 'Select', '23,71,150', '30,40,134', '23,84,114', '78'], ['Mukteshwar Select', 'Select', '23,83,591', '33,17,929', '24,55,769', '74'], ['Mussoorie Select', 'Select', '68,42,907', '1,06,69,493', '88,63,396', '83'], ['Nainital Select', 'Select', '5,42,420', '65,54,593', '58,37,507', '89'], ['Naukuchiatal Select', 'Select', '14,81,129', '18,01,196', '19,68,412', '109'], ['Rishikesh Riverside', 'Select', '72,77,790', '81,13,799', '56,85,197', '70'], ['Rishikesh Select', 'Select', '5,12,480', '46,36,630', '23,06,909', '50'], ['Rishikesh Select Mohanchatti', 'Select', '0', '1,08,83,999', '19,91,964', '18'], ['Hostel Tapovan, Rishikesh', 'Hostel', '0', '0', 'Missing', '—'], ['Nainital Hostel', 'Hostel', '0', '0', '85,319', '—']], ['2,90,91,201', '5,15,89,103', '3,49,03,183*', '68']],
  ['Himachal Pradesh', [['Koksar Luxuria', 'Luxuria', '21,86,436', '24,17,035', '22,46,425', '93'], ['Manali Select', 'Select', '7,98,258', '85,78,113', '36,59,660', '43'], ['Mcleodganj Select', 'Select', '3,19,216', '28,51,515', '38,98,098', '137'], ['Bir Hostel', 'Hostel', '33,257', '0', '1,80,246', '—'], ['Manali Hostel', 'Hostel', '17,71,198', '0', '5,88,081', '—'], ['Shoja Hostel', 'Hostel', '15,94,028', '0', '5,17,374', '—']], ['67,02,393', '1,38,46,663', '1,10,89,885', '80']],
  ['Rajasthan', [['Jawai Luxuria', 'Luxuria', '33,71,765', '67,84,509', '75,84,837', '112'], ['Kings Abode Ranakpur', 'Luxuria', '0', '0', '5,71,736', '—'], ['Ranthambore', 'Luxuria', '13,66,012', '13,81,791', '12,13,404', '88'], ['Sisodia Bagh', 'Luxuria', '0', '0', '4,69,106', '—'], ['Udaipur Luxuria', 'Luxuria', '18,53,473', '22,52,593', '19,02,577', '84'], ['Udaipur Verandah', 'Luxuria', '56,97,267', '63,43,473', '54,90,075', '87'], ['Camps Jaisalmer', 'Select', '0', '0', '15,707', '—'], ['Udaipur Select Haridasji', 'Select', '14,71,093', '40,80,216', '16,78,638', '41'], ['Jaipur Hostel', 'Hostel', '12,89,716', '31,50,526', '11,54,661', '37'], ['Jaisalmer Hostel', 'Hostel', '9,78,332', '0', '92,647', '—'], ['Jodhpur Hostel', 'Hostel', '6,99,427', '0', '62,453', '—'], ['Pushkar Hostel', 'Hostel', '6,01,340', '0', '54,409', '—'], ['Udaipur Hostel', 'Hostel', '18,07,423', '0', '7,03,573', '—']], ['1,91,35,847', '2,39,93,107', '2,09,93,822', '87']],
  ['Goa', [['Goa Luxuria', 'Luxuria', '32,13,999', '62,90,561', '44,50,572', '71'], ['Hostel Palolem', 'Hostel', '0', '0', '1,65,657', '—']], ['32,13,999', '62,90,561', '46,16,229', '73']],
  ['Madhya Pradesh', [['Khajuraho Hostel', 'Hostel', '0', '0', '721', '—']], ['0', '0', '721', '—']],
  ['Uttar Pradesh', [['Varanasi Luxuria', 'Luxuria', '3,70,526', '52,87,932', '26,01,819', '49'], ['Varanasi Hostel', 'Hostel', '7,83,547', '0', '40,317', '—']], ['11,54,072', '52,87,932', '26,42,136', '50']],
  ['Jammu &amp; Kashmir', [['Srinagar Houseboat Select', 'Select', '1,89,330', '12,58,969', '3,39,392', '27'], ['Pahalgam Hostel', 'Hostel', '19,980', '0', '38,008', '—'], ['Srinagar Hostel', 'Hostel', '2,63,901', '0', '1,09,895', '—']], ['4,73,210', '12,58,969', '4,87,294', '39']],
  ['Delhi', [['Delhi Hostel', 'Hostel', '8,06,068', '0', '91,190', '—']], ['8,06,068', '0', '91,190', '—']],
  ['Gujarat', [['Daman Hostel', 'Hostel', '6,14,837', '0', '1,46,486', '—']], ['6,14,837', '0', '1,46,486', '—']],
  ['Sikkim', [['Gangtok Hostel', 'Hostel', '81,952', '0', '1,16,692', '—']], ['81,952', '0', '1,16,692', '—']],
  ['Maharashtra', [['Lonavala Hostel', 'Hostel', '0', '0', '8,265', '—']], ['0', '0', '8,265', '—']],
  ['Karnataka', [['Gokarna Luxuria', 'Luxuria', '0', '50,71,089', '13,08,196', '26']], ['0', '50,71,089', '13,08,196', '26']]];
const rnL = tbl('crm-t', ['Location', 'Segment', '>Last year', '>Budget', '>Actual', '>%'], RG.flatMap(([st, rows, t]) => [`<tr class="lr-grp"><td colspan="6"><b>${st.toUpperCase()}</b> <span class="muted">${rows.length} location${rows.length > 1 ? 's' : ''}</span></td></tr>`, ...rows.map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td>${tn(r[2], r[2] === '0' ? 'muted' : '')}${tn(r[3], r[3] === '0' ? 'muted' : '')}${tn(r[4], r[4] === 'Missing' ? 'bad' : '')}<td class="r num">${pc(r[5])}</td></tr>`), `<tr class="crm-tot"><td>Total ${st}</td><td></td>${tn(t[0])}${tn(t[1])}${tn(t[2])}<td class="r num">${pc(t[3])}</td></tr>`]),
  ['IHPL', '4,36,24,308', '8,40,53,152', '5,99,77,892*', '71'].length && `<tr><td>IHPL</td><td></td>${tn('4,36,24,308')}${tn('8,40,53,152')}${tn('5,99,77,892*')}<td class="r num">${pc('71')}</td></tr><tr><td>Franchise</td><td></td>${tn('1,76,49,271')}${tn('2,32,84,272')}${tn('1,64,26,206')}<td class="r num">${pc('71')}</td></tr><tr><td>Total</td><td></td>${tn('6,12,73,578')}${tn('10,73,37,424')}${tn('7,64,04,098*')}<td class="r num">${pc('71')}</td></tr>`);
const rnBody = `      <div class="crm-tbar"><label class="fld"><span>Actual</span><select><option>Room + extras</option><option>Room only</option></select></label><label class="fld"><span>Financial year</span><select><option>FY 2026-27</option><option>FY 2025-26</option></select></label><span class="muted">Updated 03 Dec 2026, 03:00 pm · next 09:00 pm</span></div>
      <p class="mt-note tk-flag crm-warn">${I('info')}eZee sources that count for no team: TravClan ₹31,812 <button class="btn-ghost sm" type="button" data-say="Assign TravClan to a team so its revenue counts.">Fix</button></p>
      <div class="crm-rn">
${panel('crm-rq-h', 'By quarter', 'cal', rnQ)}${panel('crm-rl-h', 'By location · whole FY', 'building', rnL + `\n        <p class="mt-note">All figures in ₹. Live also splits each location by month, Apr 2026 to Mar 2027; this view shows the whole-FY columns so the table fits without sideways scrolling. * includes revenue not yet split by property.</p>`)}      </div>
`;

/* ================= Performance: Portfolio ================= */
const PF = [['Luxuria', [['Kings Abode - Luxuria Ranakpur by Moustache', 'Ranakpur · Rajasthan', '4.9', 0, '4,999'], ['Luxuria Gokarna - By Moustache', 'Gokarna · Karnataka', '4.7', 0, '4,999'], ['Luxuria Jawai - By Moustache', 'Jawai · Rajasthan', '4.9', 1, '9,999'], ['Luxuria Jim Corbett - by Moustache', 'Jim Corbett · Uttarakhand', '4.9', 0, '3,999'], ['Luxuria Varanasi - By Moustache', 'Varanasi · Uttar Pradesh', '4.9', 1, '3,999'], ['Moustache Bhimtal Luxuria', 'Nainital · Uttarakhand', '4.7', 1, '1,999'], ['Moustache Goa Luxuria', 'Goa · Goa', '4.7', 0, '299'], ['Moustache Koksar', 'Sissu · Himachal Pradesh', '4.7', 1, '299'], ['Moustache Ranthambore Luxuria', 'Sawai Madhopur · Rajasthan', '4.7', 1, '3,999'], ['Moustache Udaipur Luxuria', 'Udaipur · Rajasthan', '4.7', 1, '3,999'], ['Moustache Udaipur Verandah', 'Udaipur · Rajasthan', '4.8', 1, '2,999'], ['Sisodia Bagh - Luxuria Jaipur by Moustache', 'Jaipur · Rajasthan', '4.9', 0, '4,999']]],
  ['Select', [['Moustache Camps Jaisalmer', 'Jaisalmer · Rajasthan', '4.8', 0, '3,999'], ['Moustache Houseboat Srinagar', 'Srinagar · Jammu &amp; Kashmir', '4.9', 1, '4,999'], ['Moustache Riverside Resort Rishikesh', 'Rishikesh · Uttarakhand', '4.4', 1, '299'], ['Moustache Select Manali', 'Manali · Himachal Pradesh', '4.5', 1, '1,999'], ['Moustache Select Mcleodganj', 'Mcleodganj · Himachal Pradesh', '4.5', 1, '1,999'], ['Moustache Select Mohanchatti, Rishikesh', 'Rishikesh · Uttarakhand', '4.9', 0, '1,999'], ['Moustache Select Mukteshwar', 'Mukteshwar · Uttarakhand', '4.8', 1, '2,999'], ['Moustache Select Mussoorie', 'Mussoorie · Uttarakhand', '4.8', 1, '1,999'], ['Moustache Select Nainital', 'Nainital · Uttarakhand', '4.6', 1, '1,999'], ['Moustache Select Naukuchiatal', 'Naukuchiatal · Uttarakhand', '4.9', 1, '2,999'], ['Moustache Select Rishikesh', 'Rishikesh · Uttarakhand', '4.8', 1, '1,999'], ['Moustache Select Udaipur', 'Udaipur · Rajasthan', '4.9', 1, '1,999']]],
  ['Hostel', [['Moustache Bir', 'Bir · Himachal Pradesh', '4.7', 0, '299'], ['Moustache Hostel Daman', 'Daman · Daman and Diu', '4.7', 0, '649'], ['Moustache Hostel Delhi', 'New Delhi · Delhi', '4.4', 0, '599'], ['Moustache Hostel Gangtok', 'Gangtok · Sikkim', '4.9', 0, '299'], ['Moustache Hostel Jaipur', 'Jaipur · Rajasthan', '4.7', 1, '299'], ['Moustache Hostel Jaisalmer', 'Jaisalmer · Rajasthan', '4.5', 0, '299'], ['Moustache Hostel Jodhpur', 'Jodhpur · Rajasthan', '4.5', 0, '299'], ['Moustache Hostel Khajuraho', 'Khajuraho · Madhya Pradesh', '4.5', 0, '299'], ['Moustache Hostel Lonavala', 'Lonavala · Maharashtra', '4.8', 0, '599'], ['Moustache Hostel Manali', 'Manali · Himachal Pradesh', '4.8', 0, '299'], ['Moustache Hostel Palolem, Goa', 'Goa · Goa', '4.8', 0, '599'], ['Moustache Hostel Pushkar', 'Pushkar · Rajasthan', '4.7', 0, '299'], ['Moustache Hostel Shoja', 'Jibhi (Tirthan Valley) · Himachal Pradesh', '4.7', 0, '299'], ['Moustache Hostel Srinagar', 'Srinagar · Jammu &amp; Kashmir', '4.5', 0, '699'], ['Moustache Hostel Tapovan, Rishikesh', 'Rishikesh · Uttarakhand', '4.9', 0, '499'], ['Moustache Hostel Udaipur', 'Udaipur · Rajasthan', '4.5', 0, '299'], ['Moustache Hostel Varanasi', 'Varanasi · Uttar Pradesh', '4.8', 0, '699'], ['Moustache Pahalgam', 'Pahalgam · Jammu &amp; Kashmir', '4.9', 0, '599']]]];
const pfBody = `      <form class="crm-ask" novalidate data-msg="Live answers from each property's detail sheet. Search is not wired in the mockup."><label class="fld grow"><span>Ask anything</span><input id="crm-pf-q" type="search" placeholder="Pool, pet friendly, check in, advance, coupon, Rishikesh under 2000"></label></form>
${PF.map(([seg_, cards]) => `      <section class="crm-pfs" aria-labelledby="crm-pf-${seg_}"><h2 id="crm-pf-${seg_}">${seg_.toUpperCase()} <span class="muted">${cards.length} properties</span></h2><div class="crm-pf">${cards.map(c => `<button type="button" class="crm-pc" data-say="Opens the detail sheet for ${c[0]} to share with a guest."><span class="crm-pci">${chip(seg_.toUpperCase(), 'na')}<em>★ ${c[2]}</em></span><b>${c[0]}</b><small>${c[1]}</small><span class="crm-pcf">${c[3] ? '<span class="muted">· Directory</span>' : dash}<strong>From ₹${c[4]}</strong></span></button>`).join('')}</div></section>`).join('\n')}
      <p class="mt-note">Every property as on live. Live shows a photo on each card; the mockup leaves the photos out.</p>
`;

/* ================= Discounts ================= */
const DA = [[1, 67, '19.9%', '₹2,68,390'], [2, 33, '19.5%', '₹1,46,017'], [5, 26, '19.8%', '₹1,00,542'], [7, 22, '20%', '₹78,030'], [8, 22, '20%', '₹69,746'], [4, 16, '19.6%', '₹66,688'], [3, 19, '19.8%', '₹58,050'], [6, 19, '19.5%', '₹44,980'], [9, 3, '19%', '₹11,838'], [14, 4, '18.3%', '₹11,828']];
const DP = [['Udaipur Verandah', 18, '19.8%', '₹1,24,729'], ['Udaipur Select Haridasji', 18, '19.4%', '₹1,03,536'], ['Mussoorie Select', 19, '19.5%', '₹61,161'], ['Nainital Select', 14, '19.6%', '₹54,404'], ['Rishikesh Select', 13, '19.8%', '₹48,161'], ['Gokarna Luxuria', 6, '18.8%', '₹46,741'], ['Manali Select', 15, '19.5%', '₹42,477'], ['Varanasi Luxuria', 6, '20%', '₹38,095'], ['Mcleodganj Select', 9, '20%', '₹34,795'], ['Koksar Luxuria', 9, '20%', '₹34,524'], ['Jawai Luxuria', 6, '19.8%', '₹31,811'], ['Kings Abode Ranakpur', 9, '19.6%', '₹31,307']];
const DH = [['20%', '₹2,000', 'Nainital Select', 1, 10, '03 Dec, 05:40 pm'], ['20%', '₹1,300', 'Moustache Luxuria Jim Corbett', 1, 10, '03 Dec, 05:01 pm'], ['20%', '₹2,400', 'Udaipur Verandah', 3, 8, '03 Dec, 03:54 pm'], ['20%', '₹6,800', 'Jawai Luxuria', 8, 8, '03 Dec, 02:13 pm'], ['20%', '₹4,999', 'Koksar Luxuria', 7, 11, '02 Dec, 09:05 pm'], ['20%', '₹860', 'Bhimtal Select', 5, 11, '02 Dec, 04:16 pm'], ['20%', '₹1,080', 'Udaipur Hostel', 2, 11, '02 Dec, 12:38 pm'], ['17%', '₹6,119', 'Nainital Select', 6, 11, '01 Dec, 07:27 pm'], ['20%', '₹9,619', 'Nainital Select', 1, 11, '01 Dec, 02:33 pm'], ['20%', '₹1,780', 'Manali Hostel', 4, 8, '01 Dec, 02:25 pm']];
const PROPS = ['Bhimtal Select', 'Goa Luxuria', 'Gokarna Luxuria', 'Jaipur Hostel', 'Jawai Luxuria', 'Kings Abode Ranakpur', 'Koksar Luxuria', 'Manali Select', 'Mcleodganj Select', 'Mukteshwar Select', 'Mussoorie Select', 'Nainital Select', 'Naukuchiatal Select', 'Rishikesh Riverside', 'Rishikesh Select', 'Rishikesh Select Mohanchatti', 'Sisodia Bagh', 'Udaipur Luxuria', 'Udaipur Select Haridasji', 'Udaipur Verandah', 'Varanasi Luxuria'];
const pOpts = `<option value="">Choose a property</option>${PROPS.map(x => `<option>${x}</option>`).join('')}`;
const discBody = `${kp('mt-k4', [['Waiting now', '1', '1 approval'], ['Given · 30 days', '₹5,16,446', '146 bookings · avg 19.7%'], ['Self-serve share', '0%', 'within agent limit, no approval'], ['Decision speed', '1 min', 'median · 98% approved']])}      <div class="crm-tabs" data-cps>
        ${seg('Discount pages', [['Waiting <span class="chip act nodot">1</span>', 'w'], ['Apply to booking', 'a'], ['Advance requests', 'r'], ['Insights', 'i'], ['History', 'h'], ['Policy &amp; rights', 'p']])}
        <div data-cpp="w">${panel('crm-dw-h', 'Needs approval · up to 20%', 'clock', `<div class="crm-req"><div><b class="crm-big">20%</b> <span class="num">₹700 off</span> <span class="muted">of ₹3,499</span><small class="hr-s">Naukuchiatal Select · Res not created yet</small><small class="hr-s">By ${A(1)} · waiting 1m</small></div><div class="hlp-ctl"><button class="btn-solid sm" type="button" data-say="Approved. The agent can now create the reservation at 20% off.">Approve</button>${btn('Reject', 'Rejected. The agent is told to quote the normal rate.')}</div></div>`)}</div>
        <div data-cpp="a" hidden>${panel('crm-da-h', 'Find the booking', 'search', `<form class="hlp-ctl" novalidate data-msg="Searches eZee for the reservation so a discount can be applied to it."><label class="fld"><span>Property</span><select>${pOpts}</select></label><label class="fld"><span>Reservation number</span><input inputmode="numeric" placeholder="e.g. 18423"></label><button class="btn-solid" type="submit">Search eZee</button></form>`)}</div>
        <div data-cpp="r" hidden>${kp('crm-k5', [['Requests · 30 days', '0'], ['Waiting', '0'], ['Approved · booked', '0'], ['eZee refused', '0'], ['Rejected / cancelled', '0']])}${panel('crm-dr-h', 'Advance requests', 'card', `<div class="mt-empty">No request matches. Change the filter above.</div>`, seg('Status', [['All'], ['Waiting'], ['Approved'], ['eZee refused'], ['Rejected / cancelled']], '', 'There are no advance requests in the last 30 days.'))}</div>
        <div data-cpp="i" hidden><div class="mt-g2">${panel('crm-di1-h', 'By agent · 90 days', 'users', tbl('crm-t', ['Name', '>Bookings', '>Avg %', '>Given'], DA.map(r => `<tr><td><span class="nm">${A(r[0])}</span></td>${tn(String(r[1]))}${tn(r[2])}${tn(r[3])}</tr>`)))}${panel('crm-di2-h', 'By property · 90 days', 'building', tbl('crm-t', ['Name', '>Bookings', '>Avg %', '>Given'], DP.map(r => `<tr><td>${r[0]}</td>${tn(String(r[1]))}${tn(r[2])}${tn(r[3])}</tr>`)) + '\n        <p class="mt-note">The 12 properties with the most given, as on live.</p>')}</div></div>
        <div data-cpp="h" hidden>${panel('crm-dh-h', 'History', 'clock', tbl('crm-t', ['Discount', '>Amount off', 'Property', 'Asked by', 'Decided by', 'When', 'Status'], DH.map(r => `<tr><td class="num">${r[0]}</td>${tn(r[1])}<td>${r[2]}</td><td>${A(r[3])}</td><td>${A(r[4])}</td><td class="num">${r[5]}</td><td>${chip('Approved', 'good')}</td></tr>`)) + '\n        <p class="mt-note">The 10 newest decisions, as on live.</p>')}</div>
        <div data-cpp="p" hidden>${panel('crm-dp-h', 'Property limits by check-in date', 'cal', `<p class="mt-note">For bookings whose check-in falls in the dates, every B2C agent can apply up to this % on their own. Above it, a Team Lead or Dept Head must approve. Outside the dates, the property's normal limit applies.</p>
        <div class="mt-empty">No date limits set.</div>
        <form class="crm-addl" novalidate data-msg="Date limit saved for the property and dates you picked."><b>Add a date limit</b><div class="hlp-ctl"><label class="fld"><span>Property</span><select>${pOpts}</select></label><label class="fld"><span>Check-in from</span><input type="date"></label><label class="fld"><span>Check-in to</span><input type="date"></label></div><span class="muted">Agents can apply up to</span>${seg('Agent limit', [['None'], ...[5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20].map(n => [n + '%'])], '', '')}<div><button class="btn-solid sm" type="submit">Save limit</button></div></form>`)}<div class="mt-g2">${panel('crm-dl-h', 'Limits in force', 'shield', `<ul class="crm-kv"><li><span>Agent self-serve (default)</span><b>up to 15%</b></li><li><span>Team Lead / Dept Head approves</span><b>up to 20%</b></li><li><span>Revenue settles</span><b>above 20%</b></li><li><span>Hard maximum</span><b>20%</b></li></ul><p class="mt-note"><b>Property overrides:</b> none. Every property uses the default.</p>`, btn('Edit', 'Edit the default discount limits.', 'pen'))}${panel('crm-dc-h', 'Who can decide', 'users', `<ul class="crm-kv"><li><span>Approve / reject</span><b>Team Leads and Dept Heads</b></li><li><span>Settle above 20%</span><b>Dept Heads</b></li><li><span>You</span><b>can approve · can settle</b></li></ul><p class="mt-note">Grant or remove rights in Access.</p>`)}</div></div>
      </div>
`;

/* ================= Settings ================= */
const SYS = [['Round-robin allocation', 'zap', ['On', 'cap 50', 'real time']], ['Discount governance', 'shield', ['max 20%', 'approval &gt; 15%']], ['Shift timings and windows', 'clock', ['09:00 to 18:00', '14:00 to 23:00', '20 min cutoff']], ['Property &amp; region lead intake', 'building', ['choose properties &amp; regions']], ['IVR menu', 'zap', ['digits pressed → city']], ['Agent registry and caps', 'users', ['11 agents', '11 active', 'PMS sync']], ['Revenue upload (eZee CRS)', 'trend', ['B2C + IVR only']]];
const FLD = [['Property priority', 'building', ['P1 / P2 / P3', 'follow-up SLA']], ['Property display names', 'building', ['aliases', 'logos']], ['Customer type', 'user', ['Solo', 'Couple', 'Family', 'Group']], ['Booking window', 'cal', ['0-3d', '4-7d', '15+d']], ['Stage (Pipeline)', 'chart', ['New Lead', '1st Connect', '...']], ['Lost reason', 'x', ['required on close']], ['WhatsApp auto follow-up', 'bell', ['Discussion', 'template', 'timing']], ['Automatic reports', 'file', ['daily', 'monthly', 'recipients']], ['Payment methods', 'card', ['Bank', 'UPI QR', 'gateway']]];
const sc = list => `<div class="crm-set">${list.map(c => `<button type="button" data-say="Opens ${c[0].replace(/&amp;/g, '&')} settings."><span class="crm-sti">${I(c[1], '')}</span><span><b>${c[0]}</b><span class="crm-chips">${c[2].map((t, i) => `<span class="chip ${t === 'On' ? 'good' : 'na'} nodot">${t}</span>`).join('')}</span></span>${I('chev')}</button>`).join('')}</div>`;
const setBody = `${panel('crm-sc-h', 'System controls', 'gear', sc(SYS), '<span class="muted">7 settings</span>')}${panel('crm-sf-h', 'Field configurations', 'grid', sc(FLD), '<span class="muted">9 fields</span>')}`;

/* ================= Settings: Meta leads ================= */
const ML = [['Lead Form', '1731210775002906', 'New year Sisodia-bagh', 'New year Sisodia Bagh Leads', 'Employee 112', '3/12/2026'], ['Lead Form', '1123107203477526', 'Ranakpur Wedding B2B', '—', 'Employee 67', '27/10/2026'], ['Lead Form', '1439628667599984', 'Mohanchatti', '—', 'Employee 112', '23/10/2026']];
const WH = [['3 Dec, 05:28 pm', 'Facebook', 'B2B CRM', 'LD-2026-3137'], ['3 Dec, 04:10 pm', 'Instagram', 'BD pipeline', 'LEAD-2612-029'], ['3 Dec, 03:52 pm', 'Instagram', 'B2B CRM', 'LD-2026-3132'], ['3 Dec, 03:41 pm', 'Instagram', 'B2B CRM', 'LD-2026-3131'], ['3 Dec, 01:12 pm', 'Instagram', 'BD pipeline', 'LEAD-2612-028'], ['3 Dec, 12:36 pm', 'Facebook', 'BD pipeline', 'LEAD-2612-027']];
const metaBody = `      <p class="mt-note">Each row also says which CRM: BD pipeline for a hotel owner offering us a property, B2C CRM for a guest answering a booking campaign, B2B CRM for a travel agent or company enquiring. The most specific row wins: an Ad row beats a Lead Form row, which beats an Ad Set, so one ad can be split off to another board without touching the rest of the campaign.</p>
${panel('crm-mf-h', 'Add a filter', 'plus', `<form class="hlp-ctl crm-mf" novalidate data-msg="Added to the allowlist. New leads from this Meta ID go to the CRM you picked."><label class="fld"><span>Type</span><select><option>Ad Set</option><option>Lead Form</option><option>Ad</option></select></label><label class="fld"><span>Meta ID *</span><input inputmode="numeric" placeholder="e.g. 120209876543210123"></label><label class="fld"><span>Label (optional)</span><input placeholder="e.g. Q3 North-India BD"></label><label class="fld grow"><span>Notes (optional)</span><input placeholder="Anything worth remembering: agency name, campaign objective, etc."></label><label class="fld grow"><span>Send leads to *</span><select><option>BD pipeline - a hotel owner offering us a property</option><option>B2C CRM - a guest answering a booking campaign</option><option>B2B CRM - a travel agent or company enquiring</option></select></label><button class="btn-solid" type="submit">${I('plus')}Add to allowlist</button></form>`)}${panel('crm-ma-h', 'Allowlist', 'shield', tbl('crm-t', ['Type', 'Meta ID', 'Label', 'Goes to', 'Notes', 'Added by', ''], ML.map(r => `<tr><td>${chip(r[0], 'na')}</td><td class="num">${r[1]}</td><td>${r[2]}</td><td>${chip('B2B CRM', 'na')}</td>${td(r[3])}<td>${r[4]}<small class="hr-s">${r[5]}</small></td><td><div class="crm-act">${btn('Change', 'Pick which CRM this row sends leads to.')}${btn('Remove', 'Removed from the allowlist.')}</div></td></tr>`)), '', '3 filters')}${panel('crm-mw-h', 'Where do I find these IDs?', 'info', `<ul class="crm-kv"><li><span>Ad Set ID</span><b>Meta Ads Manager → Ad Sets tab → Customise Columns → enable "Ad set ID"</b></li><li><span>Lead Form ID</span><b>Meta Business Suite → All tools → Instant Forms → click a form; the URL holds form_id</b></li><li><span>Ad ID</span><b>Meta Ads Manager → Ads tab → Customise Columns → enable "Ad ID"</b></li></ul>`)}${panel('crm-md-h', 'Diagnostics · recent webhook activity', 'zap', tbl('crm-t', ['Received', 'Outcome', 'Went to', 'Lead', 'Owner'], WH.map((r, i) => `<tr><td class="num">${r[0]}</td><td>${chip('Accepted', 'good')} <span class="muted">${r[1]}</span></td><td>${r[2]}</td><td class="num">${r[3]}</td><td>Lead owner ${i + 1}<small class="hr-s num">${ph(500 + i)}</small></td></tr>`)) + '\n        <p class="mt-note">Live lists the last 100 events received from Meta, including leads the allowlist rejected; the 6 newest are shown. Owner names and numbers are made up.</p>')}`;

/* ================= Settings: Templates ================= */
const TP = [['B2B_Test Template', 'marketing', 'NOT OFFERED TO AGENTS'], ['b2c_booking_confirmed', 'utility', ''], ['b2c_enquiry_callback', 'utility', ''], ['B2C_FacilitiesPdf', 'marketing', 'NOT_CREATED'], ['moustache_whatsapp_continue', 'utility', ''], ['B2C_LocationContact', 'utility', 'NOT_CREATED'], ['b2c_payment_request', 'utility', ''], ['B2C_PoliciesPdf', 'marketing', 'NOT_CREATED'], ['B2C_RequirementMsg', 'marketing', ''], ['B2C_ThankYouEnquiry', 'utility', 'NOT_CREATED'], ['mohanchatti', 'utility', 'NOT OFFERED TO AGENTS'], ['b2c_payment_bank', 'utility', 'NOT_CREATED · NOT OFFERED TO AGENTS'], ['b2c_payment_qr', 'utility', 'NOT_CREATED · NOT OFFERED TO AGENTS']];
const tplBody = `      <div class="crm-tpl">
        <section class="card panel" aria-label="Templates">
          ${seg('Channel', [['WhatsApp (13)'], ['Email (5)']], '', 'Only the WhatsApp list was captured from live.')}
          <div class="mod-h"><b>WhatsApp templates</b>${btn('New', 'A new blank template opens in the editor.', 'plus')}</div>
          <ul class="crm-tl" id="crm-tl">${TP.map((t, i) => `<li><button type="button"${i === 0 ? ' class="on" aria-current="true"' : ''} data-tk="${t[0]}"><b>${t[0]}</b><small>${t[1]}${t[2] ? ` <span class="chip act nodot">${t[2]}</span>` : ''}</small></button></li>`).join('')}</ul>
        </section>
        <section class="card panel" aria-labelledby="crm-te-h">
          <div class="mod-h"><h3 id="crm-te-h">${I('pen', '')}Editing WhatsApp template</h3>${seg('Mode', [['Editor'], ['Live preview']], '', 'Live preview shows the message as the guest will see it.')}</div>
          <form class="crm-tf" novalidate data-msg="Saved to the registry.">
            <div class="fld"><span>This template is</span>${seg('Template type', [['WhatsApp'], ['Email']], '', 'Email templates have a subject line; WhatsApp ones do not.')}<small class="muted">Sent through CampaignHQ against an approved Meta template. No subject line.</small></div>
            <div class="crm-f2"><label class="fld"><span>Template name / key</span><input id="crm-tn" value="B2B_Test Template"><small class="muted">Must start with B2C_ to be offered in the lead drawer.</small></label><label class="fld"><span>Internal title (optional)</span><input placeholder="Not used on WhatsApp"><small class="muted">WhatsApp has no subject line; this is for your reference only.</small></label></div>
            <div class="hlp-ctl"><label class="fld grow"><span>Variable helper</span><select id="crm-tv"><option value="{{1}}">Guest · Customer Name</option></select></label><button class="btn-ghost" type="button" id="crm-ti">Insert</button></div>
            <label class="fld"><span>Message body / template content</span><textarea id="crm-tb" rows="7">Hi {{1}},

I am a test template for Whatsapp integration.

Thanks!</textarea><small class="muted">Editing the body here does not change what Meta approved; the approved template is what actually sends.</small></label>
            <div class="hlp-ctl crm-tfa"><button class="btn-ghost" type="button" data-say="Delete is kept on live only; nothing was deleted.">${I('x')}Delete template</button><button class="btn-solid" type="submit">Save to registry</button></div>
          </form>
        </section>
      </div>
      <p class="mt-note">Template names and statuses as on live. Only the first template's body was captured; the others open with an empty body.</p>
`;

/* ================= Settings: Sessions ================= */
const SS = [[10, '10 Jul', 'Morning', '10 Jul, 10:47 am'], [11, '10 Jul', 'Morning', '10 Jul, 09:29 am'], [10, '9 Jul', 'Morning', '9 Jul, 12:16 pm'], [11, '9 Jul', 'Morning', '9 Jul, 09:43 am'], [11, '8 Jul', 'Morning', '8 Jul, 12:29 pm'], [10, '8 Jul', 'Morning', '8 Jul, 11:16 am'], [11, '7 Jul', 'Morning', '7 Jul, 07:54 pm'], [10, '7 Jul', 'Morning', '7 Jul, 05:23 pm'], [10, '4 Jul', 'Afternoon', '4 Jul, 04:15 pm']];
const DAt = [[7, '3 Dec', 'Evening (2 PM - 11 PM)', '01:57 pm', '—', '—', '', 'Present'], [10, '3 Dec', '—', '11:29 am', '—', '—', '', 'Present'], [2, '3 Dec', 'Week Off', '—', '—', '—', '', 'Week Off'], [8, '3 Dec', 'General (9 AM - 6 PM)', '09:15 am', '—', '—', '', 'Present'], [1, '3 Dec', 'General (9 AM - 6 PM)', '09:52 am', '—', '—', 'Late', 'Present'], [9, '3 Dec', 'Evening (2 PM - 11 PM)', '01:45 pm', '—', '—', '', 'Present'], [3, '3 Dec', 'General (9 AM - 6 PM)', '09:40 am', '—', '—', 'Late', 'Present'], [7, '2 Dec', 'Evening (2 PM - 11 PM)', '02:03 pm', '11:04 pm', '9h', '', 'Present'], [10, '2 Dec', '—', '10:53 am', '11:59 pm', '13.1h', '', 'Present'], [2, '2 Dec', 'General (9 AM - 6 PM)', '09:19 am', '06:23 pm', '9.1h', 'Late', 'Present'], [8, '2 Dec', 'General (9 AM - 6 PM)', '—', '—', '—', '', 'Absent'], [1, '2 Dec', 'Week Off', '—', '—', '—', '', 'Week Off'], [9, '2 Dec', 'Evening (2 PM - 11 PM)', '01:47 pm', '10:54 pm', '9.1h', '', 'Present'], [11, '2 Dec', '—', '10:02 am', '06:41 pm', '8.6h', '', 'Present'], [3, '2 Dec', 'Week Off', '—', '—', '—', '', 'Week Off']];
const sessBody = `      <div class="crm-tabs" data-cps>
        ${seg('Sessions pages', [['Agent sessions', 's'], ['Daily attendance', 'd']])}
        <div data-cpp="s">${panel('crm-ss-h', 'Agent sessions', 'cal', `<form class="hlp-ctl" novalidate data-msg="Filters run on live; these are the rows as captured."><label class="fld"><span>Date</span><input type="date"></label><label class="fld"><span>Shift</span><select><option>All shifts</option><option>Morning</option><option>Afternoon</option><option>Evening</option></select></label><label class="fld"><span>Approval</span><select><option>All approvals</option><option>Pending</option><option>Approved</option><option>Rejected</option></select></label><button class="btn-ghost" type="submit">${I('zap')}Refresh</button></form>
        ${tbl('crm-t', ['Agent', 'Date', 'Shift', 'Started', 'Reason / notes', 'Approval', 'Action'], SS.map(r => `<tr><td>agent${r[0]}</td><td class="num">${r[1]}</td><td>${r[2]}</td><td class="num">${r[3]}</td><td>${dash}</td><td>${dash}</td><td>${dash}</td></tr>`))}`)}</div>
        <div data-cpp="d" hidden>${panel('crm-sd-h', 'Daily attendance', 'calcheck', `<form class="hlp-ctl" novalidate data-msg="Filters run on live; these are the rows as captured."><label class="fld"><span>Agent</span><select><option>All agents</option>${[1, 2, 3, 7, 8, 9, 10, 11].map(n => `<option>${A(n)}</option>`).join('')}</select></label><label class="fld"><span>Shift</span><select><option>All shifts</option><option>General (9 AM - 6 PM)</option><option>Evening (2 PM - 11 PM)</option><option>Week Off</option></select></label><label class="fld"><span>Status</span><select><option>All statuses</option><option>Present</option><option>Absent</option><option>Week Off</option></select></label><button class="btn-ghost" type="submit">Apply</button></form>
        ${tbl('crm-t', ['Agent', 'Date', 'Shift', 'In time', 'Out time', '>Hours', 'Late', 'Status'], DAt.map(r => `<tr><td><span class="nm">${A(r[0])}</span></td><td class="num">${r[1]}</td>${td(r[2])}<td class="num">${r[3] === '—' ? dash : r[3]}</td><td class="num">${r[4] === '—' ? dash : r[4]}</td>${tn(r[5])}<td>${r[6] ? chip('Late', 'act') : dash}</td><td>${chip(r[7], r[7] === 'Present' ? 'good' : r[7] === 'Absent' ? 'act' : 'na')}</td></tr>`))}
        <p class="mt-note">3 Dec and 2 Dec as on live; earlier days continue below on live.</p>`)}</div>
      </div>
`;

/* ---------- assemble views ---------- */
const views = V('crm-overview', 'Overview', 'Sales Dashboard', 'Calls, bookings, revenue and targets for the B2C sales team.', ovBody)
  + V('crm-leads', 'Leads / Open leads', 'Leads', 'Live phone and call leads by stage: pick up, follow up and move each lead towards a booking.', leadsBody)
  + V('crm-arch', 'Leads / Archived', 'Archived leads', 'Leads taken off the board, with when they were archived and a way to put one back.', archBody)
  + V('crm-book', 'Bookings / My bookings', 'My bookings', 'Bookings made through the CRM; your own or your team’s, according to your access.', bkBody)
  + V('crm-rcpt', 'Bookings / Guest Receipts', 'Guest Receipts', 'Allocate bank and Paytm receipts to eZee reservations.', rcBody)
  + V('crm-run', 'Performance / Running Numbers', 'Running Numbers', 'The B2C team’s revenue so far this financial year against budget.', rnBody)
  + V('crm-port', 'Performance / Portfolio', 'Portfolio', 'Every property by segment, with a detail sheet per property to share with guests.', pfBody)
  + V('crm-disc', 'Discounts', 'Discounts', 'Approve requests, see what was given, and manage limits.', discBody)
  + V('crm-set', 'Settings / Settings', 'CRM System Settings', 'Lead sharing between agents, lead caps, lead fields, property aliases and payment methods.', setBody, btn('Export CSV', 'Exports the CRM settings as CSV.', 'down') + btn('Sync eZee', 'Pulls the latest bookings from eZee for the current quarter.', 'zap') + btn('Import file', 'Upload a settings file.', 'file'))
  + V('crm-meta', 'Settings / Meta leads', 'Meta Lead Ads Filters', 'Choose which Meta ad sets, lead forms and ads send leads to the BD pipeline, the B2C CRM or the B2B CRM.', metaBody)
  + V('crm-tpl', 'Settings / Templates', 'Template Library', 'Shared message templates that agents send to guests in one click from a lead.', tplBody)
  + V('crm-sess', 'Settings / Sessions', 'Sessions &amp; Attendance', 'When each agent signed in and out of the CRM, read as their daily attendance.', sessBody);
rep('    <main class="content view mtv bdmv" id="view-bd-meta" hidden>', views + '    <main class="content view mtv bdmv" id="view-bd-meta" hidden>');

/* ---------- sidebar ---------- */
rep('      <a href="#"><svg class="i"><use href="#table2"/></svg>B2C CRM</a>\n', `      <a href="#crm-overview" class="parent" data-view="crm" aria-expanded="false"><svg class="i"><use href="#table2"/></svg>B2C CRM<svg class="i caret"><use href="#chev"/></svg></a>
      <div class="subnav" id="crm-sub" aria-label="B2C CRM sections" hidden>
        <a href="#crm-overview" data-fv="crm-overview">Overview</a>
        <a href="#crm-leads" data-crmld="1" class="has-dd">Leads<svg class="i dd"><use href="#chevd"/></svg></a>
        <div class="sub2" id="crmld-sub" hidden>
          <a href="#crm-leads" data-fv="crm-leads">Open leads</a>
          <a href="#crm-arch" data-fv="crm-arch">Archived</a>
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
        <a href="#crm-disc" data-fv="crm-disc">Discounts</a>
        <a href="#crm-set" data-crmset="1" class="has-dd">Settings<svg class="i dd"><use href="#chevd"/></svg></a>
        <div class="sub2" id="crmset-sub" hidden>
          <a href="#crm-set" data-fv="crm-set">Settings</a>
          <a href="#crm-meta" data-fv="crm-meta">Meta leads</a>
          <a href="#crm-tpl" data-fv="crm-tpl">Templates</a>
          <a href="#crm-sess" data-fv="crm-sess">Sessions</a>
        </div>
      </div>
`);

/* ---------- routing ---------- */
const ids = ['overview', 'leads', 'arch', 'book', 'rcpt', 'run', 'port', 'disc', 'set', 'meta', 'tpl', 'sess'];
rep('const SECTIONS = [', `const CRMVIEWS = {${ids.map(i => `'crm-${i}':'view-crm-${i}'`).join(', ')}};\nconst SECTIONS = [`);
rep("['bd','bd-sub',BDVIEWS]];", "['bd','bd-sub',BDVIEWS], ['crm','crm-sub',CRMVIEWS]];");
rep('const all = Object.assign({}, FVIEWS, DVIEWS, MVIEWS, TVIEWS, HVIEWS, TMVIEWS, TRVVIEWS, TKVIEWS, OKVIEWS, RVVIEWS, BDVIEWS)', 'const all = Object.assign({}, FVIEWS, DVIEWS, MVIEWS, TVIEWS, HVIEWS, TMVIEWS, TRVVIEWS, TKVIEWS, OKVIEWS, RVVIEWS, BDVIEWS, CRMVIEWS)');
rep('const SUBS = [', `const SUBS = [['crmld-sub','[data-crmld]',h => h==='crm-leads'||h==='crm-arch'], ['crmbk-sub','[data-crmbk]',h => h==='crm-book'||h==='crm-rcpt'], ['crmpf-sub','[data-crmpf]',h => h==='crm-run'||h==='crm-port'], ['crmset-sub','[data-crmset]',h => ['crm-set','crm-meta','crm-tpl','crm-sess'].includes(h)], `);
rep("'bd-inspq':'MMS BD Inspection Questions'})[h]", "'bd-inspq':'MMS BD Inspection Questions', 'crm-overview':'MMS B2C CRM', 'crm-leads':'MMS B2C Leads', 'crm-arch':'MMS B2C Archived Leads', 'crm-book':'MMS B2C My Bookings', 'crm-rcpt':'MMS B2C Guest Receipts', 'crm-run':'MMS B2C Running Numbers', 'crm-port':'MMS B2C Portfolio', 'crm-disc':'MMS B2C Discounts', 'crm-set':'MMS B2C CRM Settings', 'crm-meta':'MMS B2C Meta Leads', 'crm-tpl':'MMS B2C Templates', 'crm-sess':'MMS B2C Sessions'})[h]");

/* ---------- behaviour ---------- */
rep('/* ---------- Founder area tabs ---------- */', `/* ---------- fix86: B2C CRM ---------- */
(() => {
  const say = MS.toast;
  document.addEventListener('click', e => {
    const b = e.target.closest('[id^="view-crm-"] .crm-seg button'); if(b){ const g = b.parentElement;
      g.querySelectorAll('button').forEach(x => { x.classList.toggle('on', x === b); });
      if(b.dataset.cp){ const box = g.closest('[data-cps]'); box.querySelectorAll(':scope > [data-cpp]').forEach(p => p.hidden = p.dataset.cpp !== b.dataset.cp); }
      else if(g.dataset.msg) say(g.dataset.msg); return; }
    const t = e.target.closest('#crm-tl button'); if(t){ document.querySelectorAll('#crm-tl button').forEach(x => { const on = x === t; x.classList.toggle('on', on); on ? x.setAttribute('aria-current', 'true') : x.removeAttribute('aria-current'); });
      document.getElementById('crm-tn').value = t.dataset.tk; document.getElementById('crm-tb').value = t.dataset.tk === 'B2B_Test Template' ? 'Hi {{1}},\\n\\nI am a test template for Whatsapp integration.\\n\\nThanks!' : ''; return; }
    if(e.target.closest('#crm-ti')){ const a = document.getElementById('crm-tb'), v = document.getElementById('crm-tv').value, i = a.selectionStart ?? a.value.length; a.value = a.value.slice(0, i) + v + a.value.slice(i); a.focus(); }
  });
  document.addEventListener('submit', e => { const f = e.target.closest('[id^="view-crm-"] form'); if(!f) return; e.preventDefault(); if(f.dataset.msg) say(f.dataset.msg); });
})();

/* ---------- Founder area tabs ---------- */`);

/* ---------- CSS ---------- */
rep('.chip.band-top{', `/* fix86: B2C CRM */
.crmv .crm-t td,.crmv .crm-t th{white-space:nowrap}
.crmv .crm-t td small.hr-s{white-space:nowrap}
.crmv .crm-t tfoot td,.crmv .crm-t tr.crm-tot td{background:var(--surface-2);font-weight:var(--fw-semibold)}
.crmv .crm-in{border-radius:var(--r-12)}
.hlp-kpis.crm-k5{grid-template-columns:repeat(5,minmax(0,1fr))}
.crm-prog{height:8px;border-radius:var(--r-pill);background:var(--surface-2);overflow:hidden}
.crm-prog i{display:block;height:100%;background:var(--accent)}
.crmv .crm-sub{margin-top:6px}
.crmv .crm-sub h2{margin:0;font-size:var(--fs-18);font-weight:var(--fw-semibold);color:var(--ink)}
.crmv .crm-sub .chip{vertical-align:middle}
.crm-tbar,.crm-lctl{display:flex;align-items:flex-end;gap:8px;flex-wrap:wrap}
.crm-tbar .muted{align-self:center}
.crm-sp{flex:1 1 0}
.crm-lctl .chip{align-self:center}
.crm-board{grid-template-columns:repeat(3,minmax(0,1fr))}
.crm-lc{cursor:default}
.crm-lc .t small{font-size:var(--fs-11);color:var(--muted);white-space:nowrap}
.crm-lr{display:flex;align-items:center;gap:8px;font-size:var(--fs-11-5)}
.crm-lr .i{width:12px;height:12px;margin-right:2px;vertical-align:-2px}
.crm-ag{color:var(--good-fg);font-weight:var(--fw-semibold)}
.crm-p{margin-left:auto;font-size:var(--fs-11);font-weight:var(--fw-bold);color:var(--muted)}
.crm-p.p1{color:var(--act-fg)}.crm-p.p2{color:var(--watch-fg)}.crm-p.p3{color:var(--icon-blue)}
.crm-lc .ft em.bad{color:var(--act-fg)}
.crm-more{align-self:center}
.crm-pg{display:flex;align-items:center;gap:8px;justify-content:flex-end}
.crm-pg .muted{margin-right:auto}
.crm-act{display:flex;gap:6px;align-items:center}
.crmv .crm-warn{color:var(--act-fg)}
.crm-rn{display:grid;grid-template-columns:minmax(0,2fr) minmax(0,3fr);gap:10px;align-items:start}
.crm-ask{display:flex}
.crm-pfs h2{margin:6px 0 8px;font-size:var(--fs-13);font-weight:var(--fw-bold);letter-spacing:.06em;color:var(--ink)}
.crm-pf{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}
.crm-pc{display:flex;flex-direction:column;gap:4px;text-align:left;padding:12px;border:1px solid var(--border);border-radius:var(--r-12);background:var(--surface);color:var(--ink);font:inherit;cursor:pointer;min-width:0}
.crm-pc:hover{border-color:var(--accent-line);background:var(--surface-2)}
.crm-pci{display:flex;justify-content:space-between;align-items:center;gap:8px;width:100%}
.crm-pci em{font-style:normal;font-size:var(--fs-12);font-weight:var(--fw-semibold);color:var(--watch-fg)}
.crm-pc b{font-size:var(--fs-13);font-weight:var(--fw-semibold);line-height:1.35}
.crm-pc small{font-size:var(--fs-12);color:var(--muted)}
.crm-pcf{display:flex;justify-content:space-between;align-items:center;gap:8px;width:100%;margin-top:auto;padding-top:6px;font-size:var(--fs-12)}
.crm-pcf strong{font-weight:var(--fw-semibold)}
.crm-tabs{display:flex;flex-direction:column;gap:10px}
.crm-tabs > .crm-seg{align-self:flex-start}
.crm-tabs > [data-cpp]{display:flex;flex-direction:column;gap:10px}
.crm-tabs > [data-cpp][hidden]{display:none}
.crm-seg button{white-space:nowrap}
.crm-seg .chip{margin-left:4px;padding:0 6px}
.crm-req small.hr-s{display:block;font-size:var(--fs-12);color:var(--muted)}
.crm-req{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;padding:12px;border:1px solid var(--border);border-radius:var(--r-12)}
.crm-big{font-size:var(--fs-18);font-weight:var(--fw-bold);color:var(--ink)}
.crm-addl{display:flex;flex-direction:column;gap:8px;padding:12px;border:1px solid var(--border);border-radius:var(--r-12);background:var(--surface-2)}
.crm-addl .crm-seg{flex-wrap:wrap;height:auto}
.crm-kv{list-style:none;margin:0;padding:0;display:flex;flex-direction:column}
.crm-kv li{display:flex;justify-content:space-between;gap:12px;padding:8px 0;border-top:1px solid var(--line);font-size:var(--fs-13)}
.crm-kv li:first-child{border-top:0}
.crm-kv span{color:var(--muted)}
.crm-kv b{font-weight:var(--fw-semibold);color:var(--ink);text-align:right}
.crm-set{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}
.crm-set button{display:flex;gap:10px;align-items:flex-start;text-align:left;padding:12px;border:1px solid var(--border);border-radius:var(--r-12);background:var(--surface);color:var(--ink);font:inherit;cursor:pointer;min-width:0}
.crm-set button:hover{border-color:var(--accent-line);background:var(--surface-2)}
.crm-set button>span:nth-child(2){display:flex;flex-direction:column;gap:6px;min-width:0;flex:1}
.crm-set button>.i{flex:none;color:var(--faint);align-self:center}
.crm-sti{display:grid;place-items:center;width:32px;height:32px;flex:none;border-radius:var(--r-10);background:var(--surface-2);color:var(--icon-blue)}
.crm-set b{font-size:var(--fs-13);font-weight:var(--fw-semibold)}
.crm-chips{display:flex;gap:4px;flex-wrap:wrap}
.crm-mf .fld{min-width:0}
.crm-tpl{display:grid;grid-template-columns:minmax(260px,1fr) minmax(0,2.4fr);gap:10px;align-items:start}
.crm-tl{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:6px}
.crm-tl button{display:flex;flex-direction:column;gap:3px;width:100%;text-align:left;padding:9px 10px;border:1px solid var(--border);border-radius:var(--r-12);background:var(--surface);color:var(--ink);font:inherit;cursor:pointer}
.crm-tl button.on{border-color:var(--accent-line);background:var(--surface-2)}
.crm-tl b{font-size:var(--fs-12-5);font-weight:var(--fw-semibold);overflow-wrap:anywhere}
.crm-tl small{font-size:var(--fs-11);color:var(--muted);display:flex;gap:6px;align-items:center;flex-wrap:wrap}
.crm-tl .chip{padding:1px 6px;font-size:var(--fs-10)}
.crm-tf{display:flex;flex-direction:column;gap:12px}
.crm-tf .fld small{font-size:var(--fs-11)}
.crm-tf textarea{font:inherit;resize:none}
.crm-f2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
.crm-tfa{justify-content:flex-end}
@media (max-width:1500px){.crm-pf,.crm-set{grid-template-columns:repeat(3,minmax(0,1fr))}.crm-rn{grid-template-columns:minmax(0,1fr)}}
@media (max-width:1400px){.crm-board{grid-template-columns:repeat(2,minmax(0,1fr))}}
.chip.band-top{`);

fs.writeFileSync(file, s); console.log('ok');
