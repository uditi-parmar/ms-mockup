// fix98: Finance module, batch 2 (5 Dec 2026): Reconciliation group, 13 pages copied from live MS (look only):
// hub, Airpay, Paytm, MakeMyTrip, Agoda, Expedia, Cleartrip, Airbnb, Matches, Settlements, Merchants, Import, Analytics.
// Guest names in exception notes are placeholders. Rows beyond what was captured are not invented; notes say how many are shown.
// Usage: node tools/fix98.js mms-home.html   (refuses to run twice; needs fix97)
const fs = require('fs');
const file = process.argv[2] || 'mms-home.html';
let h = fs.readFileSync(file, 'utf8');
if (h.includes('id="view-fn-rec"')) { console.error('fix98 already applied'); process.exit(1); }
if (!h.includes('id="view-fn-overview"')) throw new Error('fix97 first');
const once = (from, to, label) => {
  const n = h.split(from).length - 1;
  if (n !== 1) throw new Error(`${label}: expected 1 match, found ${n}`);
  h = h.replace(from, () => to);
};
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const head = (crumb, title, note, ctl = '') => `      <section class="f-head">
        <div><div class="crumb">Finance <span>/</span> Reconciliation${crumb ? ` <span>/</span> ${crumb}` : ''}</div><h1>${title}</h1>${note ? `<p class="mt-note">${note}</p>` : ''}</div>${ctl ? `
        <div class="hlp-ctl">${ctl}</div>` : ''}
      </section>`;
const sel = (label, opts) => `<label class="fld"><span>${label}</span><select>${opts.map(o => `<option>${esc(o)}</option>`).join('')}</select></label>`;
const inp = (label, type, ph, val = '') => `<label class="fld"><span>${label}</span><input type="${type}"${ph ? ` placeholder="${esc(ph)}"` : ''}${val ? ` value="${val}"` : ''}></label>`;
const table = (cls, heads, rows, foot) => `<div class="tbl-wrap"><table class="compact ${cls}"><thead><tr>${heads.map(([t, r]) => `<th${r ? ' class="r"' : ''}>${t}</th>`).join('')}</tr></thead>
          <tbody>${rows.join('\n          ')}</tbody>${foot ? `<tfoot><tr>${foot}</tr></tfoot>` : ''}</table></div>`;
const say = (t, msg) => `<button class="btn-ghost sm" type="button" data-say="${esc(msg)}">${t}</button>`;
const view = (id, body) => `    <main class="content view mtv fnv" id="view-${id}" hidden>
${body}
    </main>`;
const kpis = (cls, list) => `      <div class="hlp-kpis card ${cls}">${list.map(([s, b, e, bad]) => `<div><small>${s}</small><b class="num${bad ? ' bad' : ''}">${b}</b>${e ? `<em>${e}</em>` : ''}</div>`).join('')}</div>`;
const FY = (on = 'FY 2026-27', list = ['FY 2024-25', 'FY 2025-26', 'FY 2026-27', 'FY 2027-28']) => `<div class="pp-seg opx-seg" role="group" aria-label="Financial year" data-opx-seg>${list.map(y => `<button type="button"${y === on ? ' class="on" aria-pressed="true"' : ' aria-pressed="false"'}>${y}</button>`).join('')}</div>`;

// ---------- hub ----------
const GW = [['card', 'Airpay', 'fn-rap'], ['pay', 'Paytm', 'fn-rpt'], ['plane', 'MakeMyTrip', 'fn-rmmt'], ['building', 'Agoda', 'fn-ragd'], ['radar', 'Expedia', 'fn-rexp'], ['plane', 'Cleartrip', 'fn-rclt'], ['home', 'Airbnb', 'fn-rabn']];
const vHub = view('fn-rec', `${head('', 'Reconciliation', 'Match what eZee says was collected against what each gateway or OTA paid, and what reached the bank.',
  `<a class="btn-ghost sm" href="#fn-rmat">Exceptions (all properties)</a><a class="btn-ghost sm" href="#fn-rimp">Import settlement report</a><a class="btn-ghost sm" href="#fn-rmer">Merchant mapping</a><a class="btn-ghost sm" href="#fn-rset">Settlement to bank</a><a class="btn-ghost sm" href="#fn-rana">Trends</a>`)}
      <div class="ld-cards fn-cards">
${GW.map(([ic, t, id]) => `        <a class="card panel ld-card" href="#${id}"><span class="ld-ic"><svg class="i"><use href="#${ic}"/></svg></span><div><div class="ld-ch"><b>${t}</b></div><span class="ld-go">Open ${t} reconciliation &rarr;</span></div></a>`).join('\n')}
      </div>`);

