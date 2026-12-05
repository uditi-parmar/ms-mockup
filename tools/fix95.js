// fix95: Operations > Laundry (5 Dec 2026), per the Operations mockup brief (Laundry first).
// Nine pages copied from live ms.moustachehotels.com (look-only): Laundry hub (/rooms-ops/laundry), Daily tracker (/laundry),
// Calendar, Monthly summary, Cross-property analytics, Consumption / RN, Custom period report, Item catalogue,
// Standard consumption. They sit in a new "Laundry" group, second in the Operations sidebar, so a Laundry click never
// leaves Operations. Brief table rules: headings centred, figures right, a total row on every table, Missing for no data,
// dates as 05-Dec-2026, no property dropdown on report pages. Overview Laundry card now opens the hub.
// Usage: node tools/fix95.js mms-home.html   (refuses to run twice)
const fs = require('fs');
const file = process.argv[2] || 'mms-home.html';
let h = fs.readFileSync(file, 'utf8');
if (h.includes('id="view-op-ld"')) { console.error('fix95 already applied'); process.exit(1); }

const once = (from, to, label) => {
  const n = h.split(from).length - 1;
  if (n !== 1) throw new Error(`${label}: expected 1 match, found ${n}`);
  h = h.replace(from, () => to);
};
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const inr = n => Number(n).toLocaleString('en-IN');
const MISS = '<span class="ld-miss">Missing</span>';

/* ---------- live data ---------- */
// Items (catalogue order, rate per wash, category), Bhimtal Select
const ITEMS = `Single Bed Sheet|8|Bed Linen
Double Bed Sheet|10|Bed Linen
Single Duvet Cover|15|Bed Linen
Double Duvet Cover|20|Bed Linen
Hand Towel|4|Towels
Bath Towel|8|Towels
Pillow Cover|4|Bed Linen
Bath Mat|10|Bath
Bathroom Door Mat|25|Bath
Chef Coat|20|Uniforms
Pool Towel|15|Bath
Pant|10|Uniforms
Shirt|10|Uniforms
Mattress Protector|50|Bed Linen
Koti (Jacket)|15|Uniforms
Single Duvet|120|Bed Linen
Double Duvet (DC)|150|Bed Linen
Apron|15|Uniforms`.split('\n').map(l => { const [n, r, c] = l.split('|'); return { n, r: +r, c }; });

// Consumption / RN, December 2026, days 1-5 and Σ month. E = no data at all; N = room nights only (no pieces, Per-RN Σ 0.0)
const CRN_RAW = `Bhimtal Select|15,7,8,12,13,55|N
Bir Hostel|2,1,4,20,13,40|N
Daman Hostel|18,27,26,27,29,127|N
Delhi Cowork|E
Delhi Hostel|66,66,64,69,72,337|N
Gangtok Hostel|31,36,35,34,32,168|N
Goa Luxuria|54,54,72,69,52,301|251,133,172,121,_,677|4.6,2.5,2.4,1.8,_,2.2
Gokarna Luxuria|4,11,17,19,21,72|128,39,88,72,_,327|32.0,3.5,5.2,3.8,_,4.5
Head Office|E
Jaipur Hostel|74,68,69,79,61,351|210,_,_,_,_,210|2.8,_,_,_,_,0.6
Jaisalmer Hostel|17,12,31,19,25,104|N
Jawai Luxuria|2,3,4,7,5,21|37,50,_,81,_,168|18.5,16.7,_,11.6,_,8.0
Jodhpur Hostel|32,32,37,30,26,157|N
Khajuraho Hostel|5,5,5,5,17,37|N
Kings Abode Ranakpur|8,6,3,3,4,24|_,_,133,57,_,190|_,_,44.3,19.0,_,7.9
Koksar Luxuria|7,9,14,20,18,68|N
Lonavala Hostel|2,5,10,10,7,34|N
Manali Hostel|13,21,15,22,13,84|N
Manali Select|8,4,7,19,7,45|N
Mcleodganj Select|16,16,13,18,16,79|_,_,124,64,_,188|_,_,9.5,3.6,_,2.4
Moustache Camps Jaisalmer|_,_,2,_,15,17|N
Moustache Hostel Palolem|20,31,31,34,31,147|N
Moustache Hostel Tapovan, Rishikesh|E
Moustache Luxuria Jim Corbett|_,_,_,1,7,8|N
Mukteshwar Select|1,5,2,9,13,30|N
Mussoorie Select|21,19,14,27,18,99|_,303,250,171,_,724|_,15.9,17.9,6.3,_,7.3
Nainital Hostel|E
Nainital Select|19,16,22,22,23,102|86,116,81,109,_,392|4.5,7.3,3.7,5.0,_,3.8
Naukuchiatal Select|3,8,7,9,5,32|N
Pahalgam Hostel|4,5,9,5,_,23|N
Pushkar Hostel|26,25,30,31,28,140|N
Ranthambore|4,6,7,7,7,31|_,42,_,99,_,141|_,7.0,_,14.1,_,4.5
Rishikesh Luxuria|E
Rishikesh Riverside|11,11,14,14,14,64|_,70,_,_,_,70|_,6.4,_,_,_,1.1
Rishikesh Select|13,8,7,14,20,62|96,52,85,_,_,233|7.4,6.5,12.1,_,_,3.8
Rishikesh Select Mohanchatti|7,3,2,15,19,46|N
Sales B2C|E
Shoja Hostel|17,9,18,29,34,107|N
Sisodia Bagh|18,18,7,18,18,79|23,_,150,34,_,207|1.3,_,21.4,1.9,_,2.6
Srinagar Hostel|8,6,3,8,8,33|N
Srinagar Houseboat Select|_,3,_,1,3,7|N
Udaipur Hostel|55,57,57,58,66,293|N
Udaipur Luxuria|7,7,8,8,8,38|130,_,205,_,_,335|18.6,_,25.6,_,_,8.8
Udaipur Select Haridasji|7,7,27,28,19,88|71,70,61,_,_,202|10.1,10.0,2.3,_,_,2.3
Udaipur Verandah|13,19,18,17,19,86|_,267,_,_,_,267|_,14.1,_,_,_,3.1
Varanasi Hostel|E
Varanasi Luxuria|16,18,16,20,20,90|N`;
const BLANK = '_,_,_,_,_,-';
const CRN = CRN_RAW.split('\n').map(l => { const p = l.split('|');
  if (p[1] === 'E') return [p[0], BLANK, BLANK, BLANK];
  if (p[2] === 'N') return [p[0], p[1], BLANK, '_,_,_,_,_,0.0'];
  return p; });
