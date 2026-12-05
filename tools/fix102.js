// fix102: Airpay and Paytm sub-tabs as on live, Finance filter cards aligned, New PO button back,
// table headers aligned with their cells, white checkboxes.
const fs = require('fs');
const F = 'mms-home.html';
let h = fs.readFileSync(F, 'utf8');
if (h.includes('aria-label="Airpay views"')) { console.log('fix102 already applied'); process.exit(1); }
if (!h.includes('id="view-fn-cash"')) { console.error('fix102: needs fix101 first'); process.exit(2); }
fs.writeFileSync((process.env.TMPDIR || '/tmp') + '/mms-home.before102.html', h);
const must = (c, m) => { if (!c) { console.error('fix102: ' + m); process.exit(2); } };
function viewRange(id) {
  let s = h.indexOf(`id="view-${id}" hidden>`); must(s > 0, 'no view ' + id);
  s = h.lastIndexOf('\n', s) + 1;
  const e = h.indexOf('\n    </main>', s); must(e > 0, 'no end ' + id);
  return [s, e + '\n    </main>'.length + 1];
}
const get = id => { const [s, e] = viewRange(id); return h.slice(s, e); };
const put = (id, v) => { const [s, e] = viewRange(id); h = h.slice(0, s) + v + h.slice(e); };
const rep = (v, a, b, l) => { must(v.includes(a), 'missing ' + l); return v.split(a).join(b); };
const mask = m => m.slice(0, 6) + '…' + m.slice(-4);
const th = t => typeof t === 'string' ? `<th>${t}</th>` : `<th class="${t[1] || 'r'}">${t[0]}</th>`;
const tbl = (cls, ths, rows, foot) => `        <div class="tbl-wrap"><table class="compact fn-t${cls ? ' ' + cls : ''}"><thead><tr>${ths.map(th).join('')}</tr></thead>\n          <tbody>${rows.join('\n          ')}</tbody>${foot ? `<tfoot><tr>${foot}</tr></tfoot>` : ''}</table></div>\n`;
const sw = (label, tabs) => `      <div class="pp-seg opx-seg fn-seg fn-wrap" role="group" aria-label="${label}" data-fn-sw>${tabs.map(([k, t], i) => `<button type="button" data-fn-k="${k}"${i ? '' : ' class="on"'} aria-pressed="${!i}">${i + 1} · ${t}</button>`).join('')}</div>\n`;
const pane = (k, on, inner) => `      <div class="fn-pane" data-fn-p="${k}"${on ? '' : ' hidden'}>\n${inner}      </div>\n`;
const card = (title, note, inner, ctl) => `        <section class="card panel">\n          <div class="mod-h"><div><h3>${title}</h3>${note ? `<p class="mt-note">${note}</p>` : ''}</div>${ctl ? `<div class="hlp-ctl">${ctl}</div>` : ''}</div>\n${inner}        </section>\n`;
const PROPSEL = '<label class="fld"><span>Property</span><select><option>All properties</option><option>Goa Luxuria</option><option>Jaipur Hostel</option><option>Udaipur Luxuria</option></select></label>';

// Calendar for December 2026 (1 Dec is a Tuesday)
function cal(src, days, tot) {
  let c = '<div class="fn-calg">' + ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(d => `<div class="fn-cw">${d}</div>`).join('') + '<div class="fn-cd fn-cd0"></div>';
  for (let d = 1; d <= 31; d++) {
    const x = days[d];
    c += x ? `<div class="fn-cd"><b>${d} <b class="${x[0] === 'GAP' ? 'bad' : 'good'}">${x[0] === 'GAP' ? 'GAP' : '✓ SETTLED'}</b></b><span>eZee <em>${x[1]}</em></span><span>${src} <em>${x[2]}</em></span><span>Diff <em>${x[3]}</em></span>${x[4] ? `<span>${x[4]}</span>` : ''}</div>`
      : `<div class="fn-cd fn-cdn"><b>${d}</b><span>no activity</span></div>`;
  }
  return c + '</div>\n' + `        <div class="fn-ctot"><b>Month total</b>${tot.map(t => `<span>${t}</span>`).join('')}</div>\n`;
}
const calCard = (src, days, tot) => `        <section class="card panel">\n          <div class="mod-h"><div><h3>Monthly reconciliation</h3><p class="mt-note">Data in MS: eZee, pick a property</p></div><div class="hlp-ctl">${PROPSEL}<label class="fld"><span>Month</span><input type="month" value="2026-12"></label><button class="btn-ghost sm" type="button" data-rvm-x="Refresh this view">&#8635; Refresh this view</button></div></div>\n        ${cal(src, days, tot)}        </section>\n`;

