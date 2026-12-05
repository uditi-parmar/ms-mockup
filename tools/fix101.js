// fix101: Finance back to the live MS structure and tab names (9 groups as on live), with the
// missing live pages added, and only the "same page reached twice" problems fixed.
// Run on the pre-fix100 file:  git show ce5b31b:mms-home.html > mms-home.html && node tools/fix101.js
const fs = require('fs');
const F = 'mms-home.html';
let h = fs.readFileSync(F, 'utf8');
if (h.includes('id="view-fn-cash"')) { console.log('fix101 already applied'); process.exit(1); }
if (!h.includes('id="view-fn-rec"') || h.includes('id="view-fn-rgw"')) { console.error('fix101: start from the pre-fix100 file (git show ce5b31b:mms-home.html)'); process.exit(2); }
fs.writeFileSync((process.env.TMPDIR || '/tmp') + '/mms-home.before101.html', h);

const must = (c, m) => { if (!c) { console.error('fix101: ' + m); process.exit(2); } };
const S = ' <span>/</span> ';
const START = id => `    <main class="content view mtv fnv" id="view-${id}" hidden>`;
function viewRange(id) {
  let s = h.indexOf(`id="view-${id}" hidden>`); must(s > 0, 'no view ' + id);
  s = h.lastIndexOf('\n', s) + 1;
  const e = h.indexOf('\n    </main>', s); must(e > 0, 'no end ' + id);
  return [s, e + '\n    </main>'.length + 1];
}
const take = id => { const [s, e] = viewRange(id); const v = h.slice(s, e); h = h.slice(0, s) + h.slice(e); return v; };
const get = id => { const [s, e] = viewRange(id); return h.slice(s, e); };
const put = (id, v) => { const [s, e] = viewRange(id); h = h.slice(0, s) + v + h.slice(e); };
const rep = (v, a, b, l) => { must(v.includes(a), 'missing ' + l); return v.split(a).join(b); };
const head = (crumb, title, note, ctl) => `      <section class="f-head">\n        <div><div class="crumb">Finance${S}${crumb}</div><h1>${title}</h1>${note ? `<p class="mt-note">${note}</p>` : ''}</div>${ctl ? `\n        <div class="hlp-ctl">${ctl}</div>` : ''}\n      </section>\n`;
const view = (id, inner) => `${START(id)}\n${inner}    </main>\n`;
const opt = a => a.map(x => `<option>${x}</option>`).join('');
const PROPS = ['Select property', 'Goa Luxuria', 'Jaipur Hostel', 'Ranthambore', 'Sisodia Bagh', 'Udaipur Luxuria'];
const tbl = (cls, ths, rows, foot) => `        <div class="tbl-wrap"><table class="compact fn-t${cls ? ' ' + cls : ''}"><thead><tr>${ths.map(t => typeof t === 'string' ? `<th>${t}</th>` : `<th class="r">${t[0]}</th>`).join('')}</tr></thead>\n          <tbody>${rows.join('\n          ')}</tbody>${foot ? `<tfoot><tr>${foot}</tr></tfoot>` : ''}</table></div>\n`;
const mask = m => m.slice(0, 6) + '…' + m.slice(-4);

// ---- 1. Remove what only sent people to another tab
take('fn-rec'); // live "Reconciliation" page is only links to the Airpay..Airbnb tabs
put('fn-po', rep(get('fn-po'), '\n        <div class="hlp-ctl"><a class="btn-solid" href="#fn-ponew"><svg class="i"><use href="#plus"/></svg>New PO</a></div>', '', 'new po btn'));
put('fn-bills', rep(get('fn-bills'), '\n        <div class="hlp-ctl"><a class="btn-solid" href="#fn-billnew"><svg class="i"><use href="#plus"/></svg>New Bill</a></div>', '', 'new bill btn'));
put('fn-exp', rep(rep(get('fn-exp'), '\n        <div class="hlp-ctl"><a class="btn-solid" href="#fn-expnew"><svg class="i"><use href="#plus"/></svg>New Expense</a></div>', '', 'new exp btn'), 'No expenses yet. Click New Expense to record one.', 'No expenses yet.', 'exp empty'));
put('fn-billnew', rep(get('fn-billnew'), '<a class="btn-ghost sm" href="#fn-bills">Cancel</a>', '', 'bill cancel'));
put('fn-expnew', rep(get('fn-expnew'), '<a class="btn-ghost sm" href="#fn-exp">Cancel</a>', '', 'exp cancel'));
for (const [id, t] of [['fn-ponew', 'New'], ['fn-billnew', 'New'], ['fn-expnew', 'New']])
  put(id, get(id).replace(/(<div class="crumb">.*?<span>\/<\/span> [^<]*<span>\/<\/span> )[^<]*(<\/div>)/, `$1${t}$2`));

// ---- 2. Daily Receipts: the live sub-tabs (Posting log is the captured page)
{ let v = get('fn-dr');
  v = rep(v, '<button class="btn-ghost sm" type="button" data-say="The Zoho posting log was not captured from live.">Zoho Posting Log</button>', '', 'zoho log btn');
  const i = v.indexOf('      </section>\n') + '      </section>\n'.length;
  const subs = [['log', 'Posting log'], ['ch', '1 · Payment channels &amp; check'], ['rest', '2 · Restaurant &amp; others'], ['zp', '3 · Zoho posting'], ['all', '4 · All receipts'], ['sync', '5 · Sync Status']];
  const seg = `      <div class="pp-seg opx-seg fn-seg" role="group" aria-label="Daily Receipts views" data-fn-sw>` + subs.map(([k, t], n) => `<button type="button" data-fn-k="${k}"${n ? ' aria-pressed="false"' : ' class="on" aria-pressed="true"'}>${t}</button>`).join('') + `</div>\n`;
  const empty = (k, msg) => `      <div class="fn-pane" data-fn-p="${k}" hidden><section class="card panel"><div class="mt-empty">${msg}</div></section></div>\n`;
  const day = 'Choose one property in the left menu to see its day.';
  v = v.slice(0, i) + seg + `      <div class="fn-pane" data-fn-p="log">\n` + v.slice(i, v.lastIndexOf('    </main>')) + `      </div>\n` +
    empty('ch', day) + empty('rest', day) + empty('zp', day) + empty('all', day) + empty('sync', 'Choose one property in the left menu to see its sync status.') + `    </main>\n`;
  put('fn-dr', v); }