const PROPS = CRN.map(r => r[0]);

// Cross-property analytics, Jan 26 - Dec 26, cost per room-night, then Average and Room-nights ("-" = live dash)
const MONTHS = ['Jan 26','Feb 26','Mar 26','Apr 26','May 26','Jun 26','Jul 26','Aug 26','Sept 26','Oct 26','Nov 26','Dec 26'];
const ANA = `Goa Luxuria|-,0,0,0,1,31.23,31.18,31.97,31.94,39.94,40.49,7.87|19.6|14,226
Gokarna Luxuria|-,-,-,-,-,-,-,-,-,191.07,270.72,27.43|163.07|613
Head Office|-,-,-,-,-,-,-,-,-,-,-,-|-|-
Jaipur Hostel|0,0,0,0,0,36.68,49.51,45.1,50.85,53.9,50.44,2.29|24.06|13,546
Jawai Luxuria|-,0,0,0,0,13.9,241.32,253.54,291.58,302.13,253.96,71.88|129.85|1,854
Kings Abode Ranakpur|-,-,-,-,-,-,-,-,0,0,6.87,20.29|6.79|873
Koksar Luxuria|-,-,0,0,0,0,0,0,0,0,0,0|0|3,955
Mcleodganj Select|-,0,0,0,0,93.18,90.44,110.45,72.82,98.35,82.5,18.99|51.52|3,339
Moustache Hostel Tapovan, Rishikesh|-,-,-,-,-,-,-,-,-,-,-,-|-|-
Moustache Luxuria Jim Corbett|-,-,-,-,-,-,-,-,-,-,-,0|0|17
Mussoorie Select|-,0,0,0,2.95,132.1,129.66,132.15,152.9,147.86,114.56,62.73|79.54|4,893
Nainital Select|-,0,0,0,3.32,118.83,111.27,127.17,109.71,104.14,80.14,16.7|61.03|4,603
Ranthambore|-,0,0,0,3.09,60.95,92.8,68.89,79.44,86.17,84.95,22.25|45.32|1,189
Rishikesh Luxuria|-,-,-,0,0,87.16,0,0,-,0,-,-|14.53|857
Rishikesh Riverside|-,0,0,0,0,88.06,102.52,106.16,102.44,102.6,83.61,6.9|53.84|3,555
Rishikesh Select|-,0,0,0,0,42.91,85.45,56.28,55.1,48.42,45.99,23.07|32.47|3,835
Rishikesh Select Mohanchatti|-,-,-,-,0,0,0,0,0,0,0,0|0|1,529
Sisodia Bagh|-,-,-,-,-,-,-,-,552.73,240.22,140.9,29.56|240.85|554
Udaipur Luxuria|-,0,0,0,0,120.14,111.46,110.07,106.12,115.53,104.03,19.95|62.48|2,034
Udaipur Select Haridasji|-,0,0,0,4.01,65.96,62.94,53.99,51.76,47.89,42.74,4.41|30.34|4,677
Udaipur Verandah|-,0,0,0,0,79.9,68.38,67.39,62.15,59,52.76,6.53|36.01|4,116`.split('\n').map(l => { const [n, m, a, rn] = l.split('|'); return { n, m: m.split(','), a, rn }; });
const ANA_ORG = { m: '0,0,0,0,0.97,59.07,68.32,68.85,68.63,69.82,65.42,12.51'.split(','), a: '40.93', rn: '70,265' };
const NO_COST = ['Head Office', 'Koksar Luxuria', 'Moustache Hostel Tapovan, Rishikesh', 'Moustache Luxuria Jim Corbett', 'Rishikesh Select Mohanchatti'];

const ROOMTYPES = [['2BHK Attic Apartment', 1], ['2BHK Standard Apartment', 1], ['Deluxe Double Room Non AC', 6], ['Deluxe Twin Room Non AC', 4], ['King Room with AC', 3], ['Superior Double Room with AC', 2]];

/* ---------- helpers ---------- */
const head = (crumb, title, ctl = '', note = '') => `      <section class="f-head">
        <div><div class="crumb">Operations <span>/</span> Laundry <span>/</span> ${crumb}</div><h1>${title}</h1>${note ? `<p class="mt-note">${note}</p>` : ''}</div>
        ${ctl ? `<div class="hlp-ctl">${ctl}</div>` : ''}
      </section>`;
