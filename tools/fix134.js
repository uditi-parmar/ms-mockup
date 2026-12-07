// fix134: Admin Billing section (user request 7 Dec 2026), built as live shows it for Head Office (looked at; forms
// opened and cancelled, nothing saved). Live sidebar: ADMIN > Admin Billing: Overview, Bills, Setup (Connections,
// Zoho posting). Figures, months, statuses and help texts are live's. Account numbers are masked to their last four
// digits and the two "paid by" people are shown as Person A and Person B. Em dashes in live's texts are dropped.
const fs = require('fs');
const F = 'mms-home.html';
let h = fs.readFileSync(F, 'utf8');
if (h.includes('id="view-ab-ov"')) { console.log('fix134 already applied'); process.exit(1); }
const must = (c, m) => { if (!c) { console.error('fix134: ' + m); process.exit(2); } };
const rep1 = (a, b, l) => { must(h.split(a).length === 2, 'expected once: ' + l); h = h.replace(a, b); };
const info = t => `<span class="ab-i" title="${t}" aria-label="${t}" tabindex="0"><svg class="i"><use href="#info"/></svg></span>`;
const SAVE = 'data-say="This saves on live, so it is not done in the mockup."';

// ---------- data (live, Head Office) ----------
const MON = ['Jul-2026', 'Aug-2026', 'Sept-2026', 'Oct-2026', 'Nov-2026', 'Dec-2026'];
// name, for, type, account (masked), provider, paid by, bills, last bill, months [state, amount, due]
// state: p paid, o not paid and past due, n not paid not yet due, - no bill (past month), c no bill (this month)
const CON = [
  ['Electricity · HQ', 'HQ', 'Electricity', '••••1121', '-', 'Person A', 10, 'Aug-2026', [['p', '41,301', '17-Aug'], ['p', '47,006', '16-Sep'], ['-'], ['-'], ['-'], ['c']]],
  ['Internet · Office', 'Office', 'Internet', '••••8436', 'Airtel', 'Person B', 9, 'Oct-2026', [['-'], ['p', '3,999', '15-Sep'], ['o', '3,999', '15-Oct'], ['p', '13,489', '25-Oct'], ['-'], ['c']]],
  ['Internet · Office Internet new', 'Office Internet new', 'Internet', '••••7249', 'ACT', 'Person B', 4, 'Oct-2026', [['p', '4,719', '17-Aug'], ['p', '4,719', '15-Sep'], ['o', '4,718', '15-Oct'], ['p', '4,719', '15-Oct'], ['-'], ['c']]],
  ['Water · HQ', 'HQ', 'Water', '••••0395', '-', 'Person A', 2, 'Nov-2026', [['-'], ['p', '5,147', '11-Sep'], ['-'], ['-'], ['n', '1,760', '07-Dec'], ['c']]],
];
const TOT = ['₹46,020*', '₹60,871', '₹8,717*', '₹18,208*', '₹1,760*', '₹0*'];
// month, connection index, amount, due, status, invoice
const BILLS = [['Nov-2026', 3, '1,760', '07-Dec-2026', 'Unpaid (sheet)', 'In sheet only'], ['Oct-2026', 1, '13,489', '25-Oct-2026', 'Paid', '-'], ['Oct-2026', 2, '4,719', '15-Oct-2026', 'Paid', 'In sheet only'],
  ['Sept-2026', 2, '4,718', '15-Oct-2026', 'Status blank (sheet)', 'In sheet only'], ['Sept-2026', 1, '3,999', '15-Oct-2026', 'Unpaid (sheet)', 'In sheet only'], ['Aug-2026', 0, '47,006', '16-Sept-2026', 'Paid', 'In sheet only'],
  ['Aug-2026', 1, '3,999', '15-Sept-2026', 'Paid', 'In sheet only'], ['Aug-2026', 2, '4,719', '15-Sept-2026', 'Paid', 'In sheet only'], ['Aug-2026', 3, '5,147', '11-Sept-2026', 'Paid', 'In sheet only'],
  ['Jul-2026', 0, '41,301', '17-Aug-2026', 'Paid', '-'], ['Jul-2026', 2, '4,719', '17-Aug-2026', 'Paid', '-']];