// Month marks: L locked synced, o synced, K locked not synced, x not synced, . nothing to check
const MK = { L: '<i class="ok lk">✓</i>', o: '<i class="ok">✓</i>', K: '<i class="bad lk">✕</i>', x: '<i class="bad">✕</i>', '.': '<i class="dot">·</i>' };
const marks = s => `<span class="fn-mk">${[...s].map(c => MK[c]).join('')}</span>`;
const mhead = s => `<span class="fn-mk fn-mh">${[...s].map(c => `<i>${c}</i>`).join('')}</span>`;
const stat = s => s === 'Done' ? '<span class="chip good">✓ Done</span>' : `<span class="chip watch">${s}</span>`;

// ================= Airpay =================
{
  let v = get('fn-rap');
  const i = v.indexOf('      <section class="card panel">'); must(i > 0, 'rap body');
  const j = v.lastIndexOf('    </main>');
  const recon = v.slice(i, j).replace(/^      /gm, '        ').replace(/\n+$/, '\n');
  // 2 · eZee vs Airpay
  const ez = calCard('Airpay', {
    1: ['SETTLED', '₹1,17,099.75', '₹1,17,099.78', '₹0', '4 lines that cancel out'],
    2: ['GAP', '₹1,37,608.96', '₹1,39,727.92', '₹-2,118.96'],
    3: ['GAP', '₹46,960.86', '₹78,237.95', '₹-31,277.09'],
    4: ['GAP', '₹1,29,551.45', '₹73,771.28', '₹55,780.17'],
    5: ['SETTLED', '₹13,306.81', '-', '₹13,306.81'],
  }, ['eZee ₹4,44,527.83', 'Airpay ₹4,08,836.93', 'Diff ₹35,690.9', 'Refunds ₹4,527.32', 'Settlement gap ₹31,163.58']);
  // 3 · Airpay vs Bank
  const BK = [['Gokarna Luxuria', '59,616.61', '47,685.20', '−₹11,931.41', '5/7'], ['Udaipur Hostel', '13,304.43', '12,733.90', '−₹570.53', '7/8'], ['Moustache Hostel Palolem', '11,436.33', '11,153.25', '−₹283.08', '7/8'],
    ['Nainital Select', '60,381.90', 0, 0, '2/2'], ['Goa Luxuria', '45,783.13', 0, 0, '4/4'], ['Udaipur Verandah', '44,123.74', 0, 0, '4/4'], ['Rishikesh Riverside', '24,552.51', 0, 0, '3/3'], ['Jaipur Hostel', '24,374.72', 0, 0, '4/4'], ['Udaipur Luxuria', '23,067.81', 0, 0, '2/2'], ['Shoja Hostel', '18,060.16', 0, 0, '4/4'], ['Jawai Luxuria', '16,047.06', 0, 0, 'all'], ['Mukteshwar Select', '15,571.01', 0, 0, '2/2'], ['Udaipur Select Haridasji', '13,903.63', 0, 0, '2/2'], ['Gangtok Hostel', '13,316.58', 0, 0, '2/2'], ['Mussoorie Select', '12,838.88', 0, 0, '4/4'], ['Bhimtal Select', '9,111.48', 0, 0, '2/2'], ['Delhi Hostel', '8,701.87', 0, 0, '4/4'], ['Jaisalmer Hostel', '8,386.45', 0, 0, '2/2'], ['Mcleodganj Select', '8,314.61', 0, 0, 'all'], ['Manali Hostel', '6,317.34', 0, 0, '4/4'], ['Jodhpur Hostel', '5,793.44', 0, 0, '3/3'], ['Manali Select', '5,123.41', 0, 0, 'all'], ['Daman Hostel', '4,893.05', 0, 0, '3/3'], ['Moustache Camps Jaisalmer', '3,913.90', 0, 0, 'all'], ['Koksar Luxuria', '3,357.42', 0, 0, 'all'], ['Sisodia Bagh', '3,346.43', 0, 0, 'all'], ['Ranthambore', '2,677.05', 0, 0, 'all'], ['Bir Hostel', '2,246.03', 0, 0, '2/2'], ['Pushkar Hostel', '2,060.57', 0, 0, '3/3'], ['Pahalgam Hostel', '1,774.50', 0, 0, '3/3'], ['Khajuraho Hostel', '1,562.73', 0, 0, '2/2'], ['Rishikesh Select', '1,532.58', 0, 0, 'all'], ['Naukuchiatal Select', '1,469.58', 0, 0, 'all'], ['Lonavala Hostel', '1,454.51', 0, 0, 'all'], ['Srinagar Hostel', '1,279.57', 0, 0, '2/2'], ['Rishikesh Select Mohanchatti', '1,242.86', 0, 0, 'all']];
  const NS = ['Delhi Cowork', 'Head Office', 'Kings Abode Ranakpur', 'Moustache Hostel Tapovan, Rishikesh', 'Moustache Luxuria Jim Corbett', 'Nainital Hostel', 'Rishikesh Luxuria', 'Sales B2C', 'Srinagar Houseboat Select', 'Varanasi Hostel', 'Varanasi Luxuria'];
  const bkRows = BK.map(([p, a, b, d, n]) => `<tr><td>${p}</td><td class="r num">₹${a}</td><td class="r num">₹${b || a}</td><td class="r num${d ? ' bad' : ''}">${d || '₹0'}</td><td class="fn-c">${n}</td><td>${d ? '<span class="chip watch">No match</span>' : '<span class="chip good">Matched</span>'}</td><td><button class="btn-ghost sm" type="button" data-say="Day-wise view was not captured from live.">Open days</button></td></tr>`)
    .concat(NS.map(p => `<tr><td>${p}</td><td class="r num miss">-</td><td class="r num miss">-</td><td class="r num miss">-</td><td class="fn-c miss">-</td><td><span class="chip">Not synced</span></td><td><button class="btn-ghost sm" type="button" data-rvm-x="Fetch">Fetch</button></td></tr>`));
  const bk = card('December 2026 · by property', '✕ 3 not matched · −₹12,785.02 · Saved 05 Dec, 02:56 pm · up to date',
    tbl('fn-dense', ['Property', ['Airpay settled'], ['Bank received'], ['Difference'], ['Batches on bank', 'fn-c'], 'Status', 'Action'], bkRows, '<td>Total</td><td class="r num">₹4,80,937.88</td><td class="r num">₹4,68,152.86</td><td class="r num bad">−₹12,785.02</td><td></td><td></td><td></td>'),
    '<label class="fld"><span>Month</span><input type="month" value="2026-12"></label><button class="btn-ghost sm" type="button" data-rvm-x="Fetch month">Fetch month</button><button class="btn-ghost sm" type="button" data-rvm-x="Refresh">&#8635; Refresh</button>');
  // 4 · Transaction vs Batch
  const TB = [['April', '59,49,036.17', '58,40,579.22'], ['May', '56,33,490.76', '56,62,041.93'], ['June', '56,48,593.1', '57,67,500.53'], ['July', '38,09,721.12', '38,61,931.14'], ['August', '28,06,467.6', '27,94,330.41'], ['September', '33,63,753.49', '33,20,499.2'], ['October', '38,45,581.12', '38,31,102.55'], ['November', '41,62,912.01', '41,83,816.12'], ['December', '4,13,364.25', '4,80,937.88']];
  const tb = card('Cross-Tab Airpay Comparison', 'T+1 Linked Alignment · April 2026 Onwards',
    tbl('', ['Month', ['Airpay (day-by-day sales net)'], ['Airpay (T+1 bank payouts)'], ['Net variance'], 'Status'], TB.map(([m, a, b]) => `<tr><td>${m} 2026</td><td class="r num">₹${a}</td><td class="r num">₹${b}</td><td class="r num">₹0</td><td><span class="chip good">✓ Matched (100% consistent)</span></td></tr>`)),
    '<button class="btn-ghost sm" type="button" data-rvm-x="Refresh comparison">&#8635; Refresh comparison</button>');
  // 5 · Pending
  const PE = [['Jawai Luxuria', '22 Apr 2026', '690', '−₹6,250.06', 'Airpay payment, no eZee receipt', 'Excess Payment received from th…'], ['Rishikesh Riverside', '05 Jul 2026', '9423-1', '₹1,750.00', 'eZee receipt, no Airpay payment', 'Manual Airpay Entry done by pro…'], ['Udaipur Luxuria', '15 Jul 2026', '15341', '₹2,076.61', 'eZee receipt, no Airpay payment', 'The booking was manually proce…'], ['Udaipur Luxuria', '19 Jul 2026', '15381', '₹8,023.44', 'eZee receipt, no Airpay payment', 'Booking manually processed by f…'], ['Udaipur Luxuria', '14 Aug 2026', '15623', '₹1,007.83', 'eZee receipt, no Airpay payment', ''], ['Jaipur Hostel', '14 Sept 2026', '67277', '₹328.94', 'eZee receipt, no Airpay payment', ''], ['Goa Luxuria', '16 Sept 2026', '44508-1', '−₹1,175.16', 'Paid twice', 'Guest has paid twice for same bo…'], ['Jaipur Hostel', '06 Oct 2026', '68341-2', '₹387.87', 'eZee receipt, no Airpay payment', ''], ['Udaipur Hostel', '13 Oct 2026', '29457', '₹3,077.25', 'Refund, not in eZee', 'Guest has raised 2nd charged ba…']];
  let sn = 0;
  const pe = card('Pending', '9 open · ₹9,226.72 · guest and staff names are placeholders',
    tbl('fn-dense', ['Property', 'Date', 'Reservation', 'Guest', ['Amount'], 'What', 'Remark', 'By', 'Action'], PE.map(([p, d, r, a, w, rm], n) => { const by = rm ? `Staff 0${(sn++ % 4) + 1} · ${n % 2 ? 12 : 11} Nov` : '-'; return `<tr><td>${p}</td><td>${d}</td><td class="num">${r}</td><td>Guest ${String(n + 1).padStart(2, '0')}</td><td class="r num${a.startsWith('−') ? ' bad' : ''}">${a}</td><td>${w}</td><td${rm ? '' : ' class="miss"'}>${rm || '-'}</td><td>${by}</td><td>${rm ? '<button class="btn-ghost sm" type="button" data-say="Remark history was not captured from live.">History</button>' : '<button class="btn-ghost sm" type="button" data-rvm-x="Add remark">+ Remark</button>'} <button class="btn-ghost sm" type="button" data-rvm-x="Done">Done</button></td></tr>`; }), '<td>Total</td><td colspan="8">9 open · ₹9,226.72</td>'));
  // 6 · Sync Status
  const ALL = ['Bhimtal Select', 'Bir Hostel', 'Daman Hostel', 'Delhi Hostel', 'Gangtok Hostel', 'Goa Luxuria', 'Jaipur Hostel', 'Jawai Luxuria', 'Jodhpur Hostel', 'Khajuraho Hostel', 'Koksar Luxuria', 'Manali Hostel', 'Manali Select', 'Mcleodganj Select', 'Mukteshwar Select', 'Mussoorie Select', 'Nainital Select', 'Naukuchiatal Select', 'Pahalgam Hostel', 'Pushkar Hostel', 'Ranthambore', 'Rishikesh Riverside', 'Rishikesh Select', 'Shoja Hostel', 'Srinagar Hostel', 'Udaipur Hostel', 'Udaipur Luxuria', 'Udaipur Select Haridasji', 'Udaipur Verandah'].map(p => [p, 'Done', 'LLLLLLLoo', 'LLLLLLLoo', 'LLLLLLLoo']);
  const OTH = [['Gokarna Luxuria', 'Done', 'KKKKKKLoo', 'KKKKKKLoo', 'KKKKKKLoo'], ['Jaisalmer Hostel', 'Done', 'LKLLLLLoo', 'LKLLLLLoo', 'LKLLLLLoo'], ['Kings Abode Ranakpur', 'Sync 3', 'KKKKKKLox', 'KKKKKLLox', 'KKKKKLLox'], ['Lonavala Hostel', 'Done', 'KKLLLLLoo', 'KKLLLLLoo', 'KKLLLLLoo'], ['Moustache Camps Jaisalmer', 'Sync 1', 'KKKKKKKoo', 'KKKKKKKoo', 'KKKKKKKxo'], ['Moustache Hostel Palolem', 'Sync 21', 'xxxxxxxoo', 'xxxxxxxoo', 'xxxxxxxoo'], ['Moustache Hostel Tapovan, Rishikesh', 'Sync 27', 'xxxxxxxxx', 'xxxxxxxxx', 'xxxxxxxxx'], ['Moustache Luxuria Jim Corbett', 'Sync 3', 'KKKKKKKox', 'KKKKKKKox', 'KKKKKKKox'], ['Nainital Hostel', 'Sync 6', 'LLLLKKKxx', 'LLLLKKKxx', 'LLLLKKKxx'], ['Rishikesh Luxuria', 'Sync 6', 'LLLKKKKxx', 'LLLKKKKxx', 'LLLKKKKxx'], ['Rishikesh Select Mohanchatti', 'Done', 'KLLLLLLoo', 'KKLLLLLoo', 'KKLLLLLoo'], ['Sales B2C', 'Sync 5', 'KKKKKKKxx', 'KKKKKLLox', 'KKKKKKKxx'], ['Sisodia Bagh', 'Done', 'KKKKKKLoo', 'KKKKKKLoo', 'KKKKKKLoo'], ['Srinagar Houseboat Select', 'Sync 3', 'LLLLLLLox', 'LLLLLLLox', 'LLLLLLLox'], ['Varanasi Hostel', 'Sync 6', 'LLKKKKKxx', 'LLKKKKKxx', 'LLKKKKKxx'], ['Varanasi Luxuria', 'Sync 2', 'LLLLLLLoo', 'LLLLLLLox', 'LLLLLLLox']];
  const SY = ALL.concat(OTH).sort((a, b) => a[0].localeCompare(b[0]));
  const M9 = 'AMJJASOND';
  const sy = card('By property', '✓ synced · ✕ not synced · shaded = locked month',
    tbl('fn-dense', ['Property', 'Status', 'eZee receipts', 'Airpay settlements', 'Bank match'], [`<tr class="fn-mrow"><td></td><td></td><td>${mhead(M9)}</td><td>${mhead(M9)}</td><td>${mhead(M9)}</td></tr>`].concat(SY.map(([p, s, a, b, c]) => `<tr><td>${p}</td><td>${stat(s)}</td><td>${marks(a)}</td><td>${marks(b)}</td><td>${marks(c)}</td></tr>`)), `<td>Total</td><td colspan="4">${SY.length} properties</td>`));
  const head = v.slice(0, i);
  v = head + sw('Airpay views', [['rs', 'Recon Status'], ['ez', 'Ezee &lt;&gt; Airpay Comparision'], ['bk', 'Airpay &lt;&gt; Bank Comparision'], ['tb', 'Airpay Transaction &lt;&gt; Batch comparison'], ['pe', 'Pending'], ['sy', 'Sync Status']])
    + pane('rs', 1, recon) + pane('ez', 0, ez) + pane('bk', 0, bk) + pane('tb', 0, tb) + pane('pe', 0, pe) + pane('sy', 0, sy) + '    </main>\n';
  put('fn-rap', v);
}