const strip = (tiles, cls = '') => `      <div class="hlp-kpis card ${cls}">${tiles.map(([l, v, e, c]) => `<div><small>${l}</small><b class="num${c ? ' ' + c : ''}">${v}</b>${e ? `<em>${e}</em>` : ''}</div>`).join('')}</div>`;
const propSel = (label = 'Property') => `<label class="fld"><span>${label}</span><select>${PROPS.map(p => `<option${p === 'Bhimtal Select' ? ' selected' : ''}>${esc(p)}</option>`).join('')}</select></label>`;
const monthSel = () => `<button class="btn-ghost sm" type="button" data-say="Only December 2026 was captured from live." aria-label="Previous month">&larr;</button><label class="fld"><span>Month</span><select><option>December 2026</option><option>November 2026</option><option>October 2026</option></select></label><button class="btn-ghost sm" type="button" data-say="Only December 2026 was captured from live." aria-label="Next month">&rarr;</button>`;
const view = (id, body) => `    <main class="content view mtv opv ldv" id="view-${id}" hidden>
${body}
    </main>
`;
const cellv = v => v === '_' || v === '-' ? MISS : v;
const money = v => '₹' + inr(v);

/* ---------- 1. Laundry hub ---------- */
const CARDS = [
  ['op-ldtrk', 'drop', 'Daily tracker', '4,331 given · 4,871 received', 'Record given and received linen by property, track vendor balance, overdue pieces and daily cost.', 'Open tracker'],
  ['op-ldsum', 'chart', 'Monthly summary', 'December 2026', 'Review month totals, room nights, cost per room-night and opening balance seeds.', 'View summary'],
  ['op-ldcrn', 'zap', 'Consumption / RN', 'December 2026', 'Daily pieces given per property against eZee room nights, with per-room-night efficiency, as a month matrix.', 'Open matrix'],
  ['op-ldana', 'trend', 'Cross-property analytics', '47 accessible properties', 'Compare laundry cost, room-night efficiency and property trends over time.', 'Analyze'],
  ['op-ldrep', 'down', 'Custom period report', 'Any range', 'Pick any date range and pull a P&amp;L-style laundry report for finance review.', 'Run report'],
  ['op-ldstd', 'tasklist', 'Standard consumption', 'Rules + variance', 'Set linen and time-based rules per property and compare expected vs actual laundry sent each month.', 'Configure rules'],
  ['op-lditm', 'cart', 'Item catalogue', 'Items + rates', 'Master list of linen items per property: rate per piece, active flag and opening-stock reset.', 'Open catalogue'],
];
const vHub = view('op-ld', `${head('Laundry hub', 'Laundry')}
${strip([['Properties', '47'], ['MTD given', '4,331'], ['MTD cost', '₹59,373'], ['Pending', '0']], 'mt-k4')}
      <div class="ld-cards">
${CARDS.map(([id, ic, t, chip, p, act]) => `        <a class="card panel ld-card" href="#${id}"><span class="ld-ic"><svg class="i"><use href="#${ic}"/></svg></span><div><div class="ld-ch"><b>${t}</b><span class="chip blue nodot">${chip}</span></div><p>${p}</p><span class="ld-go">${act} &rarr;</span></div></a>`).join('\n')}
      </div>`);

/* ---------- 2. Daily tracker ---------- */
const vTrk = view('op-ldtrk', `${head('Daily tracker', 'Daily tracker', `<a class="btn-ghost sm" href="#op-ldsum">Monthly summary &rarr;</a>${propSel()}<button class="btn-ghost sm" type="button" data-say="Only 05-Dec-2026 was captured from live." aria-label="Previous day">&larr;</button><label class="fld"><span>Date</span><input type="date" value="2026-12-05"></label><button class="btn-ghost sm" type="button" data-say="Only 05-Dec-2026 was captured from live." aria-label="Next day">&rarr;</button>`)}
${strip([['Date', '05-Dec-2026', 'Bhimtal Select'], ['Month-to-date given', '0', 'items sent so far this month'], ['Month-to-date received', '0', 'items back'], ['Overdue pending', '0', 'opening balance not cleared today'], ['Month-to-date cost', '₹0', 'Given × rate']])}
      <div class="ld-alert" role="status"><span class="ld-bang">!</span><p><b>Nothing logged for Bhimtal Select on 05-Dec-2026.</b> No one has entered a laundry handover for this day. Until someone fills the rows below and presses <b>Save</b>, this day counts as zero linen sent, so the monthly cost and vendor balance will be short.</p></div>
      <section class="card panel">
        <div class="mod-h"><div><h3>Linen movement</h3><p class="mt-note">Enter only today's handover slip quantities. Live balance and cost update row by row.</p></div></div>
        <div class="tbl-wrap"><table class="compact ld-t ld-trk" id="ld-trk"><thead><tr><th>Item</th><th>Rate</th><th>Open balance</th><th>Given today</th><th>Received today</th><th>Overdue</th><th>New balance</th><th>Today's cost</th></tr></thead><tbody>
${ITEMS.map(it => `          <tr data-rate="${it.r}"><td>${esc(it.n)}</td><td class="r num">₹${it.r}</td><td class="r num">0</td><td class="r"><input class="opx-in opx-num" type="number" min="0" placeholder="0" aria-label="${esc(it.n)} given today"></td><td class="r"><input class="opx-in opx-num" type="number" min="0" placeholder="0" aria-label="${esc(it.n)} received today"></td><td class="r num">0</td><td class="r num" data-nb>0</td><td class="r num" data-cost>₹0</td></tr>`).join('\n')}
        </tbody><tfoot><tr><td>Total</td><td></td><td class="r num">0</td><td class="r num" data-tg>0</td><td class="r num" data-tr>0</td><td class="r num">0</td><td class="r num" data-tnb>0</td><td class="r num" data-tc>₹0</td></tr></tfoot></table></div>
        <div class="ld-foot"><button class="btn-solid" type="button" data-rvm-x="Save">Save</button></div>
      </section>`);