// ---------- sidebar ----------
rep1(`          <a href="#bc-lrep" data-fv="bc-lrep">Custom Period Report</a>\n        </div>\n      </div>\n    </nav>`,
`          <a href="#bc-lrep" data-fv="bc-lrep">Custom Period Report</a>\n        </div>\n      </div>
      <div class="lbl">ADMIN</div>
      <a href="#ab-ov" class="parent" data-view="ab" aria-expanded="false"><svg class="i"><use href="#file"/></svg>Admin Billing<svg class="i caret"><use href="#chev"/></svg></a>
      <div class="subnav" id="ab-sub" aria-label="Admin Billing sections" hidden>
        <a href="#ab-ov" data-fv="ab-ov">Overview</a>
        <a href="#ab-bills" data-fv="ab-bills">Bills</a>
        <a href="#ab-conn" data-abset="1" class="has-dd">Setup<svg class="i dd"><use href="#chevd"/></svg></a>
        <div class="sub2" id="abset-sub" hidden>
          <a href="#ab-conn" data-fv="ab-conn">Connections</a>
          <a href="#ab-zoho" data-fv="ab-zoho">Zoho posting</a>
        </div>
      </div>
    </nav>`, 'nav end');

// ---------- views ----------
const head = (id, crumb, title, note, ctl) => `    <main class="content view mtv fnv bpv bcv abv" id="view-${id}" hidden>
      <section class="f-head">
        <div><div class="crumb">Admin Billing${crumb ? ` <span>/</span> ${crumb}` : ''}</div><h1>${title}</h1>${note ? `<p class="mt-note">${note}</p>` : ''}</div>${ctl ? `\n        <div class="hlp-ctl">${ctl}</div>` : ''}
      </section>\n`;
const seg = (label, keys) => `<div class="pp-seg opx-seg fn-seg bc-seg" role="group" aria-label="${label}" data-ab-f>${keys.map((k, i) => `<button type="button" data-k="${k[0]}"${i ? ' aria-pressed="false"' : ' class="on" aria-pressed="true"'}>${k[1]}</button>`).join('')}</div>`;
const tip = { p: 'Paid, open the bill', o: 'Not paid, past due date, open the bill', n: 'Not paid, not yet due, open the bill', '-': 'No bill for this month, add it', c: "This month's bill, add it when it comes" };
const cell = m => m[0] === '-' || m[0] === 'c'
  ? `<td class="fn-c"><button type="button" class="ab-add${m[0] === 'c' ? ' cur' : ''}" data-ab-raise title="${tip[m[0]]}">+ Add bill</button></td>`
  : `<td class="r ab-m ${m[0]}" title="${tip[m[0]]}"><b class="num">₹${m[1]}</b><small>due ${m[2]}</small></td>`;

