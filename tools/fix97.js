// fix97: Finance module, batch 1 (5 Dec 2026). New FINANCE section after Audit with the "Finance" item:
// Overview (live /finance tiles), Payments group (6 pages) and Banking group (4 pages), copied from live MS (look only).
// Person names (requesters, individual vendors, guests) are made-up placeholders; business vendor names, codes and amounts are as on live.
// Later batches add Dashboards, Reconciliation, Purchasing, Bills & expenses, Franchise billing and Setup.
// Usage: node tools/fix97.js mms-home.html   (refuses to run twice)
const fs = require('fs');
const file = process.argv[2] || 'mms-home.html';
let h = fs.readFileSync(file, 'utf8');
if (h.includes('id="view-fn-overview"')) { console.error('fix97 already applied'); process.exit(1); }
const once = (from, to, label) => {
  const n = h.split(from).length - 1;
  if (n !== 1) throw new Error(`${label}: expected 1 match, found ${n}`);
  h = h.replace(from, () => to);
};
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const D = '-';

// ---------- shared bits ----------
const head = (crumb, title, note, ctl = '') => `      <section class="f-head">
        <div><div class="crumb">Finance <span>/</span> ${crumb}</div><h1>${title}</h1>${note ? `<p class="mt-note">${note}</p>` : ''}</div>${ctl ? `
        <div class="hlp-ctl">${ctl}</div>` : ''}
      </section>`;
const sel = (label, opts) => `<label class="fld"><span>${label}</span><select>${opts.map(o => `<option>${esc(o)}</option>`).join('')}</select></label>`;
const inp = (label, type, ph, val = '') => `<label class="fld"><span>${label}</span><input type="${type}"${ph ? ` placeholder="${esc(ph)}"` : ''}${val ? ` value="${val}"` : ''}></label>`;
const PROPS = ['All properties', 'Goa Luxuria', 'Gokarna Luxuria', 'Jaipur Hostel', 'Sisodia Bagh', 'Rishikesh Select', 'Udaipur Luxuria'];
const dayNav = label => `<div class="fn-day"><span class="fn-lbl">${label}</span><div class="fn-dayrow"><button class="btn-ghost sm" type="button" data-say="Previous day: only 05-Dec-2026 was captured from live.">&lsaquo; Previous</button><input class="opx-in" type="date" value="2026-12-05" aria-label="${label}"><button class="btn-ghost sm" type="button" data-say="Next day: only 05-Dec-2026 was captured from live.">Next &rsaquo;</button></div></div>`;
const filters = (dateLabel, extra) => `      <section class="card panel fn-filters">
        <div class="hlp-ctl">${dayNav(dateLabel)}${sel('Month', ['Choose month', 'December 2026', 'November 2026'])}${extra}</div>
        <div class="pp-seg opx-seg fn-seg" role="group" aria-label="Dates" data-opx-seg><button type="button" class="on" aria-pressed="true">Today</button><button type="button" aria-pressed="false">All dates</button></div>
      </section>`;
const table = (cls, heads, rows, foot) => `<div class="tbl-wrap"><table class="compact ${cls}"><thead><tr>${heads.map(([t, r]) => `<th${r ? ' class="r"' : ''}>${t}</th>`).join('')}</tr></thead>
          <tbody>${rows.join('\n          ')}</tbody>${foot ? `<tfoot><tr>${foot}</tr></tfoot>` : ''}</table></div>`;
const vp = (v, p) => `<b class="fn-v">${esc(v)}</b><small class="fn-s">${esc(p)}</small>`;
const status = (t, sub) => `<span class="fn-st">${esc(t)}</span>${sub ? `<small class="fn-s">${esc(sub)}</small>` : ''}`;
const open = () => `<button class="btn-ghost sm" type="button" data-say="Request details were not captured from live.">Open</button>`;
const view = (id, body) => `    <main class="content view mtv fnv" id="view-${id}" hidden>
${body}
    </main>`;

// ---------- Overview (live /finance shows these tiles for this role) ----------
const TILES = [['wallet', 'Payment requests', '#fn-fa'], ['card', 'Banking &amp; reconciliation', '#fn-dr'], ['cart', 'Purchasing', ''], ['file', 'Bills &amp; expenses', ''],
  ['building', 'Franchise billing', ''], ['pay', 'Payment queue', '#fn-tbp'], ['msg', 'My payment requests', '#fn-my']];
const vOverview = view('fn-overview', `${head('Overview', 'Finance', 'Pick an area. Dashboards (Reconciliation overview, Payment stages) were not visible to the account used for the live capture.')}
      <div class="ld-cards fn-cards">
${TILES.map(([ic, t, href]) => `        <a class="card panel ld-card" href="${href || '#'}"${href ? '' : ` data-say="The ${t.replace('&amp;', 'and')} pages have not been designed yet."`}><span class="ld-ic"><svg class="i"><use href="#${ic}"/></svg></span><div><div class="ld-ch"><b>${t}</b></div><span class="ld-go">Open &rarr;</span></div></a>`).join('\n')}
      </div>`);

// ---------- Payments ----------
const payExtra = `${inp('Vendor name / code', 'search', 'Type a name or VEN code')}${sel('Property', PROPS)}${sel('Payment type', ['All types', 'Final', 'Advance', 'On account'])}${sel('Payment date type', ['All', 'Daily', 'Weekly'])}`;
const FA = [['PAY-2612-075', 'Samrathal Bharat Gas', 'Gas cylinder', 'VEN00578', 'Goa Luxuria', 'Aarav Mehta · 5 Dec, 10:59 AM', '₹46,400', '₹43,470', '5 Dec, 10:59 AM'],
  ['PAY-2612-074', 'Ramesh Yadav', 'KHAAD', 'VEN01746', 'Sisodia Bagh', 'Kunal Joshi · 4 Dec, 3:12 PM', '₹10,400', '₹10,400', '4 Dec, 3:12 PM'],
  ['PAY-2612-073', 'Sudha Sales Corporation', 'ABC fire extinguisher refilling', 'VEN00430', 'Sisodia Bagh', 'Kunal Joshi · 4 Dec, 3:10 PM', '₹16,047', '₹0', '4 Dec, 3:10 PM']];
