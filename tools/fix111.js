// fix111: Transformation section, copied from live MS (look-only capture 7 Dec 2026).
// Sidebar item "Transformation" with the two live pages as tabs: Projects and Excel Import.
// "+ New project" (live /transformation/new) opens the new-project form inside Projects; Cancel goes back.
// Owners, approvers and vendors are placeholders. Only "Tile Work Jaipur Hostel" was expanded on live,
// so it is the only row with a detail panel.
const fs = require('fs');
const F = 'mms-home.html';
let h = fs.readFileSync(F, 'utf8');
if (h.includes('id="view-tf-proj"')) { console.log('fix111 already applied'); process.exit(1); }
const must = (c, m) => { if (!c) { console.error('fix111: ' + m); process.exit(2); } };
const rep1 = (a, b, l) => { must(h.includes(a), 'missing ' + l); h = h.replace(a, b); };

const inr = n => { const neg = n < 0; let s = String(Math.abs(Math.round(n))); if (s.length > 3) { const last = s.slice(-3); let rest = s.slice(0, -3); rest = rest.replace(/\B(?=(\d{2})+(?!\d))/g, ','); s = rest + ',' + last; } return (neg ? '-' : '') + s; };
const R = n => '₹ ' + inr(n);
const esc = s => s.replace(/&/g, '&amp;');
const head = (title, ctl) => `      <section class="f-head">\n        <div><div class="crumb">Transformation</div><h1>${title}</h1></div>${ctl ? `\n        <div class="hlp-ctl">${ctl}</div>` : ''}\n      </section>\n`;
const view = (id, inner) => `    <main class="content view mtv fnv bpv tfv" id="view-${id}" hidden>\n${inner}    </main>\n`;
const kpis = (cls, a) => `      <div class="hlp-kpis card${cls ? ' ' + cls : ''}">${a.map(([k, v, e]) => `<div><small>${k}</small><b class="num">${v}</b>${e ? `<em>${e}</em>` : ''}</div>`).join('')}</div>\n`;
const rvm = (t, x, cls) => `<button class="${cls || 'btn-ghost sm'}" type="button" data-rvm-x="${x || t}">${t}</button>`;

