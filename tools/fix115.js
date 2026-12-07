// fix115: Business Control Team section, copied from live MS (look-only capture 7 Dec 2026).
// Sidebar groups as on live: Overview; Cashbook (Budget, Issues, Summary); NC & Discount; Laundry (Daily
// tracker, Monthly Summary, Monthly Calendar, Consumption / RN, Analytics, Custom Period Report).
// People's names are placeholders or left out; questions and comments that named people use "Person A" etc.
// Long detail and comment cells are cut short with "..." as they were read from live.
const fs = require('fs');
const F = 'mms-home.html';
let h = fs.readFileSync(F, 'utf8');
if (h.includes('id="view-bc-overview"')) { console.log('fix115 already applied'); process.exit(1); }
const must = (c, m) => { if (!c) { console.error('fix115: ' + m); process.exit(2); } };
const rep1 = (a, b, l) => { must(h.split(a).length === 2, 'expected once: ' + l); h = h.replace(a, b); };

// ---------- helpers ----------
const inr = n => { const neg = n < 0; let s = String(Math.abs(Math.round(n))); if (s.length > 3) { const last = s.slice(-3); let rest = s.slice(0, -3); rest = rest.replace(/\B(?=(\d{2})+(?!\d))/g, ','); s = rest + ',' + last; } return (neg ? '-' : '') + s; };
const R = n => n == null ? '-' : (n < 0 ? '-₹' + inr(-n) : '₹' + inr(n));
const esc = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const S = ' <span>/</span> ';
const head = (crumb, title, note, ctl) => `      <section class="f-head">\n        <div><div class="crumb">Business Control Team${crumb ? S + crumb : ''}</div><h1>${title}</h1>${note ? `<p class="mt-note">${note}</p>` : ''}</div>${ctl ? `\n        <div class="hlp-ctl">${ctl}</div>` : ''}\n      </section>\n`;
const view = (id, inner) => `    <main class="content view mtv fnv bpv bcv" id="view-${id}" hidden>\n${inner}    </main>\n`;
const th = t => typeof t === 'string' ? `<th>${t}</th>` : `<th class="${t[1] || 'r'}">${t[0]}</th>`;
const tbl = (cls, ths, rows, foot) => `        <div class="tbl-wrap"><table class="compact fn-t fn-dense${cls ? ' ' + cls : ''}"><thead><tr>${ths.map(th).join('')}</tr></thead>\n          <tbody>${rows.join('\n          ')}</tbody>${foot ? `<tfoot><tr>${foot}</tr></tfoot>` : ''}</table></div>\n`;
const card = (title, note, inner, ctl, cls) => `      <section class="card panel${cls ? ' ' + cls : ''}">\n        <div class="mod-h"><div><h3>${title}</h3>${note ? `<p class="mt-note">${note}</p>` : ''}</div>${ctl ? `<div class="hlp-ctl">${ctl}</div>` : ''}</div>\n${inner}      </section>\n`;
const kpis = (cls, a) => `      <div class="hlp-kpis card${cls ? ' ' + cls : ''}">${a.map(([k, v, e, c]) => `<div><small>${k}</small><b class="num${c ? ' ' + c : ''}">${v}</b>${e ? `<em>${e}</em>` : ''}</div>`).join('')}</div>\n`;
const sel = (label, opts, hide) => `<label class="fld${hide ? ' bc-nolbl' : ''}"><span>${label}</span><select aria-label="${label}">${opts.map(o => `<option>${o}</option>`).join('')}</select></label>`;
const rvm = (t, x, cls) => `<button class="${cls || 'btn-ghost sm'}" type="button" data-rvm-x="${x || t}">${t}</button>`;
const say = (t, why, cls) => `<button class="${cls || 'btn-ghost sm'}" type="button" data-say="${esc(why)}">${t}</button>`;
const sw = (label, tabs, on = 0) => `      <div class="pp-seg opx-seg fn-seg bc-seg" role="group" aria-label="${label}" data-fn-sw>${tabs.map(([k, t], i) => `<button type="button" data-fn-k="${k}"${i === on ? ' class="on"' : ''} aria-pressed="${i === on}">${t}</button>`).join('')}</div>\n`;
const pane = (k, on, inner) => `      <div class="fn-pane" data-fn-p="${k}"${on ? '' : ' hidden'}>\n${inner}      </div>\n`;
const segSay = (label, on, rest, why) => `<div class="pp-seg opx-seg fn-seg bc-seg" role="group" aria-label="${label}"><button type="button" class="on" aria-pressed="true">${on}</button>${rest.map(t => `<button type="button" aria-pressed="false" data-say="${esc(why)}">${t}</button>`).join('')}</div>`;
const mon = (label, v) => `<label class="fld"><span>${label}</span><input type="month" value="${v}" aria-label="${label}"></label>`;
const CAP = 'Only December 2026 was captured from live.';
const tip = (t, lines) => ` data-tip="${esc([t, ...lines].join('|'))}" tabindex="0"`;
const MON12 = ['Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sept', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar'];
const MLJC = 'Moustache Luxuria Jim Corbett', TAP = 'Moustache Hostel Tapovan, Rishikesh';

// ======================================================================
// 1. Overview
// ======================================================================
const ovc = (lbl, t, p, link, extra) => `<section class="card panel bc-ovc"><small class="bc-lbl">${lbl}</small><h3>${t}</h3>${p ? `<p class="mt-note">${p}</p>` : ''}${extra || ''}${link ? `<a class="link" href="${link[0]}">${link[1]} &#8594;</a>` : ''}</section>`;
const chipL = (href, t) => `<a class="bc-chipl" href="${href}">${t}</a>`;
const vOverview = view('bc-overview', head('', 'Business Control Team', '')
  + `      <div class="bc-ov">${[
    ovc('1 · Cashbook', 'Budget', 'Monthly budget per property and category, and Analytics: budget against actual spend.', ['#bc-budget', 'Open Budget']),
    ovc('2 · Cashbook', 'Issues', 'Questions sent to properties: open, answer available and closed.', ['#bc-issues', 'Open Issues']),
    ovc('3 · Operations', 'Laundry', '', null, `<small class="bc-sub">Daily</small><div class="bc-chips">${chipL('#bc-ldaily', 'Daily tracker')}</div><small class="bc-sub">Reports</small><div class="bc-chips">${chipL('#bc-lsum', 'Monthly Summary')}${chipL('#bc-lcal', 'Monthly Calendar')}${chipL('#bc-lcons', 'Consumption / RN')}${chipL('#bc-lana', 'Analytics')}${chipL('#bc-lrep', 'Custom Period Report')}</div>`),
    ovc('4 · NC &amp; Discount', 'NC &amp; Discount', 'No-charge bills and discounts per property: caps, the 15% rule, red flags, queries and bills.', ['#bc-nc', 'Open NC &amp; Discount']),
    ovc('5 · Cashbook', 'Summary', 'Budget against spend by category for the chosen properties, by month, quarter or several months, with the transactions behind each figure.', ['#bc-summary', 'Open Summary']),
  ].join('')}</div>\n`);

// ======================================================================
// 2. Cashbook Budget (Budget / Analytics)
// ======================================================================
const CATS = ['Consumables', 'Conveyance', 'Fuel', 'Guest Welfare', 'Housekeeping', 'Incidental Expenses', 'Internet &amp; Mobile', 'Miscellaneous', 'Repair Maintenance', 'Staff Welfare', 'Stationery'];
const BUD = [
  ['Delhi Cowork'], ['Goa Luxuria', 0, 2200, 0, 1500, 0, 1000, 0, 3950, 0, 350, 1000], ['Gokarna Luxuria'], ['Head Office'],
  ['Jaipur Hostel', 0, 2000, 2000, 2000, 0, 0, 0, 650, 2000, 350, 1000], ['Jawai Luxuria'], ['Kings Abode Ranakpur'], ['Koksar Luxuria'],
  ['Mcleodganj Select', 0, 10000, 12000, 5000, 0, 0, 0, 1650, 10000, 350, 1000], [TAP], [MLJC],
  ['Mussoorie Select', 0, 2000, 0, 2000, 0, 0, 0, 2000, 5000, 1500, 500], ['Nainital Select', 0, 5000, 8000, 1000, 2000, 0, 1500, 1150, 5000, 350, 1000],
  ['Ranthambore', 0, 1000, 10000, 2000, 200, 0, 0, 200, 5500, 350, 500], ['Rishikesh Luxuria'], ['Rishikesh Riverside', 10000, 5000, 2000, 7000, 0, 1000, 0, 0, 10000, 0, 2000],
  ['Rishikesh Select', 0, 2150, 0, 1000, 0, 0, 0, 2000, 5000, 350, 1500], ['Rishikesh Select Mohanchatti'], ['Sales B2C'], ['Sisodia Bagh'],
  ['Udaipur Luxuria', 0, 1000, 0, 1650, 0, 0, 0, 500, 5000, 350, 1500], ['Udaipur Select Haridasji', 1000, 1000, 0, 0, 0, 0, 0, 2650, 2500, 350, 2500],
  ['Udaipur Verandah', 1650, 2500, 0, 0, 0, 0, 0, 1000, 5000, 350, 1500],
];
const colT = CATS.map((_, j) => BUD.reduce((s, r) => s + (r[j + 1] || 0), 0));
must(colT.join() === [12650, 33850, 34000, 23150, 2200, 2000, 1500, 15750, 55000, 4650, 14000].join(), 'budget columns ' + colT.join());
must(colT.reduce((a, b) => a + b, 0) === 198750, 'budget total');
const bcell = v => `<td class="r num${v ? '' : ' miss'}">${v ? R(v) : '-'}</td>`;
const budRows = BUD.map(r => { const v = CATS.map((_, j) => r[j + 1] || 0); return `<tr><td>${r[0]}</td>${v.map(bcell).join('')}<td class="r num bc-tot">${R(v.reduce((a, b) => a + b, 0))}</td></tr>`; });
const budPane = `        <div class="bc-row"><p class="mt-note">Budget for <b>December 2026</b>. Click Edit to change amounts. Every category on the Cashbook transactions is here by default.</p><div class="hlp-ctl">${rvm('Add category')}${rvm('Carry forward')}${rvm('Delete category')}${rvm('Edit', 'Edit', 'btn-solid')}</div></div>\n`
  + tbl('bc-bud', ['Property', ...CATS.map(c => [c])], budRows.map(r => r.replace('</tr>', '</tr>')), `<td>Total</td>${colT.map(v => `<td class="r num">${R(v)}</td>`).join('')}<td class="r num">₹1,98,750</td>`).replace('<th class="r">Stationery</th>', '<th class="r">Stationery</th><th class="r">Total</th>');

// analytics
const BYCAT = [['Consumables', 12650, 24482], ['Conveyance', 33850, 20743], ['Stationery', 14000, 15099], ['Repair Maintenance', 55000, 13421], ['Guest Welfare', 23150, 3761], ['Miscellaneous', 15750, 2950], ['Incidental Expenses', 2000, 2900], ['Housekeeping', 2200, 1580], ['Internet &amp; Mobile', 1500, 850], ['Fuel', 34000, 600], ['Staff Welfare', 4650, 376]];
const BYPROP = [['Mcleodganj Select', 40000, 20350], [MLJC, null, 20051], ['Kings Abode Ranakpur', null, 12400], ['Rishikesh Riverside', 37000, 5000], ['Goa Luxuria', 10000, 5000], ['Udaipur Verandah', 12000, 4130], ['Nainital Select', 25000, 3924], ['Head Office', null, 3747], ['Ranthambore', 19750, 3400], ['Rishikesh Select Mohanchatti', null, 3070], ['Rishikesh Select', 12000, 2410], ['Mussoorie Select', 13000, 1400], [TAP, null, 515], ['Gokarna Luxuria', null, 489], ['Udaipur Select Haridasji', 10000, 300], ['Udaipur Luxuria', 10000, 300], ['Sisodia Bagh', null, 220], ['Jaipur Hostel', 10000, 56]];
const pct = (a, b) => Math.round(a / b * 100) + '%';
const left = (b, a) => b - a < 0 ? `<td class="r num bad">&#215; -₹${inr(a - b)}</td>` : `<td class="r num">${R(b - a)}</td>`;
const viewBtn = t => say('View', `The transactions behind ${t} were not opened on live.`);
const insight = [['good', 'Good', 'Spent ₹86,761 of ₹1,98,750, ₹1,11,989 left (44% used).'], ['watch', 'Watch', "At today's pace the month ends near ₹3,84,229, about ₹1,85,479 over budget."], ['act', 'Over', 'Over budget by category: Consumables (+₹11,832), Stationery (+₹1,099), Incidental Expenses (+₹900).'], ['watch', 'Watch', '₹53,060 was spent where no budget exists (26 property and category pairs); the largest is Consumables.'], ['na', 'Note', '51 budgeted lines have no spending yet.'], ['good', 'Good', 'Spending is 83% lower than 2026-11 (₹5,25,446).']];
const BVA = { b: [null, null, null, null, null, 196750, 198750, 198750, 198750, null, null, null], a: [null, null, null, 400, 233113, 603887, 605749, 525446, 86761, null, null, null] };
function bars() {
  const W = 900, H = 280, L = 70, Rr = 880, T = 14, B = 240, hi = 800000, n = 12, gw = (Rr - L) / n, bw = 16;
  const Y = v => T + (hi - v) / hi * (B - T);
  let g = '';
  for (let t = 0; t <= hi; t += 200000) g += `<line class="grid${t ? '' : ' zero'}" x1="${L}" x2="${Rr}" y1="${Y(t).toFixed(1)}" y2="${Y(t).toFixed(1)}"/><text class="ax" x="${L - 8}" y="${(Y(t) + 4).toFixed(1)}" text-anchor="end">₹${(t / 1e5).toFixed(1)}L</text>`;
  MON12.forEach((m, i) => {
    const cx = L + gw * i + gw / 2; g += `<text class="ax" x="${cx.toFixed(1)}" y="${B + 22}" text-anchor="middle">${m}</text>`;
    [['s1', 'Budget', BVA.b[i], -bw - 1], ['s2', 'Actual', BVA.a[i], 1]].forEach(([c, lab, v, dx]) => { if (v == null) return; g += `<rect class="bp-bar ${c}" x="${(cx + dx).toFixed(1)}" y="${Y(v).toFixed(1)}" width="${bw}" height="${(B - Y(v)).toFixed(1)}" rx="2"${tip(m + ' 2026-27', ['Budget: ' + R(BVA.b[i]), 'Actual: ' + R(BVA.a[i])])}/>`; });
  });
  return `        <div class="bp-chw"><svg class="bp-ch" viewBox="0 0 ${W} ${H}" role="img" aria-label="Budget vs actual by month, 2026-27">${g}</svg></div>\n        <div class="bp-lg"><span><i class="s1"></i>Budget</span><span><i class="s2"></i>Actual</span></div>\n`;
}
const bvaRow = (lab, arr, bad) => `<tr><td>${lab}</td>${arr.map(v => `<td class="r num${v == null ? ' miss' : bad && v < 0 ? ' bad' : ''}">${v == null ? '-' : R(v)}</td>`).join('')}</tr>`;
const VAR = BVA.b.map((b, i) => BVA.a[i] == null && b == null ? null : (b || 0) - (BVA.a[i] || 0));
const anaPane = `      <section class="card panel bc-flt"><div class="bc-row bc-left">${sel('Property', ['All properties', ...BUD.map(r => r[0])])}${sel('Category', ['All categories', ...CATS])}<span class="mt-note">Month: <b>December 2026</b> · change it above</span></div></section>\n`
  + kpis('mt-k4', [['Budget', '₹1,98,750'], ['Actual spend', '₹86,761'], ['Left', '₹1,11,989'], ['Used', '44%']])
  + card('Uncategorised (recharge amount)', '', `        <div class="bc-two"><div class="bc-tile"><small>Uncategorised (recharge amount)</small><b class="num">₹1,80,387</b></div><div class="bc-tile watch"><small>Of which spent with no category</small><b class="num">₹290</b></div></div>\n`)
  + card('Insights', '', `        <ul class="bc-ins">${insight.map(([c, t, x]) => `<li><span class="chip ${c} nodot">${t}</span><span>${x}</span></li>`).join('')}</ul>\n`)
  + card('Over budget · December 2026', '', tbl('', ['Property', 'Category', ['Budget'], ['Actual'], ['Over by'], ['Question', 'r']], [['Mcleodganj Select', 'Stationery', 1000, 7150, '715%'], ['Ranthambore', 'Miscellaneous', 200, 2400, '1200%']].map(([p, c, b, a, x]) => `<tr><td>${p}</td><td>${c}</td><td class="r num">${R(b)}</td><td class="r num">${R(a)}</td><td class="r num bad">&#215; ${R(a - b)} <span class="mt-note">(${x})</span></td><td class="r">${rvm('Raise request')}</td></tr>`)))
  + card('By category', '', tbl('', ['Category', ['Budget'], ['Actual'], ['Variance'], ['Used'], ['Transactions', 'r']], BYCAT.map(([c, b, a]) => `<tr><td>${c}</td><td class="r num">${R(b)}</td><td class="r num">${R(a)}</td>${left(b, a)}<td class="r num${a > b ? ' bad' : ''}">${pct(a, b)}</td><td class="r">${viewBtn(c)}</td></tr>`)))
  + card('By property', '', tbl('', ['Property', ['Budget'], ['Actual'], ['Variance'], ['Used']], BYPROP.map(([p, b, a]) => `<tr><td>${p}</td><td class="r num${b == null ? ' miss' : ''}">${b == null ? 'No budget' : R(b)}</td><td class="r num">${R(a)}</td>${b == null ? '<td class="r num miss">-</td><td class="r num miss">-</td>' : left(b, a) + `<td class="r num">${pct(a, b)}</td>`}</tr>`)))
  + card('Budget vs actual by month · 2026-27', '', bars() + tbl('bc-12', ['', ...MON12.map(m => [m])], [bvaRow('Budget', BVA.b), bvaRow('Actual', BVA.a), bvaRow('Variance', VAR, 1)]));
const vBudget = view('bc-budget', head('Cashbook', 'Cashbook · Petty Expenses', '', mon('Month', '2026-12'))
  + sw('Budget views', [['bud', 'Budget'], ['ana', 'Analytics']]) + pane('bud', 1, card('Budget', '', budPane)) + pane('ana', 0, anaPane));

// ======================================================================
// 3. Cashbook Issues
// ======================================================================
const tx = n => n + (n === 1 ? ' transaction' : ' transactions');
const issCard = (st, [p, n, amt, when, q, by, ans]) => {
  const chip = st === 'ans' ? '<span class="chip watch">Answer available</span>' : st === 'open' ? '<span class="chip act">Open</span>' : '<span class="chip good">Closed</span>';
  return `<article class="bc-iss"><div class="bc-ih"><div><b>${p} · ${tx(n)} · ${R(amt)}</b><small>${by ? 'Raised by ' + by + ' · ' : 'Raised '}${when}</small></div>${chip}</div><p>${q}</p>`
    + say('Show transactions', 'The transactions behind this question were not opened on live.', 'link bc-showtx')
    + (ans || []).map(([t, m]) => `<div class="bc-ans"><small>Answer</small><p>${t}</p>${m ? `<small>${m}</small>` : ''}</div>`).join('') + '</article>';
};
const ANS = [
  [MLJC, 1, 19319, '04 Dec 2026, 11:56 am', 'Hello Sir, is this approved by Marketing Team?', 'Reviewer A', [['Yes these were the procurements done for the photoshoot prop items', 'Person A · 05 Dec 2026, 10:26 am'], ['Yes it is approved by marketing team.', 'Person B · 07 Dec 2026, 10:53 am']]],
  ['Mcleodganj Select', 1, 1800, '03 Dec 2026, 02:47 pm', 'Hi sir, why we are still paying for guest tranportation?', 'Reviewer B', [['We are paying these transportation charges for guests who are unable to reach from Bhagsu Market in their own vehicles. Some vehicles get their clutch plates damaged, sometimes only an Alto can reach the property, and many times automatic vehicles get stuck. For them, we also have to arrange a local driver. Hence, we are paying these charges.'], ['Yes, approval is there on this guests taxi and driver assistance. Meanwhile we are in a lookout for a driver...']]],
  ['Mcleodganj Select', 1, 100, '24 Nov 2026, 11:32 am', 'Kindly upload the clear and visible attachment of the voucher!', '', [['Attached']]],
  ['Mcleodganj Select', 2, 980, '11 Nov 2026, 02:39 pm', 'Could you please confirm whether this is the correct category for this purchase?', 'Reviewer B', [['The selected category for this payment is not correct. Please mark this under Guest welfare. Going forward...']]],
  ['Mcleodganj Select', 1, 3500, '11 Nov 2026, 02:35 pm', 'Sir, could you please clarify where the proper bill is and explain the purpose behind this?', 'Reviewer B', [['The above bill is paid towards transportation charges for transporting the property items to Kangra and...']]],
  ['Mcleodganj Select', 1, 1600, '11 Nov 2026, 12:18 pm', 'Sir, could you please clarify where the proper bill is and explain the purpose behind this?', 'Reviewer B', [['This purchase was made while we were constructing the road. As we were required to supply water to the...']]],
  ['Jaipur Hostel', 1, 1600, '04 Nov 2026, 07:02 pm', 'Sir can you please share the approval', 'Reviewer B', [['This has been discussed and approved by Person C as advised by RSBCL officials']]],
];
// open: [property, n, amount, raised, question, reminded, days]
const OPEN = [
  [MLJC, 1, 1000, '07 Dec', 'Is this attachment understable and why you have not made a voucher for...', '', 'Today'],
  ['Mcleodganj Select', 1, 1400, '07 Dec', 'Why there is no attachment?', '', 'Today'],
  ['Rishikesh Select Mohanchatti', 1, 6000, '04 Dec', 'Hi Sir, can you please attach the approval and bill for this transaction', '', '3 days'],
  ['Goa Luxuria', 1, 450, '04 Dec', 'Hi sir, This cake is purchased for which room?', '07 Dec', '3 days'],
  [MLJC, 1, 11000, '04 Dec', 'Hello sir, Please Attach Signed Voucher', '', '3 days'],
  ['Jaipur Hostel', 1, 168, '04 Dec', 'Hello Sir, Please Attach the signed Voucher', '', '3 days'],
  ['Jaipur Hostel', 1, 900, '04 Dec', 'Hello Sir, Please Attach the signed voucher and bill too', '', '3 days'],
  ['Jaipur Hostel', 1, 500, '04 Dec', 'Hello Sir, Please attach signed Voucher', '', '3 days'],
  ['Jaipur Hostel', 1, 2000, '04 Dec', 'Hello Sir, please attach signed voucher', '', '3 days'],
  ['Rishikesh Select', 1, 1042, '01 Dec', 'Why there is no attachment?', '', '6 days'],
  ['Rishikesh Select Mohanchatti', 1, 356, '01 Dec', 'Why there is no attachment?', '', '6 days'],
  ['Jaipur Hostel', 1, 1000, '01 Dec', 'Why there is no attachment?', '', '6 days'],
  ['Ranthambore', 1, 1000, '01 Dec', 'Why there is no attachment?', '', '6 days'],
  ['Goa Luxuria', 1, 795, '01 Dec', 'Please upload the clear picture of the invoice!', '07 Dec', '6 days'],
  ['Goa Luxuria', 1, 1050, '27 Nov', 'Sir can you please tell us is this in the notice...', '07 Dec', '10 days'],
  ['Kings Abode Ranakpur', 5, 63960, '24 Nov', 'Hi Sir, please share the bill of this purchase', '', '13 days'],
  ['Sisodia Bagh', 1, 141, '20 Nov', 'What you have ordered?', '30 Nov', '17 days'],
  ['Rishikesh Select', 1, 300, '20 Nov', 'Why there is attachment of 3200 rupees instead of...', '', '17 days'],
  ['Sisodia Bagh', 1, 3000, '20 Nov', 'Sir, could you please clarify the purpose of this...', '30 Nov', '17 days'],
  ['Udaipur Select Haridasji', 1, 2124, '20 Nov', 'Has this transaction been approved by Person D?', '', '17 days'],
  ['Udaipur Select Haridasji', 1, 1300, '20 Nov', 'Has this transaction been approved by Person D?', '', '17 days'],
  ['Udaipur Select Haridasji', 1, 3480, '20 Nov', 'Has this been approved by Person D?', '', '17 days'],
  ['Udaipur Verandah', 2, 5500, '20 Nov', 'Has this transaction been approved by Person D?', '27 Nov', '17 days'],
  ['Rishikesh Riverside', 1, 480, '11 Nov', 'Could you please confirm whether this is the correct category for the corresponding bill?', '', '26 days'],
  ['Rishikesh Riverside', 1, 4615, '11 Nov', 'Could you please share the corresponding bill for our reference?', '', '26 days'],
  ['Rishikesh Riverside', 1, 2183, '11 Nov', 'Could you please confirm whether the selected category is appropriate for raising this issue? Additionally, kindly clar...', '', '26 days'],
];
must(OPEN.length === 26, 'open issues');
const OT = ['09:32 am', '09:26 am', '03:13 pm', '02:51 pm', '11:58 am', '11:09 am', '11:05 am', '10:57 am', '10:57 am', '10:33 am', '10:30 am', '09:54 am', '09:50 am', '09:46 am', '02:46 pm', '12:35 pm', '05:04 pm', '04:50 pm', '11:37 am', '11:33 am', '11:30 am', '11:29 am', '11:18 am', '05:03 pm', '05:00 pm', '03:37 pm'];
const CLOSED = [[TAP, 1, 1980, '04 Dec 2026, 11:48 am', 'Hello Sir, Please attach signed Voucher'], ['Mcleodganj Select', 1, 3300, '03 Dec 2026, 02:45 pm', 'Hi sir, why we are still paying for guest tranportation?'], ['Head Office', 1, 147, '01 Dec 2026, 10:31 am', 'Why there is no attachment?'], ['Head Office', 1, 700, '28 Nov 2026, 11:07 am', 'Kindly upload the attachment!'], ['Nainital Select', 1, 3200, '25 Nov 2026, 11:28 am', 'Has this been approved by Person D?'], ['Head Office', 1, 100, '24 Nov 2026, 04:46 pm', 'Why there is no attachment?'], ['Head Office', 1, 3000, '24 Nov 2026, 03:56 pm', 'What is this attachment?'], ['Jaipur Hostel', 1, 20000, '04 Nov 2026, 06:58 pm', 'Sir can you please share the approval Mail'], ['Jaipur Hostel', 1, 2000, '24 Oct 2026, 04:52 pm', 'Could you please clarify why this payment is being made th...']];
const vIssues = view('bc-issues', head('Cashbook', 'Cashbook · Issues')
  + sw('Issue status', [['open', 'Open (26)'], ['ans', 'Answer available (7)'], ['closed', 'Closed (9)'], ['mine', 'My questions (0)']], 1)
  + pane('open', 0, `      <div class="bc-list">${OPEN.map((o, i) => issCard('open', [o[0], o[1], o[2], o[3] + ' 2026, ' + OT[i], o[4]])).join('')}</div>\n`)
  + pane('ans', 1, `      <div class="bc-list">${ANS.map(a => issCard('ans', a)).join('')}</div>\n`)
  + pane('closed', 0, `      <div class="bc-list">${CLOSED.map(c => issCard('closed', c)).join('')}</div>\n`)
  + pane('mine', 0, '      <div class="mt-empty pp-big"><b>No questions raised by you</b>Questions you send to a property show here.</div>\n'));

// ======================================================================
// 4. Cashbook Summary
// ======================================================================
const SUMQ = [...OPEN].reverse();
const vSummary = view('bc-summary', head('Cashbook', 'Cashbook Summary', '', '')
  + `      <div class="bc-row bc-left">${segSay('Period', 'Monthly', ['Quarterly', 'Multiple months'], 'Only the Monthly view was captured from live.')}${mon('Month', '2026-12').replace('class="fld"', 'class="fld bc-nolbl"')}${['This month', 'Last month', 'This quarter', 'This FY'].map(t => t === 'This month' ? say(t, 'Already showing this month.') : say(t, CAP)).join('')}<span class="mt-note">Dec 2026</span></div>\n`
  + kpis('bc-k7', [['Budget', '₹1,98,750', 'Dec 2026 · All properties'], ['Actual spend', '₹86,761', 'Cashbook spends in a category'], ['Left', '₹1,11,989', 'Budget minus actual', 'good'], ['Used', '44%', 'Actual ÷ budget'], ['Over-budget lines', '2', '2 categories · property × month', 'bad'], ['Spent with no budget', '₹53,060', 'No budget line behind it', 'bad'], ['Not categorised', '₹1,80,387', 'Recharges and uncategorised spends']])
  + card('Category summary · 11', '', tbl('', ['Category', ['Budget'], ['Actual'], ['Left / over'], ['Used'], 'Status', ['Details', 'r']], BYCAT.map(([c, b, a]) => `<tr${a > b ? ' class="bc-red"' : ''}><td>${c}</td><td class="r num">${R(b)}</td><td class="r num">${R(a)}</td>${left(b, a)}<td class="r num">${pct(a, b)}</td><td>${a > b ? '<span class="chip act nodot">&#215; Over budget</span>' : '<span class="chip good nodot">&#10003; Within budget</span>'}${c === 'Miscellaneous' ? ' <span class="bc-over">&#215; 1 line over</span>' : ''}</td><td class="r">${viewBtn(c)}</td></tr>`), '<td>Total</td><td class="r num">₹1,98,750</td><td class="r num">₹86,761</td><td class="r num">₹1,11,989</td><td class="r num">44%</td><td></td><td></td>'))
  + card('Employee A payments', 'Not in the list: 1 payment (₹5,773) with no category, mostly wallet transfers. They are not an expense, so they are left out here and in Actual.', tbl('', ['Category', ['Payments'], ['Amount'], ['Details', 'r']], [['Conveyance', 1, 500], ['Repair Maintenance', 2, 256]].map(([c, n, a]) => `<tr><td>${c}</td><td class="r num">${n}</td><td class="r num">${R(a)}</td><td class="r">${viewBtn(c)}</td></tr>`), '<td>Total</td><td class="r num">3</td><td class="r num">₹756</td><td></td>'))
  + card('By property · 18', '', tbl('', ['Property', ['Budget'], ['Actual'], ['Left / over'], ['Used'], ['Details', 'r']], BYPROP.map(([p, b, a]) => `<tr><td>${p}</td><td class="r num${b == null ? ' bad' : ''}">${b == null ? 'Missing' : R(b)}</td><td class="r num">${R(a)}</td>${b == null ? '<td class="r num miss">-</td><td class="r num miss">-</td>' : left(b, a) + `<td class="r num">${pct(a, b)}</td>`}<td class="r">${viewBtn(p)}</td></tr>`)))
  + card('Queries not answered · 26', '', tbl('bc-q', ['Raised', 'Property', 'About', 'Question', ['Waiting'], ['Notify', 'r']], SUMQ.map(([p, n, , d, q, rem, w]) => `<tr><td class="num">${d} 2026</td><td>${p}</td><td>${tx(n)}</td><td class="bc-qt">${q}</td><td class="r num">${w}</td><td class="r"><div class="bc-notify">${rvm('Notify')}<small>${rem ? 'Reminded ' + rem + ' 2026' : 'Not reminded yet'}</small></div></td></tr>`))));

// ======================================================================
// 5. NC & Discount
// ======================================================================
const ACT = (g, q) => `<div class="bc-acts">${g ? rvm('Mark green' + (g === true ? '' : ' · ' + g), 'Mark green') : ''}${q ? rvm('Raise query') : ''}</div>`;
const DISC = [
  ['1. Local Authorities'],
  ['2. Service Recovery', 444, 0, 444, '0.0%*', 'Rishikesh Select Mohanchatti: REC-1216 · Mcleodganj Select: REC-3196 · Rishikesh Riverside: REC-2111', 'GM/AGM/TOM, RM/GM/AGM/TOM', '-', 0],
  ['3. Moustache Employees', 0, 3770, 3770, '0.2%*', 'Kings Abode Ranakpur: REC-1321, 1322, 1326, 1351, 1356 · Udaipur Verandah: REC-9765, 9892 · Jaipur Hostel: REC-84602, 84610', 'RM/GM/AGM/TOM, GM/AGM/TOM', 'NC approved by Person A, Person B, staff, staff discount', 9],
  ['4. Marketing (Influencer/Shoot)'],
  ['5. Owner Discount', 0, 5672, 5672, '0.3%*', 'Mussoorie Select: REC-3569, 3578, 3587, 3611, 3612, 3617 · Udaipur Verandah: REC-9813 · Kings Abode Ranakpur: REC-1337 · Nainital Select: REC-3597 · Mcleodganj Select: REC-3186', 'GM/AGM/TOM, RM/GM/AGM/TOM', 'Bevrage, Dinner, Food, Tea Coffee', 10],
  ['6. Guest Promotional', 12984, 1542, 14526, '0.8%*', 'Udaipur Select Haridasji: REC-2054, 2055, 2056, 2057, 2058...', 'RM/GM/AGM/TOM, GM/AGM/TOM', 'Room Posting, In House Guest, 24, 202, 12, 14, Room Discount...', 2],
  ['7. F&amp;B OTA', 6045, 1001, 7045, '0.4%*', 'Rishikesh Select Mohanchatti: REC-1215, 1217, 1219, 1227...', 'GM/AGM/TOM, RM/GM/AGM/TOM, Management', '10% Discont Was Given To The Guest As Per The Instruction of...', 7],
  ['8. Reelo', 2969, 0, 2969, '0.2%*', 'Jaipur Hostel: REC-84630, 84663, 84700, 84729, 84737, 84766', 'GM/AGM/TOM', 'Reelo Guest', 0],
];
must(DISC.reduce((s, d) => s + (d[1] || 0), 0) === 22442 && DISC.reduce((s, d) => s + (d[2] || 0), 0) === 11985, 'discount totals');
const dz = v => v ? `<td class="r num">${R(v)}</td>` : '<td class="r num miss">-</td>';
const discRows = DISC.map(d => d.length === 1 ? `<tr><td>${d[0]}</td>${'<td class="r num miss">-</td>'.repeat(4)}<td class="miss">-</td><td class="miss">-</td><td class="miss">-</td><td></td></tr>`
  : `<tr${d[2] ? ' class="bc-red"' : ''}><td>${d[0]}</td>${dz(d[1])}${dz(d[2])}${dz(d[3])}<td class="r num">${d[4]}</td><td class="bc-det">${d[5]}</td><td class="bc-apr">${d[6]}</td><td class="bc-det">${d[7]}</td><td class="r">${ACT(d[8], 1)}</td></tr>`);
const NC = [
  ['1. Local Authorities', 3245, 'No cap', 'ok', 'Mussoorie Select: NC-1320, 1334, 1336 · Kings Abode Ranakpur...', 'RM/GM/AGM/TOM, GM/AGM/TOM', 'Food, Local Authority, Tea Coffee Sandwich, Kadai Paneer', 0],
  ['2. Service Recovery', 3042, 'Varies by property', 'ok', 'Kings Abode Ranakpur: NC-382 · Mcleodganj Select: NC-689', 'GM/AGM/TOM', 'Coffee Machine For Havey Floride In Ground Water Will Use Mi...', 0],
  ['3. Corporate Team', 6895, 'No cap', 'ok', 'Jawai Luxuria: NC-730, 732, 737, 739, 749 · Mussoorie Select...', 'Management, RM/GM/AGM/TOM, GM/AGM/TOM', 'Person A, Person B, Person C...', 0],
  ['4. Marketing / Influencer', 12804, 'Varies by property', 'red', 'Jawai Luxuria: NC-725 · Mussoorie Select: NC-1315 · Kings Abode Ranakpur...', 'Management, Corporate Marketing, RM/GM/AGM/TOM, GM/AGM/TOM', 'Person A, For Influencers, Food...', 1],
  ['5. Food Trial', 7079, 'No cap', 'ok', 'Mussoorie Select: NC-1311, 1321, 1326...', 'RM/GM/AGM/TOM, GM/AGM/TOM', 'Food Trial For Ranthambore Head Chef Position...', 0],
  ['6. GM Discretionary', 12978, 5000, 'red', 'Jaipur Hostel: NC-2230, 2231, 2241, 2252...', 'GM/AGM/TOM', 'Ref Person A, Rsbcl Stock Nc, Rsbcl Diff...', 1],
  ['7. Property Owner', 15420, 'No cap', 'ok', 'Jawai Luxuria: NC-729, 731, 744, 745 · Jaipur Hostel...', 'Management, GM/AGM/TOM, RM/GM/AGM/TOM', 'Owner, For Photographers Ref. Person A...', 0],
  ['8. Vibe Check Team', 0, 'No cap', '', '', '', '', 0],
  ['9. Baby Food', 2448, 'No cap', 'ok', 'Nainital Select: NC-438, 447 · Rishikesh Select...', 'GM/AGM/TOM, RM/GM/AGM/TOM', 'Hot Milk, Baby Milk, Milk, Hot Milk / Tea...', 0],
  ['10. Guide/Driver', 3607, 'No cap', 'ok', 'Kings Abode Ranakpur: NC-379, 402, 403', 'RM/GM/AGM/TOM', 'Guide &amp; Driver, Sita Group Total Guest 3...', 0],
];
must(NC.reduce((s, n) => s + n[1], 0) === 67518, 'NC total');
const stc = s => s === 'ok' ? '<span class="chip good nodot">&#10003; Within policy</span>' : s === 'red' ? '<span class="chip act nodot">&#215; Red flag</span>' : '<span class="miss">-</span>';
const ncRows = NC.map(n => !n[1] ? `<tr><td>${n[0]}</td><td class="r num miss">-</td><td class="mt-note">· ${n[2]}</td><td class="miss">-</td><td class="miss">-</td><td class="miss">-</td><td class="miss">-</td><td></td></tr>`
  : `<tr${n[3] === 'red' ? ' class="bc-red"' : ''}><td>${n[0]}</td><td class="r num">${R(n[1])}</td><td class="${typeof n[2] === 'number' ? 'num' : 'mt-note'}">${typeof n[2] === 'number' ? R(n[2]) : '· ' + n[2]}</td><td>${stc(n[3])}</td><td class="bc-det">${n[4]}</td><td class="bc-apr">${n[5]}</td><td class="bc-det">${n[6]}</td><td class="r">${ACT(n[7] ? true : 0, 1)}</td></tr>`);
const EXC = [['Staff Food', 137845, 'Gokarna Luxuria: NC-169, 172, 177, 182, 185, 190 · Rishikesh...', 'GM/AGM/TOM, Management, RM/GM/AGM/TOM', 'Staff Food, 31 Pax Staff Food, Staff Meal, Staff, Staff Lunch...'], ['CP / MAP / AP Plan', 1278509, 'Gokarna Luxuria: NC-167, 168, 170, 171, 173, 174, 175, 176...', 'GM/AGM/TOM, RM/GM/AGM/TOM', '6 Pax, Cake, Fruit Basket, Welcome Drink, Hi Tea, Com...']];
must(EXC[0][1] + EXC[1][1] === 1416354, 'excluded total');
const pend = (n) => `<span class="chip watch">Pending entries · ${n}</span>${rvm('Notify GM')}`;
const NCH = ['Category', ['Within 15%'], ['Above 15%'], ['Total'], ['% of revenue'], 'Details', 'Approval', 'Comment', ['Actions', 'r']];
const NCH2 = (c) => [c, ['Amount'], 'Monthly cap', 'Status', 'Details', 'Approval', 'Comment', ['Actions', 'r']];
const vNc = view('bc-nc', head('NC &amp; Discount', 'NC &amp; Discount Summary', '', '')
  + `      <div class="bc-row bc-left">${sel('Financial year', ['FY 2026-27'], 1)}${sel('Month', ['Dec 2026', 'Nov 2026', 'Oct 2026', 'Sept 2026', 'Aug 2026', 'Jul 2026', 'Jun 2026', 'May 2026', 'Apr 2026'], 1)}<label class="fld bc-nolbl"><span>From</span><input type="date" aria-label="From"></label><span class="mt-note">to</span><label class="fld bc-nolbl"><span>To</span><input type="date" aria-label="To"></label>${say('This month', 'Already showing this month.')}${say('Last month', CAP)}${say('This FY', CAP)}</div>\n`
  + `      <div class="bc-row"><span class="mt-note">eZee updated 03 Dec 2026, 04:41 pm · 1 month(s) not fetched</span><div class="hlp-ctl">${rvm('&#8635; Refresh all properties from eZee', 'Refresh all properties from eZee', 'btn-solid')}${rvm('&#8595; Download Excel', 'Download Excel')}${rvm('Print / PDF')}</div></div>\n`
  + kpis('bc-k7', [['Total sale', '₹17,36,590', '* 2 property-month(s) have no F&amp;B revenue yet'], ['Total discount', '₹34,427', '2.0%* of revenue'], ['Total NC', '₹67,518', '3.9%* of revenue'], ['Red-flag entries', '30', '0 marked green', 'bad'], ['Discount above 15%', '₹11,985', '0.7%* of revenue'], ['Excluded NC', '₹14,16,354', '305 entries, not in Total NC'], ['Submitted entries in view', '556', '367 NC · 189 discount']])
  + card('Discount summary · 8', '', tbl('bc-nct', NCH, discRows, '<td>Total</td><td class="r num">₹22,442</td><td class="r num">₹11,985</td><td class="r num">₹34,427</td><td class="r num">2.0%*</td><td></td><td></td><td></td><td></td>'), pend(11))
  + card('NC summary', '', tbl('bc-nct', NCH2('NC category'), ncRows, '<td>Total NC</td><td class="r num">₹67,518</td><td class="mt-note">3.9%* of revenue</td><td></td><td></td><td></td><td></td><td></td>'))
  + card('Excluded NC', '', tbl('bc-nct', NCH2('Category'), EXC.map(e => `<tr><td>${e[0]}</td><td class="r num">${R(e[1])}</td><td class="mt-note">· Not counted in NC</td><td><span class="chip good nodot">&#10003; No open query</span></td><td class="bc-det">${e[2]}</td><td class="bc-apr">${e[3]}</td><td class="bc-det">${e[4]}</td><td class="r"><div class="bc-acts">${say('View entries', 'The entries behind this line were not opened on live.')}${rvm('Raise query')}</div></td></tr>`), '<td>Total</td><td class="r num">₹14,16,354</td><td></td><td></td><td></td><td></td><td></td><td></td>'), pend(108)));

// ======================================================================
// 6. Laundry
// ======================================================================
const ITEMS = [['Single Bed Sheet', 8], ['Double Bed Sheet', 10], ['Single Duvet Cover', 15], ['Double Duvet Cover', 20], ['Hand Towel', 4], ['Bath Towel', 8], ['Pillow Cover', 4], ['Bath Mat', 10], ['Bathroom Door Mat', 25], ['Chef Coat', 20], ['Pool Towel', 15], ['Pant', 10], ['Shirt', 10], ['Mattress Protector', 50], ['Koti (Jacket)', 15], ['Single Duvet', 120], ['Double Duvet (DC)', 150], ['Apron', 15]];
// consumption: [property, room nights x7, pieces x7 (null = none)]
const CONS = [
  ['Bhimtal Select', [15, 7, 8, 12, 13, 13, 11]], ['Bir Hostel', [2, 1, 4, 20, 16, 7, 3]], ['Daman Hostel', [18, 27, 26, 25, 28, 18, 6]], ['Delhi Cowork', []],
  ['Delhi Hostel', [66, 66, 64, 69, 74, 72, 56]], ['Gangtok Hostel', [31, 36, 35, 34, 37, 41, 37]],
  ['Goa Luxuria', [54, 54, 72, 69, 69, 58, 42], [251, 133, 172, 121, 217, 175, null]], ['Gokarna Luxuria', [4, 11, 17, 19, 20, 16, 15], [128, 39, 88, 72, null, null, null]],
  ['Head Office', []], ['Jaipur Hostel', [74, 68, 69, 79, 76, 75, 51], [210, null, null, null, null, null, null]], ['Jaisalmer Hostel', [17, 12, 31, 19, 31, 23, 12]],
  ['Jawai Luxuria', [2, 3, 4, 7, 9, 8, 6], [37, 50, null, 81, 65, 68, null]], ['Jodhpur Hostel', [32, 32, 37, 30, 38, 25, 18]], ['Khajuraho Hostel', [5, 5, 5, 5, 17, 15, 7]],
  ['Kings Abode Ranakpur', [8, 6, 3, 3, 7, 5, 1], [null, null, 133, 57, null, 36, null]], ['Koksar Luxuria', [7, 9, 14, 17, 6, 1, 6]], ['Lonavala Hostel', [2, 5, 10, 10, 15, 8, null]],
  ['Manali Hostel', [13, 21, 15, 22, 25, 9, 2]], ['Manali Select', [8, 4, 7, 19, 16, 8, 7]], ['Mcleodganj Select', [16, 16, 13, 18, 18, 15, 11], [null, null, 124, 64, 104, 136, null]],
  ['Moustache Camps Jaisalmer', [null, null, 2, null, 15, 2, 2]], ['Moustache Hostel Palolem', [20, 31, 31, 34, 33, 32, 33]], [TAP, []], [MLJC, [null, null, null, 1, 7, 4, 1]],
  ['Mukteshwar Select', [1, 5, 2, 9, 13, 11, 7]], ['Mussoorie Select', [21, 19, 14, 26, 24, 12, 9], [null, 303, 250, 171, 124, 223, null]], ['Nainital Hostel', []],
  ['Nainital Select', [19, 16, 22, 22, 23, 22, 23], [86, 116, 81, 109, 92, 105, null]], ['Naukuchiatal Select', [3, 8, 7, 9, 8, 11, 4]], ['Pahalgam Hostel', [4, 5, 9, 5, null, 2, 3]],
  ['Pushkar Hostel', [26, 25, 30, 31, 32, 35, 11]], ['Ranthambore', [4, 6, 7, 7, 7, 7, 4], [null, 42, null, 99, null, 93, null]], ['Rishikesh Luxuria', []],
  ['Rishikesh Riverside', [11, 11, 14, 14, 14, 14, 11], [null, 70, null, null, 92, 123, null]], ['Rishikesh Select', [13, 8, 7, 14, 32, 20, 12], [96, 52, 85, null, 62, 43, null]],
  ['Rishikesh Select Mohanchatti', [7, 3, 2, 15, 11, 5, 5]], ['Sales B2C', []], ['Shoja Hostel', [17, 9, 18, 29, 34, 27, 15]], ['Sisodia Bagh', [18, 18, 7, 18, 18, 5, 4], [23, null, 150, 34, 62, 91, null]],
  ['Srinagar Hostel', [8, 6, 3, 8, 8, 9, 10]], ['Srinagar Houseboat Select', [null, 3, null, 1, 2, 1, 4]], ['Udaipur Hostel', [55, 57, 57, 58, 70, 62, 57]],
  ['Udaipur Luxuria', [7, 7, 8, 8, 8, 8, 8], [130, null, 205, null, 173, 93, null]], ['Udaipur Select Haridasji', [7, 7, 27, 28, 21, 25, 16], [71, 70, 61, null, 126, null, null]],
  ['Udaipur Verandah', [13, 19, 18, 17, 18, 19, 18], [null, 267, null, null, null, 376, null]], ['Varanasi Hostel', []], ['Varanasi Luxuria', [16, 18, 16, 20, 20, 15, 15]],
];
const sum = a => a.reduce((s, v) => s + (v || 0), 0);
const chk = { 'Goa Luxuria': [418, 1069, '2.6'], 'Mussoorie Select': [125, 1071, '8.6'], 'Udaipur Luxuria': [54, 601, '11.1'], 'Sisodia Bagh': [88, 360, '4.1'], 'Udaipur Verandah': [122, 643, '5.3'] };
CONS.forEach(([p, rn, pc]) => { if (chk[p]) must(sum(rn) === chk[p][0] && sum(pc) === chk[p][1] && (sum(pc) / sum(rn)).toFixed(1) === chk[p][2], 'consumption ' + p); });
const PROPS = CONS.map(c => c[0]);
const propSel = (v) => `<label class="fld"><span>Property</span><select aria-label="Property">${PROPS.map(p => `<option${p === v ? ' selected' : ''}>${p}</option>`).join('')}</select></label>`;
const nav = (lab) => `<div class="bc-nav">${say('&#8592;', CAP.replace('December 2026', lab), 'btn-ghost sm bc-ico')}${lab.includes('-') ? `<input type="date" value="${lab}" aria-label="Date">` : `<input type="month" value="2026-12" aria-label="Month">`}${say('&#8594;', 'There is no later data yet.', 'btn-ghost sm bc-ico')}</div>`;

// 6.1 Daily tracker
const dailyRows = ITEMS.map(([n, r]) => `<tr data-rate="${r}"><td>${n}</td><td class="r num">₹${r}</td><td class="r num">0</td><td class="r"><input class="opx-in bc-in bc-g" type="number" min="0" placeholder="0" aria-label="${n} given today"></td><td class="r"><input class="opx-in bc-in bc-r" type="number" min="0" placeholder="0" aria-label="${n} received today"></td><td class="r num">0</td><td class="r num bc-nb">0</td><td class="r num bc-c">₹ 0</td></tr>`);
const TIP = ['Open balance = items still out at the laundry at the start of the day. It carries forward from the latest opening seed plus all prior entries.', "Today's G/R = whatever the laundry handover slip says you gave + received today.", "Overdue = opening balance that today's received quantity did not clear. If yesterday had 1 pending and today receives only today's expected pieces, that 1 remains overdue.", 'New balance = what should still be at the laundry by tonight. It includes unresolved overdue plus anything newly sent today.', "Received can never be more than Open balance + Given today: you can't receive back more than is actually out. That row turns red and Save is blocked."];
const vDaily = view('bc-ldaily', head('Laundry', 'Daily Statement', '', `<a class="btn-ghost sm" href="#bc-lsum">Monthly summary &#8594;</a>${propSel('Bhimtal Select')}<label class="fld"><span>Date</span>${nav('2026-12-07')}</label>`)
  + kpis('', [['Date', 'Mon, 7 Dec, 2026', 'Bhimtal Select'], ['Month-to-date given', '0', 'items sent so far this month'], ['Month-to-date received', '0', 'items back', 'good'], ['Overdue pending', '0', 'opening balance not cleared today', 'good'], ['Month-to-date cost', '₹ 0', 'Given × rate']])
  + `      <div class="bp-alert bc-alert"><svg class="i"><use href="#info"/></svg><div><b>Nothing logged for Bhimtal Select on Mon, 7 Dec, 2026.</b><p>No one has entered a laundry handover for this day. Until someone fills the rows below and presses <b>Save</b>, this day counts as zero linen sent, so the monthly cost and vendor balance will be short.</p></div></div>\n`
  + card('Linen movement', "Enter only today's handover slip quantities. Live balance and cost update row by row.", tbl('bc-daily', ['Item', ['Rate'], ['Open balance'], ['Given today'], ['Received today'], ['Overdue'], ['New balance'], ["Today's cost"]], dailyRows, '<td>Total</td><td></td><td class="r num">0</td><td class="r num bc-tg">0</td><td class="r num bc-tr">0</td><td class="r num">0</td><td class="r num bc-tnb">0</td><td class="r num bc-tc">₹ 0</td>') + `        <div class="bc-row"><span></span>${rvm('Save', 'Save', 'btn-solid')}</div>\n`)
  + `      <details class="card panel bc-tip"><summary>Tip: how the balance works</summary><ul>${TIP.map(t => `<li>${t}</li>`).join('')}</ul></details>\n`);

// 6.2 Monthly summary
const itemRows = (cols) => ITEMS.map(([n, r]) => `<tr><td>${n}</td><td class="r num">₹${r}</td>${'<td class="r num miss">-</td>'.repeat(cols)}<td class="r num">₹ 0</td></tr>`);
const vLsum = view('bc-lsum', head('Laundry', 'Monthly Summary · Bhimtal Select', '', propSel('Bhimtal Select') + `<label class="fld"><span>Month</span>${nav('December 2026')}</label>`)
  + kpis('hr-k6', [['Opening (with vendor)', '0', 'at start of month'], ['Total given', '0', 'items sent to laundry'], ['Total received', '0', 'items back from laundry', 'good'], ['Closing (with vendor)', '0', 'rolls into next month', 'good'], ['Room nights', '162', 'eZee Sales Report'], ['Total cost', '₹ 0', '₹ 0 / room-night']])
  + card('Item-wise breakdown', '', tbl('', ['Item', ['Rate'], ['Opening'], ['Given'], ['Received'], ['Closing'], ['Cost']], itemRows(4), '<td>Total</td><td class="r miss">-</td><td class="r num">0</td><td class="r num">0</td><td class="r num">0</td><td class="r num">0</td><td class="r num">₹ 0</td>')
    + `        <p class="mt-note">Opening for any month = Closing of the previous month (carried automatically). Only set the seed once at go-live or after a physical recount, using ${rvm('Set opening balance', 'Set opening balance', 'link')}.</p>\n`));

// 6.3 Monthly calendar, split in two halves so it fits
const DOW = ['Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun', 'Mon'];
const calTbl = (a, b) => { const days = []; for (let d = a; d <= b; d++) days.push(d);
  const th1 = `<tr><th rowspan="2">Item</th>${days.map(d => `<th colspan="2" class="c">${d}<small>${DOW[(d - 1) % 7]}</small></th>`).join('')}<th colspan="2" class="c">Month total</th></tr>`;
  const th2 = `<tr>${days.map(() => '<th class="c">G</th><th class="c">R</th>').join('')}<th class="c">Given</th><th class="c">Received</th></tr>`;
  const row = n => `<tr><td>${n}</td>${days.map(() => '<td class="c miss">·</td><td class="c miss">·</td>').join('')}<td class="c num">0</td><td class="c num">0</td></tr>`;
  return `        <div class="tbl-wrap"><table class="compact fn-t fn-dense bc-cal"><colgroup><col class="bc-c0">${days.map(() => '<col><col>').join('')}<col class="bc-cm"><col class="bc-cm"></colgroup><thead>${th1}${th2}</thead>\n          <tbody>${ITEMS.map(([n]) => row(n)).join('\n          ')}</tbody><tfoot>${row('Daily total')}</tfoot></table></div>\n`; };
const vLcal = view('bc-lcal', head('Laundry', 'Monthly Calendar · Bhimtal Select', 'G = given to the laundry, R = received back.', propSel('Bhimtal Select') + `<label class="fld"><span>Month</span>${nav('December 2026')}</label>`)
  + sw('Days of the month', [['h1', '1 to 15 Dec'], ['h2', '16 to 31 Dec']]) + pane('h1', 1, card('December 2026 · 1 to 15', '', calTbl(1, 15))) + pane('h2', 0, card('December 2026 · 16 to 31', '', calTbl(16, 31))));

// 6.4 Consumption / RN
const cv = v => v == null ? '<td class="r num miss">-</td>' : `<td class="r num">${inr(v)}</td>`;
const consRows = CONS.flatMap(([p, rn, pc]) => {
  const has = rn.length > 0, trn = sum(rn), tpc = pc ? sum(pc) : 0;
  const r1 = `<tr class="bc-g1"><td rowspan="3" class="bc-pn">${p}</td><td>Room nights</td>${(has ? rn : Array(7).fill(null)).map(cv).join('')}<td class="r num bc-sig">${has && trn ? inr(trn) : '-'}</td></tr>`;
  const r2 = `<tr><td>Pieces given</td>${(pc || Array(7).fill(null)).map(cv).join('')}<td class="r num bc-sig">${tpc ? inr(tpc) : '-'}</td></tr>`;
  const r3 = `<tr><td>Per-RN pieces</td>${Array(7).fill(0).map((_, i) => pc && pc[i] != null && rn[i] ? `<td class="r num">${(pc[i] / rn[i]).toFixed(1)}</td>` : '<td class="r num miss">-</td>').join('')}<td class="r num bc-sig good">${has && trn ? (tpc / trn).toFixed(1) : '-'}</td></tr>`;
  return [r1, r2, r3];
});
const vLcons = view('bc-lcons', head('Laundry', 'Daily pieces · per property · per room night', '', `<label class="fld"><span>Month</span><select aria-label="Month">${['December 2026', 'November 2026', 'October 2026', 'September 2026', 'August 2026', 'July 2026', 'June 2026', 'May 2026', 'April 2026', 'March 2026', 'February 2026', 'January 2026', 'December 2025'].map(m => `<option>${m}</option>`).join('')}</select></label>`)
  + card('December 2026 · days 1 to 7', '', tbl('bc-cons', ['Property', 'Metric', ...[1, 2, 3, 4, 5, 6, 7].map(d => [String(d)]), ['Σ Month']], consRows)
    + '        <p class="mt-note">Per-RN pieces is shown only for days that have BOTH a room-night count AND a pieces-given entry. Σ-Month Per-RN = Σ Pieces ÷ Σ Room Nights (weighted, not an average of daily averages).</p>\n'));

// 6.5 Analytics
const AM = ['Jan 26', 'Feb 26', 'Mar 26', 'Apr 26', 'May 26', 'Jun 26', 'Jul 26', 'Aug 26', 'Sept 26', 'Oct 26', 'Nov 26', 'Dec 26'];
const _ = null;
const ANA = [
  ['Goa Luxuria', [_, 0, 0, 0, 1, 31.52, 30.75, 32.34, 32.54, 39.94, 40.49, 10.69], 19.93, '14,375'],
  ['Gokarna Luxuria', [_, _, _, _, _, _, _, _, _, 191.07, 270.72, 23.61], 161.8, '666'],
  ['Head Office', Array(12).fill(_), _, '-'],
  ['Jaipur Hostel', [0, 0, 0, 0, 0, 36.96, 50.25, 45.1, 49.6, 53.9, 50.44, 2.01], 24.02, '13,681'],
  ['Jawai Luxuria', [_, 0, 0, 0, 0, 13.9, 241.32, 253.06, 291.58, 302.13, 253.96, 97.59], 132.14, '1,873'],
  ['Kings Abode Ranakpur', [_, _, _, _, _, _, _, _, 0, 0, 6.87, 20.63], 6.88, '889'],
  ['Koksar Luxuria', [_, _, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], 0, '3,956'],
  ['Mcleodganj Select', [_, 0, 0, 0, 0, 91.72, 89.33, 110.45, 73.44, 98.35, 82.5, 35.48], 52.84, '3,366'],
  [TAP, Array(12).fill(_), _, '-'],
  [MLJC, [_, _, _, _, _, _, _, _, _, _, _, 0], 0, '24'],
  ['Mussoorie Select', [_, 0, 0, 0, 2.95, 130.42, 130.6, 131.08, 169.93, 147.86, 114.56, 77.02], 82.22, '4,923'],
  ['Nainital Select', [_, 0, 0, 0, 3.32, 117.75, 112.44, 127.3, 109.26, 104.14, 80.14, 22.97], 61.57, '4,633'],
  ['Ranthambore', [_, 0, 0, 0, 3.09, 60.95, 92.8, 69.04, 79.44, 86.17, 84.95, 34.92], 46.49, '1,194'],
  ['Rishikesh Luxuria', [_, _, _, 0, 0, 87.09, 0, 0, _, 0, _, _], 14.52, '857'],
  ['Rishikesh Riverside', [_, 0, 0, 0, 0, 87.69, 102.52, 106.16, 108.82, 102.6, 83.61, 24.99], 56.04, '3,560'],
  ['Rishikesh Select', [_, 0, 0, 0, 0, 42.99, 85.45, 56.28, 55.03, 48.42, 45.99, 23.59], 32.52, '3,878'],
  ['Rishikesh Select Mohanchatti', [_, _, _, _, 0, 0, 0, 0, 0, 0, 0, 0], 0, '1,523'],
  ['Sisodia Bagh', [_, _, _, _, _, _, _, _, 552.73, 240.22, 140.9, 44.57], 244.61, '565'],
  ['Udaipur Luxuria', [_, 0, 0, 0, 0, 120.14, 110.98, 106.4, 97.8, 115.53, 104.03, 35.36], 62.75, '2,037'],
  ['Udaipur Select Haridasji', [_, 0, 0, 0, 4.01, 66.81, 62.85, 54.15, 50.76, 47.89, 42.74, 6.73], 30.54, '4,702'],
  ['Udaipur Verandah', [_, 0, 0, 0, 0, 79.9, 68.29, 67.4, 62.99, 59, 52.76, 14.34], 36.79, '4,141'],
];
must(ANA.length === 21, 'analytics rows');
const ORG = [0, 0, 0, 0, 0.97, 58.9, 68.44, 68.75, 69.31, 69.82, 65.42, 17.67];
const rs = v => v == null ? '<td class="r num miss">-</td>' : `<td class="r num">₹ ${v}</td>`;
const drawn = ANA.filter(a => a[1].some(v => v));
must(drawn.length === 16, 'trend lines ' + drawn.length);
function trend() {
  const W = 900, H = 300, L = 60, Rr = 880, T = 14, B = 250, hi = 600;
  const X = i => L + (Rr - L) * i / 11, Y = v => T + (hi - v) / hi * (B - T);
  let g = '';
  for (let t = 0; t <= hi; t += 200) g += `<line class="grid${t ? '' : ' zero'}" x1="${L}" x2="${Rr}" y1="${Y(t).toFixed(1)}" y2="${Y(t).toFixed(1)}"/><text class="ax" x="${L - 8}" y="${(Y(t) + 4).toFixed(1)}" text-anchor="end">₹${t}</text>`;
  AM.forEach((m, i) => g += `<text class="ax" x="${X(i).toFixed(1)}" y="${B + 22}" text-anchor="middle">${m}</text>`);
  drawn.forEach(([p, v], k) => { let d = '', pen = false; v.forEach((x, i) => { if (x == null) { pen = false; return; } d += `${pen ? 'L' : 'M'}${X(i).toFixed(1)} ${Y(x).toFixed(1)}`; pen = true; }); g += `<path class="ln c${k % 6 + 1}" data-bc-i="${k}" d="${d}"/>`; });
  AM.forEach((m, i) => { const ls = drawn.filter(a => a[1][i] != null).map(a => `${a[0]}: ₹ ${a[1][i]}`); if (ls.length) g += `<rect class="hit" x="${(X(i) - 30).toFixed(1)}" y="${T}" width="60" height="${B - T}"${tip(m, ls)}/>`; });
  return `        <div class="bp-chw"><svg class="bp-ch bc-trend" viewBox="0 0 ${W} ${H}" role="img" aria-label="Laundry cost per room-night by property">${g}</svg></div>\n`
    + `        <p class="mt-note">16 of 21 properties drawn · 5 have no laundry cost in this range. Click a name to follow one property.</p>\n`
    + `        <div class="bp-lg bc-lg">${drawn.map(([p], k) => `<button type="button" data-bc-ln="${k}" aria-pressed="false"><i class="c${k % 6 + 1}"></i>${p}</button>`).join('')}${ANA.filter(a => !a[1].some(v => v)).map(([p]) => `<span class="bc-nocost">${p} · no cost</span>`).join('')}</div>\n`;
}
const vLana = view('bc-lana', head('Laundry', 'Laundry · Cross-Property Analytics', '', mon('From', '2026-01') + mon('To', '2026-12'))
  + kpis('mt-k4', [['Properties in view', '21'], ['Total laundry cost', '₹ 29,14,125', '12 months'], ['Total room-nights', '70,843', 'across all properties'], ['Org cost / room-night', '₹ 41.13', 'laundry cost ÷ room-nights', 'good']])
  + card('Property × Month · cost / room-night', '', tbl('bc-ana', ['Property', ...AM.map(m => [m]), ['Average'], ['Room-nights']], ANA.map(([p, v, a, n]) => `<tr><td>${p}</td>${v.map(rs).join('')}${rs(a)}<td class="r num${n === '-' ? ' miss' : ''}">${n}</td></tr>`), `<td>Org</td>${ORG.map(v => `<td class="r num">₹ ${v}</td>`).join('')}<td class="r num">₹ 41.13</td><td class="r num">70,843</td>`)
    + "        <p class=\"mt-note\"><b>no RN</b> means cost is recorded for the month but the room-nights number wasn't entered yet. Open the Daily Tracker for that property/month and set Room Nights.</p>\n")
  + card('Trend', 'Hover or tap a point for the figures behind it.', trend(), segSay('Trend measure', '₹ / room-night', ['Total cost', 'Items given'], 'Only the ₹ / room-night trend was captured from live.')));

// 6.6 Custom Period Report
const vLrep = view('bc-lrep', head('Laundry', 'Laundry · Custom Period Report', '', `<label class="fld"><span>From</span><input type="date" value="2026-11-08" aria-label="From"></label><label class="fld"><span>To</span><input type="date" value="2026-12-07" aria-label="To"></label>`)
  + `      <section class="card panel bc-flt"><div class="bc-row"><div class="bc-row bc-left"><span class="mt-note">Quick range:</span>${['Last 7 days', 'Last 30 days', 'Last 90 days', 'This month', 'Last month'].map(t => say(t, t === 'Last 30 days' ? 'Already showing the last 30 days.' : 'Only the last 30 days were captured from live.')).join('')}</div><div class="hlp-ctl">${rvm('&#8595; CSV', 'CSV')}${rvm('Print / PDF')}</div></div></section>\n`
  + card('Bhimtal Select', 'Sun, 8 Nov to Mon, 7 Dec (30 days)', '')
  + kpis('mt-k4', [['Total given', '0', 'items sent'], ['Total received', '0', 'items back', 'good'], ['Open balance', '0', 'not yet returned', 'good'], ['Total cost', '₹ 0', '0 room-nights: set them on the Daily Tracker']])
  + card('Item-wise breakdown', '', tbl('bc-muted', ['Item', ['Rate'], ['Given'], ['Received'], ['Open (CF)'], ['Cost']], itemRows(3), '<td>Total</td><td class="r miss">-</td><td class="r num">0</td><td class="r num">0</td><td class="r num">0</td><td class="r num">₹ 0</td>')));

// ---------- insert views ----------
const ALL = vOverview + vBudget + vIssues + vSummary + vNc + vDaily + vLsum + vLcal + vLcons + vLana + vLrep;
must(!/[—–]/.test(ALL), 'dash in UI text');
rep1('    <main class="content view mtv fnv bpv tfv" id="view-tf-proj" hidden>', ALL + '    <main class="content view mtv fnv bpv tfv" id="view-tf-proj" hidden>', 'tf view');

// ---------- sidebar ----------
const NAV = `      <a href="#bc-overview" class="parent" data-view="bc" aria-expanded="false"><svg class="i"><use href="#shield"/></svg>Business Control Team<svg class="i caret"><use href="#chev"/></svg></a>
      <div class="subnav" id="bc-sub" aria-label="Business Control Team sections" hidden>
        <a href="#bc-overview" data-fv="bc-overview">Overview</a>
        <a href="#bc-budget" data-bccash="1" class="has-dd">Cashbook<svg class="i dd"><use href="#chevd"/></svg></a>
        <div class="sub2" id="bccash-sub" hidden>
          <a href="#bc-budget" data-fv="bc-budget">Budget</a>
          <a href="#bc-issues" data-fv="bc-issues">Issues</a>
          <a href="#bc-summary" data-fv="bc-summary">Summary</a>
        </div>
        <a href="#bc-nc" data-fv="bc-nc">NC &amp; Discount</a>
        <a href="#bc-ldaily" data-bclau="1" class="has-dd">Laundry<svg class="i dd"><use href="#chevd"/></svg></a>
        <div class="sub2" id="bclau-sub" hidden>
          <a href="#bc-ldaily" data-fv="bc-ldaily">Daily tracker</a>
          <a href="#bc-lsum" data-fv="bc-lsum">Monthly Summary</a>
          <a href="#bc-lcal" data-fv="bc-lcal">Monthly Calendar</a>
          <a href="#bc-lcons" data-fv="bc-lcons">Consumption / RN</a>
          <a href="#bc-lana" data-fv="bc-lana">Analytics</a>
          <a href="#bc-lrep" data-fv="bc-lrep">Custom Period Report</a>
        </div>
      </div>
`;
const tfl = '      <a href="#tf-proj" data-fv="tf-proj"><svg class="i"><use href="#building"/></svg>Transformation</a>\n';
rep1(tfl, tfl + NAV, 'transformation link');

// ---------- routing ----------
const IDS = ['bc-overview', 'bc-budget', 'bc-issues', 'bc-summary', 'bc-nc', 'bc-ldaily', 'bc-lsum', 'bc-lcal', 'bc-lcons', 'bc-lana', 'bc-lrep'];
rep1('const SECTIONS = [', `const BCVIEWS = {${IDS.map(i => `'${i}':'view-${i}'`).join(', ')}};\nconst SECTIONS = [`, 'sections');
rep1("['bp','bp-sub',BPVIEWS]]", "['bp','bp-sub',BPVIEWS], ['bc','bc-sub',BCVIEWS]]", 'sections bp');
rep1('BPVIEWS, TFVIEWS), inSec', 'BPVIEWS, TFVIEWS, BCVIEWS), inSec', 'route all');
rep1('const SUBS = [', `const SUBS = [['bccash-sub','[data-bccash]',h => ["bc-budget","bc-issues","bc-summary"].includes(h)], ['bclau-sub','[data-bclau]',h => ["bc-ldaily","bc-lsum","bc-lcal","bc-lcons","bc-lana","bc-lrep"].includes(h)], `, 'subs');
const TT = { 'bc-overview': 'Business Control Team', 'bc-budget': 'Cashbook Budget', 'bc-issues': 'Cashbook Issues', 'bc-summary': 'Cashbook Summary', 'bc-nc': 'NC and Discount', 'bc-ldaily': 'Laundry Daily tracker', 'bc-lsum': 'Laundry Monthly Summary', 'bc-lcal': 'Laundry Monthly Calendar', 'bc-lcons': 'Laundry Consumption', 'bc-lana': 'Laundry Analytics', 'bc-lrep': 'Laundry Custom Period Report' };
rep1(`'fn-setup':"MMS Finance Setup",`, `'fn-setup':"MMS Finance Setup", ${Object.entries(TT).map(([k, v]) => `'${k}':"MMS ${v}"`).join(', ')},`, 'titles');

// ---------- behaviour ----------
const js = `/* ---------- fix115: Business Control Team (laundry rows, trend legend) ---------- */
(() => {
  const d = document.getElementById('view-bc-ldaily');
  if (d) d.addEventListener('input', e => { const i = e.target.closest('.bc-in'); if (!i) return; const tr = i.closest('tr'), rate = +tr.dataset.rate;
    const g = +tr.querySelector('.bc-g').value || 0, r = +tr.querySelector('.bc-r').value || 0, nb = g - r;
    tr.querySelector('.bc-nb').textContent = nb; tr.querySelector('.bc-c').textContent = '₹ ' + (g * rate).toLocaleString('en-IN'); tr.classList.toggle('bc-bad', r > g);
    let tg = 0, trr = 0, tc = 0; d.querySelectorAll('tbody tr').forEach(x => { const a = +x.querySelector('.bc-g').value || 0, b = +x.querySelector('.bc-r').value || 0; tg += a; trr += b; tc += a * +x.dataset.rate; });
    d.querySelector('.bc-tg').textContent = tg; d.querySelector('.bc-tr').textContent = trr; d.querySelector('.bc-tnb').textContent = tg - trr; d.querySelector('.bc-tc').textContent = '₹ ' + tc.toLocaleString('en-IN'); });
  const a = document.getElementById('view-bc-lana');
  if (a) a.addEventListener('click', e => { const b = e.target.closest('[data-bc-ln]'); if (!b) return; const svg = a.querySelector('.bc-trend'), on = b.getAttribute('aria-pressed') !== 'true';
    a.querySelectorAll('[data-bc-ln]').forEach(x => x.setAttribute('aria-pressed', String(on && x === b)));
    svg.classList.toggle('bc-focus', on); svg.querySelectorAll('.ln').forEach(p => p.classList.toggle('on', on && p.dataset.bcI === b.dataset.bcLn)); });
})();
`;
const sc = h.lastIndexOf('</script>'); h = h.slice(0, sc) + js + h.slice(sc);

// ---------- CSS ----------
const css = `/* fix115: Business Control Team (page-scoped .bcv) */
.bcv .bc-ov{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;align-items:start}
.bcv .bc-ovc{gap:6px}
.bcv .bc-ovc h3{margin:0}
.bcv .bc-ovc .link{align-self:flex-start;margin-top:6px;font-size:var(--fs-13)}
.bcv .bc-lbl,.bcv .bc-sub{display:block;font-size:var(--fs-11);font-weight:var(--fw-semibold);letter-spacing:.06em;text-transform:uppercase;color:var(--muted)}
.bcv .bc-sub{margin-top:6px;letter-spacing:0;text-transform:none}
.bcv .bc-chips{display:flex;flex-wrap:wrap;gap:8px}
.bcv .bc-chipl{display:inline-flex;align-items:center;height:28px;padding:0 12px;border:1px solid var(--border);border-radius:var(--r-pill);background:var(--surface-2);color:var(--ink);font-size:var(--fs-12-5);font-weight:var(--fw-medium);text-decoration:none}
.bcv .bc-chipl:hover{border-color:var(--icon-blue);color:var(--icon-blue)}
.bcv .bc-seg{align-self:flex-start;width:auto;flex-wrap:wrap;height:auto}
.bcv .bc-seg>button{flex:none;padding:0 12px}
.bcv .bc-row{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}
.bcv .bc-row.bc-left{justify-content:flex-start}
.bcv .bc-row .mt-note{margin:0}
.bcv .bc-nolbl>span{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
.bcv .hlp-kpis.bc-k7{grid-template-columns:repeat(7,minmax(0,1fr))}
.bcv .hlp-kpis b.good{color:var(--good-fg)}
.bcv .hlp-kpis b.bad{color:var(--act-fg)}
.bcv td.bc-tot{font-weight:var(--fw-semibold)}
.bcv table.bc-bud th,.bcv table.bc-bud td{padding-left:5px;padding-right:5px}
.bcv table.bc-bud th{white-space:normal}
.bcv .bc-two{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
.bcv .bc-tile{display:flex;flex-direction:column;gap:4px;padding:12px 14px;border:1px solid var(--border);border-radius:var(--r-10)}
.bcv .bc-tile small{font-size:var(--fs-11);font-weight:var(--fw-semibold);letter-spacing:.06em;text-transform:uppercase;color:var(--muted)}
.bcv .bc-tile b{font-size:var(--fs-18);font-weight:var(--fw-bold);color:var(--ink)}
.bcv .bc-tile.watch{background:var(--watch-bg);border-color:var(--watch-fg)}
.bcv .bc-ins{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:8px;font-size:var(--fs-13)}
.bcv .bc-ins li{display:flex;align-items:center;gap:10px}
.bcv .bc-ins .chip{flex:none;min-width:56px;justify-content:center}
.bcv tr.bc-red>td{background:var(--act-bg)}
.bcv .bc-over{color:var(--act-fg);font-size:var(--fs-12);font-weight:var(--fw-semibold);white-space:nowrap}
.bcv .bc-list{display:flex;flex-direction:column;gap:12px}
.bcv .bc-iss{display:flex;flex-direction:column;gap:8px;padding:14px 16px;border:1px solid var(--border);border-radius:var(--r-12);background:var(--surface)}
.bcv .bc-ih{display:flex;justify-content:space-between;align-items:flex-start;gap:12px}
.bcv .bc-ih b{display:block;font-size:var(--fs-13-5);font-weight:var(--fw-semibold);color:var(--ink)}
.bcv .bc-ih small,.bcv .bc-ans small{font-size:var(--fs-12);color:var(--muted)}
.bcv .bc-iss p{margin:0;font-size:var(--fs-13);color:var(--text)}
.bcv .bc-showtx{align-self:flex-start;font-size:var(--fs-12-5)}
.bcv .bc-ans{display:flex;flex-direction:column;gap:4px;padding:10px 12px;border-radius:var(--r-10);background:var(--surface-2)}
.bcv .bc-ans>small:first-child{font-size:var(--fs-11);font-weight:var(--fw-semibold);letter-spacing:.06em;text-transform:uppercase}
.bcv td.bc-qt{min-width:220px}
.bcv .bc-notify{display:inline-flex;flex-direction:column;align-items:flex-end;gap:2px}
.bcv .bc-notify small{font-size:var(--fs-11);color:var(--muted);white-space:nowrap}
.bcv table.bc-nct td.bc-det,.bcv table.bc-nct td.bc-apr,.bcv td.bc-qt{white-space:normal}
.bcv table.bc-nct td.bc-det{font-size:var(--fs-12);color:var(--text);min-width:150px}
.bcv table.bc-nct td.bc-apr{font-size:var(--fs-12);color:var(--muted);min-width:90px}
.bcv .bc-acts{display:inline-flex;flex-direction:column;align-items:flex-end;gap:6px}
.bcv .bc-acts .btn-ghost{white-space:nowrap}
.bcv .bc-alert{border-color:var(--act-fg);background:var(--act-bg)}
.bcv .bc-alert>svg{color:var(--act-fg)}
.bcv .bc-alert b{color:var(--act-fg)}
.bcv .bc-alert p b{color:var(--ink)}
.bcv .bc-in{width:72px;height:30px;text-align:center}
.bcv tr.bc-bad>td{background:var(--act-bg)}
.bcv .bc-nav{display:flex;align-items:center;gap:6px}
.bcv .bc-nav input{height:var(--control-h);padding:0 var(--control-pad-x);border:1px solid var(--control-line);border-radius:var(--control-radius);background:var(--control-bg);font:var(--control-weight) var(--control-size) var(--font);color:var(--control-fg)}
.bcv .bc-ico{width:var(--control-h);height:var(--control-h);padding:0;justify-content:center}
.bcv .bc-tip summary{cursor:pointer;font-size:var(--fs-13);font-weight:var(--fw-semibold);color:var(--ink)}
.bcv .bc-tip ul{margin:8px 0 0;padding-left:18px;display:flex;flex-direction:column;gap:6px;font-size:var(--fs-12-5);color:var(--text)}
.bcv table.bc-cal{table-layout:fixed;width:100%;font-size:var(--fs-11)}
.bcv table.bc-cal th,.bcv table.bc-cal td{padding:6px 2px}
.bcv table.bc-cal col.bc-c0{width:140px}
.bcv table.bc-cal col.bc-cm{width:64px}
.bcv table.bc-cal th:first-child,.bcv table.bc-cal td:first-child{padding-left:8px;text-align:left;overflow:hidden;text-overflow:ellipsis}
.bcv table.bc-cal .c{text-align:center}
.bcv table.bc-cal th small{display:block;font-weight:var(--fw-medium);color:inherit;opacity:.75}
.bcv table.bc-cons td.bc-pn{vertical-align:middle;font-weight:var(--fw-semibold);color:var(--ink)}
.bcv table.bc-cons tr.bc-g1>td{border-top:1px solid var(--border-strong)}
.bcv table.bc-cons td.bc-sig{background:var(--surface-2);font-weight:var(--fw-semibold)}
.bcv td.good{color:var(--good-fg)}
.bcv table.bc-ana th,.bcv table.bc-ana td{padding-left:4px;padding-right:4px}
.bcv table.bc-12 th,.bcv table.bc-12 td{padding-left:4px;padding-right:4px}
.bcv .bc-lg button{display:inline-flex;align-items:center;gap:6px;padding:2px 6px;border:1px solid transparent;border-radius:var(--r-8);background:none;color:inherit;font:inherit;cursor:pointer}
.bcv .bc-lg button[aria-pressed="true"]{border-color:var(--border-strong);color:var(--ink)}
.bcv .bc-nocost{color:var(--faint)}
.bcv .bc-trend.bc-focus .ln{opacity:.12}
.bcv .bc-trend.bc-focus .ln.on{opacity:1;stroke-width:3.5}
.bcv table.bc-muted tbody td{color:var(--muted)}
.bcv .bc-flt{gap:10px}
`;
const k = h.indexOf('</style>'); h = h.slice(0, k) + css + h.slice(k);
fs.writeFileSync(F, h);
console.log('fix115 done:', IDS.length, 'pages');