/* ---------- 3. Calendar ---------- */
const WD = ['Tue','Wed','Thu','Fri','Sat','Sun','Mon'];
const DAYS = Array.from({ length: 31 }, (_, i) => [i + 1, WD[i % 7]]);
const dot = '<span class="ld-gr"><i>·</i><i>·</i></span>';
const vCal = view('op-ldcal', `${head('Calendar', 'Monthly calendar', `${propSel()}${monthSel()}`, 'Bhimtal Select · each day shows G (given) over R (received)')}
      <section class="card panel">
        <div class="tbl-wrap"><table class="compact ld-t ld-cal"><thead><tr><th>Item</th>${DAYS.map(([d, w]) => `<th><b>${d}</b><small>${w}</small></th>`).join('')}<th>Given</th><th>Received</th></tr></thead><tbody>
${ITEMS.map(it => `          <tr><td>${esc(it.n)}</td>${DAYS.map(() => `<td>${dot}</td>`).join('')}<td class="r num">0</td><td class="r num">0</td></tr>`).join('\n')}
        </tbody><tfoot><tr><td>Daily total</td>${DAYS.map(() => `<td>${dot}</td>`).join('')}<td class="r num">0</td><td class="r num">0</td></tr></tfoot></table></div>
        <p class="mt-note">· means nothing was logged for that day.</p>
      </section>`);

/* ---------- 4. Monthly summary ---------- */
const vSum = view('op-ldsum', `${head('Monthly summary', 'Monthly summary', monthSel(), 'Bhimtal Select · December 2026')}
${strip([['Opening (with vendor)', '0', 'at start of month'], ['Total given', '0', 'items sent to laundry'], ['Total received', '0', 'items back from laundry'], ['Closing (with vendor)', '0', 'rolls into next month'], ['Room nights', '130', 'eZee Sales Report'], ['Total cost', '₹0', '₹0 / room-night']], 'hr-k6')}
      <section class="card panel">
        <div class="mod-h"><h3>Item-wise breakdown</h3><button class="btn-ghost sm" type="button" data-rvm-x="Set opening balance">Set opening balance</button></div>
        <div class="tbl-wrap"><table class="compact ld-t"><thead><tr><th>Item</th><th>Rate</th><th>Opening</th><th>Given</th><th>Received</th><th>Closing</th><th>Cost</th></tr></thead><tbody>
${ITEMS.map(it => `          <tr><td>${esc(it.n)}</td><td class="r num">₹${it.r}</td><td class="r">${MISS}</td><td class="r">${MISS}</td><td class="r">${MISS}</td><td class="r">${MISS}</td><td class="r num">₹0</td></tr>`).join('\n')}
        </tbody><tfoot><tr><td>Total</td><td></td><td class="r num">0</td><td class="r num">0</td><td class="r num">0</td><td class="r num">0</td><td class="r num">₹0</td></tr></tfoot></table></div>
        <p class="mt-note">Opening for any month = Closing of the previous month (carried automatically). Only set the seed once at go-live or after a physical recount, using Set opening balance.</p>
      </section>`);

/* ---------- 5. Cross-property analytics ---------- */
const anaCell = v => v === '-' ? MISS : '₹' + v;
const W = 900, H = 260, PL = 44, PR = 30, PT = 12, PB = 28, YMAX = 600;
const x = i => PL + i * (W - PL - PR) / 11, y = v => PT + (H - PT - PB) * (1 - v / YMAX);
const drawn = ANA.filter(r => !NO_COST.includes(r.n));
const line = (m, cls, name) => { const pts = m.map((v, i) => v === '-' ? null : [x(i), y(+v)]); let d = '', pen = false;
  pts.forEach(p => { if (!p) { pen = false; return; } d += (pen ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1); pen = true; });
  return `<path class="${cls}" d="${d}" data-p="${esc(name)}"><title>${esc(name)}</title></path>`; };
const chart = `<svg class="ld-chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Laundry cost per room-night by property, January to December 2026">
${[0, 200, 400, 600].map(v => `<line class="ld-grid" x1="${PL}" x2="${W - PR}" y1="${y(v)}" y2="${y(v)}"/><text class="ld-ax" x="${PL - 6}" y="${y(v) + 4}" text-anchor="end">₹${v}</text>`).join('')}
${MONTHS.map((m, i) => `<text class="ld-ax" x="${x(i)}" y="${H - 8}" text-anchor="middle">${m}</text>`).join('')}
${drawn.map(r => line(r.m, 'ld-ln', r.n)).join('\n')}
${line(ANA_ORG.m, 'ld-ln ld-org', 'Org')}
</svg>`;
const vAna = view('op-ldana', `${head('Cross-property analytics', 'Cross-property analytics', `<label class="fld"><span>From</span><input type="month" value="2026-01"></label><label class="fld"><span>To</span><input type="month" value="2026-12"></label>`)}
${strip([['Properties in view', '21'], ['Total laundry cost', '₹28,75,739', '12 months'], ['Total room-nights', '70,265', 'across all properties'], ['Org cost / room-night', '₹40.93', 'laundry cost ÷ room-nights']], 'mt-k4')}
      <section class="card panel">
        <div class="mod-h"><h3>Property × month: cost per room-night</h3></div>
        <div class="tbl-wrap"><table class="compact ld-t ld-ana"><thead><tr><th>Property</th>${MONTHS.map(m => `<th>${m}</th>`).join('')}<th>Average</th><th>Room-nights</th></tr></thead><tbody>
${ANA.map(r => `          <tr><td>${esc(r.n)}</td>${r.m.map(v => `<td class="r num">${anaCell(v)}</td>`).join('')}<td class="r num">${anaCell(r.a)}</td><td class="r num">${r.rn === '-' ? MISS : r.rn}</td></tr>`).join('\n')}
        </tbody><tfoot><tr><td>Org</td>${ANA_ORG.m.map(v => `<td class="r num">₹${v}</td>`).join('')}<td class="r num">₹${ANA_ORG.a}</td><td class="r num">${ANA_ORG.rn}</td></tr></tfoot></table></div>
        <p class="mt-note">Missing means no cost or no room-nights were recorded for that month. If cost is recorded but room-nights are not, open the Daily tracker for that property and month and set Room nights.</p>
      </section>
      <section class="card panel">
        <div class="mod-h"><h3>Trend</h3><div class="pp-seg opx-seg" role="group" aria-label="Measure"><button type="button" class="on" aria-pressed="true">₹ / room-night</button><button type="button" data-say="Total cost per month was not captured from live.">Total cost</button><button type="button" data-say="Items given per month was not captured from live.">Items given</button></div></div>
        <div class="ld-chw">${chart}</div>
        <p class="mt-note">${drawn.length} of 21 properties drawn · ${NO_COST.length} have no laundry cost in this range. Click a name to follow one property.</p>
        <div class="ld-leg" id="ld-leg"><button type="button" class="chip nodot ld-org-chip" data-p="Org">Org</button>${drawn.map(r => `<button type="button" class="chip nodot" data-p="${esc(r.n)}">${esc(r.n)}</button>`).join('')}${NO_COST.map(n => `<span class="chip na nodot">${esc(n)} · no cost</span>`).join('')}</div>
      </section>`);