// ---------- data (live Projects list, all 53) ----------
const FAP = 'Fixed Assets purchase', RM = 'Renovation &amp; Maintenance', TR = 'Transformation';
const MLJC = 'Moustache Luxuria Jim Corbett';
const OWN = { s: 'Owner A', g: 'Owner B', k: 'Owner C', c: 'Owner D', j: 'Owner E' };
const FQ = 'Fixed Assets quote · ';
// [name, tags, property, category, owner, status, budget, spent, balance]
// tags: hs = High spend, nu = No update, iN = N no invoice, pN = N to pay
const P = [
  [FQ + 'REQ-00057', '', 'Ranthambore', FAP, 's', 'pending', 13000, 0, 13000],
  [FQ + 'REQ-00063', '', 'Goa Luxuria', FAP, 'g', 'quote pending', 0, 0, 0],
  [FQ + 'REQ-00062', '', MLJC, FAP, 'k', 'quote pending', 0, 0, 0],
  [FQ + 'REQ-00055', '', 'Goa Luxuria', FAP, 's', 'pending', 12000, 0, 12000],
  ['High Slice Project', '', 'Udaipur Select Haridasji', TR, 's', 'draft', 3058726, 0, 3058726],
  ['Tile Work Jaipur Hostel', 'i6', 'Jaipur Hostel', RM, 's', 'active', 206000, 126395, 79605],
  [FQ + 'REQ-00045', 'nu', 'Ranthambore', FAP, 's', 'rejected', 0, 0, 0],
  [FQ + 'REQ-00033', 'nu', 'Gokarna Luxuria', FAP, 's', 'rejected', 0, 0, 0],
  [FQ + 'REQ-00032', 'hs', MLJC, FAP, 's', 'completed', 2000, 2000, 0],
  [FQ + 'REQ-00038', 'hs', MLJC, FAP, 's', 'completed', 12700, 12700, 0],
  [FQ + 'REQ-00031', 'hs', MLJC, FAP, 's', 'completed', 7000, 7000, 0],
  [FQ + 'REQ-00030', 'hs', MLJC, FAP, 's', 'completed', 3200, 3200, 0],
  [FQ + 'REQ-00029', 'hs', MLJC, FAP, 's', 'completed', 4000, 8000, -4000],
  [FQ + 'REQ-00028', 'hs', 'Gokarna Luxuria', FAP, 's', 'completed', 13600, 13600, 0],
  ['Rishikesh Hostel', 'i4', 'Moustache Hostel Tapovan, Rishikesh', TR, 's', 'active', 1851000, 317476, 1533524],
  ['Gokarna New Project', 'p1 i10', 'Gokarna Luxuria', TR, 's', 'active', 281000, 74729, 175871],
  ['Jim corbett New', 'i22', MLJC, TR, 's', 'active', 378000, 326518, 51482],
  [FQ + 'REQ-00025', 'nu', 'Sisodia Bagh', FAP, 's', 'rejected', 0, 0, 0],
  [FQ + 'REQ-00026', 'nu', 'Jaipur Hostel', FAP, 'c', 'active', 15810, 0, 15810],
  [FQ + 'REQ-00027', '', 'Ranthambore', FAP, 's', 'completed', 12000, 10620, 1380],
  [FQ + 'REQ-00024', 'hs', 'Sisodia Bagh', FAP, 's', 'completed', 11270, 11270, 0],
  ['Udaipur verandah R&amp;M', 'i2', 'Udaipur Verandah', RM, 's', 'active', 122000, 30544, 91456],
  ['Terra Project', 'hs', 'Udaipur Luxuria', 'Other', 's', 'completed', 210000, 209996, 4],
  ['Goa Purchase', 'hs', 'Goa Luxuria', RM, 's', 'completed', 288684, 288684, 0],
  ['STP Revamp', 'i7', 'Goa Luxuria', RM, 'c', 'active', 334630, 197351, 137279],
  ['Jaipur B Wing Project', 'i27', 'Jaipur Hostel', TR, 's', 'active', 3100000, 2239848, 860152],
  ['DG Set Installation', 'i1', 'Udaipur Verandah', 'Electrical', 'c', 'active', 228500, 56987, 171513],
  ['Mcleoadganj Buffet Table Project', 'hs', 'Mcleodganj Select', RM, 's', 'completed', 95000, 91200, 3800],
  ['Kukas Sisodia Bagh Project', 'i44', 'Sisodia Bagh', TR, 's', 'active', 810000, 742447, 67553],
  ['Jim Corbett Project', 'hs', MLJC, TR, 's', 'completed', 2133000, 2133000, 0],
  ['Gokarna Project 1st phase', 'hs', 'Gokarna Luxuria', TR, 's', 'completed', 3010000, 3010000, 0],
  ['Ranakpur Project', 'hs i171', 'Kings Abode Ranakpur', TR, 's', 'active', 5600188, 5485683, 114505],
  ['Koksar Project New 2026 Upgradation', 'i10', 'Koksar Luxuria', TR, 's', 'active', 1750000, 1097419, 652581],
  ['Cooridor Project', 'hs', 'Jaipur Hostel', RM, 's', 'completed', 300000, 299990, 10],
  ['Transformer Panel', 'i2 nu', 'Jaipur Hostel', RM, 'c', 'active', 267300, 130100, 137200],
  ['Rishikesh Riverside Changover', 'nu', 'Rishikesh Riverside', RM, 's', 'rejected', 2000000, 0, 2000000],
  ['Rishikesh Riverside Sarvo', 'nu', 'Rishikesh Riverside', 'Electrical', 's', 'rejected', 650000, 0, 650000],
  ['R&amp;M Ranthambore', '', 'Ranthambore', 'Furniture', 's', 'completed', 40000, 35632, 4368],
  ['Bayleaf roof top', 'hs i71', 'Udaipur Luxuria', TR, 'j', 'active', 1792774, 1792286, 488],
  ['Camera Work', 'i2 nu', 'Udaipur Select Haridasji', 'Other', 'c', 'active', 111367, 40100, 71267],
  ['Jaipur Regular R&amp;M', 'nu', 'Jaipur Hostel', 'Other', 'c', 'active', 51500, 0, 51500],
  ['Goa Property Maintenance', 'i1', 'Goa Luxuria', RM, 'c', 'active', 78150, 21665, 56485],
  ['RO Plant', 'nu', 'Nainital Select', 'Other', 'c', 'active', 25000, 0, 25000],
  ['The 7 Udaipur', 'hs', 'Moustache select Udaipur', 'Civil', 's', 'completed', 13000, 13000, 0],
  ['Transformer Setup Jaipur Hostel', 'nu', 'Jaipur Hostel', 'Electrical', 's', 'rejected', 723000, 0, 723000],
  ['Moustache Mohanchatti Rishikesh', 'hs', 'Rishikesh Select Mohanchatti', 'Upgrade', 's', 'completed', 12000, 12000, 0],
  ['Moustache Jaipur basement', 'hs i50', 'Jaipur Hostel', TR, 's', 'active', 1389000, 1365263, 23737],
  ['The 7 Udaipur', 'hs', 'Moustache select Udaipur', RM, 's', 'completed', 69525, 69486, 39],
  ['Moustache Rishikesh Mohanchatti Purchase(Moustache Purchase Only)', 'hs', 'Rishikesh Select Mohanchatti', 'Upgrade', 's', 'completed', 440000, 430162, 9838],
  ['Moustache Koksar Luxuria', 'hs', 'Koksar Luxuria', RM, 's', 'completed', 360000, 359770, 230],
  ['Moustache Rishikesh Riverside', 'i31', 'Rishikesh Riverside', TR, 's', 'active', 3209266, 906588, 2302678],
  ['Moustache Rishikesh Mohanchatti', 'nu', 'Rishikesh Select Mohanchatti', 'Upgrade', 's', 'completed', 114963, 102251, 12712],
  ['Jaipur Common Area', 'hs', 'Jaipur Hostel', RM, 's', 'completed', 1289668, 1289660, 8],
];
must(P.length === 53, 'rows ' + P.length);
const TAB = s => s === 'quote pending' ? 'pending' : s;
const cnt = s => P.filter(p => TAB(p[5]) === s).length;
must(cnt('active') === 20 && cnt('draft') === 1 && cnt('pending') === 4 && cnt('completed') === 22 && cnt('rejected') === 6, 'status counts');
// attention flags, by the live rules in each chip's tooltip
const att = p => {
  const a = [], act = p[5] === 'active', t = p[1].split(' ');
  if (act && p[6] && p[7] / p[6] >= 0.75) a.push('hs');
  if (act && t.includes('nu')) a.push('nu');
  if (TAB(p[5]) === 'pending') a.push('pa');
  if (t.some(x => /^p\d/.test(x))) a.push('ap');
  if (act && t.some(x => /^i\d/.test(x))) a.push('id');
  return a;
};
const ATT = [['hs', 'High spend', 'Active projects that have spent 75% or more of their budget. Click to show them below', 'act'], ['nu', 'No update', 'Active projects with no activity in the last 14 days: no edit, and no payment raised, approved or paid', 'watch'], ['pa', 'Pending approval', 'Projects waiting for approval', 'watch'], ['ap', 'Awaiting payout', 'Projects with approved payments not paid yet', 'watch'], ['id', 'Invoice due', 'Active projects with advances that have no invoice yet', 'watch']];
const live = { hs: 5, nu: 5, pa: 4, ap: 1, id: 17 };
ATT.forEach(([k]) => must(P.filter(p => att(p).includes(k)).length === live[k], 'attention ' + k));