const ovTip = "Sum of each property's utility bills per bill month (electricity, water, internet, phone). Only connections we pay (Owner and Not-by-us are left out), and no rejected or cancelled bills. Connections = active ones we pay. To approve = raised or approved, not yet in Zoho. Not paid = every bill not marked paid. Overdue = not paid and past its due date. Click a property to open its connections.";
const detTip = 'Each connection we pay, with its bill per month and its due date under it. Green = paid (marked to post until it is in Zoho, then its Zoho number shows), red = not paid and past the due date or waiting for approval, amber = approved, to be paid, plain = not paid, not yet due. + Add bill = no bill on record: red for a past month, blue for this month. Click an amount to open the bill. Owner and Not-by-us connections are paid by someone else and are not listed.';
const ov = head('ab-ov', '', 'Admin Billing', '') + `      <section class="card panel">
        <div class="mod-h"><div><h3>Utility bills by property ${info(ovTip)}</h3></div></div>
        <div class="tbl-wrap"><table class="compact fn-t ab-ovt"><thead><tr><th>Property</th><th class="r">Connections</th>${MON.map(m => `<th class="r">${m}</th>`).join('')}<th class="r">To approve</th><th class="r">Not paid</th><th class="r">Overdue</th><th>Remark</th><th aria-label="Details"></th></tr></thead>
          <tbody><tr><td><b>Head Office</b></td><td class="r num">4</td>${TOT.slice(0, 5).map(t => `<td class="r num">${t.replace('*', '')}</td>`).join('')}<td class="r ab-miss">Missing</td><td class="r num">0</td><td class="r num">3</td><td class="r num">2</td><td class="wrap"><span class="ab-rem"><span class="chip act nodot">&#10005; 2 overdue</span><a class="link" href="#ab-bills">Fix &#8594; Bills</a></span></td><td><button type="button" class="btn-ghost sm" data-ab-view aria-expanded="false" title="Show details">View &#9662;</button></td></tr>
          <tr class="ab-det" hidden><td colspan="13">
            <h4>Connections, Head Office ${info(detTip)}</h4>
            <div class="tbl-wrap"><table class="compact fn-t ab-dett"><thead><tr><th>Utility &amp; bill</th><th>Account no.</th><th>Provider</th><th>Paid by</th>${MON.map(m => `<th class="r">${m}</th>`).join('')}</tr></thead>
              <tbody>${CON.map(c => `<tr><td class="wrap">${c[0]}</td><td class="num">${c[3]}</td><td>${c[4]}</td><td>${c[5]}</td>${c[8].map(cell).join('')}</tr>`).join('')}</tbody>
              <tfoot><tr><td colspan="4">Total</td>${TOT.map(t => `<td class="r num">${t}</td>`).join('')}</tr></tfoot></table></div>
          </td></tr></tbody>
          <tfoot><tr><td>Total</td><td class="r num">4</td>${TOT.map(t => `<td class="r num">${t}</td>`).join('')}<td class="r num">0</td><td class="r num">3</td><td class="r num">2</td><td>1 to fix</td><td></td></tr></tfoot></table></div>
      </section>
    </main>\n`;

const stChip = s => s === 'Paid' ? 'good' : s.startsWith('Unpaid') ? 'watch' : 'na';
const bills = head('ab-bills', 'Bills', 'Bills', 'Utility bills of your properties for the last six months: raised in MS, and the history imported from the Admin master sheet (its invoices are only in the sheet). One bill per connection per month.') + `      <section class="card panel">
        <div class="ab-tools"><div><h3 class="ab-h">Bills</h3>${seg('Bill status', [['all', 'All'], ['acc', 'To accept'], ['np', 'Not paid'], ['paid', 'Paid']])}</div><button class="btn-solid" type="button" data-ab-raise><svg class="i ic-s"><use href="#plus"/></svg>Raise bill</button></div>
        <div class="tbl-wrap"><table class="compact fn-t ab-bt"><thead><tr><th>Month</th><th>Property</th><th>Connection</th><th class="r">Amount</th><th>Due date</th><th>Payment type</th><th>Status</th><th>Invoice</th><th>Zoho journal</th><th>Action</th><th>Remark</th></tr></thead>
          <tbody>${BILLS.map(b => `<tr data-ab-k="${b[4] === 'Paid' ? 'paid' : 'np'}"><td>${b[0]}</td><td>Head Office</td><td class="wrap">${CON[b[1]][0]} · ${CON[b[1]][3]}</td><td class="r num">₹${b[2]}</td><td class="num">${b[3]}</td><td>-</td><td><span class="chip ${stChip(b[4])} nodot">${b[4]}</span></td><td>${b[5]}</td><td class="wrap">Not posted (history)</td><td>-</td><td><span class="chip good nodot">OK</span></td></tr>`).join('')}
          <tr class="ab-none" hidden><td colspan="11" class="empty-s">No bills in this view.</td></tr></tbody>
          <tfoot><tr><td>Total</td><td></td><td></td><td class="r num">₹1,35,575</td><td></td><td></td><td></td><td></td><td></td><td></td><td>0 to fix</td></tr></tfoot></table></div>
      </section>
    </main>\n`;