const faHeads = [['', 0], ['Code', 0], ['Vendor · Purpose', 0], ['Vendor code', 0], ['Property · Requested by', 0], ['Amount (₹)', 1], ['Balance amount', 1], ['Payment type', 0], ['Files', 0], ['Status', 0], ['', 0]];
const vFa = view('fn-fa', `${head('Payments <span>/</span> Finance approval', 'Finance approval', 'Payment requests waiting for Finance')}
${filters('Raised on', payExtra)}
      <section class="card panel">
        <div class="mod-h"><div><h3>Waiting for Finance · 05-Dec-2026 (3)</h3><p class="mt-note">05-Dec-2026 · 3 requests. 1 more on other dates.</p></div>
          <div class="hlp-ctl"><span class="mt-note" data-fn-cnt>0 of 3 selected</span><input class="opx-in fn-note" type="text" placeholder="Note (optional)" aria-label="Note"><button class="btn-solid" type="button" data-rvm-x="Approve selected">Approve selected</button></div></div>
        ${table('fn-t', faHeads, FA.map(r => `<tr><td><input type="checkbox" class="opx-ck" data-fn-ck aria-label="Select ${r[0]}"></td><td class="num">${r[0]}</td><td>${vp(r[1], r[2])}</td><td class="num">${r[3]}</td><td>${vp(r[4], r[5])}</td><td class="r num">${r[6]}</td><td class="r num">${r[7]}</td><td>${vp('Final', 'Daily')}</td><td>1 file</td><td>${status('Waiting for Finance approval', 'Finance got it ' + r[8])}</td><td>${open()}</td></tr>`),
  `<td></td><td>Total</td><td>3 requests</td><td></td><td></td><td class="r num">₹72,847</td><td class="r num">₹53,870</td><td></td><td></td><td></td><td></td>`)}
      </section>`);

const vBch = view('fn-bch', `${head('Payments <span>/</span> Business Control Head', 'Business Control Head', 'Requests Finance approved, waiting for the Business Control Head')}
${filters('Finance approved on', payExtra)}
      <section class="card panel">
        <div class="mod-h"><div><h3>Waiting for Business Control Head · 05-Dec-2026 (0)</h3><p class="mt-note">05-Dec-2026 · 0 requests</p></div></div>
        ${table('fn-t', [['Code', 0], ['Vendor · Purpose', 0], ['Vendor code', 0], ['Property · Requested by', 0], ['Amount (₹)', 1], ['Balance amount', 1], ['Payment type', 0], ['Files', 0], ['Finance approved on', 0]],
  ['<tr><td colspan="9"><div class="mt-empty">No payment requests on 05-Dec-2026.</div></td></tr>'], `<td>Total</td><td>0 requests</td><td></td><td></td><td class="r num">₹0</td><td class="r num">₹0</td><td></td><td></td><td></td>`)}
      </section>`);

const vTbp = view('fn-tbp', `${head('Payments <span>/</span> Payment to be processed', 'Payment to be processed', '1 request · 1 of 1 ticked', `<button class="btn-ghost sm" type="button" data-rvm-x="Export to Excel">Export to Excel</button>`)}
      <section class="card panel">
        <div class="mod-h"><h3>To be processed (1)</h3></div>
        ${table('fn-t', [['', 0], ['Code', 0], ['Vendor · Purpose', 0], ['Property · Requested by', 0], ['Amount (₹)', 1], ['Approved on', 0], ['', 0]],
  [`<tr><td><input type="checkbox" class="opx-ck" checked aria-label="Select PAY-2611-220"></td><td class="num">PAY-2611-220</td><td>${vp('John Bakery · VEN01519', 'Bakery payment')}</td><td>${vp('Goa Luxuria', 'Aarav Mehta · 26 Nov, 6:13 PM')}</td><td class="r num">₹7,075</td><td>${status('27-Nov-2026', 'Waiting for payment')}</td><td>${open()}</td></tr>`],
  `<td></td><td>Total</td><td>1 request</td><td></td><td class="r num">₹7,075</td><td></td><td></td>`)}
      </section>`);

const PEND = [['PAY-2612-075', 'Samrathal Bharat Gas · VEN00578', 'Gas cylinder', 'Goa Luxuria', 'Aarav Mehta', '46,400', 'Waiting for Finance approval'],
  ['PAY-2612-074', 'Ramesh Yadav · VEN01746', 'KHAAD', 'Sisodia Bagh', 'Kunal Joshi', '10,400', 'Waiting for Finance approval'],
  ['PAY-2612-073', 'Sudha Sales Corporation · VEN00430', 'ABC fire extinguisher refilling', 'Sisodia Bagh', 'Kunal Joshi', '16,047', 'Waiting for Finance approval'],
  ['PAY-2611-220', 'John Bakery · VEN01519', 'Bakery payment', 'Goa Luxuria', 'Aarav Mehta', '7,075', 'Waiting for payment'],
  ['PAY-2611-067', 'Sahid Dinesh Filling Station · VEN00064', 'Diesel payment', 'Rishikesh Select Mohanchatti', 'Rohan Negi', '48,500', 'Waiting for Finance approval']];
const vPend = view('fn-pend', `${head('Payments <span>/</span> Pending', 'Pending', '5 pending · Total ₹1,28,422')}
      <section class="card panel">
        ${table('fn-t', [['Code', 0], ['Vendor · Purpose', 0], ['Property', 0], ['Raised by', 0], ['Amount (₹)', 1], ['Status', 0]],
  PEND.map(r => `<tr><td class="num">${r[0]}</td><td>${vp(r[1], r[2])}</td><td>${r[3]}</td><td>${r[4]}</td><td class="r num">${r[5]}</td><td>${r[6]}</td></tr>`),
  `<td>Total</td><td>5 requests</td><td></td><td></td><td class="r num">1,28,422</td><td></td>`)}
      </section>`);