// ================= Paytm =================
{
  let v = get('fn-rpt');
  const i = v.indexOf('      <section class="card panel">'); must(i > 0, 'rpt body');
  const j = v.lastIndexOf('    </main>');
  const syncBody = v.slice(i, j).replace(/^      /gm, '        ').replace(/\n+$/, '\n').replace(/\b(MOUSTA|Mousta)[A-Za-z0-9]{8,}\b/g, mask);
  // 2 · Recon Status
  const RS = [['Goa Luxuria', 'Done', '...', 'oo.', 'oo.'], ['Gokarna Luxuria', 'Review 3', 'xxx', '...', '...'], ['Jaipur Hostel', 'Done', '...', 'oo.', 'oo.'], ['Kings Abode Ranakpur', 'Review 3', 'xxx', '...', '...'], ['Mcleodganj Select', 'Done', '...', 'oo.', 'oo.'], ['Mussoorie Select', 'Done', '...', 'oo.', 'oo.'], ['Nainital Select', 'Done', '...', 'oo.', 'oo.'], ['Ranthambore', 'Review 1', '...', 'xo.', 'oo.'], ['Rishikesh Riverside', 'Done', '...', 'oo.', 'oo.'], ['Rishikesh Select', 'Done', '...', 'oo.', 'oo.'], ['Rishikesh Select Mohanchatti', 'Review 1', '...', 'xo.', 'oo.'], ['Sisodia Bagh', 'Done', '...', '...', '...'], ['Udaipur Luxuria', 'Review 1', '...', 'xo.', 'oo.'], ['Udaipur Select Haridasji', 'Review 2', '...', 'xx.', 'oo.'], ['Udaipur Verandah', 'Done', '...', 'oo.', 'oo.']];
  const rs = card('By property', '✓ matched · ✕ gap · · nothing to check',
    tbl('', ['Property', 'Status', 'eZee ↔ Paytm', 'Paytm ↔ Bank', 'Txn ↔ Batch'], [`<tr class="fn-mrow"><td></td><td></td><td>${mhead('OND')}</td><td>${mhead('OND')}</td><td>${mhead('OND')}</td></tr>`].concat(RS.map(([p, s, a, b, c]) => `<tr><td>${p}</td><td>${stat(s)}</td><td>${marks(a)}</td><td>${marks(b)}</td><td>${marks(c)}</td></tr>`)), '<td>Total</td><td colspan="4">15 properties</td>'));
  // 3 · eZee vs Paytm
  const ez = calCard('Paytm', { 1: ['GAP', '₹2,94,288.16', '-', '₹2,94,288.16'], 2: ['GAP', '₹3,42,678.26', '-', '₹3,42,678.26'], 3: ['GAP', '₹3,33,339.1', '-', '₹3,33,339.1'], 4: ['SETTLED', '₹4,50,381.65', '-', '₹4,50,381.65'] },
    ['eZee ₹14,20,687.17', 'Paytm ₹0', 'Diff ₹14,20,687.17', 'Settlement gap ₹14,20,687.17']);
  // 4 · Paytm vs Bank
  const N = (d, c, b, x) => [d && `· ${d} days with no bank statement`, c && `✕ ${c} credit${c > 1 ? 's' : ''} that don't fit the day's payments`, b && `✕ ${b} batch${b > 1 ? 'es' : ''} not in bank`, x && `✕ ${x} bank credits with no Paytm batch`].filter(Boolean).join('<br>');
  const PB = [['Goa Luxuria', 166, '73,17,344*', 160, '84,05,250', '10,87,906', N(26, 1, 1, 21)], ['Gokarna Luxuria', 0, '0', 16, '3,74,773', '3,74,773', N(0, 0, 0, 16)], ['Jaipur Hostel', 166, '42,16,499*', 159, '48,66,914', '6,50,415', N(26, 3, 1, 20)], ['Kings Abode Ranakpur', 0, '0', 86, '29,63,388', '29,63,388', N(0, 0, 0, 86)], ['Mcleodganj Select', 161, '22,00,046*', 153, '28,25,623', '6,25,577', N(26, 1, 1, 19)], ['Mussoorie Select', 161, '34,33,051*', 152, '40,11,053', '5,78,002', N(26, 0, 3, 20)], ['Nainital Select', 171, '36,53,492*', 159, '41,96,259', '5,42,767', N(29, 1, 2, 20)], ['Ranthambore', 138, '8,48,353*', 127, '9,95,674', '1,47,321', N(22, 0, 7, 18)], ['Rishikesh Riverside', 163, '40,22,829*', 157, '47,43,722', '7,20,893', N(25, 1, 1, 20)], ['Rishikesh Select', 152, '15,20,206*', 143, '18,34,964', '3,14,757', N(24, 0, 5, 20)], ['Rishikesh Select Mohanchatti', 131, '17,71,811*', 131, '21,42,299', '3,70,488', N(17, 0, 3, 20)], ['Sisodia Bagh', 0, '0', 41, '5,25,942', '5,25,942', N(0, 0, 0, 41)], ['Udaipur Luxuria', 165, '21,52,426*', 157, '25,95,740', '4,43,315', N(26, 1, 2, 20)], ['Udaipur Select Haridasji', 161, '15,72,514*', 150, '20,20,281', '4,47,768', N(24, 1, 8, 21)], ['Udaipur Verandah', 166, '81,00,480*', 159, '95,71,332', '14,70,852', N(26, 2, 1, 20)]];
  const bk = card('Paytm settled vs bank received', 'Payouts 01 Jun to 04 Dec · open a property for day-wise',
    tbl('fn-dense', ['Property', ['Paytm batches'], ['Paytm settled'], ['Bank credits'], ['Bank received'], ['Difference'], 'Status'], PB.map(([p, a, b, c, d, e, s]) => `<tr><td>✕ ${p}</td><td class="r num">${a}</td><td class="r num">₹${b}</td><td class="r num">${c}</td><td class="r num">₹${d}</td><td class="r num bad">₹${e}</td><td class="wrap">${s}</td></tr>`), '<td>Total</td><td class="r num">-</td><td class="r num">₹4,08,09,050</td><td class="r num">-</td><td class="r num">₹5,20,73,213</td><td class="r num bad">₹1,12,64,163</td><td>15 properties short</td>'));
  // 5 · Transaction vs Batch (Goa Luxuria, first 14 of 166 batches)
  const TX = [['01 Jun', '31 May', 61, '72,199.00'], ['02 Jun', '01 Jun', 52, '55,269.00'], ['03 Jun', '02 Jun', 45, '51,383.00', '241.90', '51,141.10'], ['04 Jun', '03 Jun', 39, '22,353.00'], ['05 Jun', '04 Jun', 34, '63,406.00'], ['06 Jun', '05 Jun', 54, '55,199.00'], ['07 Jun', '06 Jun', 58, '51,973.00'], ['08 Jun', '07 Jun', 46, '36,130.00'], ['09 Jun', '08 Jun', 39, '44,646.00'], ['10 Jun', '09 Jun', 42, '66,065.00'], ['11 Jun', '10 Jun', 50, '20,572.00'], ['12 Jun', '11 Jun', 48, '58,496.00', '536.94', '57,959.06'], ['13 Jun', '12 Jun', 80, '89,802.00'], ['14 Jun', '13 Jun', 48, '57,573.00']];
  const tb = card('Each Paytm batch (UTR) = its transactions = one bank credit', 'First 14 of 166 batches shown, as captured from live',
    tbl('fn-dense', ['Paytm UTR', 'Payout', 'Sales of', ['Txns'], ['Gross'], ['Fee + GST'], ['Net (batch)'], ['Bank credit'], ['Difference'], 'Status'], TX.map(([p, s, n, g, f, net]) => `<tr><td>Paytm order list</td><td>${p}</td><td>${s}</td><td class="r num">${n}</td><td class="r num">₹${g}</td>${f ? `<td class="r num">₹${f}</td><td class="r num">₹${net}</td><td class="r num">₹${net}</td><td class="r num">₹0</td><td><span class="chip good">✓ Fee worked out from bank · ₹${f}</span></td>` : `<td class="r num miss">Missing</td><td class="r num miss">Missing</td><td class="r num miss">Missing</td><td class="r num miss">-</td><td class="miss">· Bank statement missing for ${p}</td>`}</tr>`),
      '<td>Total · 166 batches</td><td></td><td></td><td class="r num">6649</td><td class="r num">₹89,12,109.30</td><td class="r num">₹46,721.81</td><td class="r num">₹73,17,344.49*</td><td class="r num">₹73,63,286.92</td><td class="r num">-</td><td>22 days missing</td>'),
    '<label class="fld"><span>Property</span><select><option>Goa Luxuria</option><option>Jaipur Hostel</option><option>Udaipur Luxuria</option></select></label>');
  // 6 · Transactions
  const tx = `        <section class="card panel">\n          <div class="mod-h"><div><h3>Net settled by Paytm · 2026-12-01 to 2026-12-05</h3><p class="mt-note"><b class="num">₹0.00</b> · 0 transactions · gross ₹0.00 · fees ₹0.00 · GST ₹0.00</p></div><div class="hlp-ctl">${PROPSEL.replace('All properties', 'All properties')}<label class="fld"><span>From</span><input type="date" value="2026-12-01"></label><label class="fld"><span>To</span><input type="date" value="2026-12-05"></label><button class="btn-ghost sm" type="button" data-rvm-x="Sync from Paytm">&#8635; Sync from Paytm</button></div></div>\n          <p class="mt-note">Paytm only serves the last 14 days. For older months, download the settlement report from the Paytm dashboard and use Import settlements.</p>\n        </section>\n        <section class="card panel"><div class="mt-empty">Select a property. Paytm credentials are stored per property, so a transaction list only makes sense for one at a time.</div></section>\n        <p class="mt-note">Amounts are INR, as reported by Paytm. Refunds and chargebacks show negative. This list shows Paytm's own data only, it is not compared against eZee here.</p>\n`;
  v = v.slice(0, i) + sw('Paytm views', [['sy', 'Sync Status'], ['rs', 'Recon Status'], ['ez', 'Ezee &lt;&gt; Paytm Comparision'], ['bk', 'Paytm &lt;&gt; Bank Comparision'], ['tb', 'Paytm Transaction &lt;&gt; Batch comparison'], ['tx', 'Transactions']])
    + pane('sy', 1, syncBody) + pane('rs', 0, rs) + pane('ez', 0, ez) + pane('bk', 0, bk) + pane('tb', 0, tb) + pane('tx', 0, tx) + '    </main>\n';
  put('fn-rpt', v);
}