/* ---------- 6. Consumption / RN ---------- */
const sumDay = (row, i) => CRN.reduce((s, r) => { const v = r[row].split(',')[i]; return s + (/^[\d.]+$/.test(v) ? +v : 0); }, 0);
const totRN = [0, 1, 2, 3, 4, 5].map(i => sumDay(1, i)), totPG = [0, 1, 2, 3, 4, 5].map(i => sumDay(2, i));
const totPR = totRN.map((r, i) => r ? (totPG[i] / r).toFixed(1) : '0.0');
const crnRow = (v, i) => { const c = v.split(','); return c.map((x, j) => `<td class="r num${j === 5 ? ' ld-s' : ''}">${cellv(x === '-' ? '-' : /^\d{4,}$/.test(x) ? inr(x) : x)}</td>`).join(''); };
const vCrn = view('op-ldcrn', `${head('Consumption / RN', 'Daily pieces per property per room night', `<label class="fld"><span>Month</span><select><option>December 2026</option><option>November 2026</option><option>October 2026</option><option>September 2026</option><option>August 2026</option><option>July 2026</option><option>June 2026</option><option>May 2026</option><option>April 2026</option><option>March 2026</option><option>February 2026</option><option>January 2026</option></select></label>`)}
      <section class="card panel">
        <div class="tbl-wrap"><table class="compact ld-t ld-crn"><thead><tr><th>Property</th><th>Metric</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th class="ld-s">Σ Month</th></tr></thead><tbody>
${CRN.map(r => ['Room nights', 'Pieces given', 'Per-RN pieces'].map((lab, i) => `          <tr${i === 0 ? ' class="ld-g"' : ''}>${i === 0 ? `<td rowspan="3">${esc(r[0])}</td>` : ''}<td class="ld-m">${lab}</td>${crnRow(r[i + 1])}</tr>`).join('\n')).join('\n')}
        </tbody><tfoot>
          <tr class="ld-g"><td rowspan="3">All properties</td><td class="ld-m">Room nights</td>${totRN.map((v, j) => `<td class="r num${j === 5 ? ' ld-s' : ''}">${inr(v)}</td>`).join('')}</tr>
          <tr><td class="ld-m">Pieces given</td>${totPG.map((v, j) => `<td class="r num${j === 5 ? ' ld-s' : ''}">${inr(v)}</td>`).join('')}</tr>
          <tr><td class="ld-m">Per-RN pieces</td>${totPR.map((v, j) => `<td class="r num${j === 5 ? ' ld-s' : ''}">${v}</td>`).join('')}</tr>
        </tfoot></table></div>
        <p class="mt-note">Per-RN pieces is shown only for days that have both a room-night count and a pieces-given entry. Σ Month Per-RN = Σ Pieces ÷ Σ Room nights (weighted, not an average of daily averages). The All properties rows add up every property above.</p>
      </section>`);

/* ---------- 7. Custom period report ---------- */
const vRep = view('op-ldrep', `${head('Custom period report', 'Custom period report', `<label class="fld"><span>From</span><input type="date" value="2026-11-06"></label><label class="fld"><span>To</span><input type="date" value="2026-12-05"></label><button class="btn-ghost sm" type="button" data-rvm-x="Download CSV"><svg class="i ic-s"><use href="#down"/></svg>CSV</button><button class="btn-ghost sm" type="button" data-rvm-x="Print / PDF">Print / PDF</button>`, 'Bhimtal Select · 06-Nov-2026 to 05-Dec-2026 (30 days)')}
      <div class="pp-seg opx-seg" role="group" aria-label="Quick range" data-opx-seg><button type="button" aria-pressed="false">Last 7 days</button><button type="button" class="on" aria-pressed="true">Last 30 days</button><button type="button" aria-pressed="false">Last 90 days</button><button type="button" aria-pressed="false">This month</button><button type="button" aria-pressed="false">Last month</button></div>
${strip([['Total given', '0', 'items sent'], ['Total received', '0', 'items back'], ['Open balance', '0', 'not yet returned'], ['Total cost', '₹0', '0 room-nights, set them on the Daily tracker']], 'mt-k4')}
      <section class="card panel">
        <div class="mod-h"><h3>Item-wise breakdown</h3></div>
        <div class="tbl-wrap"><table class="compact ld-t"><thead><tr><th>Item</th><th>Rate</th><th>Given</th><th>Received</th><th>Open (CF)</th><th>Cost</th></tr></thead><tbody>
${ITEMS.map(it => `          <tr><td>${esc(it.n)}</td><td class="r num">₹${it.r}</td><td class="r">${MISS}</td><td class="r">${MISS}</td><td class="r">${MISS}</td><td class="r num">₹0</td></tr>`).join('\n')}
        </tbody><tfoot><tr><td>Total</td><td></td><td class="r num">0</td><td class="r num">0</td><td class="r num">0</td><td class="r num">₹0</td></tr></tfoot></table></div>
      </section>
      <section class="card panel">
        <div class="mod-h"><h3>Day-wise breakdown</h3></div>
        <div class="mt-empty">No entries in this period.</div>
      </section>`);