const ST = { active: 'good', pending: 'watch', 'quote pending': 'watch', draft: 'na', completed: 'done', rejected: 'act' };
const tagHtml = t => t.split(' ').filter(Boolean).map(x => x === 'hs' ? '<span class="chip act nodot">High spend</span>' : x === 'nu' ? '<span class="chip na nodot">No update</span>' : x[0] === 'p' ? `<span class="chip watch nodot">${x.slice(1)} to pay</span>` : `<span class="chip watch nodot">${x.slice(1)} no invoice</span>`).join('');
const ini = o => OWN[o].split(' ').map(w => w[0]).join('');

// ---------- detail of the one expanded row (Tile Work Jaipur Hostel) ----------
const ADV = [['03-Dec-2026', 'Vendor A', 'TJ06', 52170], ['03-Dec-2026', 'Unregistered Vendor', 'TJ07', 200], ['30-Nov-2026', 'Vendor B', 'TJ01', 29700], ['27-Nov-2026', 'Vendor C', 'TJ04', 4625], ['25-Nov-2026', 'Vendor C', 'TJ04', 100], ['25-Nov-2026', 'Vendor B', 'TJ01', 39600]];
const LINES = [['TJ01', 'Labour Cost', '1 × ₹1,10,000', 110000, 69300, 2], ['TJ02', 'Cement', '1 × ₹10,000', 10000, 0, 0], ['TJ03', 'Malba Pickup', '1 × ₹5,000', 5000, 0, 0], ['TJ04', 'Bajri', '1 × ₹10,000', 10000, 4725, 2], ['TJ06', 'Tiles', '1,000 × ₹60', 60000, 52170, 1], ['TJ07', 'Epoxy', '1 × ₹8,000', 8000, 200, 1], ['TJ08', 'Mis Exp-Transportation', '1 × ₹3,000', 3000, 0, 0]];
must(ADV.reduce((s, a) => s + a[3], 0) === 126395 && LINES.reduce((s, l) => s + l[4], 0) === 126395, 'detail totals');
const detail = `<div class="tf-det">
            <div class="tf-dh"><p class="mt-note">Created by <b>Owner A</b> · approved by <b>Approver A</b> 2026-11-17<br>Runs 2026-11-16 to 2026-11-30</p>${rvm('Open page', 'Open page')}</div>
            <div class="hlp-kpis card tf-dk"><div><small>Total budget</small><b class="num">₹2,06,000</b></div><div><small>Spent (paid)</small><b class="num">₹1,26,395</b><em>61%</em></div><div><small>Limit pending</small><b class="num">₹79,605</b></div></div>
            <h4 class="tf-sub">Advances without invoice · 6 · ₹1,26,395</h4>
            <table class="compact fn-t fn-dense"><thead><tr><th>Raised</th><th>Vendor</th><th>Line</th><th class="r">Amount</th><th>Status</th></tr></thead><tbody>${ADV.map(([d, v, l, a]) => `<tr><td>${d}</td><td>${v}</td><td>${l}</td><td class="r num">₹${inr(a)}</td><td><span class="chip good">Paid</span></td></tr>`).join('')}</tbody><tfoot><tr><td>Total</td><td></td><td></td><td class="r num">₹1,26,395</td><td></td></tr></tfoot></table>
            <h4 class="tf-sub">Payments with invoice · 0 · ₹0</h4>
            <p class="mt-note">No payments with invoice yet.</p>
            <div class="tf-dh"><h4 class="tf-sub">Line items (7) · Payments (6)</h4><span class="mt-note">Committed ₹ 1,26,395 · Free ₹ 79,605</span></div>
            <table class="compact fn-t fn-dense"><thead><tr><th>Code</th><th>Description</th><th>Category</th><th class="r">Budget</th><th class="r">Spent</th><th class="r">Balance</th><th class="r">Payments</th></tr></thead><tbody>${LINES.map(([c, d, q, b, s, n]) => `<tr><td>${c}</td><td>${d}<br><span class="mt-note">${q}</span></td><td>-</td><td class="r num">${R(b)}</td><td class="r num">${R(s)} <span class="mt-note">(${Math.round(s / b * 100)}%)</span></td><td class="r num">${R(b - s)}</td><td class="r num">${n}</td></tr>`).join('')}</tbody><tfoot><tr><td>Total</td><td></td><td></td><td class="r num">₹ 2,06,000</td><td class="r num">₹ 1,26,395</td><td class="r num">₹ 79,605</td><td class="r num">6</td></tr></tfoot></table>
          </div>`;