// ---- 3. Guest Receipts: live "Summary" view and month switch
{ let v = get('fn-gr');
  v = rep(v, '<button type="button" class="on" aria-pressed="true">All · 986</button>', '<button type="button" class="on" aria-pressed="true">Summary</button><button type="button" aria-pressed="false">All · 986</button>', 'gr seg');
  v = rep(v, '<button class="btn-ghost sm" type="button" data-say="Receipt lines inside each day were not captured from live.">Expand all</button>',
    '<div class="hlp-ctl"><div class="pp-seg opx-seg fn-seg" role="group" aria-label="Month"><button type="button" class="on" aria-pressed="true">Dec 2026</button><button type="button" aria-pressed="false" data-say="Only December 2026 was captured from live.">Nov 2026</button><button type="button" aria-pressed="false" data-say="Only December 2026 was captured from live.">Oct 2026</button></div><button class="btn-ghost sm" type="button" data-say="Receipt lines inside each day were not captured from live.">Expand all</button></div>', 'gr expand');
  put('fn-gr', v); }

// ---- 4. New live pages
const otaNew = (id, name, h1, f1, f2, note) => view(id, head('Reconciliation' + S + name + ' · New', h1, null) +
  `      <section class="card panel">\n        <div class="hlp-ctl"><label class="fld"><span>Property</span><select>${opt(PROPS)}</select></label><label class="fld"><span>Recon month</span><input type="month" value="2026-12"></label><label class="fld"><span>${f1}</span><button class="btn-ghost sm" type="button" data-rvm-x="Choose file">Choose file</button></label><label class="fld"><span>${f2}</span><button class="btn-ghost sm" type="button" data-rvm-x="Choose file">Choose file</button></label><button class="btn-solid" type="button" data-rvm-x="Run reconciliation">Run reconciliation</button></div>\n        <p class="mt-note">${note}</p>\n      </section>\n`);
const mmtN = otaNew('fn-rmmtn', 'MakeMyTrip', 'Run a reconciliation', 'MakeMyTrip report (.xlsx / .csv)', 'MMT remittance report (.xlsx / .csv), optional',
  'Upload only the <b>MakeMyTrip report</b>. The eZee side is pulled live from the eZee Receipts API for the selected property and month, and the eZee city-ledger settlement is matched to each MMT booking by voucher and Vendor Booking ID. Add the MMT remittance report to also check the bank leg.');
const agdN = otaNew('fn-ragdn', 'Agoda', 'Agoda reconciliation', 'Agoda report (.xlsx / .csv)', 'Agoda remittance report (.xlsx / .csv), optional',
  'Upload only the <b>Agoda report</b>. The eZee side is pulled live from the eZee API for the selected property and month. Matched by Voucher No. and Agoda Booking ID; for Agoda Collect the eZee settlement is compared to the Agoda net.');
const expN = otaNew('fn-rexpn', 'Expedia', 'Expedia reconciliation', 'Expedia reservations report (.csv)', 'Expedia statements / payout report (.csv), optional',
  'Upload only the Expedia <b>reservations</b> report. The eZee side is pulled live from the eZee API for the selected property and month. Matched by eZee Voucher No. and Expedia Reservation ID. Add the Expedia <b>statements</b> report to check the bank leg.');

const AP = 'Bhimtal Select|Bir Hostel|Daman Hostel|Delhi Hostel|Gangtok Hostel|Goa Luxuria|Gokarna Luxuria|Jaipur Hostel|Jaisalmer Hostel|Jawai Luxuria|Jodhpur Hostel|Khajuraho Hostel|Kings Abode Ranakpur|Koksar Luxuria|Lonavala Hostel|Manali Hostel|Manali Select|Mcleodganj Select|Moustache Camps Jaisalmer|Moustache Hostel Palolem|Moustache Hostel Tapovan, Rishikesh*|Moustache Luxuria Jim Corbett|Mukteshwar Select|Mussoorie Select|Nainital Hostel|Nainital Select|Naukuchiatal Select|Pahalgam Hostel|Pushkar Hostel|Ranthambore|Rishikesh Luxuria|Rishikesh Riverside|Rishikesh Select|Rishikesh Select Mohanchatti|Sales B2C*|Shoja Hostel|Sisodia Bagh|Srinagar Hostel|Srinagar Houseboat Select|Udaipur Hostel|Udaipur Luxuria|Udaipur Select Haridasji|Udaipur Verandah|Varanasi Hostel|Varanasi Luxuria'.split('|');
must(AP.length === 45, 'airpay props ' + AP.length);
const half = Math.ceil(AP.length / 2);
const apRows = a => a.map(p => { const off = p.endsWith('*'); return `<tr><td>${p.replace('*', '')}</td><td>${off ? '<span class="fn-st">Not set up</span>' : '<span class="fn-st">Connected</span>'}</td><td><button class="btn-ghost sm" type="button" data-say="Credentials are not shown in the mockup.">View</button></td></tr>`; });
const apSet = view('fn-rapset', head('Reconciliation' + S + 'Airpay · Settings', 'Airpay credentials', null) +
  `      <section class="card panel">\n        <div class="mod-h"><h3>Payment link tokens, paste all</h3></div>\n        <label class="fld fn-full"><span>One line per property</span><textarea class="fn-ta" placeholder="MID  Company  Secret  Token"></textarea></label>\n        <div class="hlp-ctl"><button class="btn-solid" type="button" data-rvm-x="Save tokens">Save tokens</button></div>\n      </section>\n` +
  `      <div class="mt-g2">\n        <section class="card panel">\n` + tbl('', ['Property', 'Status', ''], apRows(AP.slice(0, half)), '') + `        </section>\n        <section class="card panel">\n` + tbl('', ['Property', 'Status', ''], apRows(AP.slice(half)), '') + `        </section>\n      </div>\n`);

