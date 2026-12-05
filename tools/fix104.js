// fix104: Budget and P&L section, copied from live MS (look-only capture 5 Dec 2026).
// Groups as on live: Overview, Budgets (Revenue Budget; Salary Budget is founder-only for the capture
// account, so it is not added), P&L (P&L Sheet, Actuals, Variance, Corporate Salary Allocation,
// P&L Analysis), Setup (Setup, Zoho Mapping, Excel Import). Employee names are placeholders.
const fs = require('fs');
const F = 'mms-home.html';
let h = fs.readFileSync(F, 'utf8');
if (h.includes('id="view-bp-overview"')) { console.log('fix104 already applied'); process.exit(1); }
const must = (c, m) => { if (!c) { console.error('fix104: ' + m); process.exit(2); } };
const rep1 = (a, b, l) => { must(h.includes(a), 'missing ' + l); h = h.replace(a, b); };

// ---------- helpers ----------
const inr = n => { const neg = n < 0; let s = String(Math.abs(Math.round(n))); if (s.length > 3) { const last = s.slice(-3); let rest = s.slice(0, -3); rest = rest.replace(/\B(?=(\d{2})+(?!\d))/g, ','); s = rest + ',' + last; } return (neg ? '-' : '') + s; };
const S = ' <span>/</span> ';
const head = (crumb, title, note, ctl) => `      <section class="f-head">\n        <div><div class="crumb">Budget and P&amp;L${crumb ? S + crumb : ''}</div><h1>${title}</h1>${note ? `<p class="mt-note">${note}</p>` : ''}</div>${ctl ? `\n        <div class="hlp-ctl">${ctl}</div>` : ''}\n      </section>\n`;
const view = (id, inner) => `    <main class="content view mtv fnv bpv" id="view-${id}" hidden>\n${inner}    </main>\n`;
const th = t => typeof t === 'string' ? `<th>${t}</th>` : `<th class="${t[1] || 'r'}">${t[0]}</th>`;
const tbl = (cls, ths, rows, foot) => `        <div class="tbl-wrap"><table class="compact fn-t${cls ? ' ' + cls : ''}"><thead><tr>${ths.map(th).join('')}</tr></thead>\n          <tbody>${rows.join('\n          ')}</tbody>${foot ? `<tfoot><tr>${foot}</tr></tfoot>` : ''}</table></div>\n`;
const card = (title, note, inner, ctl) => `      <section class="card panel">\n        <div class="mod-h"><div><h3>${title}</h3>${note ? `<p class="mt-note">${note}</p>` : ''}</div>${ctl ? `<div class="hlp-ctl">${ctl}</div>` : ''}</div>\n${inner}      </section>\n`;
const kpis = (cls, a) => `      <div class="hlp-kpis card${cls ? ' ' + cls : ''}">${a.map(([k, v, e, c]) => `<div><small>${k}</small><b class="num${c ? ' ' + c : ''}">${v}</b>${e ? `<em>${e}</em>` : ''}</div>`).join('')}</div>\n`;
const sel = (label, opts) => `<label class="fld"><span>${label}</span><select>${opts.map(o => `<option>${o}</option>`).join('')}</select></label>`;
const btn = (t, x, solid) => `<button class="${solid ? 'btn-solid' : 'btn-ghost sm'}" type="button" data-rvm-x="${x || t}">${t}</button>`;
const say = (t, why) => `<button type="button" aria-pressed="false" data-say="${why}">${t}</button>`;
const seg = (label, on, rest, why, cls) => `<div class="pp-seg opx-seg fn-seg${cls ? ' ' + cls : ''}" role="group" aria-label="${label}"><button type="button" class="on" aria-pressed="true">${on}</button>${rest.map(t => say(t, why.replace('%', t))).join('')}</div>`;
const sw = (label, tabs) => `      <div class="pp-seg opx-seg fn-seg fn-wrap" role="group" aria-label="${label}" data-fn-sw>${tabs.map(([k, t], i) => `<button type="button" data-fn-k="${k}"${i ? '' : ' class="on"'} aria-pressed="${!i}">${t}</button>`).join('')}</div>\n`;
const pane = (k, on, inner) => `      <div class="fn-pane" data-fn-p="${k}"${on ? '' : ' hidden'}>\n${inner}      </div>\n`;
const MON = ['Apr 26', 'May 26', 'Jun 26', 'Jul 26', 'Aug 26', 'Sept 26', 'Oct 26', 'Nov 26', 'Dec 26', 'Jan 27', 'Feb 27', 'Mar 27'];
const DAYS = [30, 31, 30, 31, 31, 30, 31, 30, 31, 31, 28, 31];
const PROP = ['Delhi Cowork', 'Bhimtal Select', 'Goa Luxuria', 'Jaipur Hostel', 'Udaipur Luxuria'];
const FY = '<div class="pp-seg opx-seg fn-seg" role="group" aria-label="Financial year"><button type="button" data-say="Only FY26-27 was captured from live.">&#9664;</button><button type="button" class="on" aria-pressed="true">FY26-27</button><button type="button" data-say="Only FY26-27 was captured from live.">&#9654;</button></div>';
const SHEETS = ['Restaurant PL', 'Salaries', 'Direct Exp', 'Utilities', 'Rent', 'Indirect Exp', 'Input Reversal', 'Consumption', 'OTA Commission', 'Total IHPL'];

// Unit PL budget, Delhi Cowork FY26-27 (live P&L Sheet, Budget block)
const UNIT = [
  ['Accommodation Revenue', 0, [3155544, 3303050, 4130460, 1276952, 1436571, 2033640, 2859285, 3390990, 4268142, 3091785, 2582580, 3297904], 34826903],
  ['Misc Income', 0, [126222, 132122, 165218, 51078, 57463, 81346, 114371, 135640, 170726, 123671, 103303, 131916], 1393076],
  ['Total Accommodation Revenue', 1, [3281766, 3435172, 4295678, 1328030, 1494034, 2114986, 2973656, 3526630, 4438868, 3215456, 2685883, 3429820], 36219979],
  ['Less: Complimentary Food', 0, [387600, 403878, 459000, 210800, 237150, 306000, 395250, 433500, 474300, 395250, 357000, 421600], 4481328, 'x'],
  ['Net Revenue', 1, [2894166, 3031294, 3836678, 1117230, 1256884, 1808986, 2578406, 3093130, 3964568, 2820206, 2328883, 3008220], 31738651],
  ['Accommodation Rent', 0, [945000, 945000, 945000, 945000, 945000, 945000, 945000, 945000, 945000, 992250, 992250, 992250], 11481750, 'x'],
  ['Salaries', 0, Array(12).fill(395745), 4748940, 'x'],
  ['Direct Expenses', 0, [399128, 416951, 502833, 191129, 211896, 281636, 397927, 432427, 518761, 419666, 342468, 421243], 4536065, 'x'],
  ['Utilities', 0, [128745, 133916, 151425, 72585, 80955, 102825, 131175, 143325, 156285, 131175, 119025, 139545], 1490981, 'x'],
  ['Other Indirect Expenses', 0, [178181, 177326, 130429, 177378, 179427, 167722, 175508, 168389, 131273, 172365, 175294, 175908], 2009201, 'x'],
  ['Corporate Cost Allocation', 0, [289417, 303129, 383668, 111723, 125688, 180899, 257841, 309313, 396457, 282021, 232888, 300822], 3173865, 'x'],
  ['Total Accommodation Expenses', 1, [2336216, 2372067, 2509100, 1893561, 1938711, 2073826, 2303196, 2394199, 2543520, 2393222, 2257671, 2425513], 27440802, 'x'],
  ['Net Profit/(Loss) from Accommodations', 1, [557950, 659228, 1327579, -776331, -681827, -264841, 275210, 698930, 1421047, 426985, 71213, 582707], 4297850],
  ['Restaurant Profit/(Loss)', 0, [-29297, -8593, 76185, -250809, -218439, -128171, -18810, 31544, 95097, -23012, -71970, 8861], -537414],
  ['Net Profit Unit', 1, [528653, 650634, 1403764, -1027140, -900266, -393011, 256400, 730475, 1516144, 403973, -757, 591567], 3760436],
];
const cell = v => `<td class="r num${v < 0 ? ' bad' : ''}">${inr(v)}</td>`;
const rowB = (n, b, vals, tot) => `<tr${b ? ' class="bp-sum"' : ''}><td>${n}</td>${vals.map(cell).join('')}${cell(tot)}</tr>`;
const MTH = ['Particulars', ...MON.map(m => [m]), ['Total']];

