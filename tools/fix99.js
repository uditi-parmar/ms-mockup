// fix99: Finance module, batch 3 (5 Dec 2026): Purchasing (Purchase Orders, New PO, PO Types, Approval Rules, Vendor Onboarding),
// Bills & expenses (Bills, New bill, Expenses, New expense), Franchise billing and Setup, copied from live MS (look only).
// Approver and user names are placeholders; the Drive account email and Zoho org ID on Setup are not shown.
// Usage: node tools/fix99.js mms-home.html   (refuses to run twice; needs fix98)
const fs = require('fs');
const file = process.argv[2] || 'mms-home.html';
let h = fs.readFileSync(file, 'utf8');
if (h.includes('id="view-fn-po"')) { console.error('fix99 already applied'); process.exit(1); }
if (!h.includes('id="view-fn-rec"')) throw new Error('fix98 first');
const once = (from, to, label) => {
  const n = h.split(from).length - 1;
  if (n !== 1) throw new Error(`${label}: expected 1 match, found ${n}`);
  h = h.replace(from, () => to);
};
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const head = (crumb, title, note, ctl = '') => `      <section class="f-head">
        <div><div class="crumb">Finance <span>/</span> ${crumb}</div><h1>${title}</h1>${note ? `<p class="mt-note">${note}</p>` : ''}</div>${ctl ? `
        <div class="hlp-ctl">${ctl}</div>` : ''}
      </section>`;
const sel = (label, opts, cls = '') => `<label class="fld${cls}"><span>${label}</span><select>${opts.map(o => `<option>${esc(o)}</option>`).join('')}</select></label>`;
const inp = (label, type, ph, cls = '') => `<label class="fld${cls}"><span>${label}</span><input type="${type}"${ph ? ` placeholder="${esc(ph)}"` : ''}></label>`;
const area = (label, ph = '') => `<label class="fld fn-full"><span>${label}</span><textarea class="fn-ta"${ph ? ` placeholder="${esc(ph)}"` : ''}></textarea></label>`;
const table = (cls, heads, rows, foot) => `<div class="tbl-wrap"><table class="compact ${cls}"><thead><tr>${heads.map(([t, r]) => `<th${r ? ' class="r"' : ''}>${t}</th>`).join('')}</tr></thead>
          <tbody>${rows.join('\n          ')}</tbody>${foot ? `<tfoot><tr>${foot}</tr></tfoot>` : ''}</table></div>`;
const btn = (t, solid) => `<button class="${solid ? 'btn-solid' : 'btn-ghost sm'}" type="button" data-rvm-x="${esc(t)}">${t}</button>`;
const view = (id, body) => `    <main class="content view mtv fnv" id="view-${id}" hidden>
${body}
    </main>`;