const ptSet = view('fn-rptset', head('Reconciliation' + S + 'Paytm · Settings', 'Paytm settlement webhook', null) +
  `      <section class="card panel">\n        <div class="mod-h"><div><h3>1. Webhook URL</h3><p class="mt-note">Give this URL to Paytm. It accepts every MID.</p></div></div>\n        <div class="hlp-ctl"><input class="opx-in fn-wide" type="text" readonly value="https://ms.moustachehotels.com/api/webhooks/paytm" aria-label="Webhook URL"><button class="btn-ghost sm" type="button" data-say="Copied.">Copy</button></div>\n      </section>\n` +
  `      <section class="card panel">\n        <div class="mod-h"><div><h3>2. Secret</h3><p class="mt-note">Paytm sends this in the Authorization header so we know it is really them. Keep it private.</p></div></div>\n        <div class="hlp-ctl"><input class="opx-in fn-wide" type="text" readonly value="pwh_••••••••••••••••" aria-label="Secret"><button class="btn-ghost sm" type="button" data-say="The secret is hidden in the mockup.">Copy</button><button class="btn-ghost sm" type="button" data-rvm-x="Regenerate">&#8635; Regenerate</button><button class="btn-ghost sm" type="button" data-rvm-x="Disable webhook">Disable webhook</button></div>\n      </section>\n` +
  `      <section class="card panel">\n        <div class="mod-h"><div><h3>3. How Paytm should authenticate</h3><p class="mt-note">Any one of these is accepted.</p></div></div>\n        <ul class="fn-list"><li>Header <code>Authorization: Bearer &lt;secret&gt;</code></li><li>Header <code>x-webhook-secret: &lt;secret&gt;</code></li><li>Query string <code>?secret=&lt;secret&gt;</code></li></ul>\n      </section>\n` +
  `      <section class="card panel">\n        <div class="mod-h"><div><h3>4. Data format Paytm should POST</h3><p class="mt-note">JSON body. Field names are flexible (e.g. amount/gross_amount, settlement_date/settle_date, utr/rrn all work). One payload can include many MIDs.</p></div><button class="btn-ghost sm" type="button" data-say="Copied.">Copy sample</button></div>\n        <pre class="fn-code">{\n  "merchants": [\n    {\n      "mid": "&lt;Paytm MID&gt;",\n      "transactions": [\n        {\n          "txn_id": "20260610111212800110168...",\n          "order_id": "BOOKING12345",\n          "txn_date": "2026-06-10",\n          "settle_date": "2026-06-12",\n          "gross_amount": 1000.00,\n          "fee_amount": 18.00,\n          "gst_amount": 3.24,\n          "net_amount": 978.76,\n          "utr": "PYTM0000123456",\n          "status": "success"\n        }\n      ]\n    }\n  ]\n}</pre>\n      </section>\n` +
  `      <section class="card panel">\n        <div class="mod-h"><div><h3>5. Map each MID to a property</h3><p class="mt-note">Add every Paytm Merchant ID and the property it belongs to on the Merchants tab, so incoming data lands on the right property. Data for an unmapped MID is still saved, so nothing is lost; map it and it attaches automatically on the next send.</p></div></div>\n      </section>\n` +
  `      <section class="card panel">\n        <div class="mod-h"><div><h3>Test command (optional)</h3><p class="mt-note">Your developer can run this to confirm the endpoint works.</p></div></div>\n        <pre class="fn-code">curl -X POST 'https://ms.moustachehotels.com/api/webhooks/paytm' \\\n  -H 'Authorization: Bearer pwh_••••••••••••••••' \\\n  -H 'Content-Type: application/json' \\\n  -d '{ "merchants": [ ... ] }'</pre>\n      </section>\n`);

const CON = [['Goa Luxuria', '', 'MOUSTA69461881858498', 'Moustache Goa Luxuria', 'Goa Luxuria', 160, '04 Dec 2026'],
  ['Gokarna', '2 MIDs', 'Mousta81114995814778', 'Moustache Gokarna Luxuria 2', '', 16, '04 Dec 2026'], ['', '', 'Mousta84186886700254', 'Moustache Gokarna Luxuria 1', '', 8, '03 Dec 2026'],
  ['Hostel Jaipur', '', 'MOUSTA21537371719797', 'Moustache Hostel Jaipur', 'Jaipur Hostel', 158, '04 Dec 2026'],
  ['HQ Sales', '', 'MOUSTA43618705872921', 'Moustache Corporate', 'Sales B2C', 158, '04 Dec 2026'],
  ['Kukas', '2 MIDs', 'Mousta41595937972148', 'Moustache Kukas Luxuria 2', '', 39, '04 Dec 2026'], ['', '', 'Mousta95054663510000', 'Moustache Kukas Luxuria 1', '', 6, '25 Nov 2026'],
  ['Ranakpur', '', 'Mousta29755799978791', 'Moustache Ranakpur Luxuria', '', 86, '04 Dec 2026'],
  ['Ranthambore Luxuria', '', 'MOUSTA23323150168135', 'Moustache Ranthambore', 'Ranthambore', 127, '04 Dec 2026'],
  ['Rishikesh Luxuria', '', 'MOUSTA80170761229471', 'MOUSTACHE LUXURIA RISHIKESH 1', 'Rishikesh Luxuria', 5, '29 Jun 2026'],
  ['Rishikesh Riverside', '', 'MOUSTA06956677537122', 'Moustache Riverside', 'Rishikesh Riverside', 157, '04 Dec 2026'],
  ['Select Mcleodganj', '', 'Mousta86235396268455', 'Moustache Select Mcleodganj', '', 153, '04 Dec 2026'],
  ['Select Mcleodganj Restaurant', '', 'Mousta41196965701529', 'Moustache Select Mcleodganj', '', 56, '30 Nov 2026'],
  ['Select Mohanchatti', '', 'Mousta38840035969529', 'Moustache Select Mohan Chatti', 'Rishikesh Select Mohanchatti', 131, '04 Dec 2026'],
  ['Select Mussoorie', '', 'Mousta44489410457105', 'Moustache Mussoorie', 'Mussoorie Select', 152, '04 Dec 2026'],
  ['Select Nainital', '2 MIDs', 'Mousta87779028366682', 'Moustache Select Nainital', 'Nainital Select', 159, '04 Dec 2026'], ['', '', 'Mousta94758511269927', 'Moustache Select Nainital', '', 2, '03 Dec 2026'],
  ['Select Rishikesh', '', 'Mousta84145595833407', 'Moustache Select Rishikesh', 'Rishikesh Select', 143, '04 Dec 2026'],
  ['Select Udaipur', '', 'MOUSTA91425287583498', 'Moustache Select Udaipur', 'Udaipur Select Haridasji', 150, '04 Dec 2026'],
  ['The 7 Jaipur', '', 'ATHENA00000000000000', 'The 7 Jaipur', '', 158, '04 Dec 2026'],
  ['Udaipur Luxuria', '', 'MOUSTA55472650261732', 'Moustache Udaipur Luxuria', 'Udaipur Luxuria', 157, '04 Dec 2026'],
  ['Udaipur Verandah', '', 'MOUSTA91550695031702', 'Moustache Verandah', 'Udaipur Verandah', 159, '04 Dec 2026']];