// ---------- 1. Overview ----------
const ICON = '<span class="ld-ic"><svg class="i"><use href="#chart"/></svg></span>';
const tile = (t, p) => `<div class="card panel ld-card">${ICON}<div><div class="ld-ch"><b>${t}</b></div><p>${p}</p></div></div>`;
const vOverview = view('bp-overview', head('', 'Budget and P&amp;L · Command Center', 'Budgets, actuals and profit and loss by property')
  + kpis('', [['Financial year', 'FY26-27', 'Currently planning for'], ['Properties', '23', 'Active across the org'], ['Revenue Budget', '26 / 23', 'Properties with cells saved'], ['Financial Budget', '21 / 23', 'Properties with values set'], ['Yet to start', '11', 'Whichever budget hasn\'t started', 'bad']])
  + `      <section class="card panel">\n        <div class="mod-h"><h3>Actuals &amp; Variance</h3></div>\n        <div class="ld-cards bp-cards">${tile('P&amp;L Sheet', 'Monthly P&amp;L per property: Actuals block and Budget block, one tab per section.')}${tile('Actuals', 'What Zoho last reported for each account, and whether a person typed over it.')}${tile('Variance', 'Side-by-side Budget vs Actual analysis at the line level.')}</div>\n      </section>\n`);

// ---------- 2. Revenue Budget ----------
const CATS = [['Superior Double Room with AC', 2], ['Deluxe Double Room Non AC', 6], ['King Room with AC', 3], ['Deluxe Twin Room Non AC', 4], ['2BHK Attic Apartment', 1], ['2BHK Standard Apartment', 1]];
const inp = '<input class="opx-in bp-in" type="number" value="0" aria-label="value">';
let months = '';
MON.forEach((m, i) => {
  const tot = 17 * DAYS[i];
  months += card(m, `${tot} available nights · 6 categories`,
    tbl('', ['Room category', ['Rooms'], ['Available nights'], ['Occupancy %'], ['Budget nights'], ['ADR (₹)'], ['Budget revenue (₹)']], CATS.map(([c, r]) => `<tr><td>${c}</td><td class="r num">${r}</td><td class="r num">${r * DAYS[i]}</td><td class="r">${inp}</td><td class="r num">0</td><td class="r">${inp}</td><td class="r num">0</td></tr>`),
      `<td>Total</td><td></td><td class="r num">${tot}</td><td class="r num">0.0%</td><td class="r num">0</td><td class="r num">₹ 0</td><td class="r num">₹ 0</td>`),
    '<span class="mt-note">Budget nights: 0 · Occ: 0.0% · ADR: ₹ 0 · Revenue: ₹ 0</span>');
});
const vRev = view('bp-rev', head('Budgets', 'Budget · Room Nights', 'Plan occupancy % and ADR per room category for FY26-27', sel('Property', ['Bhimtal Select', 'Goa Luxuria', 'Jaipur Hostel']) + sel('Financial year', ['FY26-27']) + btn('Load'))
  + `      <div class="bp-kbar">${kpis('', [['Available nights', '6,205'], ['Budget nights', '0'], ['Occupancy', '0.0%'], ['Blended ADR', '₹ 0'], ['Budget revenue', '₹ 0']]).trim()}${btn('Save', 'Save', 1)}</div>\n`
  + months
  + card('FY Summary · by Room Category', '', tbl('', ['Room category', ['Rooms'], ['Available nights'], ['Budget nights'], ['Occupancy %'], ['ADR (₹)'], ['Budget revenue (₹)']], CATS.map(([c, r]) => `<tr><td>${c}</td><td class="r num">${r}</td><td class="r num">${inr(r * 365)}</td><td class="r num">0</td><td class="r num">0.0%</td><td class="r num">₹ 0</td><td class="r num">₹ 0</td></tr>`), '<td>FY Total</td><td></td><td class="r num">6,205</td><td class="r num">0</td><td class="r num">0.0%</td><td class="r num">₹ 0</td><td class="r num">₹ 0</td>')));

// ---------- 3. P&L Sheet ----------
const vPnl = view('bp-pnl', head('P&amp;L', 'Monthly P&amp;L', 'Delhi Cowork · FY26-27', sel('Property', PROP) + sel('Months', ['Full year']) + FY)
  + `      <div class="hlp-ctl bp-tools">${btn('Freeze month')}${btn('Explanation')}${btn('Show mapping')}${btn('&#9998; Edit', 'Edit')}${btn('&#8635; Pull from Zoho', 'Pull from Zoho')}${btn('&#8635; Update from Zoho', 'Update from Zoho')}${btn('&#8634; Sync period tags', 'Sync period tags')}</div>\n`
  + `      <div class="bp-row">${seg('P&L sections', 'Unit PL', SHEETS.concat('Settings'), 'The % tab was not captured from live.', 'fn-wrap')}${btn('Download')}</div>\n`
  + `      <p class="mt-note fn-read"><b>Direct Exp:</b> the sheet splits 4.5% to Restaurant, PMS is set to 0.0%, 2,14,840 vs 0 over 12 months. Showing the sheet's figures. Correct the % in P&amp;L mapping. A split that moves month to month cannot be one percentage, the yearly rate is shown.</p>\n`
  + card('Actuals', '', tbl('fn-dense bp-12', MTH, UNIT.map(([n, b]) => rowB(n, b, Array(12).fill(0), 0))), btn('+ Add line', 'Add line'))
  + card('Budget', '', tbl('fn-dense bp-12', MTH, UNIT.map(([n, b, v, t]) => rowB(n, b, v, t))), btn('+ Add line', 'Add line'))
  + card('Room Nights', '* budgeted figure', tbl('fn-dense bp-12', MTH, [`<tr><td>Private Room Nights</td>${'<td class="r num miss">-</td>'.repeat(12)}<td class="r num">5,272</td></tr>`, `<tr><td>Premium Dorm Beds</td>${'<td class="r num miss">-</td>'.repeat(12)}<td class="r miss">Missing</td></tr>`, `<tr><td>Other Dorm</td>${'<td class="r num miss">-</td>'.repeat(12)}<td class="r miss">Missing</td></tr>`, `<tr class="bp-sum"><td>Total Room Nights</td>${[456, 475, 540, 248, 279, 360, 465, 510, 558, 465, 420, 496].map(v => `<td class="r num">${v}*</td>`).join('')}<td class="r num">5,272*</td></tr>`])));