// ---------- Projects ----------
const rows = P.map((p, i) => {
  const [n, t, pr, c, o, s, b, sp, bal] = p, hasDet = i === 5;
  const ex = hasDet ? `<button type="button" class="tf-ex" aria-expanded="false" aria-label="Show details">&#9656;</button>` : `<button type="button" class="tf-ex" aria-label="Show details" data-say="Only Tile Work Jaipur Hostel was opened on live, so only it has details here.">&#9656;</button>`;
  return `<tr class="tf-r tf-${ST[s]}" data-st="${TAB(s)}" data-att="${att(p).join(' ')}" data-prop="${pr}" data-own="${OWN[o]}" data-cat="${c}">`
    + `<td class="tf-x">${ex}</td><td><div class="tf-n"><b>${n}</b>${tagHtml(t)}</div></td><td>${pr}</td><td>${c}</td>`
    + `<td><span class="tf-own"><span class="tf-av">${ini(o)}</span>${OWN[o]}</span></td><td><span class="chip ${ST[s]}">${s}</span></td>`
    + `<td class="r num">${R(b)}</td><td class="r num${sp ? ' good' : ''}">${R(sp)}</td><td class="r num${bal < 0 ? ' bad' : ''}">${R(bal)}</td></tr>`
    + (hasDet ? `\n          <tr class="tf-dr" hidden><td colspan="9">${detail}</td></tr>` : '');
});
const uniq = a => [...new Set(a)].sort();
const opt = (all, a) => `<option value="">${all}</option>` + a.map(v => `<option>${v}</option>`).join('');
const TABS = [['active', 'Active'], ['draft', 'Draft'], ['pending', 'Pending'], ['completed', 'Completed'], ['rejected', 'Rejected'], ['all', 'All']];
const SUM = [['Active', 20, 21601485, 14951399, 6619685], ['Draft', 1, 3058726, 0, 3058726], ['Pending', 4, 25000, 0, 25000], ['Completed', 22, 8441610, 8413221, 28389], ['Rejected', 6, 3373000, 0, 3373000]];
const MIX = [['Fixed Assets purchase', 16], ['Transformation', 13], ['Renovation &amp; Maintenance', 12], ['Other', 4], ['Electrical', 3]];