const conn = head('ab-conn', 'Setup', 'Connections', "Every property's utility connections: type, account number, who pays and due day, used to raise bills.") + `      <section class="card panel">
        <div class="ab-tools"><div><h3 class="ab-h">Connections ${info("Each property's utility connections. Bills are raised against these, one per connection per month. Owner and Not-by-us connections are paid by someone else and need no request. Imported from the Admin master sheet; closed ones stay for their old bills.")}</h3>${seg('Connection type', [['all', 'All'], ['Electricity', 'Electricity'], ['Water', 'Water'], ['Internet', 'Internet'], ['Phone', 'Phone'], ['Gas', 'Gas'], ['Other', 'Other']])}<label class="fld bc-nolbl ab-q"><span>Search</span><input type="search" placeholder="Search account, provider, for..." aria-label="Search connections" data-ab-q></label></div><button class="btn-solid" type="button" data-ab-conn><svg class="i ic-s"><use href="#plus"/></svg>Add connection</button></div>
        <div class="tbl-wrap"><table class="compact fn-t ab-ct"><thead><tr><th>Property</th><th>Type</th><th>Provider</th><th>Account no.</th><th>For</th><th>Paid by</th><th class="fn-c">Request</th><th>Due day</th><th class="r">Bills</th><th>Last bill</th><th>Status</th><th>Action</th></tr></thead>
          <tbody>${CON.map(c => `<tr data-ab-k="${c[2]}"><td>Head Office</td><td>${c[2]}</td><td>${c[4]}</td><td class="num">${c[3]}</td><td class="wrap">${c[1]}</td><td>${c[5]}</td><td class="fn-c">&#10003;</td><td class="ab-miss">Missing</td><td class="r num">${c[6]}</td><td>${c[7]}</td><td><span class="chip good nodot">Active</span></td><td><button type="button" class="btn-ghost sm" data-ab-conn="edit">Edit</button></td></tr>`).join('')}
          <tr class="ab-none" hidden><td colspan="12" class="empty-s">No connections in this view.</td></tr></tbody></table></div>
      </section>
    </main>\n`;

const zoho = head('ab-zoho', 'Setup', 'Zoho posting', "Each utility connection's Zoho journal: the account debited, the account credited and the branch.") + `      <section class="card panel">
        <div class="ab-tools"><div><h3 class="ab-h">Connections, Zoho journal ${info("Each connection's bill posts to Zoho as a journal: DEBIT the expense account(s), CREDIT the account(s) of whoever pays, several per side, each with an optional Zoho vendor or customer; the amounts are entered when posting, at the property's Zoho branch (from Zoho locations linked to the property). Owner and Not-by-us connections never post and are not listed. The person posting sees the journal first and can change it.")}</h3>${seg('Journal readiness', [['all', 'All'], ['nr', 'Not ready'], ['ready', 'Ready']])}</div></div>
        <div class="tbl-wrap"><table class="compact fn-t ab-zt"><thead><tr><th>Property</th><th>Utility &amp; bill</th><th>Account no.</th><th>Paid by</th><th>Zoho branch</th><th>Debit account(s)</th><th>Credit account(s)</th><th class="fn-c">Ready</th><th>Action</th><th>Remark</th></tr></thead>
          <tbody>${CON.map(c => `<tr data-ab-k="nr"><td>Head Office</td><td class="wrap">${c[0]}</td><td class="num">${c[3]}</td><td>${c[5]}</td><td>Corporate Officee</td><td class="ab-miss">Missing</td><td class="ab-miss">Missing</td><td class="fn-c ab-miss">&#10005;</td><td><button type="button" class="btn-ghost sm" data-ab-map="Head Office · ${c[0]} · A/c ${c[3]}" data-ab-by="${c[5]}">Map</button></td><td class="wrap"><span class="ab-bad">&#10005; Missing: debit account, credit account</span></td></tr>`).join('')}
          <tr class="ab-none" hidden><td colspan="10" class="empty-s">No connections in this view.</td></tr></tbody></table></div>
      </section>
    </main>\n`;

const dlgHead = (id, t) => `    <dialog class="hlp-photo dre ab-dlg" id="${id}" aria-labelledby="${id}-t">
      <form method="dialog">
        <div class="hp-h"><b id="${id}-t">${t}</b><button type="button" data-ab-x aria-label="Close"><svg class="i"><use href="#x"/></svg></button></div>
        <div class="dre-body">\n`;
const dlgFoot = btn => `        </div>
        <div class="he-foot"><button type="button" class="btn-ghost" data-ab-x>Cancel</button><button class="btn-solid" type="button" ${SAVE}>${btn}</button></div>
      </form>
    </dialog>\n`;
const opts = a => a.map(o => `<option>${o}</option>`).join('');
const dialogs = dlgHead('ab-raise-d', 'Raise a utility bill') + `          <p class="dre-intro">Invoice, amount and due date are compulsory.</p>
          <div class="dre-row two"><label class="fld"><span>Property</span><select aria-label="Property">${opts(['Head Office'])}</select></label><label class="fld"><span>Connection</span><select aria-label="Connection">${opts(['Pick the connection', ...CON.map(c => c[0] + ' · ' + c[3])])}</select></label></div>
          <div class="dre-row two"><label class="fld"><span>Bill month</span><input type="month" value="2026-12" aria-label="Bill month"></label><label class="fld"><span>Bill period (as on the bill, optional)</span><input type="text" placeholder="e.g. Oct-Nov" aria-label="Bill period"></label></div>
          <div class="dre-row two"><label class="fld"><span>Amount (₹)</span><input type="number" min="0" aria-label="Amount"></label><label class="fld"><span>Due date</span><input type="date" aria-label="Due date"></label></div>
          <div class="dre-row two"><label class="fld"><span>Payment type (optional)</span><select aria-label="Payment type">${opts(['How it is paid'])}</select></label><label class="fld"><span>Invoice (PDF or photo, up to 5)</span><input type="file" accept=".pdf,image/*" multiple aria-label="Invoice"></label></div>
          <label class="fld"><span>Note (optional)</span><input type="text" aria-label="Note"></label>