const PAID = [['PAY-2612-072', 'Chai Lyo · VEN01166', 'Test', 'Head Office', 'Vikas Arora · 4 Dec, 1:05 PM', '₹100', '2368'],
  ['PAY-2612-071', 'Jain IT Solution · VEN01198', 'JB04: Jaipur B Wing Project', 'Jaipur Hostel', 'Neha Kapoor · 4 Dec, 11:50 AM', '₹15,694', ''],
  ['PAY-2612-070', 'Vishal Enterprises · VEN01654', 'RH04: Rishikesh Hostel', 'Moustache Hostel Tapovan, Rishikesh', 'Neha Kapoor · 4 Dec, 11:41 AM', '₹1,00,000', '3898'],
  ['PAY-2612-069', 'Aditya Verma · VEN01733', 'Singer: Jaipur Hostel', 'Jaipur Hostel', 'Imran Sheikh · 4 Dec, 11:23 AM', '₹19,900', '3897'],
  ['PAY-2612-068', 'Karan Malhotra · VEN01748', 'Model: Jim Corbett photoshoot', 'Moustache Luxuria Jim Corbett', 'Imran Sheikh · 4 Dec, 11:22 AM', '₹13,900', '3895'],
  ['PAY-2612-067', 'S R Goyal &amp; Co. · VEN00182', 'Fees', 'Head Office', 'Vikas Arora · 4 Dec, 9:29 AM', '₹81,000', ''],
  ['PAY-2612-066', 'Kimirica Hunter International · VEN00141', 'On account', 'Head Office', 'Vikas Arora · 3 Dec, 5:42 PM', '₹5,50,000', '3891'],
  ['PAY-2612-065', 'Frill Hospitality Pvt Ltd · VEN01482', 'Vendor payment', 'Head Office', 'Vikas Arora · 3 Dec, 5:40 PM', '₹91,079', '3888'],
  ['PAY-2612-064', 'Suresh Naik · VEN01727', 'Coconut purchase', 'Gokarna Luxuria', 'Manoj Rao · 3 Dec, 3:28 PM', '₹859', '3886'],
  ['PAY-2612-063', 'Vedika Enterprises · VEN01716', 'Electrical items purchase', 'Gokarna Luxuria', 'Manoj Rao · 3 Dec, 3:27 PM', '₹640', '3884'],
  ['PAY-2612-061', 'R K Hegde · VEN01611', 'Purchase of vegetables and fruits', 'Gokarna Luxuria', 'Manoj Rao · 3 Dec, 3:07 PM', '₹10,225', '2370'],
  ['PAY-2612-060', 'Suma Luminex · VEN01633', 'Gas cylinder purchase', 'Gokarna Luxuria', 'Manoj Rao · 3 Dec, 3:03 PM', '₹14,490', '3882'],
  ['PAY-2612-057', 'Print Craft · VEN01505', 'Branding items: Jaipur Hostel Wing B', 'Jaipur Hostel', 'Imran Sheikh · 3 Dec, 2:29 PM', '₹25,067', '2422'],
  ['PAY-2612-056', 'Print Craft · VEN01505', 'Brand items: Tapovan Hostel', 'Moustache Hostel Tapovan, Rishikesh', 'Imran Sheikh · 3 Dec, 2:27 PM', '₹25,012', '2367'],
  ['PAY-2611-218', 'Om Sai Lights · VEN01175', 'Purchased for the restaurant of Select Rishikesh', 'Rishikesh Select', 'Harpreet Singh · 4 Dec, 11:43 AM', '₹1,860', '3899']];
const vPaid = view('fn-paid', `${head('Payments <span>/</span> Paid', 'Paid', 'Payments marked paid, with the bank reference')}
${filters('Paid on', sel('Requested by', ['All people', 'Aarav Mehta', 'Imran Sheikh', 'Kunal Joshi', 'Manoj Rao', 'Neha Kapoor', 'Vikas Arora']))}
      <section class="card panel">
        <div class="mod-h"><div><h3>Paid · 05-Dec-2026 (15)</h3><p class="mt-note">05-Dec-2026 · 15 requests</p></div></div>
        ${table('fn-t', [['Code', 0], ['Vendor · Purpose', 0], ['Property · Requested by', 0], ['Amount (₹)', 1], ['Paid on · Reference', 0], ['', 0]],
  PAID.map(r => `<tr><td class="num">${r[0]}</td><td>${vp(r[1], r[2])}</td><td>${vp(r[3], r[4])}</td><td class="r num">${r[5]}</td><td>${status('05-Dec-2026 · Paid', r[6] ? 'ref ending ' + r[6] : 'ref hidden on live')}</td><td>${open()}</td></tr>`),
  `<td>Total</td><td>15 requests</td><td></td><td class="r num">₹9,49,826</td><td></td><td></td>`)}
      </section>`);

const vMy = view('fn-my', `${head('Payments <span>/</span> My payment requests', 'My payment requests', 'Requests you raised', `<button class="btn-solid" type="button" data-rvm-x="New request"><svg class="i"><use href="#plus"/></svg>New request</button>`)}
      <section class="card panel fn-filters">
        <div class="hlp-ctl">${sel('Month', ['Choose month', 'December 2026', 'November 2026'])}<span class="mt-note">or</span>${inp('From', 'date', '', '2026-12-05')}${inp('To', 'date', '', '2026-12-05')}<button class="btn-ghost sm" type="button" data-say="Only the empty list for this account was captured from live.">Show</button>${sel('Status', ['All', 'Waiting', 'Approved', 'Paid', 'Cancelled'])}</div>
        <p class="mt-note">0 requests</p>
      </section>
      <section class="card panel">
        ${table('fn-t', [['Code', 0], ['Vendor · Purpose', 0], ['Property', 0], ['Raised on', 0], ['Amount (₹)', 1], ['Status', 0], ['Cancel', 0]],
  ['<tr><td colspan="7"><div class="mt-empty">No requests yet. Click New request to raise your first one.</div></td></tr>'], `<td>Total</td><td>0 requests</td><td></td><td></td><td class="r num">₹0</td><td></td><td></td>`)}
      </section>`);