/* ---------- 8. Item catalogue ---------- */
const CATS = ['Bed Linen', 'Towels', 'Bath', 'Uniforms'];
const vItm = view('op-lditm', `${head('Item catalogue', 'Laundry item catalogue', propSel())}
      <section class="card panel">
        <div class="mod-h"><h3>Add new item</h3></div>
        <div class="ld-add"><label class="fld"><span>Item name</span><input type="text" placeholder="e.g. Sofa Cover"></label><label class="fld"><span>Price per wash (₹)</span><input type="number" placeholder="e.g. 15"></label><button class="btn-solid" type="button" data-rvm-x="Add item"><svg class="i ic-s"><use href="#plus"/></svg>Add item</button></div>
      </section>
      <section class="card panel">
        <div class="mod-h"><h3>Catalogue (${ITEMS.length})</h3></div>
        <div class="tbl-wrap"><table class="compact ld-t ld-itm"><thead><tr><th>Item</th><th>Category</th><th>Price per wash (₹)</th><th>Active</th><th></th></tr></thead><tbody>
${ITEMS.map(it => `          <tr><td><input class="opx-in" type="text" value="${esc(it.n)}" aria-label="Item name"></td><td><select class="opx-in" aria-label="${esc(it.n)} category">${CATS.map(c => `<option${c === it.c ? ' selected' : ''}>${c}</option>`).join('')}</select></td><td class="r"><input class="opx-in opx-num" type="number" value="${it.r}" aria-label="${esc(it.n)} price per wash"></td><td class="ld-c"><input class="opx-ck" type="checkbox" checked aria-label="${esc(it.n)} active"></td><td class="r"><button class="btn-ghost sm" type="button" data-rvm-x="Remove ${esc(it.n)}">Remove</button></td></tr>`).join('\n')}
        </tbody><tfoot><tr><td>Total</td><td>${ITEMS.length} items</td><td></td><td class="ld-c">${ITEMS.length} active</td><td></td></tr></tfoot></table></div>
        <p class="mt-note">The list order is managed automatically. The starter items keep their default order; anything you add lands at the end. Deactivate items you don't use instead of deleting them, so historical reports still show their name.</p>
      </section>`);

/* ---------- 9. Standard consumption ---------- */
const pick = `<div class="ld-pick"><select class="opx-in" aria-label="Pick item from catalogue"><option>Pick item from catalogue</option>${ITEMS.map(it => `<option>${esc(it.n)}</option>`).join('')}</select><button class="btn-ghost sm" type="button" data-rvm-x="Add item"><svg class="i ic-s"><use href="#plus"/></svg>Add item</button></div>`;
const VAR_ITEMS = ITEMS.map(i => i.n).sort();
const vStd = view('op-ldstd', `${head('Standard consumption', 'Standard laundry consumption', propSel())}
      <div class="pp-seg opx-seg" role="tablist" aria-label="Standard consumption" id="ld-stdseg"><button type="button" class="on" data-ldp="1" aria-selected="true">Linen rules</button><button type="button" data-ldp="2" aria-selected="false">Time-based rules</button><button type="button" data-ldp="3" aria-selected="false">Variance report</button></div>
      <div data-ldpanel="1">
        <section class="card panel">
          <div class="mod-h"><p class="mt-note ld-intro">Each guest gets a fresh set of linen on check-in, then a fresh set every N nights of stay. Set <b>Refresh every</b> and <b>Avg stay</b> per room type, then specify how many of each item ship out at every refresh.</p><div class="hlp-ctl"><button class="btn-ghost sm" type="button" data-rvm-x="Suggest Avg Stay from last 90 days">Suggest avg stay from last 90 days</button><button class="btn-solid sm" type="button" data-rvm-x="Save">Save</button></div></div>
        </section>
${ROOMTYPES.map(([t, n]) => `        <section class="card panel ld-rt">
          <div class="mod-h"><div><h3>${t}</h3><p class="mt-note">${n} room${n > 1 ? 's' : ''}</p></div><div class="ld-rtf"><label>Refresh every <input class="opx-in opx-num" type="number" placeholder="3"> nights</label><label>Avg stay <input class="opx-in opx-num" type="number" placeholder="2.0"> nights</label></div></div>
          <p class="mt-note">No items yet. Add the linen items that ship out for this room type below.</p>
          ${pick}
        </section>`).join('\n')}
        <p class="mt-note">Rough month estimate: assumes 100% occupancy, with days × rooms ÷ cadence × units in place of the avg-stay and refresh math. The Variance report uses the real eZee figures.</p>
      </div>
      <div data-ldpanel="2" hidden>
        <section class="card panel">
          <div class="mod-h"><p class="mt-note ld-intro">Pick non-linen items that ship out on a fixed schedule (uniforms, curtains, rugs, mats, robes) and set every N days, send M units. Linen items belong on the Linen rules tab.</p><button class="btn-solid sm" type="button" data-rvm-x="Save">Save</button></div>
          <div class="mt-empty">No time-based items yet. Add one from the catalogue below.</div>
          ${pick}
        </section>
      </div>
      <div data-ldpanel="3" hidden>
        <div class="hlp-ctl ld-vctl">${monthSel()}</div>
${strip([['Expected', '0', 'for December 2026'], ['Actual sent', '0', 'from Daily tracker'], ['Variance', '+0'], ['Cost variance', '₹0', 'actual ₹0 vs expected ₹0']], 'mt-k4')}
        <p class="mt-note">Check-ins source: ArrivalList (may undercount). Fix: set Avg stay (nights) per room type on the Linen rules tab.</p>
        <section class="card panel">
          <div class="mod-h"><div><h3>Item-level variance</h3><p class="mt-note">Sorted by absolute variance. Cells more than 20% off are highlighted.</p></div></div>
          <div class="tbl-wrap"><table class="compact ld-t"><thead><tr><th>Item</th><th>Expected (linen)</th><th>Expected (time)</th><th>Expected total</th><th>Actual</th><th>Δ</th><th>Δ %</th></tr></thead><tbody>
${VAR_ITEMS.map(n => `            <tr><td>${esc(n)}</td><td class="r">${MISS}</td><td class="r">${MISS}</td><td class="r">${MISS}</td><td class="r num">0</td><td class="r">${MISS}</td><td class="r">${MISS}</td></tr>`).join('\n')}
          </tbody><tfoot><tr><td>Total</td><td class="r">${MISS}</td><td class="r">${MISS}</td><td class="r">${MISS}</td><td class="r num">0</td><td class="r">${MISS}</td><td class="r">${MISS}</td></tr></tfoot></table></div>
        </section>
      </div>`);