// ---------- 4/8. Actuals and Setup (line-item entry sheets) ----------
const CORP = [['ACCOMMODATION', 'Accommodation', ['Moustache Rishikesh Luxuria', 'Moustache Bhimtal', 'Moustache Rishikesh Riverside', 'Moustache Select Rishikesh', 'Moustache Select Mukteshwar', 'Moustache Select Naukuchiatal', 'Moustache Mussoorie', 'Moustache Select Nainital', 'Moustache Select Mohan Chatti', 'Moustache Hostel Nanital', 'Moustache Koksar', 'Moustache Manali', 'Moustache Shoja', 'Moustache Bir', 'Moustache Select Manali', 'Moustache Select Mcleodganj', 'Moustache Jaipur', 'Moustache Pushkar', 'Moustache Jodhpur', 'Moustache Jaisalmer', 'Moustache Ranthambore Luxuria', 'Moustache Jawai Luxuria', 'Moustache Udaipur Luxuria', 'Moustache Udaipur Verandah', 'Moustache Select Udaipur', 'Moustache Udaipur', 'Moustache Goa Luxuria', 'Moustache Khajuraho', 'Moustache Varanasi', 'Moustache Varanasi Luxuria', 'Moustache Srinagar', 'Moustache Houseboat', 'Moustache Pahalgam', 'Moustache Coimbatore', 'Moustache Delhi', 'Moustache Daman', 'Moustache Hostel Gangtok', 'Moustache Gokarna Select', 'Moustache Udaipur Select Fateh Sagar', 'Moustache Lonavala']],
  ['RESTAURANT', 'Restaurant', ['Moustache Rishikesh Luxuria', 'Moustache Rishikesh Riverside', 'Moustache Select Rishikesh', 'Moustache Mussoorie', 'Moustache Select Nainital', 'Moustache Select Mohan Chatti', 'Moustache Koksar', 'Moustache Select Mcleodganj', 'Moustache Jaipur', 'Moustache Ranthambore Luxuria', 'Moustache Jawai Luxuria', 'Moustache Udaipur Luxuria', 'Moustache Udaipur Verandah', 'Moustache Select Udaipur', 'Moustache Goa Luxuria']],
  ['MARKETING AND BRAND PROMOTION', 'Marketing and Brand Promotion', ['New Location Launch Fees']], ['MAX-UP FEE', 'Max-up Fee', ['Monthly Fee']], ['FINANCE', 'Finance', ['Interest Income']],
  ['SUMMARY', '', ['Corporate Income', 'Total', 'EBITDA', 'EBITDA %']],
  ['MANAGEMENT EXPENSES', 'Management Expenses', ['Salaries - Management', 'Professional Fees - Management', 'EA - Salaries', 'Memberships - Management', 'Meeting Expenses - Management', 'Petrol Exp- Managemant', 'Tour and Travelling - Management', 'Directors Benefits']],
  ['REVENUE EXPENSES', 'Revenue Expenses', ['Salaries - Revenue Management', 'Tour and Travelling - Revenue Management', 'Revenue Software Charges']],
  ['MARKETING EXPENSES', 'Marketing Expenses', ['Salaries - Marketing', 'Soft-Tech', 'PPC Advertising', 'Contracts & Services', 'Travel', 'Public Relations', 'Offline & Events', 'Influencers & Outreach', 'Incentive & Bonus']],
  ['SOFTWARE DEVELOPMENT EXPENSES', 'Software Development Expenses', ['Salaries - Software Team', 'Software Subscriptions - Software Team', 'Tour and Travelling - Software Team']],
  ['B2C SALES - EXPENSES', 'B2C Sales - Expenses', ['Salaries - Reservations', 'Software - Sales', 'Tour and Travelling - Reservations']],
  ['B2B - EXPENSES', 'B2B - Expenses', ['Salaries - B2B', 'Tour and Travelling - B2B', 'Exhibition & Gifting']],
  ['BUSINESS DEVELOPMENT - CORPORATE', 'Business Development - Corporate', ['Salary Expenses - BD', 'Lead Aquisition Expenses - BD', 'Software Costs - BD', 'Tour and Traveling - BD']],
  ['F&B - CORPORATE', 'F&B - Corporate', ['Salaries - F&B Corporate', 'Tour and Travelling - F&B Corporate']],
  ['OPERATIONS', 'Operations', ['Salaries - Operations', 'Tour and Travelling - Operations', 'Less: Salaries allocated to properties']],
  ['PROPERTY TRANSFORMATION - CORPORATE', 'Property Transformation - Corporate', ['Salaries - Transformation', 'Tour and Travelling - Transformation']],
  ['FINANCE AND ACCOUNTING EXPENSES', 'Finance and Accounting Expenses', ['Salaries - Accounts', 'Software - Accounting']],
  ['BUSINESS CONTROLLER', 'Business Controller', ['Business Controller - Salaries', 'Tour and Travelling - Business Controller', 'Intern-MIS']],
  ['PURCHASE', 'Purchase', ['Salaries - Purchase', 'Tour and Travelling - Purchase']], ['INTERNAL AUDIT', 'Internal Audit', ['Salaries - Internal Audit', 'Tours and Travelling - Internal Audit']],
  ['HR EXPENSES', 'HR Expenses', ['HR Salaries', 'HR Software Charges', 'Other HR Costs']],
  ['ADMINISTRATIVE CHARGES - CORPORATE', 'Administrative Charges - Corporate', ['Salaries - Admin', 'Rent - Corporate', 'Rent - Delhi Office', 'Electricity Bill - Corporate', 'Software Expense - Corporate', 'Insurance - Corporate', 'Printing Stationery, Postage - Corporate', 'Repair and Maintenance - Corporate', 'Communication - Corporate', 'Miscellaneous Expenses - Corporate Office']],
  ['FINANCE CHARGES - CORPORATE', 'Finance Charges - Corporate', ['Bank Charges - Corporate', 'Interest Charges Bank - Corporate', 'Intrest on Auto Loan - Corporate', 'Interest Charges Director Loans - Corporate']],
  ['LEGAL & PROFESSIONAL EXPENSES', 'Legal & Professional Expenses', ['ROC Filling Fees - Corporate', 'Legal and Professional - Corporate', 'Audit Fees']]];