const NC = [['Gokarna', 'Mousta30268937032025', 'Moustache Jim Corbett Luxuria 2', 2, '19 Nov 2026', 'Ready to wire'],
  ['Gokarna', 'Mousta47444398429883', 'Moustache Jim Corbett Luxuria 1', 2, '19 Nov 2026', 'Ready to wire'],
  ['', 'MOUSTA50780365544869', 'PayTm Payment Gateway', 0, '', 'No payouts yet'],
  ['Rishikesh Riverside', 'MOUSTA365442589830', '', 1, '28 Nov 2026', 'Key missing']];
const dash = x => x === '' ? '<td class="miss">-</td>' : `<td>${x}</td>`;
const ptApi = view('fn-rptapi', head('Reconciliation' + S + 'Paytm · API settings', 'Paytm API credentials', 'Merchant IDs are shortened in the mockup.',
    '<button class="btn-solid" type="button" data-rvm-x="Upload Paytm MID file">Upload Paytm MID file</button><button class="btn-ghost sm" type="button" data-rvm-x="Add one MID"><svg class="i"><use href="#plus"/></svg>Add one MID</button>') +
  `      <div class="hlp-kpis card mt-k4"><div><small>MIDs known</small><b class="num">26</b></div><div><small>Connected</small><b class="num">22</b></div><div><small>Ready to wire</small><b class="num">2</b></div><div><small>Key missing</small><b class="num bad">1</b></div></div>\n` +
  `      <section class="card panel">\n        <div class="mod-h"><h3>Connected</h3></div>\n` +
  tbl('fn-dense', ['Paytm account', 'MID', 'Paytm name', 'MS property', ['Payouts on bank'], 'Last payout', 'Status', ''],
    CON.map(r => `<tr>${r[0] ? `<td><b class="fn-v">${r[0]}</b>${r[1] ? `<small class="fn-s">${r[1]}</small>` : ''}</td>` : '<td></td>'}<td class="num">${mask(r[2])}</td><td>${r[3]}</td>${dash(r[4])}<td class="r num">${r[5]}</td><td class="num">${r[6]}</td><td><span class="fn-st">Connected</span></td><td><button class="btn-ghost sm" type="button" data-rvm-x="Reconnect">&#8635; Reconnect</button></td></tr>`),
    '<td>Total</td><td colspan="7">22 MIDs connected</td>') + `      </section>\n` +
  `      <section class="card panel">\n        <div class="mod-h"><h3>Not connected</h3></div>\n` +
  tbl('fn-dense', ['Name on bank', 'MID', 'Paytm name', 'Allocate to Paytm account', ['Payouts on bank'], 'Last payout', 'Status', ''],
    NC.map(r => `<tr>${dash(r[0])}<td class="num">${mask(r[1])}</td>${dash(r[2])}<td><select class="opx-in" aria-label="Allocate to Paytm account"><option>Pick a Paytm account</option></select></td><td class="r num">${r[3]}</td>${r[4] ? `<td class="num">${r[4]}</td>` : '<td class="miss">-</td>'}<td>${r[5] === 'Key missing' ? '<b class="bad">Key missing</b>' : `<span class="fn-st">${r[5]}</span>`}</td><td><button class="btn-solid" type="button" data-rvm-x="Wire">Wire</button></td></tr>`),
    '<td>Total</td><td colspan="7">4 MIDs not connected</td>') + `      </section>\n`);