const list = `        <div class="fn-pane" data-fn-p="list">
${kpis('hr-k6', [['Total projects', '53', 'Portfolio size'], ['Active', '20', 'In execution'], ['Pending', '4', 'Needs approval'], ['Total budget', '₹ 3,64,99,821', '64% paid'], ['Paid', '₹ 2,33,64,621', 'Finance paid'], ['Available', '₹ 1,31,04,800', 'After ₹ 2,33,95,021 committed']])}      <section class="card panel tf-att"><small class="tf-lbl">Attention needed</small><div class="tf-chips">${ATT.map(([k, t, tip, c]) => `<button type="button" class="chip ${c} tf-ac" data-tf-att="${k}" aria-pressed="false" title="${tip}">${t}: ${live[k]}</button>`).join('')}</div></section>
      <section class="card panel tf-list">
        <div class="tf-flt"><input class="tf-q" type="search" placeholder="Search by project / property..." aria-label="Search by project or property"><select class="tf-f" data-tf-f="prop" aria-label="Property">${opt('All properties', uniq(P.map(p => p[2])))}</select><select class="tf-f" data-tf-f="own" aria-label="Owner">${opt('All owners', Object.values(OWN))}</select><select class="tf-f" data-tf-f="cat" aria-label="Category">${opt('All categories', uniq(P.map(p => p[3])))}</select><button type="button" class="btn-ghost sm tf-all" data-tf-expand>Expand all</button></div>
        <div class="pp-seg opx-seg fn-seg tf-tabs" role="group" aria-label="Project status">${TABS.map(([k, t], i) => `<button type="button" data-tf-tab="${k}"${i ? '' : ' class="on"'} aria-pressed="${!i}">${t} <span class="tf-c">${k === 'all' ? 53 : cnt(k)}</span></button>`).join('')}</div>
        <div class="tbl-wrap"><table class="compact fn-t fn-dense tf-t"><thead><tr><th class="tf-x"></th><th>Project</th><th>Property</th><th>Category</th><th>Owner</th><th>Status</th><th class="r">Budget</th><th class="r">Spent</th><th class="r">Balance</th></tr></thead>
          <tbody>${rows.join('\n          ')}</tbody></table></div>
        <div class="mt-empty pp-big tf-none" hidden>No projects match these filters.</div>
      </section>
      <div class="tf-sum">
        <section class="card panel"><div class="mod-h"><div><small class="tf-lbl">Summary</small><h3>Projects by status</h3></div></div>
          <div class="tbl-wrap"><table class="compact fn-t fn-dense"><thead><tr><th>Status</th><th class="r">Projects</th><th class="r">Budget</th><th class="r">Paid</th><th class="r">Available</th></tr></thead><tbody>${SUM.map(([s, n, b, p, a]) => `<tr><td>${s}</td><td class="r num">${n}</td><td class="r num">${R(b)}</td><td class="r num">${R(p)}</td><td class="r num">${R(a)}</td></tr>`).join('')}</tbody><tfoot><tr><td>Total</td><td class="r num">53</td><td class="r num">₹ 3,64,99,821</td><td class="r num">₹ 2,33,64,621</td><td class="r num">₹ 1,31,04,800</td></tr></tfoot></table></div>
        </section>
        <section class="card panel"><div class="mod-h"><div><small class="tf-lbl">Top categories</small><h3>Project Mix</h3></div></div>
          <ul class="tf-mix">${MIX.map(([c, n]) => `<li><span>${c}</span><b class="num">${n}</b><i style="--w:${Math.round(n / 16 * 100)}%"></i></li>`).join('')}</ul>
        </section>
        <section class="card panel"><div class="mod-h"><div><small class="tf-lbl">Quick links</small><h3>Project Actions</h3></div></div>
          <div class="tf-ql">${rvm('+ Raise payment', 'Raise payment')}<a class="btn-ghost sm" href="#tf-imp">Excel import</a></div>
        </section>
      </div>
        </div>
`;