const REST = [['REVENUE', ['Ala Carte Food Sales', 'Bar Sale', 'Complimentary Food', '=Total Gross Revenue']], ['DISCOUNTS & COMMISSIONS', ['Discount on Sale', 'Commission on Sale', '=Net Revenue']], ['DIRECT EXPENSES', ['Consumables – Food', 'Consumable – Alcohol', 'Coal and Gas', '=Total Direct Costs', '%% of Revenue (pre staff food)', 'Less: Accommodation Staff Meal Costs', 'Less: Restaurant Staff Meal Costs', '=Net Direct Costs', '%% of Revenue (post staff food)']], ['OTHER COSTS', ['Salaries', 'Liasoning Expenses', 'Software', 'Rent', 'Kitchen Crockery and Equipments', 'Events & Performances', 'Marketing and Paid Promotions', 'Utility Share', 'Direct Expenses Share', 'Indirect Expenses Share', 'License Fees']]];
const DASH12 = '<td class="r num miss">-</td>'.repeat(12);
const EMPTY12 = '<td></td>'.repeat(12);
const LTH = ['Line item', ...MON.map(m => [m]), ['Total']];
const grp = t => `<tr class="bp-grp"><td colspan="14">${t}</td></tr>`;
function corpRows() { const r = []; for (const [g, sum, items] of CORP) { r.push(grp(g)); if (sum) r.push(`<tr class="bp-sum"><td>${sum}</td>${DASH12}<td class="r num">0</td></tr>`); for (const i of items) r.push(i === 'EBITDA %' ? `<tr><td>EBITDA %</td>${DASH12}<td class="r num miss">-</td></tr>` : `<tr><td class="bp-ind">${i}</td>${EMPTY12}<td class="r num">0</td></tr>`); } return r; }
function restRows() { const r = []; for (const [g, items] of REST) { r.push(grp(g)); for (const i of items) r.push(i.startsWith('=') ? `<tr class="bp-sum"><td>${i.slice(1)}</td>${'<td class="r num">0</td>'.repeat(12)}<td class="r num">0</td></tr>` : i.startsWith('%%') ? `<tr><td>${i.slice(2)}</td>${DASH12}<td class="r num miss">-</td></tr>` : `<tr><td class="bp-ind">${i}</td>${EMPTY12}<td class="r num">0</td></tr>`); } return r; }
function unitRows(budget) {
  const r = []; const by = Object.fromEntries(UNIT.map(u => [u[0], u]));
  const line = (n, single) => { const u = by[n]; const v = budget ? u[2] : Array(12).fill(0), t = budget ? u[3] : 0; return single ? `<tr><td class="bp-ind">${n}</td>${budget ? v.map(cell).join('') : EMPTY12}${cell(t)}</tr>` : `<tr class="bp-sum"><td>${n}</td>${v.map(cell).join('')}${cell(t)}</tr>`; };
  r.push(grp('REVENUE'), line('Accommodation Revenue', 1), line('Misc Income', 1), line('Total Accommodation Revenue'), line('Less: Complimentary Food', 1), line('Net Revenue'));
  r.push(grp('EXPENSES'), line('Accommodation Rent', 1), line('Salaries', 1), line('Direct Expenses'), line('Utilities'), line('Other Indirect Expenses'), line('Corporate Cost Allocation'), line('Total Accommodation Expenses'));
  r.push(grp('PROFIT'), line('Net Profit/(Loss) from Accommodations'), line('Restaurant Profit/(Loss)'), line('Net Profit Unit'));
  r.push(grp('ROOM NIGHTS'), `<tr><td class="bp-ind">Private Room Nights</td>${EMPTY12}<td class="r num">${budget ? '5,272' : '0'}</td></tr>`, `<tr><td class="bp-ind">Premium Dorm Beds</td>${EMPTY12}<td class="r num">0</td></tr>`, `<tr><td class="bp-ind">Other Dorm</td>${EMPTY12}<td class="r num">0</td></tr>`, `<tr class="bp-sum"><td>Total Room Nights</td>${(budget ? [456, 475, 540, 248, 279, 360, 465, 510, 558, 465, 420, 496] : Array(12).fill(0)).map(v => `<td class="r num">${v}</td>`).join('')}<td class="r num">${budget ? '5,272' : '0'}</td></tr>`);
  return r;
}
const sect = (t, n, rows, open) => `      <details class="card panel bp-sec"${open ? ' open' : ''}>\n        <summary><b>${t}</b><span class="mt-note">${n} line items</span></summary>\n${tbl('fn-dense bp-12', LTH, rows)}      </details>\n`;
const entry = (id, crumb, budget, k) => view(id, head(crumb, 'Delhi Cowork', budget ? 'Financial budget for FY26-27' : 'What Zoho last reported for each account', sel('Property', PROP) + FY)
  + kpis('', k)
  + `      <div class="bp-row"><input class="opx-in bp-find" type="search" placeholder="Filter line items..." aria-label="Filter line items"><div class="hlp-ctl">${btn('Import Excel')}${btn('Save changes', 'Save changes', 1)}</div></div>\n`
  + sect('Corporate PL', 154, corpRows(), 0) + sect('Unit PL', 19, unitRows(budget), 1) + sect('Restaurant PL', 30, restRows(), 0)
  + `      <p class="mt-note">Restaurant PL shows the first 26 of its 30 lines, as captured from live.</p>\n`);
const vAct = entry('bp-act', 'P&amp;L', 0, [['Total revenue', '-'], ['Total expenses', '-'], ['Restaurant', '-'], ['Net profit', '-'], ['Room nights', '-']]);
const vSet = entry('bp-set', 'Setup', 1, [['Total revenue', '₹ 3.62 Cr'], ['Total expenses', '₹ 2.79 Cr'], ['Restaurant', '−₹ 70.7 K', '', 'bad'], ['Net profit', '₹ 37.60 L'], ['Room nights', '5.3 K']]);

// ---------- 5. Variance ----------
const pct = (b, a) => b === 0 ? '-' : (a - b < 0 === b > 0 ? '-' : '+') + '100.0%';
const vc = (n, d) => { const cost = UNIT.find(u => u[0] === n)[4]; const cls = d === 0 ? '' : ((d < 0) !== !!cost ? ' bad' : ' good'); return `<td class="r num${cls}">${d > 0 ? '+' : ''}${inr(d)}</td>`; };
const varFull = tbl('fn-dense', ['Particulars', ['Budget'], ['Actual'], ['Variance'], ['Var %'], ['Last year'], ['vs Last yr'], ['vs LY %']], UNIT.map(([n, b, v, t]) => `<tr${b ? ' class="bp-sum"' : ''}><td>${n}</td>${cell(t)}<td class="r num">0</td>${vc(n, -t)}<td class="r num">${t < 0 ? '+' : '-'}100.0%</td><td class="r num miss">-</td><td class="r num miss">-</td><td class="r num miss">-</td></tr>`));
const varMonth = i => tbl('fn-dense', ['Particulars', ['Budget'], ['Actual'], ['Variance']], UNIT.map(([n, b, v]) => `<tr${b ? ' class="bp-sum"' : ''}><td>${n}</td>${cell(v[i])}<td class="r num">0</td>${vc(n, -v[i])}</tr>`));
const vVar = view('bp-var', head('P&amp;L', 'Budget and P&amp;L · Variance', 'Unit PL · Delhi Cowork · FY26-27', sel('Property', PROP) + FY)
  + `      <div class="bp-row"><input class="opx-in bp-find" type="search" placeholder="Find a row" aria-label="Find a row">${seg('P&L sections', 'Unit PL', SHEETS, 'The % tab was not captured from live.', 'fn-wrap')}</div>\n`
  + sw('Months', [['fy', 'Full year'], ...MON.map((m, i) => ['m' + i, m])])
  + pane('fy', 1, card('Unit PL · Delhi Cowork · FY26-27', 'Full year', varFull)) + MON.map((m, i) => pane('m' + i, 0, card('Unit PL · Delhi Cowork · ' + m, '', varMonth(i)))).join(''));

// ---------- 6. Corporate Salary Allocation ----------
const CSA = [['Goa Luxuria', [155000, 155000, 155000, 155000, 155000, 77500, 77500], 930000], ['Gokarna Luxuria', [0, 0, 0, 0, 0, 77500, 77500], 155000], ['Jaipur Hostel', Array(6).fill(38240), 229440], ['Jawai Luxuria', Array(6).fill(23600), 141600], ['Kings Abode Ranakpur', [], 0], ['Koksar Luxuria', Array(6).fill(23600), 141600], ['Mcleodganj Select', Array(6).fill(23600), 141600], ['Moustache Hostel Tapovan, Rishikesh', [], 0], ['Moustache Luxuria Jim Corbett', [], 0], ['Mussoorie Select', Array(12).fill(36300), 435600], ['Nainital Select', Array(12).fill(37400), 448800], ['Ranthambore', Array(6).fill(19120), 114720], ['Rishikesh Riverside', Array(6).fill(23600), 141600], ['Rishikesh Select', Array(12).fill(36300), 435600], ['Rishikesh Select Mohanchatti', Array(6).fill(23600), 141600], ['Sisodia Bagh', Array(6).fill(38240), 229440], ['Udaipur Luxuria', Array(6).fill(12300), 73800], ['Udaipur Select Haridasji', Array(6).fill(28700), 172200], ['Udaipur Verandah', Array(6).fill(41000), 246000]];
const dash = '<td class="r num miss">-</td>';
const csaRows = [
  `<tr class="bp-sum"><td>From Zoho</td>${[6882, 735661, 324800, 349505, 324800, 323600, 0].map(cell).join('')}${'<td class="r miss">Missing</td>'.repeat(5)}${cell(2065248)}</tr>`,
  `<tr class="bp-sum"><td>Allocated</td>${[560600, 560600, 560600, 560600, 560600, 560600, 265000, 110000, 110000, 110000, 110000, 110000].map(cell).join('')}${cell(4178600)}</tr>`,
  `<tr class="bp-sum"><td>Available to allocate</td>${[-553718, 175061, -235800, -211095, -235800, -237000, -265000].map(v => `<td class="r num${v < 0 ? ' bad' : ''}">${v < 0 ? '✕ ' : ''}${inr(v)}</td>`).join('')}${'<td class="r miss">Missing</td>'.repeat(5)}${cell(-2113352)}</tr>`,
  ...CSA.map(([p, v, t]) => `<tr><td>${p}</td>${MON.map((m, i) => v[i] ? cell(v[i]) : dash).join('')}${t ? cell(t) : dash}</tr>`)];