// Cashbook (Transactions view captured; other live views listed). Person names are placeholders.
const CB = [['05 Dec', 'Corporate office', 'Blinkit', '2 Rat trap cage for office', 1, 'Guest Welfare', '₹412', 'Head Office', 'member', 'Post'],
  ['05 Dec', 'Staff 01', 'Payee 01', 'Detergent for powder for kitchen cleaning', 0, 'Consumables', '₹270', 'Rishikesh Select Mohanchatti', 'member', 'Post'],
  ['05 Dec', 'Moustache Ranthambore Luxuria', 'Payee 02', 'Woods for bonfire', 1, 'Guest Welfare', '₹1,000', 'Ranthambore', 'member', 'Post'],
  ['05 Dec', 'Staff 02', '', '', 0, '', '₹2,000', 'Kings Abode Ranakpur', 'member', 'Post transfer'],
  ['05 Dec', 'Corporate office', 'Payee 03', 'For toilet yellow brown mark removal. Fluoride acid', 1, 'Housekeeping', '₹80', 'Head Office', 'member', 'Post'],
  ['04 Dec', 'Moustache Select Nainital', 'Payee 04', 'Chicken', 1, 'Consumables', '₹3,924', 'Nainital Select', 'member', 'Post'],
  ['04 Dec', 'Rishikesh riverside', 'Payee 01', '', 1, 'Guest Welfare', '₹280', 'Rishikesh Riverside', 'member', 'Post'],
  ['04 Dec', 'Rishikesh riverside', 'Payee 01', '', 1, 'Guest Welfare', '₹240', 'Rishikesh Riverside', 'member', 'Post'],
  ['04 Dec', 'Staff 03', 'DTDC', 'Dtdc rishikesh hostel', 0, 'Conveyance', '₹2,160', 'Head Office', 'member', 'Post'],
  ['04 Dec', 'Goa Luxuria', 'Payee 05', '', 1, 'Guest Welfare', '₹50', 'Goa Luxuria', 'member', 'Post'],
  ['04 Dec', 'Corporate office', 'Payee 06', 'Laptop repair porter payment to HQ', 1, 'Conveyance', '₹90', 'Head Office', 'member', 'Post'],
  ['04 Dec', 'Rishikesh riverside', 'Payee 07', '', 1, 'Repair Maintenance', '₹800', 'Rishikesh Riverside', 'member', 'Post'],
  ['04 Dec', 'Luxuria Jim Corbett by Moustache', 'Payee 08', 'Fruits', 1, 'Consumables', '₹590', 'Moustache Luxuria Jim Corbett', 'member', 'Post'],
  ['04 Dec', 'Staff 04', 'Payee 09', '', 1, 'Conveyance', '₹500', 'Kings Abode Ranakpur', 'Cashbook request', 'Post'],
  ['04 Dec', 'Moustache Mussoorie', 'Payee 10', 'Paid for new door lock cylinder for c wing', 1, 'Repair Maintenance', '₹1,000', 'Mussoorie Select', 'member', 'Post'],
  ['04 Dec', 'Staff 04', 'Payee 11', '', 1, 'Repair Maintenance', '₹56', 'Jaipur Hostel', 'Cashbook request', 'Post'],
  ['04 Dec', 'Luxuria Jim Corbett by Moustache', 'Payee 12', 'Paytm machine', 1, 'Conveyance', '₹50', 'Moustache Luxuria Jim Corbett', 'member', 'Post'],
  ['04 Dec', 'Luxuria Jim Corbett by Moustache', 'MS Naveen General Store', 'Cell', 1, 'Conveyance', '₹1,000', 'Moustache Luxuria Jim Corbett', 'member', 'Post'],
  ['04 Dec', 'Select Mcleodganj', 'Payee 13', '', 1, 'Guest Welfare', '₹300', 'Mcleodganj Select', 'member', 'Post'],
  ['04 Dec', 'Moustache Rishikesh Select', 'Payee 14', 'Paid for housekeeping chemical', 1, 'Housekeeping', '₹900', 'Rishikesh Select', 'member', 'Post']];
const CBV = ['Transactions (90)', 'Issues (31)', 'Budget', 'Post to Zoho', 'Wallets &amp; mapping', 'Webhook', 'Per-location analysis', 'Recharge requests'];
const cash = view('fn-cash', head('Bills &amp; expenses' + S + 'Cashbook', 'Cashbook · Petty Expenses', 'Latest 20 of 90 transactions shown, as captured from live. Staff and payee names are placeholders.',
    `<label class="fld"><span>Month</span><select><option>December 2026</option></select></label>`) +
  `      <div class="hlp-kpis card mt-k4"><div><small>Total spend</small><b class="num">₹2,38,674</b></div><div><small>Transactions</small><b class="num">90</b></div><div><small>Unmapped</small><b class="num">₹0</b><em>0 txns</em></div><div><small>Posted to Zoho</small><b class="num">63 / 90</b></div></div>\n` +
  `      <div class="pp-seg opx-seg fn-seg fn-wrap" role="group" aria-label="Cashbook views">` + CBV.map((t, i) => i ? `<button type="button" aria-pressed="false" data-say="The ${t.replace(/ \(\d+\)/, '').replace('&amp;', 'and')} view was not captured from live.">${t}</button>` : `<button type="button" class="on" aria-pressed="true">${t}</button>`).join('') + `</div>\n` +
  `      <section class="card panel fn-filters">\n        <div class="hlp-ctl"><label class="fld"><span>Property</span><select><option>All properties</option></select></label><label class="fld"><span>From</span><input type="date"></label><label class="fld"><span>To</span><input type="date"></label><div class="pp-seg opx-seg fn-seg" role="group" aria-label="Quick dates" data-opx-seg><button type="button" aria-pressed="false">Today</button><button type="button" aria-pressed="false">Yesterday</button><button type="button" aria-pressed="false">Last 7 days</button></div><label class="fld"><span>Questions</span><select><option>All transactions</option></select></label></div>\n        <div class="hlp-ctl"><span class="mt-note" data-fn-cnt>Tick rows to ask about them</span><button class="btn-solid" type="button" data-rvm-x="Raise request">Raise request</button></div>\n      </section>\n` +
  `      <section class="card panel">\n` +
  tbl('fn-dense', ['', 'Date', 'Member', 'Merchant / note', 'Bill', 'Category', ['Amount'], 'Property', 'Zoho'],
    CB.map((r, i) => `<tr><td><input type="checkbox" class="opx-ck" data-fn-ck aria-label="Select row ${i + 1}"></td><td class="num">${r[0]}</td><td>${r[1]}</td>${r[2] ? `<td class="wrap"><b class="fn-v">${r[2]}</b>${r[3] ? `<small class="fn-s">${r[3]}</small>` : ''}</td>` : '<td class="miss">-</td>'}<td>${r[4] ? 'Photo' : '<span class="miss">-</span>'}</td>${r[5] ? `<td>${r[5]}</td>` : '<td class="miss">-</td>'}<td class="r num">${r[6]}</td><td><b class="fn-v">${r[7]}</b><small class="fn-s">via ${r[8]}</small></td><td><button class="btn-ghost sm" type="button" data-rvm-x="${r[9]}">${r[9]}</button></td></tr>`),
    '<td></td><td>Total</td><td colspan="7">20 of 90 transactions shown</td>') + `      </section>\n`);