// ---------- Banking ----------
// Daily Receipts posting grid: per property, Hotel (Absolute) and Restaurant (Optimus) journals, days 1-4 Dec.
const G = `Goa Luxuria|1|✓A ✓A ! ✕|✓A ✓ ! ✕
Gokarna Luxuria|1|✓A ✓A ! ✕|✓A ✓A - ✕
Jaipur Hostel|1|✓A ✓A ✓A ✕|✓ ✓A ! ✕
Kings Abode Ranakpur|1|✓ ✓A ! -|✓ ✓A ! ✕
Mcleodganj Select|1|✓A ✓A ✓A ✕|- ✓A ✓A ✕
Moustache Hostel Tapovan, Rishikesh|0|✕ ✕ ✕ ✕|
Moustache Luxuria Jim Corbett|1|- ⚠ ⚠ ✕|- - - ✕
Mussoorie Select|1|✓A ✓ ✓A ✕|✓A ✓A ✓A ✕
Nainital Select|1|✓A ✓A ✓A ✕|- ✓A - ✕
Ranthambore|1|✓A ! ✓A ✕|- - - ✕
Rishikesh Luxuria|0|✕ ✕ ✕ ✕|✕ ✕ ✕ ✕
Rishikesh Riverside|1|✓A ✓ ✓A ✕|- - ✓A ✕
Rishikesh Select|1|✓ ✓A ✓A ✕|- - - ✕
Rishikesh Select Mohanchatti|1|✓A ! ✓A ✕|✓A - - ✕
Sisodia Bagh|1|✓A - ✓A ✕|- - ✓A ✕
Udaipur Luxuria|1|✓A ✓A ! ✕|✓A ✓A ! ✕
Udaipur Select Haridasji|1|✓A ✓A ✓A ✕|- ✓A ✓A ✕
Udaipur Verandah|1|✓ ✓ ✓A ✕|✓ ✓ ✓A ✕`.split('\n').map(l => l.split('|'));
const miss = cells => cells.filter(c => c === '✕' || c === '!' || c === '⚠').length;
const cell = c => `<td class="fn-c${c === '✕' || c === '⚠' ? ' bad' : c === '-' ? ' miss' : ''}">${c}</td>`;
const grid = [];
G.forEach(([p, ap, hot, res]) => {
  const jr = [['Hotel · Absolute', hot], ...(res ? [['Restaurant · Optimus', res]] : [])];
  jr.forEach(([j, s], i) => { const c = s.split(' ');
    grid.push(`<tr>${i === 0 ? `<td rowspan="${jr.length}">${vp(p, 'Auto-post D-2 ' + (ap === '1' ? 'on' : 'off'))}</td>` : ''}<td>${j}</td>${c.map(cell).join('')}<td class="r num">${miss(c)}</td></tr>`); });
});
const AP = [['Jaipur Hostel', 'Done · 2 checked', [
  ['3 Dec', 'Hotel', '✓A', 'RCPT/2026-12-03 · Paytm 10 of 10 · Airpay 2 of 2 matched exactly', [['Dr Paytm Control Account (1141.0002)', '₹8,715.65'], ['Dr Cash (1110.0002)', '₹4,441.45'], ['Dr Airpay (1142.0002)', '₹346.33'], ['Cr Customer Control Account (1250.01.0002)', '₹13,503.43']], 'Auto-post · 07:38 am', ''],
  ['3 Dec', 'Restaurant', '!', 'Not auto-posted: restaurant Paytm off by ₹3,735.00', [], 'Auto-post', 'Open day']],
  'Total · 2 of 2 checked · 1 posted · 1 skipped · 0 failed · 0 undone', '₹13,503.43'],
  ['Gokarna Luxuria', 'Done · 4 checked', [
  ['30 Nov', 'Restaurant', '!', 'Not posted: no restaurant receipts', [], 'Auto-post', 'Open day'],
  ['2 Dec', 'Hotel', '✓A', 'RCPT/2026-12-02 · Paytm 7 of 7 · Airpay 7 of 7 matched exactly', [['Dr Paytm Control Account (1141.0020)', '₹23,441.45'], ['Dr Airpay (1142.0529)', '₹15,075.81'], ['Cr Customer Control Account (1250.01.0017)', '₹38,517.26']], 'Auto-post · 07:38 am', ''],
  ['3 Dec', 'Hotel', '!', 'Not auto-posted: Paytm 8 of 11 matched', [], 'Auto-post', 'Open day'],
  ['3 Dec', 'Restaurant', '!', 'Not posted: no restaurant receipts', [], 'Auto-post', 'Open day']],
  'Total · 4 of 4 checked · 1 posted · 3 skipped · 0 failed · 0 undone', '₹38,517.26'],
  ['Sisodia Bagh', 'Done · 8 checked', [
  ...['27 Nov', '28 Nov', '29 Nov', '1 Dec'].map(d => [d, 'Restaurant', '!', 'Not posted: no restaurant receipts', [], 'Auto-post', 'Open day']),
  ['2 Dec', 'Hotel', '!', 'Not posted: nothing to post', [], 'Auto-post', 'Open day'],
  ['2 Dec', 'Restaurant', '!', 'Not posted: no restaurant receipts', [], 'Auto-post', 'Open day'],
  ['3 Dec', 'Hotel', '✓A', 'RCPT/2026-12-03 · Airpay 1 of 1 matched exactly', [['Dr Airpay (1142.0524)', '₹3,346.43'], ['Cr Customer Control Account (1250.01.0016)', '₹3,346.43']], 'Auto-post · 07:40 am', ''],
  ['3 Dec', 'Restaurant', '✓A', 'OPT-RCPT/2026-12-03 · Optimus Paytm 1 bill ₹1,062.00 = restaurant-counter Paytm, 1 payment ₹1,062.00', [['Dr Paytm Control Account (1141.0019)', '₹1,062.00'], ['Cr Customer Control Account (1250.01.0016)', '₹1,062.00']], 'Auto-post · 07:40 am', '']],
  'Total · 8 of 8 checked · 2 posted · 6 skipped · 0 failed · 0 undone', '₹4,408.43'],
  ['Moustache Luxuria Jim Corbett', 'Done · 8 checked', [
  ...['27 Nov', '28 Nov', '29 Nov', '30 Nov', '1 Dec', '2 Dec'].map(d => [d, 'Restaurant', '!', 'Not posted: no restaurant receipts', [], 'Auto-post', 'Open day']),
  ['3 Dec', 'Hotel', '⚠', 'Auto-post failed: Zoho setup is missing', [], 'Auto-post', 'Open day'],
  ['3 Dec', 'Restaurant', '!', 'Not posted: no restaurant receipts', [], 'Auto-post', 'Open day']],
  'Total · 8 of 8 checked · 0 posted · 7 skipped · 1 failed · 0 undone', '₹0.00']];