const EMP = [['Employee 01', 'General Manager', ['100%', 6], [['Udaipur Luxuria', 15, 6], ['Udaipur Select Haridasji', 35, 6], ['Udaipur Verandah', 50, 6]]], ['Employee 02', 'Vice President', ['100%', 6], [['Jawai Luxuria', 20, 6], ['Koksar Luxuria', 20, 6], ['Mcleodganj Select', 20, 6], ['Rishikesh Riverside', 20, 6], ['Rishikesh Select Mohanchatti', 20, 6]]], ['Employee 03', 'Cluster General Manager', ['100%', 7], [['Goa Luxuria', [100, 100, 100, 100, 100, 50, 50]], ['Gokarna Luxuria', [0, 0, 0, 0, 0, 50, 50]]]], ['Employee 04', 'Cluster General Manager', ['100%', 6], [['Jaipur Hostel', 40, 6], ['Ranthambore', 20, 6], ['Sisodia Bagh', 40, 6]]], ['Employee 05', 'Vice President', ['100%', 12], [['Mussoorie Select', 33, 12], ['Nainital Select', 34, 12], ['Rishikesh Select', 33, 12]]]];
const pin = v => `<td class="r"><input class="opx-in bp-in" type="number" value="${v === '' ? '' : v}" aria-label="percent"></td>`;
const empRows = []; for (const [n, role, [p, k], props] of EMP) {
  empRows.push(`<tr class="bp-sum"><td>${n}<span class="fn-s">${role}</span></td>${MON.map((m, i) => i < k ? `<td class="r num good">${p}</td>` : dash).join('')}<td>${btn('+ Add property', 'Add property')} ${btn('Remove employee')}</td></tr>`);
  empRows.push(`<tr><td>Monthly CTC (₹)</td><td colspan="13" class="miss">Hidden: you do not have pay access for this person. Their percentages can still be edited.</td></tr>`);
  for (const [pp, v, kk] of props) empRows.push(`<tr><td class="bp-ind">${pp}</td>${MON.map((m, i) => pin(Array.isArray(v) ? (v[i] || (i < 7 ? '' : '0')) : (i < kk ? v : '0'))).join('')}<td>${btn('Remove')}</td></tr>`);
}
const vCsa = view('bp-csa', head('P&amp;L', 'Corporate Salary Allocation', 'FY26-27', btn('Explanation') + FY)
  + kpis('mt-k4', [['Financial year', 'FY26-27', '7 of 12 months have a Zoho amount'], ['From Zoho', '20,65,248', 'Mapped accounts, Head Office'], ['Allocated', '41,78,600', 'To properties', 'bad'], ['Still to allocate', '-21,13,352', 'From Zoho minus allocated', 'bad']])
  + sw('Corporate Salary Allocation views', [['to', '1 · Allocation to properties'], ['al', '2 · Allocation']])
  + pane('to', 1, card('Zoho accounts in the corporate salary money', 'Last pulled 26 Oct 2026, 06:48 pm', `        <div class="bp-chips"><span class="chip nodot">7210 Management Operations ×</span><span class="chip nodot">7210.01 Salaries - Operations ×</span><span class="chip nodot">7210.02 Tour and Travelling - Operations ×</span>${btn('+ Add Zoho account...', 'Add Zoho account')}</div>\n`, btn('Pull from Zoho', 'Pull from Zoho', 1))
    + card('Allocation to properties · FY26-27', '', tbl('fn-dense bp-12', MTH, csaRows), btn('Allocate', 'Allocate', 1) + btn('&#9998; Edit', 'Edit')))
  + pane('al', 0, card('Allocation per employee · FY26-27', 'Employee names are placeholders', tbl('fn-dense bp-12 bp-emp', ['Employee / Property', ...MON.map(m => [m]), 'Action'], empRows), btn('Save', 'Save', 1) + btn('+ Add employee', 'Add employee'))));