// ---------- Airpay: three checks per property, one mark per month (Apr to Dec) ----------
const AIR = `Bhimtal Select|✓✓✓✓✓✓✓✓✓|✓✓✓✓✓✓✓✕|✓✓✓✓✓✓✓✓
Bir Hostel|✓✓✓✓✓✓✓✓✓|✓✓✓✓✓✓✓✓|✓✓✓✓✓✓✓✓
Daman Hostel|✓✓✓✓✓✓✓✓✓|✓✓✓✓✓✓✓✕|✓✓✓✓✓✓✓✓
Delhi Hostel|✓✓✓✓✓✓✓✕✕|✓✓✓✓✓✓✓✕|✓✓✓✓✓✓✓✓
Gangtok Hostel|✓✓✓✓✓✓✓✓✕|✓✓✓✓✓✓✓✓|✓✓✓✓✓✓✓✓
Goa Luxuria|✓✓✓✓✓✓✓✓✕|✓✓✓✓✓✓✓✕|✓✓✓✓✓✓✓✓
Gokarna Luxuria|······✓✓✕|······✓✕|······✓✓
Jaipur Hostel|✓✓✓✓✓✓✓✓✕|✓✓✓✓✓✓✓✕|✓✓✓✓✓✓✓✓
Jaisalmer Hostel|✓–✓✓✓✓✓✕✓|✓–✓✓✓✓✓✕|✓–✓✓✓✓✓✓
Jawai Luxuria|✓✓✓✓✓✓✓✓✓|✓✓✓✓✓✓✓✕|✓✓✓✓✓✓✓✓
Jodhpur Hostel|✓✓✓✓✓✓✓✓✕|✓✓✓✓✓✓✓✕|✓✓✓✓✓✓✓✓
Khajuraho Hostel|✓✓✓✓✓✓✓✓✓|✓✓✓✓✓✓✓✕|✓✓✓✓✓✓✓✓
Kings Abode Ranakpur|·····✓✓✕–|·····✓✓✕|·····✓✓✓
Koksar Luxuria|✓✓✓✓✓✓✓✓✓|✓✓✓✓✓✓✓✓|✓✓✓✓✓✓✓✓
Lonavala Hostel|··✓✓✓✓✓✓✓|··✓✓✓✓✓✕|··✓✓✓✓✓✓
Manali Hostel|✓✓✓✓✓✓✓✓✓|✓✓✓✓✓✓✓✕|✓✓✓✓✓✓✓✓
Manali Select|✓✓✓✓✓✓✓✓✕|✓✓✓✓✓✓✓✕|✓✓✓✓✓✓✓✓
Mcleodganj Select|✓✓✓✓✓✓✓✓✓|✓✓✓✓✓✓✓✕|✓✓✓✓✓✓✓✓
Moustache Camps Jaisalmer|–––––––✓✓|––––––––|–––––––·
Moustache Hostel Palolem|–––––––✓✕|–––––––✕|–––––––✓
Moustache Hostel Tapovan, Rishikesh|––––––––|––––––––|––––––––
Moustache Luxuria Jim Corbett|–––––––✓–|–––––––✓|–––––––✓
Mukteshwar Select|✓✓✓✓✓✓✓✓✓|✓✓✓✓✓✓✓✓|✓✓✓✓✓✓✓✓
Mussoorie Select|✓✓✓✓✓✓✓✓✓|✓✓✓✓✓✓✓✕|✓✓✓✓✓✓·✓
Nainital Hostel|✓✓✓✓···––|✓✓✓✓···–|✓✓✓✓···–
Nainital Select|✓✓✓✓✓✓✓✓✓|✓✓✓✓✓✓✓✕|✓✓✓✓✓✓✓✓
Naukuchiatal Select|✓✓✓✓✓✓✓✓✓|✓✓✓✓✓✓✓✕|✓✓✓✓✓✓✓✓
Pahalgam Hostel|✓✓✓✓✓✓✓✓✓|✓✓✓✓✓✓✓✓|✓✓✓✓✓✓✓✓
Pushkar Hostel|✓✓✓✓✓✓✓✕✓|✓✓✓✓✓✓✓✕|✓✓✓✓✓✓✓✓
Ranthambore|✓✓✓✓✓✓✓✓✕|✓✓✓✓✓✓✓✕|✓✓✓✓✓✓✓✓
Rishikesh Luxuria|✓✓✓····––|✓✓✓····–|✓✓✓····–
Rishikesh Riverside|✓✓✓✓✓✓✓✓✓|✓✓✓✓✓✓✓✓|✓✓✓✓✓✓✓✓
Rishikesh Select|✓✓✓✓✓✓✓✓✕|✓✓✓✓✓✓✓✕|✓✓✓✓✓✓✓✓
Rishikesh Select Mohanchatti|–✓✓✓✓✓✓✕✓|––✓✓✓✓✓✓|–✓✓✓✓✓✓✓
Sales B2C|–········|–······–|–·······
Shoja Hostel|✓✓✓✓✓✓✓✓✓|✓✓✓✓✓✓✓✕|✓✓✓✓✓✓✓✓
Sisodia Bagh|······✓✓✕|······✓✓|·······✓
Srinagar Hostel|✓✓✓✓✓✓✓✓✓|✓✓✓✓✓✓✓✓|✓✓✓✓✓✓✓✓`.split('\n').map(l => l.split('|'));
// Live cuts the last two checks at 8 months with "…" (December not shown); the mockup shows a blank mark for it.
const marks = s => { const a = [...s.replace(/–/g, '-')]; while (a.length < 9) a.push(' ');
  return `<span class="fn-mk">${a.map(c => `<i class="${c === '✓' ? 'ok' : c === '✕' ? 'bad' : c === '·' ? 'dot' : c === '-' ? 'ns' : 'na'}">${c === ' ' ? '&nbsp;' : c}</i>`).join('')}</span>`; };