/* ---------- insert views, sidebar, routing ---------- */
const anchor = '<main class="content view mtv opv" id="view-op-sop" hidden>';
once(anchor, vHub + vTrk + vCal + vSum + vAna + vCrn + vRep + vItm + vStd + '    ' + anchor, 'views anchor');

const PAGES = [['op-ld', 'Laundry hub'], ['op-ldtrk', 'Daily tracker'], ['op-ldcal', 'Calendar'], ['op-ldsum', 'Monthly summary'], ['op-ldana', 'Cross-property analytics'], ['op-ldcrn', 'Consumption / RN'], ['op-ldrep', 'Custom period report'], ['op-lditm', 'Item catalogue'], ['op-ldstd', 'Standard consumption']];
once(`        <a href="#op-overview" data-fv="op-overview">Overview</a>
        <a href="#op-sop" data-opsop="1" class="has-dd">`, `        <a href="#op-overview" data-fv="op-overview">Overview</a>
        <a href="#op-ld" data-opld="1" class="has-dd">Laundry<svg class="i dd"><use href="#chevd"/></svg></a>
        <div class="sub2" id="opld-sub" hidden>
${PAGES.map(([id, t]) => `          <a href="#${id}" data-fv="${id}">${t}</a>`).join('\n')}
        </div>
        <a href="#op-sop" data-opsop="1" class="has-dd">`, 'sidebar');
once(`const OPVIEWS = {'op-overview':'view-op-overview', `, `const OPVIEWS = {'op-overview':'view-op-overview', ${PAGES.map(([id]) => `'${id}':'view-${id}'`).join(', ')}, `, 'OPVIEWS');
once(`const SUBS = [['opsop-sub',`, `const SUBS = [['opld-sub','[data-opld]',h => ${JSON.stringify(PAGES.map(p => p[0]))}.includes(h)], ['opsop-sub',`, 'SUBS');
once(`'op-overview':"MMS Operations Command Center"`, `'op-overview':"MMS Operations Overview", ${PAGES.map(([id, t]) => `'${id}':"MMS Laundry ${t}"`).join(', ')}`, 'titles');

/* ---------- Overview Laundry card opens the hub ---------- */
once(`<button class="btn-ghost sm" type="button" data-opx-na="Laundry">Open</button>`, `<a class="btn-ghost sm" href="#op-ld">Open Laundry</a>`, 'overview card');