// ---------- 7. P&L Analysis ----------
const YR = [['Accommodation revenue', '1,71,80,815', '6,21,63,133', '9,54,18,202', '10,35,52,543', '3,68,45,728', '6,80,20,469', '+65.0%', '+35.1%'], ['Other income', '4,29,795', '17,79,992', '19,77,905', '12,55,071', '6,10,774', '35,85,777', '+454.1%', '+12.3%'], ['Revenue before complimentary', '1,76,10,610', '6,39,43,125', '9,73,96,107', '10,48,07,614', '3,74,56,502', '7,16,06,247', '+71.4%', '+34.4%'], ['Less: complimentary food', '0', '43,66,135', '88,68,937', '1,55,56,085', '-', '1,03,61,419', '-', '-'], ['Net revenue', '1,76,10,610', '5,95,76,990', '8,85,27,170', '8,92,51,529', '-', '6,12,44,828', '-', '+30.1%'], ['Rent', '58,86,290', '1,55,17,787', '2,17,47,796', '2,56,30,489', '-', '1,23,79,196', '-', '-'], ['Salaries', '18,24,975', '71,97,736', '1,22,40,510', '1,80,20,259', '-', '84,08,864', '-', '-'], ['Direct expenses', '21,50,584', '96,12,896', '1,44,74,268', '1,39,94,164', '-', '51,54,316', '-', '-'], ['Utilities', '14,62,375', '38,40,908', '54,44,292', '81,38,343', '-', '35,93,095', '-', '-'], ['Other indirect expenses', '22,78,577', '80,50,795', '98,12,013', '1,45,39,329', '-', '42,26,554', '-', '-'], ['of which repairs & maintenance', '3,34,288', '25,49,567', '19,03,726', '79,14,133', '-', '16,13,118', '-', '-'], ['Corporate cost / franchise fee', '15,79,993', '58,91,425', '92,60,487', '1,02,18,878', '-', '61,24,483', '-', '-'], ['Total expenses', '1,51,82,795', '5,01,11,548', '7,29,79,367', '9,05,41,462', '-', '3,98,86,507', '-', '+27.8%'], ['Profit from accommodation', '24,27,816', '94,65,442', '1,55,47,803', '-12,89,932', '-', '2,13,58,320', '-', '+43.4%'], ['Restaurant profit / (loss)', '-4,09,621', '16,45,775', '-10,03,501', '-29,94,121', '-', '35,26,240', '-', '-'], ['Net profit', '20,18,195', '1,11,11,217', '1,45,44,303', '-42,84,054', '-', '2,48,84,560', '-', '+40.5%'], ['Net margin', '11.5%', '18.7%', '16.4%', '-4.8%', '-', '40.6%', '-', '-'], ['Properties with figures', '3', '4', '7', '8', '3', '5', '-', '-']];
const MM = [['Accommodation revenue', '63,09,094', '65,80,070', '66,99,017', '69,68,102', '77,60,441', '87,11,238', '1,03,49,568', '1,46,42,940', '6,80,20,469', '7,42,09,603', '-61,89,133'], ['Other income', '3,96,847', '2,91,149', '2,68,896', '3,57,430', '5,30,440', '4,79,466', '4,87,040', '7,74,508', '35,85,777', '21,77,437', '+14,08,340'], ['Revenue before complimentary', '67,05,941', '68,71,219', '69,67,913', '73,25,532', '82,90,882', '91,90,704', '1,08,36,608', '1,54,17,448', '7,16,06,247', '7,63,87,040', '-47,80,793'], ['Less: complimentary food', '7,91,263', '7,51,119', '8,81,986', '9,76,800', '13,47,973', '18,73,016', '15,32,803', '22,06,459', '1,03,61,419', '92,07,798', '+11,53,621'], ['Net revenue', '59,14,678', '61,20,100', '60,85,927', '63,48,732', '69,42,908', '73,17,688', '93,03,805', '1,32,10,989', '6,12,44,828', '6,71,79,242', '-59,34,414'], ['Rent', '10,45,224', '10,45,224', '10,45,224', '10,62,703', '10,80,181', '24,81,438', '24,85,103', '21,34,098', '1,23,79,196', '1,63,59,291', '-39,80,095'], ['Salaries', '10,90,611', '8,75,831', '10,80,192', '10,94,489', '11,14,475', '15,21,470', '14,67,268', '1,64,529', '84,08,864', '1,09,82,874', '-25,74,010'], ['Direct expenses', '3,25,699', '6,42,681', '5,23,162', '4,16,049', '6,52,229', '15,26,870', '6,98,632', '3,68,995', '51,54,316', '84,47,977', '-32,93,661'], ['Utilities', '4,41,009', '5,69,003', '3,86,948', '6,31,072', '7,18,753', '4,74,657', '3,36,035', '35,618', '35,93,095', '35,75,976', '+17,119'], ['Other indirect expenses', '4,81,641', '3,94,371', '4,40,961', '5,11,960', '5,52,286', '6,40,751', '10,86,506', '1,18,077', '42,26,554', '56,30,783', '-14,04,230'], ['of which repairs & maintenance', '2,61,838', '1,02,286', '2,12,783', '2,50,017', '3,01,030', '81,235', '3,10,211', '93,718', '16,13,118', '19,10,000', '-2,96,882'], ['Corporate cost / franchise fee', '5,91,468', '6,12,010', '6,08,593', '6,34,873', '6,94,291', '7,31,769', '9,30,381', '13,21,099', '61,24,483', '67,17,924', '-5,93,441'], ['Total expenses', '39,75,653', '41,39,120', '40,85,080', '43,51,146', '48,12,216', '73,76,954', '70,03,924', '41,42,415', '3,98,86,507', '5,17,14,825', '-1,18,28,318'], ['Profit from accommodation', '19,39,026', '19,80,980', '20,00,847', '19,97,585', '21,30,693', '-59,266', '22,99,881', '90,68,575', '2,13,58,320', '1,54,64,416', '+58,93,904'], ['Restaurant profit / (loss)', '31,848', '-39,265', '1,55,556', '1,54,030', '5,07,484', '1,44,954', '4,27,994', '21,43,640', '35,26,240', '-29,29,097', '+64,55,338'], ['Net profit', '19,70,874', '19,41,715', '21,56,403', '21,51,615', '26,38,176', '85,688', '27,27,875', '1,12,12,214', '2,48,84,560', '1,25,35,319', '+1,23,49,241'], ['Net margin', '33.3%', '31.7%', '35.4%', '33.9%', '38.0%', '1.2%', '29.3%', '84.9%', '40.6%', '18.7%', '-']];
const SUMR = /^(Revenue before|Net revenue|Total expenses|Profit from|Net profit)/;
const tc = v => `<td class="r num${/^-\d/.test(v) ? ' bad' : ''}">${v}</td>`;
const note = (cls, k, t, p) => `<div class="bp-note"><b class="${cls}">${k}</b><div><b>${t}</b><p class="mt-note">${p}</p></div></div>`;
const vAna = view('bp-ana', head('P&amp;L', 'P&amp;L Analysis', 'Working out this year from the P&amp;L Sheet: 10 of 38 done. Earlier years are already shown.', sel('Year', ['FY27 (2026-27)']) + sel('Months', ['With actuals (Apr–Nov)']))
  + kpis('hr-k6', [['Net revenue · FY27', '6.12 Cr'], ['Revenue vs FY26', '+71.4%', '', 'good'], ['Total expenses', '3.99 Cr'], ['Net profit', '2.49 Cr'], ['Net margin', '40.6%'], ['Revenue vs budget', '91.2%']])
  + `      ${seg('P&L Analysis views', 'Overview', ['Properties', 'Cost structure', 'Monthly trend', 'Budget vs actual', 'Data sources'], 'The % view was not captured from live.', 'fn-wrap')}\n`
  + card('What changed', '', `        <div class="bp-notes">${note('good', '▲ Good', 'Revenue up 71.4% on FY26', '₹6.42 Cr against ₹3.75 Cr (rooms + other income, before complimentary food) for Apr–Nov, 3 properties that have both years.')}${note('bad', '▼ Watch', '1 of 5 properties made a loss', 'Kings Abode Ranakpur, FY27, Apr–Nov.')}${note('good', '▲ Good', 'Net profit beat budget by ₹1.23 Cr', 'Actual ₹2.49 Cr against budget ₹1.25 Cr for Apr–Nov, 5 properties with both.')}${note('', '● Note', 'Nov was the strongest month', '₹1.32 Cr net revenue; the weakest was Apr at ₹59.1 L.')}</div>\n`)
  + `      ${seg('P&L lines', 'Unit P&amp;L', ['Restaurant P&amp;L', 'Salaries', 'Direct expenses', 'Utilities', 'Rent', 'Indirect expenses', 'Repairs &amp; maintenance', 'GST input reversal', 'Complimentary food', 'OTA commission'], 'The % lines were not captured from live.', 'fn-wrap')}\n`
  + card('Unit P&amp;L by year · Apr–Nov', '', tbl('fn-dense', ['Line', ['FY22'], ['FY23'], ['FY24'], ['FY25'], ['FY26'], ['FY27'], ['FY27 vs FY26'], ['Growth a year (FY22–FY27, same properties)']], YR.map(r => `<tr${SUMR.test(r[0]) ? ' class="bp-sum"' : ''}><td>${r[0]}</td>${r.slice(1).map(tc).join('')}</tr>`)))
  + card('Unit P&amp;L month by month · FY27 · Apr–Nov', '', tbl('fn-dense bp-12', ['Line', ['Apr'], ['May'], ['Jun'], ['Jul'], ['Aug'], ['Sep'], ['Oct'], ['Nov'], ['Total'], ['Budget'], ['vs Budget']], MM.map(r => `<tr${SUMR.test(r[0]) ? ' class="bp-sum"' : ''}><td>${r[0]}</td>${r.slice(1).map(tc).join('')}</tr>`)))
  + `      <p class="mt-note">The "Revenue and profit by year" chart on live is not copied.</p>\n`);