` + dlgFoot('Raise bill')
  + dlgHead('ab-conn-d', 'Add connection') + `          <div class="dre-row two"><label class="fld"><span>Property</span><select aria-label="Property">${opts(['Head Office'])}</select></label><label class="fld"><span>Type</span><select aria-label="Type" data-ab-ct>${opts(['Electricity', 'Water', 'Internet', 'Phone', 'Gas', 'Other'])}</select></label></div>
          <div class="dre-row two"><label class="fld"><span>Provider</span><input type="text" placeholder="e.g. BSNL, Airtel, electricity board" aria-label="Provider" data-ab-cp></label><label class="fld"><span>Account no. (K No / CIN / RTN)</span><input type="text" aria-label="Account no." data-ab-ca></label></div>
          <div class="dre-row two"><label class="fld"><span>For</span><input type="text" placeholder="Hotel, Staff, Reception, Wifi..." aria-label="For" data-ab-cf></label><label class="fld"><span>Paid by</span><select aria-label="Paid by" data-ab-cb>${opts(['Person B', 'Person A'])}</select></label></div>
          <div class="dre-row two"><label class="fld"><span>Due day of the month</span><input type="number" min="1" max="31" aria-label="Due day"></label><label class="fld"><span>Status</span><select aria-label="Status">${opts(['Active', 'Closed'])}</select></label></div>
          <label class="fld"><span>Notes</span><input type="text" aria-label="Notes"></label>
` + dlgFoot('Save')
  + dlgHead('ab-map-d', 'Map to Zoho journal') + `          <p class="dre-intro" data-ab-mt></p>
          <h4 class="ab-dh">Debit, the expense</h4>
          <p class="mt-note">Amounts are entered when posting and must match the bill.</p>
          <div class="dre-row two"><label class="fld"><span>Debit account 1</span><select aria-label="Debit account 1">${opts(['Search by name or code'])}</select></label><label class="fld"><span>Vendor / customer (optional)</span><select aria-label="Debit vendor or customer">${opts(['Search Zoho vendors and customers'])}</select></label></div>
          <div class="ab-acts"><button type="button" class="btn-ghost sm" data-say="Nothing to remove yet.">Remove</button><button type="button" class="btn-ghost sm" data-say="Adds another debit line on live.">+ Add debit account</button></div>
          <h4 class="ab-dh">Credit, whoever pays (paid by <span data-ab-mb></span>)</h4>
          <p class="mt-note">Amounts are entered when posting and must match the bill.</p>
          <div class="dre-row two"><label class="fld"><span>Credit account 1</span><select aria-label="Credit account 1">${opts(['Search by name or code'])}</select></label><label class="fld"><span>Vendor / customer (optional)</span><select aria-label="Credit vendor or customer">${opts(['Search Zoho vendors and customers'])}</select></label></div>
          <div class="ab-acts"><button type="button" class="btn-ghost sm" data-say="Nothing to remove yet.">Remove</button><button type="button" class="btn-ghost sm" data-say="Adds another credit line on live.">+ Add credit account</button></div>
          <p class="mt-note">Zoho branch: Corporate Officee</p>