/* ---------- CSS ---------- */
once('</style>', `/* fix95: Operations > Laundry */
.ldv .hlp-kpis em{white-space:nowrap}
.ld-cards{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}
.card.panel.ld-card{display:flex;flex-direction:row;gap:14px;align-items:flex-start;margin:0;color:var(--ink);text-decoration:none}
.ld-card:hover{border-color:var(--icon-blue)}
.ld-ic{flex:none;width:40px;height:40px;display:grid;place-items:center;border-radius:var(--r-10);background:var(--pale);color:var(--icon-blue)}
.ld-card>div{min-width:0;flex:1}
.ld-ch{display:flex;align-items:center;justify-content:space-between;gap:10px}
.ld-ch b{font-size:var(--fs-15);font-weight:var(--fw-semibold)}
.ld-card p{margin:6px 0 10px;font-size:var(--fs-13);color:var(--muted)}
.ld-go{font-size:var(--fs-13);font-weight:var(--fw-semibold);color:var(--icon-blue)}
.ld-t th{text-align:center}
.ld-t th:first-child{text-align:left}
.ld-t td{white-space:nowrap}
.ld-t tfoot td{font-weight:var(--fw-semibold);color:var(--ink);border-top:1px solid var(--border)}
.ld-miss{color:var(--faint)}
.ld-alert{display:flex;gap:12px;align-items:flex-start;padding:12px 16px;border:1px solid var(--act-fg);border-radius:var(--r-12);background:var(--act-bg)}
.ld-alert p{margin:0;font-size:var(--fs-13);color:var(--act-fg)}
.ld-bang{flex:none;width:24px;height:24px;display:grid;place-items:center;border-radius:var(--r-round);background:var(--act-fg);color:var(--on-accent);font-weight:var(--fw-bold)}
.ld-foot{display:flex;justify-content:flex-end;margin-top:12px}
.ld-trk .opx-in.opx-num{width:90px}
.ld-cal{table-layout:fixed}
.ld-cal th,.ld-cal td{padding:4px 1px;text-align:center}
#view-op-ldcal .ld-cal th:first-child,#view-op-ldcal .ld-cal td:first-child{width:140px;max-width:none;padding-left:10px !important;text-align:left;overflow:hidden;text-overflow:ellipsis}
.ld-cal th:nth-last-child(-n+2),.ld-cal td:nth-last-child(-n+2){width:76px;padding-right:10px;text-align:right}
.ld-cal th b,.ld-cal th small{display:block;font-size:var(--fs-10);line-height:1.2}
.ld-cal th small{font-weight:var(--fw-medium);text-transform:none}
.ld-gr{display:flex;flex-direction:column;line-height:1.1;color:var(--faint)}
.ld-gr i{font-style:normal}
.ld-ana th,.ld-ana td{padding-left:5px;padding-right:5px;font-size:var(--fs-12)}
.ld-ana th{white-space:normal}
.ld-chw{width:100%}
.ld-chart{display:block;width:100%;height:auto}
.ld-grid{stroke:var(--line)}
.ld-ax{font-size:var(--fs-11);fill:var(--muted)}
.ld-ln{fill:none;stroke:var(--border-strong);stroke-width:1.5}
.ld-ln.ld-org{stroke:var(--accent);stroke-width:2.5}
.ld-chart.ld-hl .ld-ln{opacity:.25}
.ld-chart.ld-hl .ld-ln.on{opacity:1;stroke:var(--icon-blue);stroke-width:3}
.ld-leg{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}
.ld-leg button.chip{cursor:pointer;border:1px solid var(--border);background:var(--surface)}
.ld-leg button.chip.on{border-color:var(--icon-blue);color:var(--icon-blue)}
.ld-crn .ld-s{background:var(--surface-2);font-weight:var(--fw-semibold)}
.ld-crn tr.ld-g td{border-top:1px solid var(--border)}
#view-op-ldcrn .ld-crn td.ld-m{padding-left:var(--table-pad-x) !important;color:var(--muted)}
.ld-add{display:flex;align-items:flex-end;gap:12px}
.ld-add .fld{flex:1}
.ld-itm .opx-in{min-width:160px}
.ld-itm .opx-in.opx-num{min-width:0;width:90px}
.ld-c{text-align:center}
.ld-intro{margin:0;max-width:760px}
.ld-rt .mod-h{margin-bottom:6px}
.ld-rtf{display:flex;gap:16px;font-size:var(--fs-13);color:var(--muted)}
.ld-rtf label{display:flex;align-items:center;gap:6px;white-space:nowrap}
.ld-rtf .opx-in.opx-num{width:70px}
.ld-pick{display:flex;gap:8px;margin-top:10px}
.ld-pick select{flex:1}
.ld-vctl{justify-content:flex-end}
.ldv>.pp-seg{width:fit-content}
</style>`, 'style end');

/* ---------- JS ---------- */
once('/* ---------- Founder area tabs ---------- */', `/* ---------- Operations > Laundry (fix95) ---------- */
(() => {
  const inr = n => n.toLocaleString('en-IN');
  const trk = document.getElementById('ld-trk');
  if (trk) trk.addEventListener('input', () => { let tg = 0, tr = 0, tnb = 0, tc = 0;
    trk.querySelectorAll('tbody tr').forEach(r => { const [g, rc] = [...r.querySelectorAll('input')].map(i => +i.value || 0), rate = +r.dataset.rate;
      const nb = g - rc, c = g * rate; r.querySelector('[data-nb]').textContent = inr(nb); r.querySelector('[data-cost]').textContent = '₹' + inr(c);
      tg += g; tr += rc; tnb += nb; tc += c; });
    trk.querySelector('[data-tg]').textContent = inr(tg); trk.querySelector('[data-tr]').textContent = inr(tr);
    trk.querySelector('[data-tnb]').textContent = inr(tnb); trk.querySelector('[data-tc]').textContent = '₹' + inr(tc); });
  const seg = document.getElementById('ld-stdseg');
  if (seg) seg.addEventListener('click', e => { const b = e.target.closest('button[data-ldp]'); if (!b) return;
    seg.querySelectorAll('button').forEach(x => { const on = x === b; x.classList.toggle('on', on); x.setAttribute('aria-selected', on); });
    document.querySelectorAll('#view-op-ldstd [data-ldpanel]').forEach(p => { p.hidden = p.dataset.ldpanel !== b.dataset.ldp; }); });
  const leg = document.getElementById('ld-leg'), ch = document.querySelector('#view-op-ldana .ld-chart');
  if (leg && ch) leg.addEventListener('click', e => { const b = e.target.closest('button[data-p]'); if (!b) return;
    const on = !b.classList.contains('on'); leg.querySelectorAll('button').forEach(x => x.classList.toggle('on', on && x === b));
    ch.classList.toggle('ld-hl', on); ch.querySelectorAll('.ld-ln').forEach(l => l.classList.toggle('on', on && l.dataset.p === b.dataset.p)); });
})();
/* ---------- Founder area tabs ---------- */`, 'js anchor');

fs.writeFileSync(file, h);
console.log('fix95 ok: pages', PAGES.length);