// ---------- 9. Zoho Mapping ----------
const MAP = [['New Location Launch Fees', ['5405 Brand Fee Revenue', '5406 Launch Fee Revenue']], ['Monthly Fee', ['5407 Max-up Fee Revenue']], ['Interest Income', ['5903 Interest on Unsecured Loans & Advances', '5902 Interest on Income Tax', '5901 Interest on Bank Fixed Deposit']], ['Salaries - Management', ['7101 Salaries - Management']], ['Professional Fees - Management', ['7102 Professional Fees - Management']], ['EA - Salaries', ['7103 EA - Salaries']], ['Memberships - Management', ['7104 Memberships - Management']], ['Meeting Expenses - Management', ['7105 Meeting Expenses - Management']], ['Petrol Exp- Managemant', ['7106 Petrol Exp- Managemant']], ['Tour and Travelling - Management', ['7107 Tour and Travelling - Management']], ['Directors Benefits', ['7108 Directors Benefits']], ['Salaries - Revenue Management', ['7320.01 Salaries - Revenue Management']], ['Tour and Travelling - Revenue Management', ['7320.02 Tour and Travelling - Revenue Management']], ['Revenue Software Charges', ['7320.03 Revenue Software Charges']], ['Salaries - Marketing', ['7310.01 Salaries - Marketing']], ['Soft-Tech', ['7310.02 Soft-Tech Expenses']], ['PPC Advertising', ['7310.03 PPC Advertising']], ['Contracts & Services', ['7310.04 Contracts & Services']], ['Travel', ['7310.05 Tour and Travelling Expense - Marketing']], ['Public Relations', ['7310.06 Public Relations Expense']], ['Offline & Events', ['7310.07 Offline & Events Expense - Marketing']], ['Influencers & Outreach', ['7310.08 Influencers & Outreach Expense']], ['Incentive & Bonus', []], ['Salaries - Software Team', ['7251 Salaries - Software Team']], ['Software Subscriptions - Software Team', ['7252 Software Subscriptions - Software Team']], ['Tour and Travelling - Software Team', ['7253 Tour and Travelling - Software Team']], ['Salaries - Reservations', ['7331.01 Salaries - Reservations']], ['Software - Sales', ['7331.02 Software - Sales']], ['Tour and Travelling - Reservations', ['7331.03 Tour and Travelling - Reservations']], ['Salaries - B2B', ['7332.01 Salaries - B2B']], ['Tour and Travelling - B2B', ['7332.02 Tour and Travelling - B2B']], ['Exhibition & Gifting', ['7332.03 Exhibition & Gifting']], ['Salary Expenses - BD', ['7401 Salary Expenses - BD']], ['Lead Aquisition Expenses - BD', ['7402 Lead Aquisition Expenses - BD']], ['Software Costs - BD', ['7403 Software Costs - BD']], ['Tour and Traveling - BD', ['7404 Tour and Traveling - BD']], ['Salaries - F&B Corporate', ['7220.01 Salaries - F&B Corporate']], ['Tour and Travelling - F&B Corporate', ['7220.02 Tour and Travelling - F&B Corporate']], ['Salaries - Operations', ['7210.01 Salaries - Operations']], ['Tour and Travelling - Operations', ['7210.02 Tour and Travelling - Operations']], ['Less: Salaries allocated to properties', []], ['Salaries - Transformation', ['7411 Salaries - Transformation']], ['Tour and Travelling - Transformation', ['7412 Tour and Travelling - Transformation']], ['Salaries - Accounts', ['7511 Salaries - Accounts']], ['Software - Accounting', ['7512 Software - Accounting']], ['Business Controller - Salaries', ['7530.01 Business Controller - Salaries']], ['Tour and Travelling - Business Controller', ['7530.02 Tour and Travelling - Business Controller']], ['Intern-MIS', ['7530.03 Intern-MIS']], ['Salaries - Purchase', ['7540.01 Salaries - Purchase']], ['Tour and Travelling - Purchase', ['7540.02 Tour and Travelling - Purchase']], ['Salaries - Internal Audit', ['7550.01 Salaries - Internal Audit']], ['Tours and Travelling - Internal Audit', ['7550.02 Tours and Travelling - Internal Audit']], ['HR Salaries', ['7520.01 HR Salaries']], ['HR Software Charges', ['7520.02 HR Software Charges']], ['Other HR Costs', ['7520.07 Staff Welfare', '7520.10 Intern - HR', '7520.08 Misc. HR Costs', '7520.03 Recruitment Charges', '7520.04 Tour and Traveling - HR', '7520.05 Rewards and Recognition', '7520.09 PF Admin Charges', '7520.06 Consultant Costs']], ['Salaries - Admin', ['7560.01 Salaries - Admin']], ['Rent - Corporate', ['7560.02 Rent - Corporate']], ['Rent - Delhi Office', ['7560.03 Rent - Delhi Office']], ['Electricity Bill - Corporate', ['7560.04 Electricity Bill - Corporate']], ['Software Expense - Corporate', ['7560.05 Software Expense - Corporate']], ['Insurance - Corporate', ['7560.06 Insurance - Corporate']], ['Printing Stationery, Postage - Corporate', ['7560.07 Printing Stationery, Postage - Corporate']], ['Repair and Maintenance - Corporate', ['7560.08 Repair and Maintenance - Corporate']], ['Communication - Corporate', ['7560.09 Communication - Corporate']], ['Miscellaneous Expenses - Corporate Office', ['7560.10 Miscellaneous Expenses - Corporate Office']], ['Bank Charges - Corporate', ['7610 Bank Charges']], ['Interest Charges Bank - Corporate', ['7620 Interest Charges Bank']], ['Intrest on Auto Loan - Corporate', ['7630 Interest on Auto Loan']], ['Interest Charges Director Loans - Corporate', ['7640 Interest Charges Director Loans']], ['ROC Filling Fees - Corporate', ['7710 ROC Filling Fees']], ['Legal and Professional - Corporate', ['7720 Legal and Professional - Corporate']], ['Audit Fees', ['7730 Audit Fees']]];
const esc = s => s.replace(/&/g, '&amp;');
const vMap = view('bp-map', head('Setup', 'P&amp;L to Zoho Accounts', '', sel('Property', PROP) + btn('&#8635; Pull actuals from Zoho', 'Pull actuals from Zoho', 1))
  + `      <div class="bp-row"><span class="mt-note">Zoho account changes apply to:</span>${seg('Apply to', 'Delhi Cowork only', ['All properties (shared default)'], 'The shared default was not captured from live.')}</div>\n`
  + card('Corporate PL', `${MAP.length} lines`, tbl('bp-map', ['Line', 'Zoho accounts', ''], MAP.map(([l, a]) => `<tr><td>${esc(l)}</td><td class="wrap">${a.length ? a.map(x => `<span class="chip nodot">${esc(x)} ×</span>`).join(' ') : '<span class="miss">no source yet</span>'}</td><td>${btn('+ Add Zoho account...', 'Add Zoho account')} ${btn('&#8627; Pull from table...', 'Pull from table')}</td></tr>`)), btn('Save Corporate PL', 'Save Corporate PL', 1))
  + `      <p class="mt-note">Link each line to its Zoho account(s); each line's amount comes from Zoho as-is. On Utilities, Direct Exp and Indirect Exp the split is set on the two Allocation rows: enter a "% of total" on both, the Restaurant share feeding the Restaurant P&amp;L and the Accommodation share the Unit P&amp;L, for this location only. Elsewhere the optional "% to Rest." column splits that single line. Nothing saves as you type: each section has its own Save button, and saving an account or vendor change re-pulls this location's Zoho actuals. A "% of total" or a table link needs no pull: it is applied the next time the P&amp;L Sheet computes.</p>\n`);