const cashReq = view('fn-cashreq', head('Bills &amp; expenses' + S + 'Cashbook requests', 'Cashbook requests', null) +
  `      <section class="card panel"><p class="mt-note">No property is assigned to you for cashbook requests. Ask your access admin to give you the key for your property.</p></section>\n` +
  `      <section class="card panel fn-filters">\n        <div class="hlp-ctl"><label class="fld"><span>Status</span><select><option>All statuses</option></select></label><label class="fld"><span>Property</span><select><option>All properties</option></select></label><label class="fld"><span>From</span><input type="date"></label><label class="fld"><span>To</span><input type="date"></label></div>\n        <span class="mt-note">0 requests</span>\n      </section>\n` +
  `      <section class="card panel">\n        <div class="mod-h"><h3>My cashbook requests</h3></div>\n        <div class="mt-empty">You have not raised a cashbook request yet.</div>\n      </section>\n`);

const CARDS = ['HDFC card 1', 'HDFC card 2', 'HDFC card 3', 'HDFC card 4', 'HDFC · Personal', 'OneCard', 'Amex'];
const CCR = [['28 Jul', 'OneCard', 'Water Bill Uttarakhand', 'Water Expense', '₹13,444.00'], ['28 Jul', 'OneCard', 'Uttarakhand Electricity Bill Payment', 'Electricity Expense', '₹1,48,580.00'],
  ['28 Jul', 'OneCard', 'Himachal Electricity Bill Payment', 'Electricity Expense', '₹81,120.00'], ['28 Jul', 'OneCard', 'Himachal Electricity Dept.', 'Management Fees - Moustache Koksar', '₹340.00'],
  ['28 Jul', 'OneCard', 'Himachal Electricity Department', 'Management Fees - Moustache Koksar', '₹50,897.00'], ['27 Jul', 'HDFC · Personal', 'Uttarakhand Electricity Dept', 'Electricity Expense', '₹1,71,980.00'],
  ['14 Jul', 'OneCard', 'Electricity Department, Government of Goa', 'Electricity Expense', '₹2,48,393.00'], ['8 Jul', 'HDFC · Personal', '', 'Soft-Tech Expenses', '₹999.00']];
const cc = view('fn-cc', head('Bills &amp; expenses' + S + 'Credit Card', 'Credit Card', 'Card numbers and the personal card holder are hidden in the mockup.') +
  `      <div class="pp-seg opx-seg fn-seg fn-wrap" role="group" aria-label="Cards"><button type="button" class="on" aria-pressed="true">New entry</button>` + CARDS.map(c => `<button type="button" aria-pressed="false" data-say="The ${c} statement view was not captured from live.">${c}</button>`).join('') + `<button type="button" aria-pressed="false" data-say="Upload statement was not captured from live.">Upload statement</button><button type="button" aria-pressed="false" data-say="Card settings were not captured from live.">Settings</button></div>\n` +
  `      <section class="card panel">\n        <div class="pp-seg opx-seg fn-seg" role="group" aria-label="Entry type" data-opx-seg><button type="button" class="on" aria-pressed="true">Spend (expense on card)</button><button type="button" aria-pressed="false">CC payment (settle card bill)</button></div>\n` +
  `        <div class="pp-form fn-form"><label class="fld"><span>Card</span><select>${opt(CARDS)}</select></label><label class="fld"><span>Amount (₹)</span><input type="number" placeholder="0.00"></label><label class="fld"><span>Payment date (card used)</span><input type="date" value="2026-12-05"></label><label class="fld"><span>Zoho posting date</span><input type="date" value="2026-12-05"></label><label class="fld"><span>Merchant / payee</span><input type="text" placeholder="e.g. Airtel, BESCOM, Amazon"></label><label class="fld"><span>Debit account (expense or payable)</span><input type="text" placeholder="Search Zoho accounts"></label><label class="fld"><span>Vendor (Zoho)</span><input type="text" placeholder="Search Zoho vendors"></label><label class="fld"><span>Location (Zoho branch)</span><input type="text" placeholder="Pick location"></label><label class="fld fn-full"><span>Narration (optional)</span><input type="text" placeholder="Anything to note on the Zoho journal"></label></div>\n` +
  `        <div class="hlp-ctl"><label class="fn-ck"><input type="checkbox" class="opx-ck"> Personal spend (don't post)</label><label class="fn-ck"><input type="checkbox" class="opx-ck"> Travel expense (claimed separately, don't post)</label><button class="btn-ghost sm" type="button" data-rvm-x="Choose invoice">Invoice: choose file</button></div>\n` +
  `        <div class="hlp-ctl"><button class="btn-ghost sm" type="button" data-rvm-x="Save draft">Save draft</button><button class="btn-solid" type="button" data-rvm-x="Save &amp; post to Zoho">Save &amp; post to Zoho</button></div>\n      </section>\n` +
  `      <section class="card panel">\n        <div class="mod-h"><div><h3>Recent entries</h3><p class="mt-note">Manually entered spends and card payments. Statement-imported transactions are under each card's tab.</p></div></div>\n` +
  tbl('', ['Type', 'Date', 'Card', 'Details', ['Amount'], 'Status'],
    CCR.map(r => `<tr><td><span class="fn-st">Spend</span></td><td class="num">${r[0]}</td><td>${r[1]}</td><td><b class="fn-v">${r[2] || '-'}</b><small class="fn-s">${r[3]}</small></td><td class="r num">${r[4]}</td><td>Posted</td></tr>`),
    '<td>Total</td><td colspan="5">8 recent entries</td>') + `      </section>\n`);

// ---- 5. Overview: live figures only, two columns so cards sit close
const tr = (a, n, amt, cls = '') => `<tr><td>${a}</td><td class="r num${cls}">${n}</td><td class="r num">${amt}</td></tr>`;
const card = (title, note, href, link, ths, rows, foot) =>
  `          <section class="card panel"><div class="mod-h"><div><h3>${title}</h3>${note ? `<p class="mt-note">${note}</p>` : ''}</div><a class="ld-go" href="#${href}">${link} &rarr;</a></div>\n` +
  `            <div class="tbl-wrap"><table class="compact fn-t"><thead><tr>${ths.map((x, i) => `<th${i ? ' class="r"' : ''}>${x}</th>`).join('')}</tr></thead><tbody>${rows.join('')}</tbody>${foot ? `<tfoot>${foot}</tfoot>` : ''}</table></div></section>\n`;