const apRows = rows => rows.map(([d, j, r, det, acc, by, act]) => {
  const first = acc[0] || [D, D], rest = acc.slice(1), span = acc.length > 1 ? ` rowspan="${acc.length}"` : '';
  const actCell = act ? `<button class="btn-ghost sm" type="button" data-say="Day details were not captured from live.">${act}</button>` : '';
  return `<tr><td${span}>${d}</td><td${span}>${j}</td><td${span} class="fn-c${r === '⚠' ? ' bad' : ''}">${r}</td><td${span} class="wrap">${esc(det)}</td><td>${esc(first[0])}</td><td class="r num">${first[1]}</td><td${span}>${by}</td><td${span}>${actCell}</td></tr>`
    + rest.map(([a, v]) => `<tr><td>${esc(a)}</td><td class="r num">${v}</td></tr>`).join('');
}).join('\n          ');
const vDr = view('fn-dr', `${head('Banking <span>/</span> Daily Receipts', 'Daily Receipts', 'Zoho posting of each day\'s hotel and restaurant receipts. The daily job auto-posts two days back (D-2) at 7:30 am.', `${inp('Date', 'date', '', '2026-12-04')}<button class="btn-ghost sm" type="button" data-rvm-x="Refresh">&#8635; Refresh</button><button class="btn-ghost sm" type="button" data-say="The Zoho posting log was not captured from live.">Zoho Posting Log</button>${sel('Month', ['December 2026', 'November 2026'])}`)}
      <section class="card panel">
        <div class="mod-h"><div><h3>Posting status · December 2026</h3><p class="mt-note">✓A auto-posted · ✓ posted by hand · ! skipped · ⚠ failed · ✕ not posted · - nothing to post</p></div></div>
        ${table('fn-t fn-grid', [['Property', 0], ['Journal', 0], ['1 Tue', 0], ['2 Wed', 0], ['3 Thu', 0], ['4 Fri', 0], ['Missing', 1]], grid,
  `<td colspan="2">Total · posted of 35 journals</td><td class="fn-c">23 / 26</td><td class="fn-c">22 / 28</td><td class="fn-c">17 / 29</td><td class="fn-c">0 / 34</td><td class="r num">55</td>`)}
      </section>
${AP.map(([p, st, rows, tot, amt]) => `      <section class="card panel">
        <div class="mod-h"><div><h3>Auto-post progress · ${p}</h3><p class="mt-note">${st}. Started 05-Dec-2026, 07:36 am by the daily job · days 27 Nov to 3 Dec · then every morning at 7:30 am</p></div></div>
        ${table('fn-t fn-ap', [['Day', 0], ['Journal', 0], ['Result', 0], ['Detail', 0], ['Zoho account', 0], ['Amount', 1], ['By', 0], ['Action', 0]], [apRows(rows)],
  `<td colspan="4">${tot}</td><td>Posted to Zoho now</td><td class="r num">${amt}</td><td></td><td></td>`)}
      </section>`).join('\n')}
      <p class="mt-note">Four of the properties' auto-post logs are shown, as captured from live.</p>`);

const BS = `AU|4 Dec|05-Dec-2026_960557AccStmtDownloadReport.xls|84|84|0|₹ -82,79,390.66|5 Dec, 10:21
HDFC|4 Dec|Acct_Statement_XXXXXXXX4682_05122026.xls|16|16|0|₹ 9,22,493.67|5 Dec, 09:54
HDFC|3 Dec|Acct_Statement_XXXXXXXX4682_04122026.xls|10|10|0|₹ 5,96,809.14|4 Dec, 17:11
AU|3 Dec|04-Dec-2026_947895AccStmtDownloadReport.xls|95|95|0|₹ -88,66,356.75|4 Dec, 09:29
AU|2 Dec|03-Dec-2026_932451AccStmtDownloadReport.xls|78|78|0|₹ -1,03,03,555.68|3 Dec, 09:41
HDFC|2 Dec|Acct_Statement_XXXXXXXX4682_03122026.xls|12|12|0|₹ 4,28,716.02|3 Dec, 09:28
HDFC|30 Nov|Acct_Statement_XXXXXXXX4682_01122026 (1).xls|15|0|15|₹ 5,95,849.27|2 Dec, 10:05
HDFC|1 Dec|Acct_Statement_XXXXXXXX4682_02122026.xls|11|11|0|₹ 9,51,434.85|2 Dec, 09:53
AU|1 Dec|02-Dec-2026_918511AccStmtDownloadReport.xls|72|72|0|₹ -1,19,41,334.50|2 Dec, 09:41
AU|-|02-Dec-2026_918506AccStmtDownloadReport.pdf|0|0|0|-|2 Dec, 09:41
HDFC|30 Nov|Acct_Statement_XXXXXXXX4682_01122026.xls|15|15|0|₹ 5,95,849.27|1 Dec, 09:49
AU|30 Nov to 1 Dec|01-Dec-2026_898555AccStmtDownloadReport.xls|155|64|91|₹ -1,49,07,268.72|1 Dec, 09:40
AU|30 Nov|30-Nov-2026_886714AccStmtDownloadReport.xls|91|91|0|₹ -1,60,73,148.26|30 Nov, 14:02
HDFC|28 Nov|Acct_Statement_XXXXXXXX4682_28112026 (1).xls|5|5|0|₹ 1,65,286.87|30 Nov, 10:04
HDFC|29 Nov|Acct_Statement_XXXXXXXX4682_30112026.xls|4|4|0|₹ 3,18,285.87|30 Nov, 10:04
AU|28 to 29 Nov|30-Nov-2026_881274AccStmtDownloadReport.xls|41|41|0|₹ -1,66,63,179.57|30 Nov, 09:48
HDFC|27 Nov|Acct_Statement_XXXXXXXX4682_28112026.xls|15|15|0|₹ 3,36,511.87|28 Nov, 10:05
AU|27 Nov|28-Nov-2026_865209AccStmtDownloadReport.xls|81|81|0|₹ -1,78,29,824.32|28 Nov, 09:38
AU|26 Nov|27-Nov-2026_852161AccStmtDownloadReport.xls|66|66|0|₹ -1,88,88,003.85|27 Nov, 09:33
HDFC|25 to 26 Nov|Acct_Statement_XXXXXXXX4682_27112026.xls|11|11|0|₹ 3,95,751.95|27 Nov, 09:19`.split('\n').map(l => l.split('|'));
const sum = i => BS.reduce((s, r) => s + (+r[i] || 0), 0);
const vBank = view('fn-bank', `${head('Banking <span>/</span> Banking', 'Banking', 'Bank statement imports for HDFC and AU', `<button class="btn-ghost sm" type="button" data-say="Classification rules were not captured from live.">Classification rules</button><button class="btn-ghost sm" type="button" data-say="Posting setup was not captured from live.">Posting setup</button>`)}
      <section class="card panel">
        <div class="mod-h"><div><h3>Upload statement</h3><p class="mt-note">HDFC and AU · .xls / .xlsx / .csv / .pdf · bank auto-detected</p></div></div>
        <div class="hlp-ctl"><button class="btn-solid" type="button" data-rvm-x="Choose statement file">Choose statement file</button></div>
      </section>
      <section class="card panel">
        <div class="mod-h"><div><h3>Recent imports</h3><p class="mt-note">Latest 20 of 100 imports shown, as captured from live.</p></div></div>
        ${table('fn-t fn-dense', [['Bank', 0], ['Period', 0], ['File', 0], ['Found', 1], ['Imported', 1], ['Dupes', 1], ['Closing bal.', 1], ['Uploaded', 0], ['', 0]],
  BS.map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td><td class="fn-file">${esc(r[2])}</td><td class="r num">${r[3]}</td><td class="r num">${r[4]}</td><td class="r num">${r[5]}</td><td class="r num${/-\d/.test(r[6]) ? ' bad' : ''}">${r[6]}</td><td>${r[7]}</td><td><button class="btn-ghost sm" type="button" data-say="Statement lines were not captured from live.">View</button></td></tr>`),
  `<td>Total</td><td>20 imports</td><td></td><td class="r num">${sum(3)}</td><td class="r num">${sum(4)}</td><td class="r num">${sum(5)}</td><td class="r num">Missing</td><td></td><td></td>`)}
      </section>`);

const GR = [['05 Dec 2026 · Sat', 4, '₹ 32,266.61', 2, '₹ 28,790.00', 2, '₹ 3,476.61', '89%'], ['04 Dec 2026 · Fri', 19, '₹ 2,86,633.42', 13, '₹ 1,65,639.42', 6, '₹ 1,20,994.00', '58%'],
  ['03 Dec 2026 · Thu', 17, '₹ 1,55,680.11', 16, '₹ 1,54,680.11', 1, '₹ 1,000.00', '99%'], ['02 Dec 2026 · Wed', 10, '₹ 99,699.81', 10, '₹ 99,699.81', 0, '₹ 0.00', '100%'],
  ['01 Dec 2026 · Tue', 14, '₹ 1,46,389.11', 12, '₹ 1,20,889.11', 2, '₹ 25,500.00', '83%']];
const vGr = view('fn-gr', `${head('Banking <span>/</span> Guest Receipts', 'Guest Receipts', 'Guest payments received, and how much is allocated to bookings')}
      <div class="pp-seg opx-seg fn-seg" role="group" aria-label="Receipts" data-opx-seg><button type="button" class="on" aria-pressed="true">All · 986</button><button type="button" aria-pressed="false">To allocate · 14</button><button type="button" aria-pressed="false">Allocated · 972</button><button type="button" aria-pressed="false">Unpaid bookings · 26</button><button type="button" aria-pressed="false">Awaiting Finance approval · 0</button></div>
      <div class="hlp-kpis card"><div><small>Total receipts</small><b class="num">₹ 7,20,669.06</b><em>64 receipts</em></div><div><small>Allocated</small><b class="num">₹ 5,69,698.45</b><em>53 receipts</em></div><div><small>Pending</small><b class="num">₹ 1,50,970.61</b><em>11 receipts</em></div><div><small>Paytm</small><b class="num">₹ 4,25,125.06</b><em>51 receipts</em></div><div><small>Bank</small><b class="num">₹ 2,95,544.00</b><em>13 receipts</em></div></div>
      <section class="card panel">
        <div class="mod-h"><div><h3>Receipts by day · December 2026</h3></div><button class="btn-ghost sm" type="button" data-say="Receipt lines inside each day were not captured from live.">Expand all</button></div>
        ${table('fn-t', [['Date / receipt', 0], ['Receipts', 1], ['Total', 1], ['Allocated', 1], ['Allocated amount', 1], ['Pending', 1], ['Pending amount', 1], ['Allocation', 1]],
  GR.map(r => `<tr><td>${r[0]}</td><td class="r num">${r[1]}</td><td class="r num">${r[2]}</td><td class="r num">${r[3]}</td><td class="r num">${r[4]}</td><td class="r num">${r[5]}</td><td class="r num">${r[6]}</td><td class="r num">${r[7]}</td></tr>`),
  `<td>Total · Dec 2026</td><td class="r num">64</td><td class="r num">₹ 7,20,669.06</td><td class="r num">53</td><td class="r num">₹ 5,69,698.45</td><td class="r num">11</td><td class="r num">₹ 1,50,970.61</td><td class="r num">79%</td>`)}
      </section>`);

const UB = `Koksar Luxuria|3888|Guest 01|B2B|3 Apr|14 to 15 Apr|1|₹2,887|₹1,200|₹1,687|41%|Stay over
Pushkar Hostel|14119|Guest 02|Booking engine|16 Apr|16 to 17 Apr|1|₹1,511.16|₹302.23|₹1,208.93|19%|Stay over
Bir Hostel|544|Guest 03|Walk-in|6 Apr|29 Apr to 1 May|2|₹9,660|₹8,280|₹1,380|85%|Stay over
Manali Select|2298|Guest 04|B2C Old|30 May|4 to 5 Jun|3|₹23,560.48|₹12,899|₹10,661.48|54%|Stay over
Jodhpur Hostel|19830|Guest 05|Booking engine|9 Jun|10 Jun|1|₹1,091.16|₹872.93|₹218.23|80%|Stay over
Manali Hostel|11927|Guest 06|Walk-in|26 Jun|26 to 27 Jun|1|₹5,983.95|₹5,883.93|₹100.02|98%|Stay over
Manali Hostel|11940|Guest 07|B2C Old|27 Jun|27 to 28 Jun|6|₹5,211.32|₹3,475|₹1,736.32|66%|Stay over
Pushkar Hostel|15303|Guest 08|Booking engine|12 Jul|12 to 13 Jul|3|₹2,359.35|₹471.87|₹1,887.48|20%|Stay over
Pushkar Hostel|15304|Guest 09|Booking engine|12 Jul|12 to 13 Jul|3|₹1,414.35|₹282.87|₹1,131.48|20%|Stay over
Delhi Hostel|40858|Guest 10|Booking engine|31 Jul|1 to 3 Aug|1|₹2,403.9|₹2,068.32|₹335.58|86%|Stay over
Delhi Hostel|41216|Guest 11|Booking engine|11 Aug|12 to 13 Aug|1|₹503.16|₹402.53|₹100.63|80%|Stay over
Udaipur Hostel|32817|Guest 12|Walk-in|17 Aug|17 to 19 Aug|2|₹2,373.24|₹2,244.8|₹128.44|94%|Stay over
Srinagar Houseboat Select|629|Guest 13|B2C Old|30 Jul|17 to 18 Aug|3|₹10,497.45|₹10,447.31|₹50.14|99%|Stay over
Naukuchiatal Select|1972|Guest 14|B2C Old|25 Aug|25 to 26 Aug|1|₹2,676|₹1,376|₹1,300|51%|Stay over
Udaipur Hostel|32786|Guest 15|B2C Old|15 Aug|26 to 28 Aug|20|₹22,135.42|₹22,064.02|₹71.4|99%|Stay over
Udaipur Hostel|33386|Guest 16|Walk-in|7 Sep|7 to 8 Sep|1|₹1,363.95|₹1,228|₹135.95|90%|Stay over
Delhi Hostel|42123|Guest 17|Booking engine|8 Sep|8 to 11 Sep|1|₹2,556.48|₹2,204.18|₹352.3|86%|Stay over
Naukuchiatal Select|2098|Guest 18|Walk-in|24 Sep|26 to 29 Sep|1|₹11,546.85|-|₹11,546.85|0%|Stay over
Gangtok Hostel|4342|Guest 19|Walk-in|18 Nov|18 Nov to 5 Dec|1|₹8,500|-|₹8,500|0%|In house
Gangtok Hostel|4344|Guest 20|Walk-in|18 Nov|18 Nov to 5 Dec|1|₹8,500|₹4,000|₹4,500|47%|In house`.split('\n').map(l => l.split('|'));
const vUnp = view('fn-unp', `${head('Banking <span>/</span> Unpaid bookings', 'Unpaid bookings', 'Non-OTA bookings with money still due, stays from 1 Apr')}
      <div class="hlp-kpis card hr-k8 hr-mini"><div><small>Unpaid bookings</small><b class="num">1,006</b><em>non-OTA, stays from 1 Apr</em></div><div><small>Due</small><b class="num">₹2,97,94,613</b><em>of ₹3,72,74,607</em></div><div><small>Nothing paid</small><b class="num">190</b><em>bookings</em></div><div><small>Part paid</small><b class="num">816</b><em>bookings</em></div><div><small>Stay over, not paid</small><b class="num bad">33</b><em>₹3,56,481 due</em></div><div><small>In house</small><b class="num">159</b><em>₹7,68,822 due</em></div><div><small>Upcoming</small><b class="num">814</b><em>₹2,86,69,311 due</em></div><div><small>Last updated</small><b class="num">05 Dec, 12:05 am</b><em>next: tonight 12 AM</em></div></div>
      <section class="card panel">
        <div class="mod-h"><div><h3>Unpaid bookings · 1,006</h3><p class="mt-note">First 20 rows shown, as captured from live. Guest names are placeholders.</p></div>
          <div class="hlp-ctl">${sel('Show', ['Unpaid (1,006)'])}${sel('Stage', ['All', 'Stay over', 'In house', 'Upcoming'])}${sel('Source', ['All non-OTA', 'B2B', 'B2C Old', 'Booking engine', 'Walk-in'])}${sel('Paid', ['All', 'Nothing paid', 'Part paid'])}</div></div>
        ${table('fn-t fn-dense', [['Property', 0], ['Booking ID', 0], ['Guest', 0], ['Source', 0], ['Booked', 0], ['Stay', 0], ['Rooms', 1], ['Total', 1], ['Paid', 1], ['Due', 1], ['% paid', 1], ['Stage', 0], ['Status', 0], ['', 0]],
  UB.map(r => `<tr><td>${r[0]}</td><td class="num">${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td><td>${r[4]}</td><td>${r[5]}</td><td class="r num">${r[6]}</td><td class="r num">${r[7]}</td><td class="r num${r[8] === '-' ? ' miss' : ''}">${r[8] === '-' ? 'Missing' : r[8]}</td><td class="r num">${r[9]}</td><td class="r num">${r[10]}</td><td${r[11] === 'Stay over' ? ' class="bad"' : ''}>${r[11]}</td><td>Pending</td><td><button class="btn-ghost sm" type="button" data-say="Remarks were not captured from live.">Remarks</button></td></tr>`),
  `<td>Total</td><td colspan="5">1,006 bookings (20 shown)</td><td></td><td class="r num">₹3,72,74,607</td><td></td><td class="r num">₹2,97,94,613</td><td></td><td></td><td></td><td></td>`)}
      </section>`);

const PAGES = [['fn-overview', 'Overview', vOverview], ['fn-fa', 'Finance approval', vFa], ['fn-bch', 'Business Control Head', vBch], ['fn-tbp', 'Payment to be processed', vTbp],
  ['fn-pend', 'Pending', vPend], ['fn-paid', 'Paid', vPaid], ['fn-my', 'My payment requests', vMy],
  ['fn-dr', 'Daily Receipts', vDr], ['fn-bank', 'Banking', vBank], ['fn-gr', 'Guest Receipts', vGr], ['fn-unp', 'Unpaid bookings', vUnp]];

// ---------- markup ----------
once('<main class="content view mtv opv" id="view-op-overview" hidden>', PAGES.map(p => p[2]).join('\n') + '\n    <main class="content view mtv opv" id="view-op-overview" hidden>', 'views anchor');
const link = (id, t) => `          <a href="#${id}" data-fv="${id}">${t}</a>`;
once(`      <a href="#"><svg class="i"><use href="#audit"/></svg>Audit</a>
`, `      <a href="#"><svg class="i"><use href="#audit"/></svg>Audit</a>
      <div class="lbl">FINANCE</div>
      <a href="#fn-overview" class="parent" data-view="fin" aria-expanded="false"><svg class="i"><use href="#wallet"/></svg>Finance<svg class="i caret"><use href="#chev"/></svg></a>
      <div class="subnav" id="fn-sub" aria-label="Finance sections" hidden>
        <a href="#fn-overview" data-fv="fn-overview">Overview</a>
        <a href="#fn-fa" data-fnpay="1" class="has-dd">Payments<svg class="i dd"><use href="#chevd"/></svg></a>
        <div class="sub2" id="fnpay-sub" hidden>