// ---------- 10. Excel Import ----------
const vImp = view('bp-imp', head('Setup', 'Excel Import', 'Load an Actuals or Budget sheet from Excel')
  + `      <section class="card panel fn-filters">\n        <div class="hlp-ctl">${sel('Property *', PROP)}${sel('Financial year *', ['FY26-27'])}${sel('Import into *', ['Budget', 'Actuals'])}<label class="fld"><span>Excel file (.xlsx)</span><input type="file" accept=".xlsx"></label></div>\n        <div class="hlp-ctl">${btn('Import', 'Import', 1)}</div>\n      </section>\n`
  + `      <p class="mt-note fn-read"><b>Tip:</b> the parser looks for an "Actuals" header followed by a row containing "Particulars" or "Particular", then a "Budget" header further down with the same shape. Month columns are auto-detected from cells that contain dates.</p>\n`);

// ---------- insert views after the last Finance view ----------
const all = [vOverview, vRev, vPnl, vAct, vVar, vCsa, vAna, vSet, vMap, vImp].join('');
must(!/—/.test(all), 'em dash in new pages');
{ const s = h.indexOf('id="view-fn-setup"'); must(s > 0, 'fn-setup'); const e = h.indexOf('\n    </main>', s) + '\n    </main>\n'.length; h = h.slice(0, e) + all + h.slice(e); }

// ---------- sidebar ----------
const NAV = `      <a href="#bp-overview" class="parent" data-view="bp" aria-expanded="false"><svg class="i"><use href="#chart"/></svg>Budget and P&amp;L<svg class="i caret"><use href="#chev"/></svg></a>
      <div class="subnav" id="bp-sub" aria-label="Budget and P&amp;L sections" hidden>
        <a href="#bp-overview" data-fv="bp-overview">Overview</a>
        <a href="#bp-rev" data-bpbud="1" class="has-dd">Budgets<svg class="i dd"><use href="#chevd"/></svg></a>
        <div class="sub2" id="bpbud-sub" hidden>
          <a href="#bp-rev" data-fv="bp-rev">Revenue Budget</a>
        </div>
        <a href="#bp-pnl" data-bppl="1" class="has-dd">P&amp;L<svg class="i dd"><use href="#chevd"/></svg></a>
        <div class="sub2" id="bppl-sub" hidden>
          <a href="#bp-pnl" data-fv="bp-pnl">P&amp;L Sheet</a>
          <a href="#bp-act" data-fv="bp-act">Actuals</a>
          <a href="#bp-var" data-fv="bp-var">Variance</a>
          <a href="#bp-csa" data-fv="bp-csa">Corporate Salary Allocation</a>
          <a href="#bp-ana" data-fv="bp-ana">P&amp;L Analysis</a>
        </div>
        <a href="#bp-set" data-bpset="1" class="has-dd">Setup<svg class="i dd"><use href="#chevd"/></svg></a>
        <div class="sub2" id="bpset-sub" hidden>
          <a href="#bp-set" data-fv="bp-set">Setup</a>
          <a href="#bp-map" data-fv="bp-map">Zoho Mapping</a>
          <a href="#bp-imp" data-fv="bp-imp">Excel Import</a>
        </div>
      </div>
`;
rep1('        <a href="#fn-setup" data-fv="fn-setup">Setup</a>\n      </div>\n', '        <a href="#fn-setup" data-fv="fn-setup">Setup</a>\n      </div>\n' + NAV, 'finance subnav end');

// ---------- routing ----------
const IDS = ['bp-overview', 'bp-rev', 'bp-pnl', 'bp-act', 'bp-var', 'bp-csa', 'bp-ana', 'bp-set', 'bp-map', 'bp-imp'];
rep1('const SECTIONS = [', `const BPVIEWS = {${IDS.map(i => `'${i}':'view-${i}'`).join(', ')}};\nconst SECTIONS = [`, 'sections');
rep1("['fin','fn-sub',FNVIEWS]]", "['fin','fn-sub',FNVIEWS], ['bp','bp-sub',BPVIEWS]]", 'sections fin');
rep1('OPVIEWS, FNVIEWS), inSec', 'OPVIEWS, FNVIEWS, BPVIEWS), inSec', 'route all');
rep1("const SUBS = [", `const SUBS = [['bpbud-sub','[data-bpbud]',h => h==='bp-rev'], ['bppl-sub','[data-bppl]',h => ["bp-pnl","bp-act","bp-var","bp-csa","bp-ana"].includes(h)], ['bpset-sub','[data-bpset]',h => ["bp-set","bp-map","bp-imp"].includes(h)], `, 'subs');
const TT = { 'bp-overview': 'Budget and P&L', 'bp-rev': 'Budget and P&L Revenue Budget', 'bp-pnl': 'Budget and P&L P&L Sheet', 'bp-act': 'Budget and P&L Actuals', 'bp-var': 'Budget and P&L Variance', 'bp-csa': 'Budget and P&L Corporate Salary Allocation', 'bp-ana': 'Budget and P&L P&L Analysis', 'bp-set': 'Budget and P&L Setup', 'bp-map': 'Budget and P&L Zoho Mapping', 'bp-imp': 'Budget and P&L Excel Import' };
rep1(`'fn-setup':"MMS Finance Setup",`, `'fn-setup':"MMS Finance Setup", ${Object.entries(TT).map(([k, v]) => `'${k}':"MMS ${v}"`).join(', ')},`, 'titles');

// ---------- CSS ----------
const css = `/* fix104: Budget and P&L section (page-scoped .bpv, reuses the Finance .fnv styles) */
.bpv .bp-cards{grid-template-columns:repeat(3,minmax(0,1fr))}
.bpv .bp-kbar{display:flex;align-items:center;gap:12px}
.bpv .bp-kbar .hlp-kpis{flex:1}
.bpv .bp-row{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}
.bpv .bp-tools{justify-content:flex-start}
.bpv .bp-find{height:var(--control-h);width:260px}
.bpv .bp-in{height:28px;width:64px;text-align:right}
.bpv table.bp-12{font-size:var(--fs-11)}
.bpv table.bp-12 th,.bpv table.bp-12 td{padding-left:4px;padding-right:4px}
.bpv tr.bp-sum td{font-weight:var(--fw-semibold);color:var(--ink)}
.bpv tr.bp-grp td{padding-top:10px;font-size:var(--fs-11);font-weight:var(--fw-semibold);letter-spacing:.06em;color:var(--muted)}
.bpv td.bp-ind{padding-left:16px}
.bpv td.good{color:var(--good-fg)}
.bpv .bp-sec>summary{display:flex;align-items:center;gap:10px;cursor:pointer;list-style:none}
.bpv .bp-sec>summary::-webkit-details-marker{display:none}
.bpv .bp-sec>summary::before{content:'\\25B8';color:var(--muted)}
.bpv .bp-sec[open]>summary::before{content:'\\25BE'}
.bpv .bp-chips{display:flex;flex-wrap:wrap;gap:6px;align-items:center}
.bpv table.bp-map .chip{margin:2px 0}
.bpv .bp-notes{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
.bpv .bp-note{display:flex;gap:10px;padding:10px 12px;border:1px solid var(--border);border-radius:var(--r-10)}
.bpv .bp-note>b{flex:none;font-size:var(--fs-12)}
.bpv .bp-note p{margin:4px 0 0}
.bpv b.bad{color:var(--act-fg)}
.bpv .bp-emp td .fn-s{font-weight:var(--fw-medium)}
`;
const k = h.indexOf('</style>'); h = h.slice(0, k) + css + h.slice(k);
fs.writeFileSync(F, h);
console.log('fix104 done:', IDS.length, 'pages');