const ov = view('fn-overview', head('Overview', 'Finance', 'Figures as captured from live on 05-Dec-2026. Each card opens the one tab that handles it.') +
  `      <div class="hlp-kpis card hr-k6"><div><small>Finance approval</small><b class="num">3</b><em>₹72,847</em></div><div><small>Payment to be processed</small><b class="num">1</b><em>₹7,075</em></div><div><small>Paid on 05-Dec</small><b class="num">15</b><em>₹9,49,826</em></div><div><small>Guest receipts pending</small><b class="num">₹1,50,970.61</b><em>11 receipts</em></div><div><small>Unpaid bookings due</small><b class="num">₹2,97,94,613</b><em>1,006 bookings</em></div><div><small>Open exceptions</small><b class="num bad">967</b><em>₹19,11,028</em></div></div>\n` +
  `      <div class="fn-cols">\n        <div class="fn-col">\n` +
  card('Payment requests', null, 'fn-fa', 'Open Payments', ['Tab', 'Requests', 'Amount'],
    [tr('Finance approval', 3, '₹72,847'), tr('Business Control Head', 0, '₹0'), tr('Payment to be processed', 1, '₹7,075'), tr('Pending', 5, '₹1,28,422'), tr('Paid on 05-Dec', 15, '₹9,49,826')], null) +
  `          <section class="card panel"><div class="mod-h"><div><h3>Guest Receipts · December 2026</h3></div><a class="ld-go" href="#fn-gr">Open Guest Receipts &rarr;</a></div>\n            <div class="tbl-wrap"><table class="compact fn-t"><thead><tr><th>Day</th><th class="r">Receipts</th><th class="r">Pending amount</th><th class="r">Allocation</th></tr></thead><tbody><tr><td>05 Dec · Sat</td><td class="r num">4</td><td class="r num">₹ 3,476.61</td><td class="r num">89%</td></tr><tr><td>04 Dec · Fri</td><td class="r num">19</td><td class="r num">₹ 1,20,994.00</td><td class="r num">58%</td></tr><tr><td>03 Dec · Thu</td><td class="r num">17</td><td class="r num">₹ 1,000.00</td><td class="r num">99%</td></tr><tr><td>02 Dec · Wed</td><td class="r num">10</td><td class="r num">₹ 0.00</td><td class="r num">100%</td></tr><tr><td>01 Dec · Tue</td><td class="r num">14</td><td class="r num">₹ 25,500.00</td><td class="r num">83%</td></tr></tbody><tfoot><tr><td>Total · Dec 2026</td><td class="r num">64</td><td class="r num">₹ 1,50,970.61</td><td class="r num">79%</td></tr></tfoot></table></div></section>\n` +
  card('Settlements · 5 Nov to 5 Dec', null, 'fn-rset', 'Open Settlements', ['Gateway', 'To review', 'Difference'],
    [tr('Paytm', 29, '₹1,42,17,138.53'), tr('Airpay', 25, '₹25,03,065.16')], null) +
  `        </div>\n        <div class="fn-col">\n` +
  card('Daily Receipts · December 2026', 'Journals posted to Zoho, of journals due', 'fn-dr', 'Open Daily Receipts', ['Day', 'Posted'],
    [['1 Tue', '23 / 26'], ['2 Wed', '22 / 28'], ['3 Thu', '17 / 29'], ['4 Fri', '0 / 34']].map(([d, p]) => `<tr><td>${d}</td><td class="r num">${p}</td></tr>`),
    '<tr><td>Missing</td><td class="r num">55</td></tr>') +
  card('Unpaid bookings', 'Non-OTA, stays from 1 Apr', 'fn-unp', 'Open Unpaid bookings', ['Stage', 'Bookings', 'Due'],
    [tr('Stay over, not paid', 33, '₹3,56,481', ' bad'), tr('In house', 159, '₹7,68,822'), tr('Upcoming', 814, '₹2,86,69,311')],
    tr('Unpaid bookings', '1,006', '₹2,97,94,613')) +
  card('Purchase Orders', null, 'fn-po', 'Open Purchase Orders', ['Status', 'POs', 'Amount'],
    [tr('Draft', 16, '₹81,580')], null) +
  `        </div>\n      </div>\n`);
take('fn-overview');
{ const [s] = viewRange('fn-fa'); h = h.slice(0, s) + ov + mmtN + agdN + expN + apSet + ptSet + ptApi + cash + cashReq + cc + h.slice(s); }

// ---- 6. Sidebar subnav, in the live order and with the live names
const G = [
  ['fnpay', 'fnpay-sub', 'Payments', [['fn-fa', 'Finance approval'], ['fn-bch', 'Business Control Head'], ['fn-tbp', 'Payment to be processed'], ['fn-pend', 'Pending'], ['fn-paid', 'Paid'], ['fn-my', 'My payment requests']]],
  ['fnbank', 'fnbank-sub', 'Banking', [['fn-dr', 'Daily Receipts'], ['fn-bank', 'Banking'], ['fn-gr', 'Guest Receipts'], ['fn-unp', 'Unpaid bookings']]],
  ['fnrec', 'fnrec-sub', 'Reconciliation', [['fn-rap', 'Airpay'], ['fn-rpt', 'Paytm'], ['fn-rmmt', 'MakeMyTrip'], ['fn-ragd', 'Agoda'], ['fn-rexp', 'Expedia'], ['fn-rclt', 'Cleartrip'], ['fn-rabn', 'Airbnb'],
    ['fn-rmat', 'Matches'], ['fn-rset', 'Settlements'], ['fn-rmer', 'Merchants'], ['fn-rimp', 'Import'], ['fn-rana', 'Analytics'],
    ['fn-rmmtn', 'MakeMyTrip · New'], ['fn-ragdn', 'Agoda · New'], ['fn-rexpn', 'Expedia · New'], ['fn-rapset', 'Airpay · Settings'], ['fn-rptset', 'Paytm · Settings'], ['fn-rptapi', 'Paytm · API settings']]],
  ['fnpur', 'fnpur-sub', 'Purchasing', [['fn-po', 'Purchase Orders'], ['fn-ponew', 'New'], ['fn-potype', 'PO Types'], ['fn-porule', 'PO Approval Rules'], ['fn-ven', 'Vendor Onboarding']]],
  ['fnbil', 'fnbil-sub', 'Bills &amp; expenses', [['fn-bills', 'Bills'], ['fn-billnew', 'New'], ['fn-exp', 'Expenses'], ['fn-expnew', 'New'], ['fn-cash', 'Cashbook'], ['fn-cashreq', 'Cashbook requests'], ['fn-cc', 'Credit Card']]],
];
const grp = ([key, sub, label, items]) => `        <a href="#${items[0][0]}" data-${key}="1" class="has-dd">${label}<svg class="i dd"><use href="#chevd"/></svg></a>\n        <div class="sub2" id="${sub}" hidden>\n` +
  items.map(([id, t]) => `          <a href="#${id}" data-fv="${id}">${t}</a>\n`).join('') + `        </div>\n`;