${PAGES.slice(1, 7).map(p => link(p[0], p[1])).join('\n')}
        </div>
        <a href="#fn-dr" data-fnbank="1" class="has-dd">Banking<svg class="i dd"><use href="#chevd"/></svg></a>
        <div class="sub2" id="fnbank-sub" hidden>
${PAGES.slice(7).map(p => link(p[0], p[1])).join('\n')}
        </div>
      </div>
`, 'sidebar anchor');

// ---------- routing ----------
once('const OPVIEWS = {', `const FNVIEWS = {${PAGES.map(([id]) => `'${id}':'view-${id}'`).join(', ')}};\nconst OPVIEWS = {`, 'FNVIEWS');
once(`['ops','op-sub',OPVIEWS]];`, `['ops','op-sub',OPVIEWS], ['fin','fn-sub',FNVIEWS]];`, 'SECTIONS');
once(`const SUBS = [`, `const SUBS = [['fnpay-sub','[data-fnpay]',h => ${JSON.stringify(PAGES.slice(1, 7).map(p => p[0]))}.includes(h)], ['fnbank-sub','[data-fnbank]',h => ${JSON.stringify(PAGES.slice(7).map(p => p[0]))}.includes(h)], `, 'SUBS');
once('B2BVIEWS, OPVIEWS), inSec', 'B2BVIEWS, OPVIEWS, FNVIEWS), inSec', 'route all');
once(`'op-overview':"MMS Operations Overview"`, `'op-overview':"MMS Operations Overview", ${PAGES.map(([id, t]) => `'${id}':"MMS Finance ${t}"`).join(', ')}`, 'titles');

// ---------- CSS ----------
once('</style>', `/* fix97: Finance module (batch 1: overview, payments, banking) */
.fnv .fn-filters{display:flex;align-items:flex-end;justify-content:space-between;gap:12px;flex-wrap:wrap}
.fn-day{display:flex;flex-direction:column;gap:6px}
.fn-lbl{font-size:var(--label-size);font-weight:var(--label-weight);color:var(--label-fg)}
.fn-dayrow{display:flex;align-items:center;gap:6px}
.fn-dayrow .opx-in{height:36px;width:150px}
.fn-note{height:36px;width:180px}
.fn-cards{grid-template-columns:repeat(3,minmax(0,1fr))}
.fn-t th{text-align:center}
.fn-t th:first-child{text-align:left}
.fn-v{display:block;font-weight:var(--fw-semibold);color:var(--ink)}
.fn-s{display:block;font-size:var(--fs-11);color:var(--muted)}
.fn-st{display:block}
.fnv td.bad,.fnv b.bad{color:var(--act-fg)}
.fnv td.miss{color:var(--faint)}
.fn-c{text-align:center}
.fnv table.fn-dense{font-size:var(--fs-12)}
.fnv table.fn-dense th,.fnv table.fn-dense td{padding-left:5px;padding-right:5px}
.fn-file{max-width:260px;overflow:hidden;text-overflow:ellipsis}
.fn-grid td[rowspan]{vertical-align:top}
.fn-ap td[rowspan]{vertical-align:top}
.fn-ap td.wrap{min-width:220px;white-space:normal}
.fnv .fn-t td:not(.wrap),.fnv .fn-t .btn-ghost{white-space:nowrap}
.fnv .fn-t .btn-ghost.sm{height:28px;padding:0 10px}
</style>`, 'style end');

// ---------- JS: selection count on Finance approval ----------
once('/* ---------- Founder area tabs ---------- */', `/* ---------- Finance (fix97) ---------- */
document.addEventListener('change', e => { if(!e.target.matches('[data-fn-ck]')) return; const v = e.target.closest('main'); const n = v.querySelectorAll('[data-fn-ck]:checked').length, all = v.querySelectorAll('[data-fn-ck]').length; const c = v.querySelector('[data-fn-cnt]'); if(c) c.textContent = n + ' of ' + all + ' selected'; });
/* ---------- Founder area tabs ---------- */`, 'js anchor');

fs.writeFileSync(file, h);
console.log('fix97 ok');