// ================= New PO button back on Purchase Orders =================
{
  const v = get('fn-po');
  const a = '<h1>Purchase Orders</h1></div>\n      </section>';
  put('fn-po', rep(v, a, '<h1>Purchase Orders</h1></div>\n        <div class="hlp-ctl"><a class="btn-solid" href="#fn-ponew"><svg class="i"><use href="#plus"/></svg>New PO</a></div>\n      </section>', 'po head'));
}

// ================= Table headers follow their cells (Finance) =================
{
  let n = 0;
  h = h.replace(/(<main class="content view mtv fnv"[\s\S]*?<\/main>)/g, m => m.replace(/<table class="compact fn-t[^"]*">[\s\S]*?<\/table>/g, t => {
    const hm = t.match(/<thead><tr>([\s\S]*?)<\/tr><\/thead>/); if (!hm) return t;
    const ths = hm[1].match(/<th[^>]*>[\s\S]*?<\/th>/g) || [];
    const body = t.slice(t.indexOf('<tbody>'));
    const row = (body.match(/<tr(?! class="fn-mrow")[^>]*>([\s\S]*?)<\/tr>/) || [])[1]; if (!row) return t;
    const tds = row.match(/<td[^>]*>/g) || [];
    if (tds.length !== ths.length || /colspan/.test(row)) return t;
    const nth = ths.map((x, k) => {
      if (/^<th class=/.test(x)) return x;
      const c = (tds[k].match(/class="([^"]*)"/) || [])[1] || '';
      const al = /(^|\s)r(\s|$)/.test(c) ? 'r' : /(^|\s)fn-c(\s|$)/.test(c) ? 'fn-c' : '';
      if (al) n++;
      return al ? x.replace('<th', `<th class="${al}"`) : x;
    });
    return t.replace(hm[1], nth.join(''));
  }));
  console.log('headers aligned', n);
}