const nav = `      <div class="subnav" id="fn-sub" aria-label="Finance sections" hidden>\n        <a href="#fn-overview" data-fv="fn-overview">Overview</a>\n` + G.map(grp).join('') +
  `        <a href="#fn-fran" data-fv="fn-fran">Franchise billing</a>\n        <a href="#fn-setup" data-fv="fn-setup">Setup</a>\n      </div>\n    </nav>`;
{ const s = h.indexOf('      <div class="subnav" id="fn-sub"'); const e = h.indexOf('    </nav>', s); must(s > 0 && e > s, 'fn-sub'); h = h.slice(0, s) + nav + h.slice(e + '    </nav>'.length); }

// ---- 7. Routing and titles
const ALL = ['fn-overview', ...G.flatMap(g => g[3].map(x => x[0])), 'fn-fran', 'fn-setup'];
must(ALL.length === 43, 'pages ' + ALL.length);
ALL.forEach(id => must(h.includes(`id="view-${id}"`), 'view missing ' + id));
h = h.replace(/const FNVIEWS = \{[^}]*\};/, 'const FNVIEWS = {' + ALL.map(id => `'${id}':'view-${id}'`).join(', ') + '};');
{ const re = /\['fn[a-z]+-sub','\[data-fn[a-z]+\]',h => \[[^\]]*\]\.includes\(h\)\],\s*/g; const first = h.search(re); must(first > 0, 'SUBS'); h = h.replace(re, '');
  h = h.slice(0, first) + G.map(([k, sub, , it]) => `['${sub}','[data-${k}]',h => ${JSON.stringify(it.map(y => y[0]))}.includes(h)], `).join('') + h.slice(first); }
const TT = { 'fn-overview': 'Overview', 'fn-fran': 'Franchise billing', 'fn-setup': 'Setup' };
G.forEach(([, , g, it]) => it.map(([id, t]) => TT[id] = t === 'New' ? `${g.replace('&amp;', '&')} New` : t));
{ const re = /'fn-[a-z]+':"MMS Finance [^"]*",?\s*/g; const first = h.search(re); must(first > 0, 'titles'); h = h.replace(re, '');
  h = h.slice(0, first) + ALL.map(id => `'${id}':"MMS Finance ${TT[id]}", `).join('') + h.slice(first); }

// ---- 8. CSS and JS for the new parts
h = rep(h, '.fnv .fn-t .btn-ghost.sm{height:28px;padding:0 10px}', '.fnv .fn-t .btn-ghost.sm{height:28px;padding:0 10px}\n' +
  '.fnv .fn-pane{display:flex;flex-direction:column;gap:10px}\n.fnv .fn-pane[hidden]{display:none}\n' +
  '.fnv .fn-cols{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;align-items:start}\n.fnv .fn-col{display:flex;flex-direction:column;gap:10px;min-width:0}\n' +
  '.fnv .fn-code{margin:0;padding:12px 14px;border-radius:var(--r-12);background:var(--surface-2);color:var(--ink);font-size:var(--fs-12);white-space:pre-wrap;overflow-wrap:anywhere}\n' +
  '.fnv .fn-list{margin:0;padding-left:18px;display:flex;flex-direction:column;gap:4px;font-size:var(--fs-13)}\n.fnv .fn-list code{font-size:var(--fs-12)}\n' +
  '.fnv .fn-wide{flex:1 1 420px;min-width:0;max-width:560px}\n.fnv .fn-ck{display:inline-flex;align-items:center;gap:6px;font-size:var(--fs-13)}\n' +
  '@media (max-width:1100px){.fnv .fn-cols{grid-template-columns:minmax(0,1fr)}}', 'css anchor');
const js = `document.addEventListener('click', e => { const b = e.target.closest('[data-fn-sw] button'); if (!b) return; const sw = b.parentElement, v = sw.closest('main');
  sw.querySelectorAll('button').forEach(x => { const on = x === b; x.classList.toggle('on', on); x.setAttribute('aria-pressed', on); });
  v.querySelectorAll('[data-fn-p]').forEach(p => p.hidden = p.dataset.fnP !== b.dataset.fnK); });
`;
{ const i = h.indexOf("document.addEventListener('change', e => { if(!e.target.matches('[data-fn-ck]'))"); must(i > 0, 'js anchor'); const e = h.indexOf('\n', i); h = h.slice(0, e + 1) + js + h.slice(e + 1); }

// ---- 9. Checks: no link to a missing page, no em dash in new UI text
const dead = [...h.matchAll(/href="#(fn-[a-z]+)"/g)].map(m => m[1]).filter(id => !ALL.includes(id));
must(!dead.length, 'dead links: ' + [...new Set(dead)]);
const fin = h.slice(h.indexOf('id="view-fn-overview"'), h.indexOf('id="view-fn-fa"'));
must(!fin.includes('—'), 'em dash in new pages');
fs.writeFileSync(F, h);
console.log('fix101 ok:', ALL.length, 'pages');