const PH = 'placeholder';
const newForm = `        <div class="fn-pane" data-fn-p="new" hidden>
      <section class="card panel tf-form">
        <div class="mod-h"><h3>New project</h3></div>
        <div class="tf-g2"><label class="fld"><span>Project name *</span><input type="text" ${PH}="e.g. &quot;Jaipur I Floor&quot;"></label><label class="fld"><span>Property *</span><select><option>Select a property</option>${uniq(P.map(p => p[2])).map(v => `<option>${v}</option>`).join('')}</select></label></div>
        <div class="tf-g3"><label class="fld"><span>Type</span><select><option>Select</option>${uniq(P.map(p => p[3])).map(v => `<option>${v}</option>`).join('')}</select></label><label class="fld"><span>Start date</span><input type="date"></label><label class="fld"><span>End date</span><input type="date"></label></div>
        <label class="fld"><span>Description / scope</span><textarea rows="3" ${PH}="What's being done? Use this to give context the founder needs to approve."></textarea></label>
      </section>
      <section class="card panel tf-form">
        <div class="mod-h"><h3>Budget line items</h3><span class="mt-note">Total budget: <b>₹ 0</b> (0)</span></div>
        <div class="tbl-wrap"><table class="compact fn-t fn-dense tf-li"><thead><tr><th>Code</th><th>Description</th><th>Category</th><th>Qty</th><th>Unit</th><th>Rate</th><th class="r">Budget</th><th></th></tr></thead>
          <tbody><tr><td><input class="opx-in" ${PH}="JP01" aria-label="Code"></td><td><input class="opx-in" ${PH}="MS round pipe 3&quot; 2.5mm" aria-label="Description"></td><td><select class="opx-in" aria-label="Category"><option>-</option>${uniq(P.map(p => p[3])).map(v => `<option>${v}</option>`).join('')}</select></td><td><input class="opx-in" type="number" aria-label="Qty"></td><td><input class="opx-in" ${PH}="Kg/LS/Nos" aria-label="Unit"></td><td><input class="opx-in" type="number" aria-label="Rate"></td><td class="r num">₹ 0</td><td class="r"><button type="button" class="tf-del" aria-label="Remove line" data-say="The last line item cannot be removed.">&#215;</button></td></tr></tbody></table></div>
        <div class="tf-ql">${rvm('+ Add line item', 'Add line item')}${rvm('&#8681; Download sample (.xlsx)', 'Download sample')}${rvm('&#8679; Bulk upload', 'Bulk upload')}</div>
      </section>
      <section class="card panel tf-foot"><button type="button" class="btn-ghost sm" data-tf-go="list">Cancel</button>${rvm('Save as draft', 'Save as draft')}${rvm('Submit for approval &#8594;', 'Submit for approval', 'btn-solid')}</section>
        </div>
`;

const vProj = view('tf-proj', head('Projects', `<a class="btn-ghost sm" href="#tf-imp">Excel Import</a><button class="btn-solid" type="button" data-tf-go="new">+ New project</button>`) + list + newForm);

// ---------- Excel Import ----------
const IMP = [['Projects', 'id, name, property, type, status, startDate, endDate, totalBudget, amountSpent, approvedBy, approvedDate, createdBy, createdAt, description'], ['Activities', 'id, projectId, code, description, category, qty, unit, rate, budget, spent'], ['Payments', 'id, projectId, activityCode, vendor, amount, mode, status, financeStatus, requestedBy, requestedDate, approvedBy, approvedDate, paidBy, paidDate, remarks, financeRemarks, utrRef']];
const vImp = view('tf-imp', head('Import from legacy Sheet')
  + `      <p class="mt-note tf-intro">One-shot import for the standalone MH Transformation Portal Apps Script. For each tab below, copy the data from Google Sheets (Select all, then Copy works; CSV download works; raw JSON works) and paste it in. Dry-run shows what would be inserted without writing anything.</p>
      <div class="tf-imp">${IMP.map(([t, c]) => `<section class="card panel tf-form"><div class="mod-h"><h3>${t}</h3><span class="chip na nodot">empty</span></div><p class="mt-note">Columns: ${c}</p><label class="fld"><textarea rows="10" ${PH}="Paste CSV (with header row) or JSON array..." aria-label="${t} data"></textarea></label></section>`).join('')}</div>
      <section class="card panel tf-foot">${rvm('Dry-run', 'Dry-run')}${rvm('Run import', 'Run import', 'btn-solid')}</section>
`);

rep1('<main class="content view mtv fnv bpv" id="view-bp-overview" hidden>', vProj + vImp + '    <main class="content view mtv fnv bpv" id="view-bp-overview" hidden>', 'bp overview view');
must(!/[—–]/.test(vProj + vImp), 'dash in UI text');

// ---------- sidebar ----------
const NAV = `      <a href="#tf-proj" class="parent" data-view="tf" aria-expanded="false"><svg class="i"><use href="#building"/></svg>Transformation<svg class="i caret"><use href="#chev"/></svg></a>
      <div class="subnav" id="tf-sub" aria-label="Transformation sections" hidden>
        <a href="#tf-proj" data-fv="tf-proj">Projects</a>
        <a href="#tf-imp" data-fv="tf-imp">Excel Import</a>
      </div>
`;
const bpEnd = '          <a href="#bp-imp" data-fv="bp-imp">Excel Import</a>\n        </div>\n      </div>\n';
rep1(bpEnd, bpEnd + NAV, 'bp subnav end');

// ---------- routing ----------
rep1('const SECTIONS = [', `const TFVIEWS = {'tf-proj':'view-tf-proj', 'tf-imp':'view-tf-imp'};\nconst SECTIONS = [`, 'sections');
rep1("['bp','bp-sub',BPVIEWS]]", "['bp','bp-sub',BPVIEWS], ['tf','tf-sub',TFVIEWS]]", 'sections bp');
rep1('FNVIEWS, BPVIEWS), inSec', 'FNVIEWS, BPVIEWS, TFVIEWS), inSec', 'route all');
rep1(`'fn-setup':"MMS Finance Setup",`, `'fn-setup':"MMS Finance Setup", 'tf-proj':"MMS Transformation Projects", 'tf-imp':"MMS Transformation Excel Import",`, 'titles');