` + dlgFoot('Save');

const all = ov + bills + conn + zoho + dialogs;
must(!/[—–]/.test(all), 'dash in UI text');
rep1('    <main class="content view mtv fnv bpv tfv" id="view-tf-proj" hidden>', all + '    <main class="content view mtv fnv bpv tfv" id="view-tf-proj" hidden>', 'view anchor');

// ---------- routing ----------
rep1('const SECTIONS = [', `const ABVIEWS = {'ab-ov':'view-ab-ov', 'ab-bills':'view-ab-bills', 'ab-conn':'view-ab-conn', 'ab-zoho':'view-ab-zoho'};\nconst SECTIONS = [`, 'SECTIONS start');
rep1(`, ['bk','bk-sub',BKVIEWS]];`, `, ['bk','bk-sub',BKVIEWS], ['ab','ab-sub',ABVIEWS]];`, 'SECTIONS end');
rep1('PHVIEWS, BKVIEWS), inSec', 'PHVIEWS, BKVIEWS, ABVIEWS), inSec', 'route list');
rep1('const SUBS = [', `const SUBS = [['abset-sub','[data-abset]',h => ["ab-conn","ab-zoho"].includes(h)], `, 'SUBS');
rep1(`'fn-setup':"MMS Finance Setup", `, `'fn-setup':"MMS Finance Setup", 'ab-ov':"MMS Admin Billing", 'ab-bills':"MMS Admin Billing Bills", 'ab-conn':"MMS Admin Billing Connections", 'ab-zoho':"MMS Admin Billing Zoho posting", `, 'titles');

// ---------- JS ----------
rep1('/* ---------- v2-01 + v2-04:', `/* ---------- fix134: Admin Billing: filters, search, details row, dialogs ---------- */
(() => {
  const $d = id => document.getElementById(id);
  const apply = sec => { const on = sec.querySelector('[data-ab-f] .on'), k = on ? on.dataset.k : 'all', q = (sec.querySelector('[data-ab-q]') || {}).value || '';
    let n = 0; sec.querySelectorAll('tbody tr[data-ab-k]').forEach(r => { const show = (k === 'all' || r.dataset.abK === k) && r.textContent.toLowerCase().includes(q.trim().toLowerCase()); r.hidden = !show; if (show) n++; });
    const none = sec.querySelector('tr.ab-none'); if (none) none.hidden = n > 0; };
  document.addEventListener('click', e => {
    const f = e.target.closest('[data-ab-f] button');
    if (f) { const g = f.parentElement; g.querySelectorAll('button').forEach(b => { b.classList.toggle('on', b === f); b.setAttribute('aria-pressed', b === f); }); apply(g.closest('section')); return; }
    const v = e.target.closest('[data-ab-view]');
    if (v) { const det = v.closest('tr').nextElementSibling, open = det.hidden; det.hidden = !open; v.setAttribute('aria-expanded', open); v.innerHTML = open ? 'Hide &#9652;' : 'View &#9662;'; v.title = open ? 'Hide details' : 'Show details'; return; }
    if (e.target.closest('[data-ab-raise]')) { $d('ab-raise-d').showModal(); return; }
    const c = e.target.closest('[data-ab-conn]');
    if (c) { const d = $d('ab-conn-d'), edit = c.dataset.abConn === 'edit', r = edit && c.closest('tr').children;
      d.querySelector('#ab-conn-d-t').textContent = edit ? 'Edit connection' : 'Add connection';
      d.querySelector('[data-ab-ct]').value = edit ? r[1].textContent : 'Electricity';
      d.querySelector('[data-ab-cp]').value = edit && r[2].textContent !== '-' ? r[2].textContent : '';
      d.querySelector('[data-ab-ca]').value = edit ? r[3].textContent : '';
      d.querySelector('[data-ab-cf]').value = edit ? r[4].textContent : '';
      d.querySelector('[data-ab-cb]').value = edit ? r[5].textContent : 'Person B';
      d.showModal(); return; }
    const m = e.target.closest('[data-ab-map]');
    if (m) { const d = $d('ab-map-d'); d.querySelector('[data-ab-mt]').textContent = m.dataset.abMap; d.querySelector('[data-ab-mb]').textContent = m.dataset.abBy; d.showModal(); return; }
    const x = e.target.closest('[data-ab-x]'); if (x) x.closest('dialog').close();
  });
  document.addEventListener('input', e => { if (e.target.matches('[data-ab-q]')) apply(e.target.closest('section')); });
})();

/* ---------- v2-01 + v2-04:`, 'JS anchor');

// ---------- CSS ----------
const anchor = '.auv .au-col{display:flex;flex-direction:column;gap:16px;min-width:0}\n';
must(h.split(anchor).length === 2, 'css anchor');
h = h.replace(anchor, anchor + `.abv .tbl-wrap{max-height:none}
.abv .ab-i{display:inline-flex;vertical-align:middle;color:var(--muted);cursor:help}
.abv .ab-i .i{width:14px;height:14px}
.abv .ab-tools{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;margin-bottom:12px}
.abv .ab-tools>div{display:flex;flex-wrap:wrap;align-items:center;gap:10px}
.abv .ab-h{margin:0;font-size:var(--fs-15);font-weight:var(--fw-semibold);color:var(--ink);display:inline-flex;align-items:center;gap:6px}
.abv .ab-q{min-width:260px}
.abv .ab-bt{table-layout:fixed;width:100%}
.abv .ab-bt th,.abv .ab-bt td{white-space:normal}
.abv .ab-bt th:nth-child(1){width:7%}
.abv .ab-bt th:nth-child(2){width:7%}
.abv .ab-bt th:nth-child(3){width:19%}
.abv .ab-bt th:nth-child(4){width:7%}
.abv .ab-bt th:nth-child(5){width:9%}
.abv .ab-bt th:nth-child(6){width:6%}
.abv .ab-bt th:nth-child(7){width:12%}
.abv .ab-bt th:nth-child(8){width:7%}
.abv .ab-bt th:nth-child(9){width:11%}
.abv .ab-bt th:nth-child(10){width:5%}
.abv .ab-bt th:nth-child(11){width:10%}
.abv .ab-m b{display:block;font-weight:var(--fw-semibold);color:var(--ink)}
.abv .ab-m small{display:block;font-size:var(--fs-11);color:var(--muted)}
.abv .ab-m.p b{color:var(--good-fg)}
.abv .ab-m.o b{color:var(--act-fg)}
.abv .ab-add{padding:0;border:0;background:none;font:inherit;font-size:var(--fs-12);font-weight:var(--fw-semibold);color:var(--act-fg);cursor:pointer;white-space:nowrap}
.abv .ab-add.cur{color:var(--accent-ink)}
.abv .ab-miss,.abv .ab-bad{color:var(--act-fg)}
.abv .ab-bad{font-size:var(--fs-12)}
.abv .ab-rem{display:flex;flex-direction:column;align-items:flex-start;gap:4px}
.abv tr.ab-det>td{padding:14px;background:var(--surface-2)}
.abv tr.ab-det h4{display:flex;align-items:center;gap:6px;margin:0 0 10px;font-size:var(--fs-13-5);font-weight:var(--fw-semibold);color:var(--ink)}
.abv tfoot td{position:static;background:var(--surface-2);font-weight:var(--fw-semibold);border-top:1px solid var(--border)}
.ab-dlg .ab-dh{margin:6px 0 0;font-size:var(--fs-13-5);font-weight:var(--fw-semibold);color:var(--ink)}
.ab-dlg .mt-note{margin:0}
.ab-dlg .ab-acts{display:flex;gap:8px}
`);
fs.writeFileSync(F, h);
console.log('fix134 done');