const M = ['', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const dt = s => { const [d, m, y] = s.split('/'); return `${d.padStart(2, '0')}-${M[+m]}-${y}`; };
const PROPS = ['Delhi Cowork', 'Goa Luxuria', 'Jaipur Hostel', 'Ranthambore', 'Sisodia Bagh'];
const itemTable = (subLabel) => table('fn-t', [['Item details', 0], ['Account', 0], ['Quantity', 1], ['Rate', 1], ['Tax', 0], ['Amount', 1]],
  ['<tr><td><input class="opx-in" type="text" placeholder="Type or pick an item" aria-label="Item details"></td><td><select class="opx-in" aria-label="Account"><option>Select an account</option></select></td><td class="r"><input class="opx-in opx-num" type="number" value="1" aria-label="Quantity"></td><td class="r"><input class="opx-in opx-num" type="number" value="0" aria-label="Rate"></td><td><select class="opx-in" aria-label="Tax"><option>Select a tax</option></select></td><td class="r num">₹0</td></tr>'],
  `<td>${subLabel}</td><td></td><td></td><td></td><td></td><td class="r num">₹0</td>`);

// ---------- Purchasing ----------
const POs = `PO-00031|Goa Luxuria|₹0|2/12/2026
PO-00030|Goa Luxuria|₹0|2/12/2026
PO-00029|Goa Luxuria|₹0|2/12/2026
PO-00028|Ranthambore|₹0|2/12/2026
PO-00027|Moustache Luxuria Jim Corbett|₹12,700|18/11/2026
PO-00026|Moustache Luxuria Jim Corbett|₹2,000|18/11/2026
PO-00025|Moustache Luxuria Jim Corbett|₹7,000|18/11/2026
PO-00024|Moustache Luxuria Jim Corbett|₹3,200|16/11/2026
PO-00023|Moustache Luxuria Jim Corbett|₹4,000|16/11/2026
PO-00022|Gokarna Luxuria|₹13,600|15/11/2026
PO-00021|Jaipur Hostel|₹15,810|31/10/2026
PO-00020|Ranthambore|₹12,000|29/10/2026
PO-00019|Sisodia Bagh|₹11,270|29/10/2026
PO-00018|Sisodia Bagh|₹0|27/10/2026
PO-00010|Jaipur Hostel|₹0|17/10/2026
PO-00009|Jaipur Hostel|₹0|15/10/2026`.split('\n').map(l => l.split('|'));
const poSum = POs.reduce((s, r) => s + +r[2].replace(/[₹,]/g, ''), 0);
const vPo = view('fn-po', `${head('Purchasing <span>/</span> Purchase Orders', 'Purchase Orders', '', `<a class="btn-solid" href="#fn-ponew"><svg class="i"><use href="#plus"/></svg>New PO</a>`)}
      <section class="card panel">
        ${table('fn-t', [['PO', 0], ['Property', 0], ['Vendor', 0], ['Amount', 1], ['Status', 0], ['Raised', 0]],
  POs.map(r => `<tr><td class="num">${r[0]}</td><td>${r[1]}</td><td class="miss">Vendor to be assigned</td><td class="r num">${r[2]}</td><td>Draft</td><td class="num">${dt(r[3])}</td></tr>`),
  `<td>Total</td><td>16 purchase orders</td><td></td><td class="r num">₹${poSum.toLocaleString('en-IN')}</td><td></td><td></td>`)}
      </section>`);
const vPoNew = view('fn-ponew', `${head('Purchasing <span>/</span> New PO', 'New purchase order', 'GST is computed by Zoho on posting; TDS/TCS is applied at the Bill stage.')}
      <section class="card panel">
        <div class="pp-form fn-form">${inp('Vendor name *', 'text', 'Select a vendor')}${sel('Property (location)', PROPS)}${inp('Delivery address (optional override)', 'text', 'Defaults to the property address')}${inp('Reference #', 'text', 'Vendor quote / indent no. (optional)')}${inp('Delivery date', 'date', '')}${sel('Purchase order type *', ['Select a type', 'Accommodation Consumable', 'F&B Consumable', 'Kitchen Consumable', 'Utility'])}${sel('Payment terms', ['Due on Receipt', 'Net 15', 'Net 30'])}${sel('Requisitioning department', ['IT', 'Finance', 'Operations'])}${sel('Shipment preference', ['-'])}${inp('State', 'text', 'e.g. Rajasthan (optional)')}${inp('Property segment', 'text', 'optional')}<label class="pp-chk fn-full"><input type="checkbox"> This transaction is applicable for reverse charge</label></div>
      </section>
      <section class="card panel">
        <div class="mod-h"><h3>Item table</h3></div>
        ${itemTable('Sub total (before tax)')}
        <div class="fn-sum"><span>Sub total <b>₹0</b></span><span>Discount <b>0% · ₹0</b></span><span>No TDS/TCS <b>₹0</b></span><span>Adjustment <b>₹0</b></span><span>Total (excl. GST) <b>₹0</b></span></div>
      </section>
      <section class="card panel">
        <div class="pp-form fn-form">${area('Notes (optional)')}${area('Terms and conditions', 'Displayed on the purchase order')}</div>
        <p class="mt-note">Attach files: uploaded when you save. PDF, JPG, PNG, XLS(X), DOC(X) · max 15 MB each. Approvers see them inline on the PO.</p>
        <div class="hlp-ctl">${btn('Add files')}${btn('Submit for approval', 1)}${btn('Save draft')}</div>
      </section>`);
const TYPES = [['Capex', 0], ['Kitchen Consumable', 1], ['Kitchen Non-Consumable', 1], ['Opex', 0], ['Consumables', 0], ['F&B Consumable', 1], ['F&B Non-Consumable', 1], ['Maintenance', 0], ['Maintenance (Expense)', 1],
  ['Services', 0], ['Accommodation Consumable', 1], ['Accommodation Non-Consumable', 1], ['Contracts (Recurring Expense)', 1], ['Corporate Purchase', 1], ['Transformation', 1], ['Utility', 1]];
const vPoT = view('fn-potype', `${head('Purchasing <span>/</span> PO Types', 'PO Types', '')}
      <section class="card panel">
        <div class="hlp-ctl">${inp('New PO type', 'text', 'e.g. Capex, Marketing, IT Hardware')}${btn('Add', 1)}</div>
      </section>
      <section class="card panel">
        ${table('fn-t', [['PO type', 0], ['Status', 0], ['Actions', 0]], TYPES.map(([t, a]) => `<tr><td>${esc(t)}</td><td${a ? '' : ' class="miss"'}>${a ? 'Active' : 'Inactive'}</td><td>${btn(a ? 'Deactivate' : 'Activate')}</td></tr>`),
  `<td>Total</td><td>16 types · ${TYPES.filter(t => t[1]).length} active</td><td></td>`)}
      </section>`);
const A3 = 'Nikhil Rao &rarr; Pooja Iyer &rarr; Sanjay Mehra', A2 = 'Nikhil Rao &rarr; Pooja Iyer', A1 = 'Nikhil Rao';
const RULES = [['Consumable More than 50K', 'Accommodation Consumable', 'Any property', '₹50,001 and above', A3], ['Consumable More than 50K', 'F&B Consumable', 'Jaipur Hostel', '₹50,001 and above', A3],
  ['Consumable More than 50K', 'Kitchen Consumable', 'Jaipur Hostel', '₹50,001 and above', A3], ['Consumable 10k - 50K', 'Accommodation Consumable', 'Jaipur Hostel', '₹10,001 to ₹50,000', A2],
  ['Consumable 10k - 50K', 'F&B Consumable', 'Jaipur Hostel', '₹10,001 to ₹50,000', A2], ['Consumable 10k - 50K', 'Kitchen Consumable', 'Jaipur Hostel', '₹10,001 to ₹50,000', A2],
  ['Consumable Less than 10K', 'Accommodation Consumable', 'Jaipur Hostel', '₹0 to ₹10,000', A1], ['Consumable Less than 10K', 'F&B Consumable', 'Jaipur Hostel', '₹0 to ₹10,000', A1], ['Consumable Less than 10K', 'Kitchen Consumable', 'Jaipur Hostel', '₹0 to ₹10,000', A1]];
const vRules = view('fn-porule', `${head('Purchasing <span>/</span> Approval Rules', 'PO approval rules', 'Who approves a purchase order, by department, type, property and amount. Approver names are placeholders.')}
      <section class="card panel">
        <div class="mod-h"><h3>New rule</h3></div>
        <div class="pp-form fn-form">${inp('Rule name', 'text', 'e.g. F&B over ₹50k, Udaipur')}${sel('Department', ['Any department', 'Finance', 'Operations'])}${sel('Purchase order type', ['Any type', 'Accommodation Consumable', 'F&B Consumable', 'Kitchen Consumable'])}${sel('Property', ['Any property', 'Jaipur Hostel', 'Goa Luxuria'])}${inp('Min amount (₹)', 'number', '0')}${inp('Max amount (₹, blank = no cap)', 'number', '')}${inp('Approver chain (in order)', 'text', 'Search employees to add an approver', ' fn-full')}</div>
        <div class="hlp-ctl">${btn('Create rule', 1)}</div>
      </section>
      <section class="card panel">
        <div class="mod-h"><h3>Rules</h3></div>
        ${table('fn-t', [['Rule', 0], ['Department', 0], ['PO type', 0], ['Property', 0], ['Amount', 0], ['Approver chain', 0], ['', 0]],
  RULES.map(r => `<tr><td>${r[0]}</td><td>Any dept</td><td>${esc(r[1])}</td><td>${r[2]}</td><td>${r[3]}</td><td>${r[4]}</td><td>${btn('Delete')}</td></tr>`), '<td>Total</td><td colspan="6">9 rules</td>')}
      </section>`);
const vVen = view('fn-ven', `${head('Purchasing <span>/</span> Vendor Onboarding', 'Vendor onboarding', 'Zoho lists synced 6 hours ago (at 06:22 am).', `${btn('&#8635; Sync now')}${btn('Export')}`)}
      <section class="card panel">
        <div class="hlp-ctl">${inp('Search', 'search', 'Search firm / contact / code / PAN / GST')}${sel('Category', ['All categories'])}<span class="mt-note">0 vendors</span></div>
        ${table('fn-t', [['Code', 0], ['Vendor', 0], ['Category', 0], ['PAN', 0], ['GST', 0], ['Contact', 0]], ['<tr><td colspan="6"><div class="mt-empty">No approved vendors yet.</div></td></tr>'], '<td>Total</td><td colspan="5">0 vendors</td>')}
      </section>`);

// ---------- Bills & expenses ----------
const BILLS = `BILL-00012|8187|Najmi Enterprises · VEN00195|neha|₹52,864|Posted to Zoho|Zoho 8187|19/9/2026
BILL-00011|HE/26-27/930|Hitesh Electricals · VEN00237|neha|₹4,272.01|Posted to Zoho|Zoho HE/26-27/930|18/8/2026
BILL-00010||Hitesh Electricals · VEN00237|neha|₹1.18|Posted to Zoho|Zoho BILL-00010|17/8/2026
BILL-00009|001|Simran Gill · VEN01477|neha|₹1.18|Posted to Zoho|Zoho 001|7/8/2026
BILL-00008|2131|Sunder Sales Agencies · VEN00415|pooja|₹10|Posted to Zoho|Zoho 2131|6/7/2026
BILL-00007|12223|Raju Housekeeping Agency · VEN00025|vikas|₹15|Posted to Zoho|Zoho 12223|4/7/2026
BILL-00006|121|Sunder Sales Agencies · VEN00415|pooja|₹10|Posted to Zoho|Zoho 121|3/7/2026
BILL-00004|0124|Sunder Sales Agencies · VEN00415|pooja|₹841.24|Posted to Zoho|Zoho 0124|29/6/2026
BILL-00003|ATT-TEST-001|Aabco · VEN00646|arjun|₹1|Posted to Zoho|Zoho ATT-TEST-001|23/6/2026
BILL-00002||Aabco · VEN00646|arjun|₹1|Posted to Zoho|Zoho BILL-00002|23/6/2026
BILL-00001||Aabco · VEN00646|arjun|₹1|Approved · ready to post||23/6/2026`.split('\n').map(l => l.split('|'));
const vBills = view('fn-bills', `${head('Bills &amp; expenses <span>/</span> Bills', 'Bills', 'Vendor bills, approved and posted to Zoho. User names are placeholders.', `<a class="btn-solid" href="#fn-billnew"><svg class="i"><use href="#plus"/></svg>New Bill</a>`)}
      <section class="card panel">
        ${table('fn-t fn-dense', [['Bill', 0], ['Vendor', 0], ['Property', 0], ['Raised by', 0], ['Gross', 1], ['Taxes', 1], ['Total', 1], ['Status', 0], ['Last approved by', 0], ['Pending at', 0], ['Raised', 0]],
  BILLS.map(r => `<tr><td><b class="fn-v">${r[0]}</b>${r[1] ? `<small class="fn-s">#${esc(r[1])}</small>` : ''}</td><td>${r[2]}</td><td class="miss">Missing</td><td>${r[3]}</td><td class="r num">${r[4]}</td><td class="r num">₹0</td><td class="r num">${r[4]}</td><td><span class="fn-st">${r[5]}</span>${r[6] ? `<small class="fn-s">${esc(r[6])}</small>` : ''}</td><td class="miss">Missing</td><td class="miss">Missing</td><td class="num">${dt(r[7])}</td></tr>`),
  '<td>Total</td><td>11 bills</td><td></td><td></td><td class="r num">₹58,017.61</td><td class="r num">₹0</td><td class="r num">₹58,017.61</td><td></td><td></td><td></td><td></td>')}
      </section>`);
const vBillNew = view('fn-billnew', `${head('Bills &amp; expenses <span>/</span> New bill', 'New bill', 'Attach the vendor invoice on the next screen. On final approval the bill auto-posts to Zoho (with GST computed by Zoho).')}
      <section class="card panel">
        <div class="pp-form fn-form">${inp('Vendor name *', 'text', 'Select a vendor')}${sel('Property (location)', PROPS)}${sel('Department (optional)', ['-', 'Finance', 'Operations'])}${inp('Vendor bill number', 'text', '')}${inp('Bill date', 'date', '')}${inp('Due date (optional)', 'date', '')}</div>
      </section>
      <section class="card panel">
        <div class="mod-h"><h3>Item table</h3></div>
        ${itemTable('Total (excl. GST)')}
        <div class="pp-form fn-form">${area('Notes (optional)')}</div>
        <div class="hlp-ctl">${btn('Save &amp; submit', 1)}${btn('Save draft')}<a class="btn-ghost sm" href="#fn-bills">Cancel</a></div>
      </section>`);
const vExp = view('fn-exp', `${head('Bills &amp; expenses <span>/</span> Expenses', 'Expenses', '', `<a class="btn-solid" href="#fn-expnew"><svg class="i"><use href="#plus"/></svg>New Expense</a>`)}
      <section class="card panel"><div class="mt-empty">No expenses yet. Click New Expense to record one.</div></section>`);
const vExpNew = view('fn-expnew', `${head('Bills &amp; expenses <span>/</span> New expense', 'New expense', 'You can attach the receipt on the next screen, then submit or approve and post to Zoho.')}
      <section class="card panel">
        <div class="pp-form fn-form">${sel('Property', PROPS)}${sel('Department (optional)', ['-', 'Finance', 'Operations'])}${sel('Expense account', ['Select expense account'])}${sel('Paid through (cash / bank)', ['Select account'])}${inp('Amount (₹)', 'number', '0')}${sel('GST %', ['0%', '5%', '12%', '18%', '28%'])}${inp('Expense date', 'date', '')}${inp('Reference number (optional)', 'text', '')}${inp('Vendor (optional)', 'text', 'Search Zoho vendors')}${inp('Description (optional)', 'text', '')}${area('Notes (optional)')}</div>
        <div class="hlp-ctl">${btn('Save &amp; submit', 1)}${btn('Save draft')}<a class="btn-ghost sm" href="#fn-exp">Cancel</a></div>
      </section>`);

// ---------- Franchise billing ----------
const vFr = view('fn-fran', `${head('Franchise billing', 'Franchise billing', 'Monthly franchise invoices built from each property\'s revenue', `${btn('Invoices folder (Drive)')}`)}
      <div class="pp-seg opx-seg fn-seg fn-wrap" role="group" aria-label="Franchise views" data-opx-seg>${['Tax Invoice', 'Transaction Detail Report', 'Calculation sheet', 'Franchises &amp; contracts', 'Booking audit', 'Statement'].map((t, i) => `<button type="button"${i ? ' aria-pressed="false"' : ' class="on" aria-pressed="true"'}>${t}</button>`).join('')}</div>
      <section class="card panel">
        <div class="hlp-ctl">${sel('Franchise', ['Bhimtal Select', 'Mukteshwar Select', 'Naukuchiatal Select'])}<label class="fld"><span>Month</span><input type="month" value="2026-12"></label>${btn('Build invoice', 1)}</div>
      </section>
      <section class="card panel">
        <div class="mod-h"><h3>Ledger · Bhimtal Select</h3></div>
        ${table('fn-t', [['Month', 0], ['Invoice', 0], ['Revenue', 1], ['Invoice total', 1], ['Advances', 1], ['Net payable', 1], ['Status', 0], ['Zoho', 0], ['', 0]],
  [['Oct 2026', 'BHIM/OCT26', '₹12,94,302.85', '₹1,53,200.00', '₹1,94,576.78', '₹-54,359.81', 'Finalised'], ['Sep 2026', 'BHIM/SEP26', '₹6,56,867.47', '₹77,982.00', '₹76,161.21', '₹-4,787.89', 'Draft']]
    .map(r => `<tr><td>${r[0]}</td><td class="num">${r[1]}</td><td class="r num">${r[2]}</td><td class="r num">${r[3]}</td><td class="r num">${r[4]}</td><td class="r num bad">${r[5]}</td><td>${r[6]}</td><td>✓ ${r[1]}</td><td>${btn('Open working')} ${btn('Download')}</td></tr>`),
  '<td>Total</td><td>2 invoices</td><td class="r num">₹19,51,170.32</td><td class="r num">₹2,31,182.00</td><td class="r num">₹2,70,737.99</td><td class="r num">₹-59,147.70</td><td></td><td></td><td></td>')}
        <p class="mt-note">Both invoices are marked sent on live (send again, save again and open in Drive are also offered there).</p>
      </section>`);

// ---------- Setup (Zoho diagnostics) ----------
const KEYS = [['Client ID', 'ZOHO_CLIENT_ID', 35], ['Client Secret', 'ZOHO_CLIENT_SECRET', 42], ['Refresh Token', 'ZOHO_REFRESH_TOKEN', 70]];
const vSetup = view('fn-setup', `${head('Setup', 'Finance setup', 'Zoho connection and the Finance Google Drive')}
      <div class="mt-g2">
        <section class="card panel">
          <div class="mod-h"><h3>Finance's Google Drive</h3></div>
          <p class="mt-note">Connected through Apps Script (account not shown in the mockup).</p>
          <div class="hlp-ctl">${btn('Invoices folder (Drive)')}${btn('Reconnect Drive')}</div>
        </section>
        <section class="card panel">
          <div class="mod-h"><h3>Data centre</h3></div>
          ${table('fn-t', [['Setting', 0], ['Value', 0]], [['Accounts host', 'https://accounts.zoho.in'], ['API host', 'https://www.zohoapis.in'], ['Organization ID', 'Set (not shown in the mockup)']].map(r => `<tr><td>${r[0]}</td><td class="num">${r[1]}</td></tr>`), '<td>Total</td><td>3 settings</td>')}
        </section>
      </div>
      <section class="card panel">
        <div class="mod-h"><div><h3>Zoho credentials</h3><p class="mt-note">Posting to Zoho is currently enabled (ZOHO_POSTING_ENABLED).</p></div></div>
        ${table('fn-t', [['Credential', 0], ['Variable', 0], ['Status', 0], ['Character count', 1]], KEYS.map(r => `<tr><td>${r[0]}</td><td class="num">${r[1]}</td><td>Set</td><td class="r num">${r[2]}</td></tr>`), '<td>Total</td><td>3 credentials</td><td>3 set</td><td></td>')}
        <div class="hlp-ctl">${btn('Test connection', 1)}${btn('Force retest')}</div>
        <p class="mt-note">Forced retests are limited to once every 15 seconds so this tool cannot rate-limit Zoho itself. Run Test connection to get a recommendation.</p>
      </section>`);

const PUR = [['fn-po', 'Purchase Orders', vPo], ['fn-ponew', 'New PO', vPoNew], ['fn-potype', 'PO Types', vPoT], ['fn-porule', 'PO Approval Rules', vRules], ['fn-ven', 'Vendor Onboarding', vVen]];
const BIL = [['fn-bills', 'Bills', vBills], ['fn-billnew', 'New bill', vBillNew], ['fn-exp', 'Expenses', vExp], ['fn-expnew', 'New expense', vExpNew]];
const ONE = [['fn-fran', 'Franchise billing', vFr], ['fn-setup', 'Setup', vSetup]];
const ALL = [...PUR, ...BIL, ...ONE];

once('<main class="content view mtv fnv" id="view-fn-overview" hidden>', ALL.map(p => p[2]).join('\n') + '\n    <main class="content view mtv fnv" id="view-fn-overview" hidden>', 'views anchor');
const recEnd = `          <a href="#fn-rana" data-fv="fn-rana">Analytics</a>
        </div>
`;
const lk = ([id, t]) => `          <a href="#${id}" data-fv="${id}">${t}</a>`;
once(recEnd, `${recEnd}        <a href="#fn-po" data-fnpur="1" class="has-dd">Purchasing<svg class="i dd"><use href="#chevd"/></svg></a>
        <div class="sub2" id="fnpur-sub" hidden>
${PUR.map(lk).join('\n')}
        </div>
        <a href="#fn-bills" data-fnbil="1" class="has-dd">Bills &amp; expenses<svg class="i dd"><use href="#chevd"/></svg></a>
        <div class="sub2" id="fnbil-sub" hidden>
${BIL.map(lk).join('\n')}
        </div>
        <a href="#fn-fran" data-fv="fn-fran">Franchise billing</a>
        <a href="#fn-setup" data-fv="fn-setup">Setup</a>
`, 'sidebar');
once(`const FNVIEWS = {`, `const FNVIEWS = {${ALL.map(([id]) => `'${id}':'view-${id}'`).join(', ')}, `, 'FNVIEWS');
once(`const SUBS = [`, `const SUBS = [['fnpur-sub','[data-fnpur]',h => ${JSON.stringify(PUR.map(p => p[0]))}.includes(h)], ['fnbil-sub','[data-fnbil]',h => ${JSON.stringify(BIL.map(p => p[0]))}.includes(h)], `, 'SUBS');
once(`'fn-overview':"MMS Finance Overview"`, `'fn-overview':"MMS Finance Overview", ${ALL.map(([id, t]) => `'${id}':"MMS Finance ${t}"`).join(', ')}`, 'titles');
// Overview tiles for Purchasing, Bills & expenses and Franchise billing now open their pages.
for (const [t, href] of [['Purchasing', '#fn-po'], ['Bills &amp; expenses', '#fn-bills'], ['Franchise billing', '#fn-fran']])
  once(`href="#" data-say="The ${t.replace('&amp;', 'and')} pages have not been designed yet."`, `href="${href}"`, 'tile ' + t);

once('</style>', `/* fix99: Finance > Purchasing, Bills & expenses, Franchise billing, Setup */
.fn-form{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}
.fn-form .fn-full{grid-column:1 / -1}
.fn-ta{min-height:72px;padding:8px var(--control-pad-x);border:1px solid var(--control-line);border-radius:var(--control-radius);background:var(--control-bg);font:inherit}
.fn-sum{display:flex;flex-wrap:wrap;justify-content:flex-end;gap:16px;margin-top:10px;font-size:var(--fs-13);color:var(--muted)}
.fn-sum b{color:var(--ink);font-weight:var(--fw-semibold)}
</style>`, 'style end');

fs.writeFileSync(file, h);
console.log('fix99 ok');