// ---------- behaviour ----------
const js = `/* ---------- fix111: Transformation projects list ---------- */
(() => {
  const v = document.getElementById('view-tf-proj'); if (!v) return;
  const st = { tab: 'active', att: '', q: '', prop: '', own: '', cat: '' };
  const apply = () => {
    let n = 0;
    v.querySelectorAll('tr.tf-r').forEach(r => {
      const d = r.dataset, txt = (r.cells[1].textContent + ' ' + d.prop).toLowerCase();
      const ok = (st.att ? d.att.split(' ').includes(st.att) : (st.tab === 'all' || d.st === st.tab))
        && (!st.q || txt.includes(st.q)) && (!st.prop || d.prop === st.prop) && (!st.own || d.own === st.own) && (!st.cat || d.cat === st.cat);
      r.hidden = !ok; if (ok) n++;
      const dr = r.nextElementSibling; if (dr && dr.classList.contains('tf-dr')) dr.hidden = !ok || r.querySelector('.tf-ex').getAttribute('aria-expanded') !== 'true';
    });
    v.querySelector('.tf-none').hidden = n > 0;
  };
  v.querySelectorAll('[data-tf-tab]').forEach(b => b.addEventListener('click', () => {
    st.tab = b.dataset.tfTab; st.att = '';
    v.querySelectorAll('[data-tf-att]').forEach(x => x.setAttribute('aria-pressed', 'false'));
    v.querySelectorAll('[data-tf-tab]').forEach(x => { const on = x === b; x.classList.toggle('on', on); x.setAttribute('aria-pressed', on); });
    apply();
  }));
  v.querySelectorAll('[data-tf-att]').forEach(b => b.addEventListener('click', () => {
    const on = st.att !== b.dataset.tfAtt; st.att = on ? b.dataset.tfAtt : '';
    v.querySelectorAll('[data-tf-att]').forEach(x => x.setAttribute('aria-pressed', String(on && x === b)));
    v.querySelectorAll('[data-tf-tab]').forEach(x => { const t = !on && x.dataset.tfTab === st.tab; x.classList.toggle('on', t); x.setAttribute('aria-pressed', t); });
    apply();
  }));
  v.querySelector('.tf-q').addEventListener('input', e => { st.q = e.target.value.trim().toLowerCase(); apply(); });
  v.querySelectorAll('[data-tf-f]').forEach(s => s.addEventListener('change', () => { st[s.dataset.tfF] = s.value; apply(); }));
  const setEx = (b, on) => { b.setAttribute('aria-expanded', on); b.innerHTML = on ? '&#9662;' : '&#9656;'; apply(); };
  v.querySelectorAll('.tf-ex[aria-expanded]').forEach(b => b.addEventListener('click', () => setEx(b, b.getAttribute('aria-expanded') !== 'true')));
  const all = v.querySelector('[data-tf-expand]');
  all.addEventListener('click', () => { const on = all.textContent === 'Expand all'; all.textContent = on ? 'Collapse all' : 'Expand all'; v.querySelectorAll('.tf-ex[aria-expanded]').forEach(b => setEx(b, on)); });
  v.querySelectorAll('[data-tf-go]').forEach(b => b.addEventListener('click', () => { v.querySelectorAll('[data-fn-p]').forEach(p => p.hidden = p.dataset.fnP !== b.dataset.tfGo); v.scrollTop = 0; window.scrollTo(0, 0); }));
  apply();
})();
`;
const sc = h.lastIndexOf('</script>'); h = h.slice(0, sc) + js + h.slice(sc);