// ================= CSS =================
{
  const css = `/* fix102: Finance filter cards aligned, headers follow cells, sub-tab marks, white checkboxes */
.fnv .fn-filters{flex-direction:column;flex-wrap:nowrap;align-items:stretch;justify-content:flex-start}
.fnv .fn-filters>*{flex:none}
.fnv .fn-filters>.hlp-ctl:first-child{justify-content:flex-start;align-items:flex-end;gap:12px}
.fnv .fn-filters .fld input,.fnv .fn-filters .fld select{min-width:0;box-sizing:border-box}
.fnv .fn-filters .pp-seg{height:var(--control-h)}
.fnv .fn-filters>.hlp-ctl:first-child>.fld{flex:1 1 160px}
.fnv .fn-filters>.hlp-ctl:first-child>.fn-day{flex:2 1 320px}
.fnv .fn-filters>.hlp-ctl:first-child>.mt-note{align-self:flex-end;line-height:var(--control-h)}
.fnv .fn-filters .fld select,.fnv .fn-filters .fld input{width:100%}
.fnv .fn-filters .fn-dayrow .opx-in{flex:1;width:auto;min-width:0;height:var(--control-h)}
.fnv .fn-filters .fn-dayrow .btn-ghost,.fnv .fn-filters>.hlp-ctl:first-child>.btn-ghost{height:var(--control-h)}
.fnv .fn-filters>.pp-seg{align-self:flex-start}
.fnv .fn-filters>.hlp-ctl+.hlp-ctl{justify-content:flex-end}
.fnv .fn-t th{text-align:left}
.fnv .fn-t th.r{text-align:right}
.fnv .fn-t th.fn-c{text-align:center}
.fnv b.good{color:var(--good-fg)}
.fn-cd b b{font-size:var(--fs-11)}
.fn-mk i.lk{background:var(--surface-2);border-radius:var(--r-4)}
.opx-ck,.fnv input[type=checkbox]{appearance:none;-webkit-appearance:none;width:18px;height:18px;margin:0;border:1.5px solid var(--border-strong);border-radius:var(--r-5);background:var(--surface) center/12px no-repeat;cursor:pointer;vertical-align:middle}
.opx-ck:checked,.fnv input[type=checkbox]:checked{border-color:var(--icon-blue);background-color:var(--surface);background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%232563eb' stroke-width='3.2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m5 12.5 4.5 4.5L19 7.5'/%3E%3C/svg%3E")}
.opx-ck:focus-visible,.fnv input[type=checkbox]:focus-visible{outline:2px solid var(--icon-blue);outline-offset:2px}
`;
  const k = h.indexOf('</style>'); must(k > 0, 'style');
  h = h.slice(0, k) + css + h.slice(k);
}

must(!/—/.test(get('fn-rap') + get('fn-rpt')), 'em dash in new panes');
fs.writeFileSync(F, h);
console.log('fix102 done');