const MON = `<span class="fn-mk fn-mh">${[...'AMJJASOND'].map(c => `<i>${c}</i>`).join('')}</span>`;
const vAir = view('fn-rap', `${head('Airpay', 'Airpay reconciliation', 'By property · one mark per month, April to December · saved 05 Dec, 03:22 am', `<button class="btn-ghost sm" type="button" data-rvm-x="Refresh">&#8635; Refresh</button>`)}
      <section class="card panel">
        <div class="mod-h"><div><h3>By property</h3><p class="mt-note">✓ matched · ✕ gap or no match · - not synced · · no Airpay sales. 38 of 45 properties shown, as captured from live.</p></div></div>
        ${table('fn-t fn-dense', [['Property', 0], ['eZee to Airpay', 0], ['Airpay to Bank', 0], ['Txn to Batch', 0]],
  [`<tr class="fn-mrow"><td></td><td>${MON}</td><td>${MON}</td><td>${MON}</td></tr>`, ...AIR.map(([p, a, b, c]) => `<tr><td>${p}</td><td>${marks(a)}</td><td>${marks(b)}</td><td>${marks(c)}</td></tr>`)],
  `<td>Total</td><td colspan="3">38 properties shown</td>`)}
      </section>`);

// ---------- Paytm ----------
const PT = `Goa Luxuria|1|✓✓✓|✓✓✕|✓✓✓
Gokarna Luxuria|3|✓✓✓|✕✕✕|✕✓✓
Jaipur Hostel|1|✓✓✓|✓✓✕|✓✓✓
Kings Abode Ranakpur|3|✓✓✓|✕✕✕|✓✓✓
Mcleodganj Select|1|✓✓✓|✓✓✕|✓✓✓
Mussoorie Select|1|✓✓✓|✓✓✕|✓✓✓
Nainital Select|1|✓✓✓|✓✓✕|✓✓✓
Ranthambore|1|✓✓✓|✓✓✕|✓✓✓
Rishikesh Riverside|1|✓✓✓|✓✓✕|✓✓✓
Rishikesh Select|1|✓✓✓|✓✓✕|✓✓✓
Rishikesh Select Mohanchatti|1|✓✓✓|✓✓✕|✓✓✓
Sisodia Bagh|3|✓✓✓|✕✕✕|✓✓✓
Udaipur Luxuria|1|✓✓✓|✓✓✕|✓✓✓
Udaipur Select Haridasji|1|✓✓✓|✓✓✕|✓✓✓
Udaipur Verandah|1|✓✓✓|✓✓✕|✓✓✓`.split('\n').map(l => l.split('|'));
const mk3 = s => `<span class="fn-mk">${[...s].map(c => `<i class="${c === '✓' ? 'ok' : 'bad'}">${c}</i>`).join('')}</span>`;
const MON3 = `<span class="fn-mk fn-mh"><i>O</i><i>N</i><i>D</i></span>`;
const ACC = [['The 7 Jaipur', 'ATHENA (hidden on live)', 'Key ✓ · 1340 payments pulled (₹13,75,621)', 'Bank got 158 payouts (₹50,98,176). Zoho: "The 7 Jaipur". Not linked to a property.', 'Link to a property'],
  ['Moustache Select Mcleodganj', 'Mousta41196965701529', 'Key ✓ · 20 payments pulled (₹12,717)', 'Bank got 56 payouts (₹90,297). Zoho: "Moustache Select Mcleodganj Restaurant". Not linked to a property.', 'Link to a property'],
  ['Moustache Jim Corbett Luxuria 1', 'Mousta47444398429883', 'Key ✓ · 0 payments pulled (₹0)', 'Bank got 2 payouts (₹31). Zoho: "Moustache Gokarna". Not linked to a property.', 'Link to a property'],
  ['Moustache Jim Corbett Luxuria 2', 'Mousta30268937032025', 'Key ✓ · 0 payments pulled (₹0)', 'Bank got 2 payouts (₹31). Zoho: "Moustache Gokarna". Not linked to a property.', 'Link to a property'],
  ['PayTm Payment Gateway', 'MOUSTA50780365544869', 'Key ✓ · 0 payments pulled (₹0)', 'No bank payouts. Not in the Zoho mapping. Not linked to a property.', 'Link to a property'],
  ['Unknown', 'MOUSTA130199238593', 'No key · not pulled', 'Bank got 6 payouts (₹32,37,565). Not in the Zoho mapping.', 'Upload key'],
  ['Unknown', 'MOUSTA660701041950', 'No key · not pulled', 'Bank got 10 payouts (₹1,56,723). Not in the Zoho mapping.', 'Upload key'],
  ['Rishikesh Riverside', 'MOUSTA365442589830', 'No key · not pulled', 'Bank got 1 payouts (₹14,664). Zoho: "Moustache Rishikesh Riverside".', 'Upload key'],
  ['IMPS / no MID in narration', '-', '-', '99 Paytm bank credits (₹8,92,146) with no readable MID and no matching Paytm batch reference.', '']];
const vPt = view('fn-rpt', `${head('Paytm', 'Paytm reconciliation', 'By property · October to December', `<button class="btn-solid" type="button" data-rvm-x="Sync">&#8635; Sync</button>`)}
      <section class="card panel">
        <div class="mod-h"><div><h3>By property</h3><p class="mt-note">✓ synced · ✕ not synced</p></div></div>
        ${table('fn-t', [['Property', 0], ['Sync', 1], ['eZee receipts', 0], ['Paytm settlements', 0], ['Bank match', 0]],
  [`<tr class="fn-mrow"><td></td><td></td><td>${MON3}</td><td>${MON3}</td><td>${MON3}</td></tr>`, ...PT.map(([p, s, a, b, c]) => `<tr><td>${p}</td><td class="r num">${s}</td><td>${mk3(a)}</td><td>${mk3(b)}</td><td>${mk3(c)}</td></tr>`)],
  `<td>Total</td><td colspan="4">15 properties</td>`)}
      </section>
      <section class="card panel">
        <div class="mod-h"><h3>Paytm accounts not in the reconciliation</h3></div>
        ${table('fn-t', [['Account', 0], ['MID', 0], ['Data in MS', 0], ['What we see', 0], ['Fix', 0]],
  ACC.map(r => `<tr><td>${esc(r[0])}</td><td class="num">${r[1]}</td><td>${r[2]}</td><td class="wrap">${esc(r[3])}</td><td>${r[4] ? `<button class="btn-ghost sm" type="button" data-rvm-x="${r[4]}">${r[4]}</button>` : '-'}</td></tr>`),
  `<td>Total</td><td colspan="4">9 accounts</td>`)}
      </section>`);

// ---------- OTA run calendars (o = a run is recorded for that month, - = none) ----------
const PROPS18 = ['Goa Luxuria', 'Gokarna Luxuria', 'Jaipur Hostel', 'Kings Abode Ranakpur', 'Mcleodganj Select', 'Moustache Hostel Tapovan, Rishikesh', 'Moustache Luxuria Jim Corbett', 'Mussoorie Select', 'Nainital Select',
  'Ranthambore', 'Rishikesh Luxuria', 'Rishikesh Riverside', 'Rishikesh Select', 'Rishikesh Select Mohanchatti', 'Sisodia Bagh', 'Udaipur Luxuria', 'Udaipur Select Haridasji', 'Udaipur Verandah'];
const MONTHS = ["Apr '26", "May '26", "Jun '26", "Jul '26", "Aug '26", "Sep '26", "Oct '26", "Nov '26", "Dec '26", "Jan '27", "Feb '27", "Mar '27"];
const ota = (id, name, runs) => {
  const rows = PROPS18.map(p => { const s = runs[p] || '------------'; return `<tr><td>${p}</td>${[...s].map(c => c === 'o' ? '<td class="fn-c"><span class="fn-dot" title="A reconciliation run is recorded">&#9679;</span></td>' : '<td class="fn-c miss">-</td>').join('')}</tr>`; });
  const per = MONTHS.map((_, i) => PROPS18.filter(p => (runs[p] || '')[i] === 'o').length);
  return view(id, `${head(name, `${name} reconciliation`, 'Runs recorded per property and month', `<button class="btn-solid" type="button" data-rvm-x="Run a reconciliation"><svg class="i"><use href="#plus"/></svg>Run a reconciliation</button>`)}
      ${FY()}
      <section class="card panel">
        ${table('fn-t fn-dense fn-cal12', [['Property · FY 2026-27', 0], ...MONTHS.map(m => [m, 0])], rows, `<td>Runs</td>${per.map(n => `<td class="fn-c">${n}</td>`).join('')}`)}
        <p class="mt-note">A dot marks a month with a recorded run. A reconciliation is recorded when you run it with a property and month selected.</p>
      </section>`);
};
const vMmt = ota('fn-rmmt', 'MakeMyTrip', { 'Goa Luxuria': 'o-----o-----', 'Jaipur Hostel': 'o------o----', 'Mussoorie Select': '-------o----', 'Rishikesh Riverside': '-------o----', 'Udaipur Luxuria': '-o-----o----', 'Udaipur Verandah': 'oo-----o----' });
const vAgd = ota('fn-ragd', 'Agoda', { 'Goa Luxuria': 'oo----------', 'Jaipur Hostel': 'o-----------', 'Rishikesh Riverside': '-------o----', 'Rishikesh Select': 'o-----------', 'Udaipur Luxuria': '-o----------' });
const vExp = ota('fn-rexp', 'Expedia', { 'Goa Luxuria': 'ooo---------', 'Jaipur Hostel': 'ooo---------', 'Udaipur Luxuria': '-o----------', 'Udaipur Verandah': 'ooo---------' });

// ---------- Cleartrip: month calendar ----------
const cal = [];
for (let i = 0; i < 1; i++) cal.push('<div class="fn-cd fn-cd0"></div>'); // 1 Dec 2026 is a Tuesday
for (let d = 1; d <= 31; d++) cal.push(d <= 3
  ? `<div class="fn-cd"><b>${d}</b><span>eZee <em>-</em></span><span>Cleartrip <em>-</em></span><span>Diff <em>₹0</em></span></div>`
  : `<div class="fn-cd fn-cdn"><b>${d}</b><span>no activity</span></div>`);
const vClt = view('fn-rclt', `${head('Cleartrip', 'Cleartrip reconciliation', 'Monthly reconciliation', `${sel('Property', ['All properties', 'Goa Luxuria', 'Jaipur Hostel', 'Udaipur Luxuria'])}${inp('Month', 'month', '', '2026-12')}<button class="btn-ghost sm" type="button" data-rvm-x="Refresh this view">&#8635; Refresh this view</button>`)}
      <section class="card panel">
        <div class="mod-h"><div><h3>December 2026</h3><p class="mt-note">Data in MS: eZee, pick a property</p></div></div>
        <div class="fn-calg">${['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(d => `<div class="fn-cw">${d}</div>`).join('')}${cal.join('')}</div>
        <div class="fn-ctot"><b>Month total · ✓ settled</b><span>eZee ₹0</span><span>Cleartrip ₹0</span><span>Diff ₹0</span></div>
      </section>`);

// ---------- Airbnb ----------
const AB = [['April 2026', 28, 9, '₹1,59,017', '₹1,37,037', '₹89,254', '₹47,783'], ['May 2026', 13, 5, '₹1,16,537', '₹1,12,074', '₹67,348', '₹44,726'], ['June 2026', 20, 6, '₹1,28,483', '₹1,13,434', '₹54,311', '₹59,123'],
  ['July 2026', 17, 4, '₹99,564', '₹88,580', '₹16,008', '₹72,572'], ['August 2026', 10, 2, '₹1,40,332', '₹1,35,989', '₹8,916', '₹1,27,073'], ['September 2026', 5, 1, '₹32,636', '₹32,388', '₹6,022', '₹26,366'],
  ['October 2026', 3, 1, '₹41,452', '₹41,452', '₹4,021', '₹37,431'], ['November 2026', 6, 3, '₹21,174', '₹13,885', '₹11,161', '₹2,724']];
const vAbn = view('fn-rabn', `${head('Airbnb', 'Airbnb reconciliation', '', `${FY('FY 2026-27', ['FY 2026-27', 'FY 2027-28'])}${sel('Property', ['All properties', 'Goa Luxuria', 'Jaipur Hostel'])}`)}
      <p class="mt-note fn-read"><b>How to read this:</b> Airbnb is a booking source, not a payment method. Each row pairs an Airbnb booking (ref) with the bank credit (UTR) that settled it. Airbnb batches payouts net of its host fee and remits about 2 weeks after checkout, so a booking is matched to a credit only when the amount ties within ₹1 within 75 days. Otherwise it shows Awaiting remittance (money still to come) or Unlinked credit (a payout not tied to a single booking). Bookings collected at property (UPI, cash, card, Paytm) are already money-in and never remit.</p>
${kpis('mt-k4', [['Airbnb bookings (eZee)', '₹7,39,195', '102 receipts'], ['On Airbnb ledger (owed)', '₹6,74,838', 'expected as bank remittance'], ['Received from Airbnb (Zoho)', '₹2,57,041', '31 credits'], ['Ledger minus received (receivable)', '₹4,17,797', 'still to be remitted', 1]])}
      <section class="card panel">
        <div class="mod-h"><h3>By month</h3></div>
        ${table('fn-t', [['Month', 0], ['Bookings', 1], ['Credits', 1], ['Matched', 1], ['eZee amount', 1], ['Owed', 1], ['Received', 1], ['Gap', 1]],
  AB.map(r => `<tr><td>${r[0]}</td><td class="r num">${r[1]}</td><td class="r num">${r[2]}</td><td class="r num">0</td><td class="r num">${r[3]}</td><td class="r num">${r[4]}</td><td class="r num">${r[5]}</td><td class="r num bad">${r[6]}</td></tr>`),
  `<td>Total</td><td class="r num">102</td><td class="r num">31</td><td class="r num">0</td><td class="r num">₹7,39,195</td><td class="r num">₹6,74,838</td><td class="r num">₹2,57,041</td><td class="r num">₹4,17,797</td>`)}
      </section>`);

// ---------- Matches (exceptions) ----------
const MT = [['Duplicate', 'Goa Luxuria', '05-Dec-2026', '₹6,509.16', 'Possible duplicate: Guest A ₹6,509.16 on 05-Dec-2026 also appears on 05-Dec-2026 (eZee R1057306-05). Verify it is not a double charge.'],
  ['Booking with no payment', 'Goa Luxuria', '05-Dec-2026', '₹6,509.16', 'eZee receipt R1057308-05 (Guest A) ₹6,509.16 tagged Airpay, but no Airpay transaction was found.'],
  ['Booking with no payment', 'Goa Luxuria', '05-Dec-2026', '₹6,509.16', 'eZee receipt R1057306-05 (Guest A) ₹6,509.16 tagged Airpay, but no Airpay transaction was found.'],
  ['Booking with no payment', 'Delhi Hostel', '05-Dec-2026', '₹288.49', 'eZee receipt R765679-05 (Guest B) ₹288.49 tagged Airpay, but no Airpay transaction was found.'],
  ['Booking with no payment', 'Udaipur Luxuria', '04-Dec-2026', '₹4,719.71', 'eZee receipt R192029-04 (Guest C) ₹4,719.71 tagged Airpay, but no Airpay transaction was found.'],
  ['Booking with no payment', 'Gangtok Hostel', '04-Dec-2026', '₹1,396.83', 'eZee receipt R75262-04 (Guest D) ₹1,396.83 tagged Airpay, but no Airpay transaction was found.'],
  ['Booking with no payment', 'Gangtok Hostel', '04-Dec-2026', '₹1,327.92', 'eZee receipt R75264-04 (Guest D) ₹1,327.92 tagged Airpay, but no Airpay transaction was found.'],
  ['Booking with no payment', 'Gangtok Hostel', '04-Dec-2026', '₹1,327.92', 'eZee receipt R75266-04 (Guest D) ₹1,327.92 tagged Airpay, but no Airpay transaction was found.'],
  ['Booking with no payment', 'Gangtok Hostel', '04-Dec-2026', '₹1,327.92', 'eZee receipt R75268-04 (Guest D) ₹1,327.92 tagged Airpay, but no Airpay transaction was found.'],
  ['Booking with no payment', 'Shoja Hostel', '04-Dec-2026', '₹1,384.74', 'eZee receipt R211347-04 (Guest E) ₹1,384.74 tagged Airpay, but no Airpay transaction was found.'],
  ['Booking with no payment', 'Shoja Hostel', '04-Dec-2026', '₹1,384.74', 'eZee receipt R211345-04 (Guest E) ₹1,384.74 tagged Airpay, but no Airpay transaction was found.'],
  ['Booking with no payment', 'Shoja Hostel', '04-Dec-2026', '₹1,384.74', 'eZee receipt R211339-04 (Guest E) ₹1,384.74 tagged Airpay, but no Airpay transaction was found.'],
  ['Duplicate', 'Moustache Hostel Palolem', '04-Dec-2026', '₹353.98', 'Possible duplicate: Guest F ₹353.98 on 04-Dec-2026 also appears on 04-Dec-2026 (eZee R7856-04). Verify it is not a double charge.'],
  ['Duplicate', 'Moustache Hostel Palolem', '04-Dec-2026', '₹353.98', 'Possible duplicate: Guest F ₹353.98 on 04-Dec-2026 also appears on 04-Dec-2026 (eZee R7858-04). Verify it is not a double charge.']];
const vMat = view('fn-rmat', `${head('Matches', 'Exceptions', 'Open items across all properties: 1,000 rows on live. The latest 14 are shown, guest names are placeholders.')}
      <div class="pp-seg opx-seg fn-seg fn-wrap" role="group" aria-label="Exception type" data-opx-seg>${['All open', 'Duplicate', 'Booking with no payment', 'Payment with no booking', 'Amount mismatch', 'Refund', 'Chargeback'].map((t, i) => `<button type="button"${i ? ' aria-pressed="false"' : ' class="on" aria-pressed="true"'}>${t}</button>`).join('')}</div>
      <section class="card panel">
        ${table('fn-t', [['Type', 0], ['Property', 0], ['Gateway', 0], ['Date', 0], ['eZee', 1], ['Gap', 1], ['What we found', 0], ['', 0]],
  MT.map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>Airpay</td><td>${r[2]}</td><td class="r num">${r[3]}</td><td class="r num bad">${r[3]}</td><td class="wrap">${esc(r[4])}</td><td><button class="btn-ghost sm" type="button" data-rvm-x="Resolve">Resolve</button> <button class="btn-ghost sm" type="button" data-rvm-x="Ignore">Ignore</button></td></tr>`),
  `<td>Total</td><td colspan="3">14 shown of 1,000</td><td class="r num">₹34,778.45</td><td class="r num">₹34,778.45</td><td></td><td></td>`)}
      </section>`);

// ---------- Settlements ----------
const ST = `4 Dec|Airpay|₹33,935.84|₹1,22,736.34|₹88,800.5|Over
4 Dec|Paytm|-|₹4,52,415.28|₹4,52,415.28|No gateway rec.
3 Dec|Airpay|₹27,810.24|₹90,140.66|₹62,330.42|Over
3 Dec|Paytm|-|₹4,66,325.54|₹4,66,325.54|No gateway rec.
2 Dec|Airpay|₹65,547.5|₹1,62,464.03|₹96,916.53|Over
2 Dec|Paytm|-|₹3,89,050.03|₹3,89,050.03|No gateway rec.
1 Dec|Airpay|₹13,379.63|₹92,811.83|₹79,432.2|Over
1 Dec|Paytm|-|₹5,20,016.94|₹5,20,016.94|No gateway rec.
30 Nov|Airpay|₹1,88,193.46|₹4,15,301.63|₹2,27,108.17|Over
30 Nov|Paytm|-|₹5,16,827.03|₹5,16,827.03|No gateway rec.
29 Nov|Paytm|-|₹5,10,115.29|₹5,10,115.29|No gateway rec.
28 Nov|Paytm|-|₹5,64,579.23|₹5,64,579.23|No gateway rec.
27 Nov|Airpay|₹41,022.84|₹1,59,873.94|₹1,18,851.1|Over
27 Nov|Paytm|-|₹5,69,945.87|₹5,69,945.87|No gateway rec.
26 Nov|Airpay|₹9,520.64|₹1,23,865.59|₹1,14,344.95|Over
26 Nov|Paytm|-|₹5,23,667.4|₹5,23,667.4|No gateway rec.
25 Nov|Airpay|₹59,877.96|₹1,83,965.75|₹1,24,087.79|Over
25 Nov|Paytm|-|₹4,43,356.82|₹4,43,356.82|No gateway rec.
24 Nov|Airpay|₹39,975.12|₹1,66,873.35|₹1,26,898.23|Over
24 Nov|Paytm|-|₹6,69,614.12|₹6,69,614.12|No gateway rec.`.split('\n').map(l => l.split('|'));
const vSet = view('fn-rset', `${head('Settlements', 'Settlements', 'Gateway payouts against what reached the bank', `${inp('From', 'date', '', '2026-11-05')}${inp('To', 'date', '', '2026-12-05')}<button class="btn-ghost sm" type="button" data-say="Only 05-Nov-2026 to 05-Dec-2026 was captured from live.">Apply</button>`)}
      <div class="mt-g2">
        <section class="card panel"><div class="mod-h"><h3>Paytm</h3><span class="chip nodot">29 to review</span></div>${kpis('mt-k3', [['Gateway settled', '₹7,82,073.71'], ['Bank received', '₹1,49,99,212.24'], ['Difference', '₹1,42,17,138.53', '', 1]])}<p class="mt-note">0 days matched · 29 exceptions</p></section>
        <section class="card panel"><div class="mod-h"><h3>Airpay</h3><span class="chip nodot">25 to review</span></div>${kpis('mt-k3', [['Gateway settled', '₹12,90,377.37'], ['Bank received', '₹37,93,442.53'], ['Difference', '₹25,03,065.16', '', 1]])}<p class="mt-note">0 days matched · 25 exceptions</p></section>
      </div>
      <section class="card panel">
        <div class="mod-h"><div><h3>Daily settlements (5 Nov to 5 Dec)</h3><p class="mt-note">Latest 20 of 54 rows shown, as captured from live.</p></div></div>
        ${table('fn-t', [['Payout date', 0], ['Gateway', 0], ['Gateway settled', 1], ['Bank received', 1], ['Bank date', 0], ['Difference', 1], ['Status', 0]],
  ST.map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td><td class="r num${r[2] === '-' ? ' miss' : ''}">${r[2] === '-' ? 'Missing' : r[2]}</td><td class="r num">${r[3]}</td><td>${r[0]}</td><td class="r num bad">${r[4]}</td><td>${r[5]}</td></tr>`),
  `<td>Total</td><td colspan="6">20 rows shown. Period totals are in the two cards above.</td>`)}
      </section>`);

// ---------- Merchants, Import ----------
const vMer = view('fn-rmer', `${head('Merchants', 'Merchant mapping', 'Tie each gateway merchant ID to a property, so imported transactions land on the right property')}
      <section class="card panel">
        <div class="hlp-ctl">${sel('Gateway', ['Airpay', 'Paytm'])}${inp('Merchant ID', 'text', 'e.g. 123456')}${sel('Property', ['Delhi Cowork', 'Goa Luxuria', 'Jaipur Hostel'])}${inp('Label (optional)', 'text', 'note')}<button class="btn-solid" type="button" data-rvm-x="Add mapping">Add mapping</button></div>
      </section>
      <section class="card panel">
        <div class="mod-h"><h3>Mappings (1)</h3></div>
        ${table('fn-t', [['Gateway', 0], ['Merchant ID', 0], ['Property', 0], ['Label', 0], ['', 0]],
  ['<tr><td>airpay</td><td class="num">TEST123</td><td>Goa Luxuria</td><td>test, delete me</td><td><button class="btn-ghost sm" type="button" data-rvm-x="Remove">Remove</button></td></tr>'], '<td>Total</td><td colspan="4">1 mapping</td>')}
      </section>`);
const vImp = view('fn-rimp', `${head('Import', 'Import settlement report', '')}
      <section class="card panel">
        <div class="hlp-ctl">${sel('Gateway', ['Airpay', 'Paytm'])}${sel('Property (if the file has no merchant column)', ['Goa Luxuria', 'Jaipur Hostel', 'Udaipur Luxuria'])}<button class="btn-ghost sm" type="button" data-rvm-x="Choose CSV file">Choose CSV file</button><button class="btn-solid" type="button" data-rvm-x="Import">Import</button></div>
        <p class="mt-note">If your report has a merchant-id column, transactions auto-attribute via the merchant mapping. Otherwise pick the property the report belongs to.</p>
      </section>`);

// ---------- Analytics ----------
const GWT = [['City ledger (credit)', '₹1,77,22,872', '-', 0, 0], ['Paytm', '₹26,29,456', '-', 0, 0], ['Bank transfer', '₹24,13,535', '-', 0, 0], ['Cash', '₹17,22,924', '-', 0, 0],
  ['Airpay', '₹8,14,920', '₹8,08,419', 250, 391], ['UPI (direct)', '₹6,63,085', '-', 0, 0], ['Card (other)', '₹5,37,563', '-', 0, 0], ['Other', '₹2,78,511', '-', 0, 0]];
const PRX = `Sisodia Bagh|₹8,27,523|2.6%|38|₹6,14,490
Jaipur Hostel|₹3,35,858|15.8%|149|₹1,02,233
Gokarna Luxuria|₹3,79,207|42.9%|20|₹97,966
Rishikesh Select Mohanchatti|₹1,86,959|3%|32|₹69,948
Jawai Luxuria|₹4,68,058|40%|6|₹67,831
Moustache Hostel Palolem|₹1,15,131|6.1%|93|₹67,718
Shoja Hostel|₹1,36,139|5.2%|73|₹67,114
Delhi Hostel|₹2,77,654|54.4%|36|₹65,548
Goa Luxuria|₹6,28,074|19%|51|₹60,742
Udaipur Luxuria|₹7,10,855|68.8%|5|₹53,511
Udaipur Verandah|₹4,33,899|47.8%|12|₹47,041
Nainital Select|₹7,12,184|46.2%|7|₹45,276
Kings Abode Ranakpur|₹1,71,997|0%|21|₹44,814
Ranthambore|₹1,78,026|14.3%|6|₹44,142
Rishikesh Riverside|₹3,02,462|40%|9|₹43,877
Mukteshwar Select|₹2,25,781|25%|6|₹41,081
Udaipur Hostel|₹1,99,516|15.7%|59|₹39,004
Daman Hostel|₹54,861|2.6%|37|₹38,293
Rishikesh Select|₹2,22,621|33.3%|10|₹30,552
Gangtok Hostel|₹84,871|30.8%|18|₹30,536`.split('\n').map(l => l.split('|'));
const vAna = view('fn-rana', `${head('Analytics', 'Reconciliation analytics', '')}
${kpis('mt-k4', [['Match rate', '20.5%', '250 matched'], ['Open exceptions', '967', '₹19,11,028', 1], ['Money in (latest)', '₹90,59,994', '41 properties'], ['Cost of collection', '₹13,713', '2 awaiting source']])}
      <div class="mt-g2">
        <section class="card panel">
          <div class="mod-h"><h3>Monthly trend</h3></div>
          ${table('fn-t', [['Month', 0], ['Money in', 1], ['Match %', 1], ['Exceptions', 1]], ['<tr><td>Nov 2026</td><td class="r num">₹1,31,46,462</td><td class="r num">11.9%</td><td class="r num">₹35,53,060</td></tr>', '<tr><td>Dec 2026</td><td class="r num">₹90,59,994</td><td class="r num">20.5%</td><td class="r num">₹19,11,028</td></tr>'],
  '<td>Total</td><td class="r num">₹2,22,06,456</td><td class="r num">Missing</td><td class="r num">₹54,64,088</td>')}
        </section>
        <section class="card panel">
          <div class="mod-h"><h3>Open exception ageing</h3></div>
          ${table('fn-t', [['Age', 0], ['Exceptions', 1], ['Value', 1]], [['0 to 7 days', 967, '₹19,11,028'], ['8 to 30 days', 0, '₹0'], ['31 to 60 days', 0, '₹0'], ['60+ days', 0, '₹0']].map(r => `<tr><td>${r[0]}</td><td class="r num">${r[1]}</td><td class="r num">${r[2]}</td></tr>`),
  '<td>Total</td><td class="r num">967</td><td class="r num">₹19,11,028</td>')}
        </section>
      </div>
      <section class="card panel">
        <div class="mod-h"><h3>By gateway (current)</h3></div>
        ${table('fn-t', [['Gateway', 0], ['eZee amount', 1], ['External', 1], ['Matched', 1], ['Exceptions', 1]],
  GWT.map(r => `<tr><td>${r[0]}</td><td class="r num">${r[1]}</td><td class="r num${r[2] === '-' ? ' miss' : ''}">${r[2] === '-' ? 'Missing' : r[2]}</td><td class="r num">${r[3]}</td><td class="r num">${r[4]}</td></tr>`),
  '<td>Total</td><td class="r num">₹2,67,82,866</td><td class="r num">₹8,08,419*</td><td class="r num">250</td><td class="r num">391</td>')}
        <p class="mt-note">* Incomplete: External is Missing for every gateway except Airpay.</p>
      </section>
      <section class="card panel">
        <div class="mod-h"><div><h3>Properties by unresolved exception value</h3><p class="mt-note">Top 20 of 41 properties shown.</p></div></div>
        ${table('fn-t', [['Property', 0], ['Money in', 1], ['Match %', 1], ['Exceptions', 1], ['Exception value', 1]],
  PRX.map(r => `<tr><td>${r[0]}</td><td class="r num">${r[1]}</td><td class="r num">${r[2]}</td><td class="r num">${r[3]}</td><td class="r num">${r[4]}</td></tr>`),
  '<td>All 41 properties</td><td class="r num">₹90,59,994</td><td class="r num">20.5%</td><td class="r num">967</td><td class="r num">₹19,11,028</td>')}
        <p class="mt-note">Fees and match rate become meaningful as gateway data flows in (via settlement import or API). Until then, money-in and per-property trends reflect the eZee side.</p>
      </section>`);

const PAGES = [['fn-rec', 'Reconciliation', vHub], ['fn-rap', 'Airpay', vAir], ['fn-rpt', 'Paytm', vPt], ['fn-rmmt', 'MakeMyTrip', vMmt], ['fn-ragd', 'Agoda', vAgd], ['fn-rexp', 'Expedia', vExp],
  ['fn-rclt', 'Cleartrip', vClt], ['fn-rabn', 'Airbnb', vAbn], ['fn-rmat', 'Matches', vMat], ['fn-rset', 'Settlements', vSet], ['fn-rmer', 'Merchants', vMer], ['fn-rimp', 'Import', vImp], ['fn-rana', 'Analytics', vAna]];

once('<main class="content view mtv fnv" id="view-fn-overview" hidden>', PAGES.map(p => p[2]).join('\n') + '\n    <main class="content view mtv fnv" id="view-fn-overview" hidden>', 'views anchor');
const subEnd = `          <a href="#fn-unp" data-fv="fn-unp">Unpaid bookings</a>
        </div>
`;
once(subEnd, `${subEnd}        <a href="#fn-rec" data-fnrec="1" class="has-dd">Reconciliation<svg class="i dd"><use href="#chevd"/></svg></a>
        <div class="sub2" id="fnrec-sub" hidden>
${PAGES.map(([id, t]) => `          <a href="#${id}" data-fv="${id}">${t}</a>`).join('\n')}
        </div>
`, 'sidebar');
once(`const FNVIEWS = {`, `const FNVIEWS = {${PAGES.map(([id]) => `'${id}':'view-${id}'`).join(', ')}, `, 'FNVIEWS');
once(`const SUBS = [`, `const SUBS = [['fnrec-sub','[data-fnrec]',h => ${JSON.stringify(PAGES.map(p => p[0]))}.includes(h)], `, 'SUBS');
once(`'fn-overview':"MMS Finance Overview"`, `'fn-overview':"MMS Finance Overview", ${PAGES.map(([id, t]) => `'${id}':"MMS Finance ${t === 'Reconciliation' ? t : t + ' reconciliation'}"`).join(', ')}`, 'titles');

once('</style>', `/* fix98: Finance > Reconciliation */
.fn-mk{display:inline-flex;gap:2px;font-family:var(--mono, inherit)}
.fn-mk i{display:inline-block;width:12px;text-align:center;font-style:normal}
.fn-mk i.ok{color:var(--good-fg)}
.fn-mk i.bad{color:var(--act-fg)}
.fn-mk i.dot,.fn-mk i.ns,.fn-mk i.na{color:var(--faint)}
.fn-mh i{font-size:var(--fs-10);font-weight:var(--fw-semibold);color:var(--muted)}
.fn-mrow td{padding-top:2px;padding-bottom:2px}
.fn-dot{color:var(--icon-blue)}
.fn-cal12 th{white-space:nowrap}
.fn-wrap{flex-wrap:wrap;height:auto}
.fn-read{max-width:none}
.fn-calg{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:6px}
.fn-cw{font-size:var(--fs-11);font-weight:var(--fw-semibold);color:var(--muted);text-align:center}
.fn-cd{display:flex;flex-direction:column;gap:2px;min-height:72px;padding:6px 8px;border:1px solid var(--border);border-radius:var(--r-8);font-size:var(--fs-11);color:var(--muted)}
.fn-cd b{font-size:var(--fs-12);color:var(--ink)}
.fn-cd em{font-style:normal;color:var(--ink)}
.fn-cd0{border:0}
.fn-cdn{background:var(--surface-2)}
.fn-ctot{display:flex;gap:16px;margin-top:12px;font-size:var(--fs-13)}
</style>`, 'style end');

fs.writeFileSync(file, h);
console.log('fix98 ok');