// ---------- CSS ----------
const css = `/* fix111: Transformation section (page-scoped .tfv) */
.tfv .chip.done{color:var(--accent-ink);background:var(--pale)}
.tfv .tf-lbl{display:block;font-size:var(--fs-11);font-weight:var(--fw-semibold);letter-spacing:.06em;text-transform:uppercase;color:var(--muted)}
.tfv .tf-att{flex-direction:row;align-items:center;gap:14px;flex-wrap:wrap}
.tfv .tf-chips{display:flex;flex-wrap:wrap;gap:8px}
.tfv .tf-ac{border:1px solid transparent;cursor:pointer;font-family:var(--font)}
.tfv .tf-ac[aria-pressed="true"]{border-color:currentColor}
.tfv .tf-flt{display:flex;gap:10px;align-items:center}
.tfv .tf-flt .tf-q{flex:1;min-width:0}
.tfv .tf-flt input,.tfv .tf-flt select{height:var(--control-h);padding:0 var(--control-pad-x);border:1px solid var(--control-line);border-radius:var(--control-radius);background:var(--control-bg);font:var(--control-weight) var(--control-size) var(--font);color:var(--control-fg)}
.tfv .tf-flt select{max-width:220px}
.tfv .tf-all{flex:none}
.tfv .tf-tabs{align-self:flex-start;width:auto}
.tfv .tf-tabs>button{flex:none;padding:0 12px}
.tfv .tf-c{margin-left:4px;color:var(--muted);font-size:var(--fs-11)}
.tfv .tf-tabs>button.on .tf-c{color:inherit}
.tfv table.tf-t td{vertical-align:middle}
.tfv table.tf-t tr.tf-r>td:first-child{box-shadow:inset 3px 0 0 var(--border)}
.tfv table.tf-t tr.tf-good>td:first-child{box-shadow:inset 3px 0 0 var(--good-fg)}
.tfv table.tf-t tr.tf-watch>td:first-child{box-shadow:inset 3px 0 0 var(--watch-fg)}
.tfv table.tf-t tr.tf-act>td:first-child{box-shadow:inset 3px 0 0 var(--act-fg)}
.tfv table.tf-t tr.tf-done>td:first-child{box-shadow:inset 3px 0 0 var(--icon-blue)}
.tfv .tf-x{width:28px}
.tfv .tf-ex{width:24px;height:24px;border:0;border-radius:var(--r-8);background:none;color:var(--muted);cursor:pointer}
.tfv .tf-ex:hover{background:var(--surface-2);color:var(--ink)}
.tfv .tf-n{display:flex;flex-wrap:wrap;align-items:center;gap:6px}
.tfv .tf-n b{font-weight:var(--fw-semibold);color:var(--ink)}
.tfv .tf-own{display:inline-flex;align-items:center;gap:8px;white-space:nowrap}
.tfv .tf-av{display:inline-grid;place-items:center;width:26px;height:26px;border-radius:var(--r-round);background:var(--pale);color:var(--accent-ink);font-size:var(--fs-10);font-weight:var(--fw-bold);flex:none}
.tfv td.good{color:var(--good-fg)}
.tfv td.bad{color:var(--act-fg)}
.tfv tr.tf-dr>td{padding:4px 12px 16px 40px;background:var(--surface-2)}
.tfv .tf-det{display:flex;flex-direction:column;gap:10px}
.tfv .tf-dh{display:flex;align-items:center;justify-content:space-between;gap:12px}
.tfv .tf-dk{grid-template-columns:repeat(3,minmax(0,1fr));max-width:520px}
.tfv .tf-sub{margin:6px 0 0;font-size:var(--fs-13);font-weight:var(--fw-semibold);color:var(--ink)}
.tfv .tf-det table{background:var(--surface)}
.tfv .tf-sum{display:grid;grid-template-columns:minmax(0,2fr) minmax(0,1fr) minmax(0,1fr);gap:16px;align-items:start}
.tfv .tf-mix{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:12px}
.tfv .tf-mix li{display:grid;grid-template-columns:1fr auto;gap:4px 10px;font-size:var(--fs-13)}
.tfv .tf-mix i{grid-column:1/-1;height:6px;border-radius:var(--r-pill);background:linear-gradient(90deg,var(--chart-1) var(--w),var(--line) var(--w))}
.tfv .tf-ql{display:flex;flex-wrap:wrap;gap:10px}
.tfv .tf-form{gap:14px}
.tfv .tf-g2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
.tfv .tf-g3{display:grid;grid-template-columns:2fr 1fr 1fr;gap:12px}
.tfv .tf-form .fld input,.tfv .tf-form .fld select{width:100%;box-sizing:border-box}
.tfv .tf-form .fld textarea{width:100%;box-sizing:border-box;padding:10px 12px;border:1px solid var(--control-line);border-radius:var(--control-radius);background:var(--control-bg);font:var(--control-weight) var(--control-size) var(--font);color:var(--control-fg);resize:vertical}
.tfv table.tf-li .opx-in{width:100%;box-sizing:border-box}
.tfv .tf-del{border:0;background:none;color:var(--muted);font-size:var(--fs-15);cursor:pointer}
.tfv .tf-foot{flex-direction:row;justify-content:flex-end;gap:10px}
.tfv .tf-imp{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}
.tfv .tf-intro{margin:0}
.tfv .tf-imp .fld{margin-top:auto}
`;
const k = h.indexOf('</style>'); h = h.slice(0, k) + css + h.slice(k);
fs.writeFileSync(F, h);
console.log('fix111 done: 2 pages,', P.length, 'projects');
