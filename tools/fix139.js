// fix139: IT section (user request 7 Dec 2026), built from a read-only look at live MS (25 IT pages; forms opened and
// cancelled, nothing saved). Live sidebar: TECH & CONTROL > IT with Overview and five groups: Access, Requests, Assets,
// Asset upkeep, Setup. Page names, columns, filters, counts, help texts and empty states are live's. Rows come from
// tools/fix139-data.json, made by tools/fix139-build.js, which masks people (Person A, B, ...; codes dropped), phone
// numbers and serials (last four kept). The Asset Register shows the 400 of its 570 rows that were captured.
// Em dashes in live's texts are dropped. Runs on the file given (default mms-home.html), so it can run on both files.
const fs = require('fs'), path = require('path');
const F = process.argv[2] || 'mms-home.html';
let h = fs.readFileSync(F, 'utf8');
if (h.includes('id="view-it-ov"')) { console.log('fix139 already applied'); process.exit(1); }
const must = (c, m) => { if (!c) { console.error('fix139: ' + m); process.exit(2); } };
const rep1 = (a, b, l) => { must(h.split(a).length === 2, 'expected once: ' + l); h = h.replace(a, b); };
const D = JSON.parse(fs.readFileSync(path.join(__dirname, 'fix139-data.json'), 'utf8'));
const esc = s => String(s).replace(/\s*—\s*/g, s === '—' ? '-' : ', ').replace(/–/g, '-').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const dash = s => s === '—' ? '-' : s;
const info = t => `<span class="ab-i" title="${esc(t)}" aria-label="${esc(t)}" tabindex="0"><svg class="i"><use href="#info"/></svg></span>`;
const SAY = 'data-say="This saves on live, so it is not done in the mockup."';
const EXP = 'data-say="Downloads a file on live, so it is not done in the mockup."';
const opts = a => a.map(o => Array.isArray(o) ? `<option value="${esc(o[0])}">${esc(o[1])}</option>` : `<option>${esc(o)}</option>`).join('');
const uniq = a => [...new Set(a)].sort((x, y) => x.localeCompare(y));
const PROPS = ['Delhi Cowork', 'Goa Luxuria', 'Gokarna Luxuria', 'Head Office', 'Jaipur Hostel', 'Jawai Luxuria', 'Kings Abode Ranakpur', 'Koksar Luxuria', 'Mcleodganj Select', 'Moustache Hostel Tapovan, Rishikesh', 'Moustache Luxuria Jim Corbett', 'Mussoorie Select', 'Nainital Select', 'Ranthambore', 'Rishikesh Luxuria', 'Rishikesh Riverside', 'Rishikesh Select', 'Rishikesh Select Mohanchatti', 'Sales'];
const ST = { Available: 'blue', Issued: 'good', Damaged: 'act', Lost: 'act', 'In Repair': 'watch', Retired: 'na', Active: 'good', Live: 'good', 'In Progress': 'watch' };
const chip = s => `<span class="chip ${ST[s] || 'na'} nodot">${esc(s)}</span>`;
const sel = (f, label, first, list) => `<select class="opx-in" aria-label="${label}"${f ? ` data-it-f="${f}"` : ''}>${opts([['', first], ...list.map(x => [x, x])])}</select>`;
const q = (ph, label) => `<label class="fld bc-nolbl ab-q"><input type="search" placeholder="${ph}" aria-label="${label}" data-it-q></label>`;
const kpis = (cls, a) => `      <div class="hlp-kpis ${cls} card it-k">${a.map(([l, v, s]) => `<div><small>${l}</small><b class="num">${v}</b>${s ? `<em>${s}</em>` : ''}</div>`).join('')}</div>\n`;
const empty = t => `<p class="empty-s">${t}</p>`;
const btn = (t, attr, solid) => `<button type="button" class="${solid ? 'btn-solid' : 'btn-ghost'}" ${attr}>${solid ? '<svg class="i ic-s"><use href="#plus"/></svg>' : ''}${t}</button>`;
const acts = a => `<span class="it-acts">${a.map(t => `<button type="button" class="btn-ghost sm" ${SAY}>${t}</button>`).join('')}</span>`;
const table = (cls, hd, rows, foot) => `        <div class="tbl-wrap"><table class="compact fn-t it-t ${cls}"><thead><tr>${hd.map(x => x[0] === '>' ? `<th class="r">${x.slice(1)}</th>` : `<th>${x}</th>`).join('')}</tr></thead>
          <tbody>${rows.join('')}<tr class="it-none" hidden><td colspan="${hd.length}" class="empty-s">Nothing matches the filters.</td></tr></tbody>${foot || ''}</table></div>\n`;
const head = (id, title, tip, ctl) => `    <main class="content view mtv fnv bpv bcv abv itv" id="view-${id}" hidden>
      <section class="f-head">
        <div><div class="crumb">IT</div><h1>${title} ${info(tip)}</h1></div>${ctl ? `\n        <div class="hlp-ctl">${ctl}</div>` : ''}
      </section>\n`;
const card = (inner, cls) => `      <section class="card panel${cls ? ' ' + cls : ''}">\n${inner}      </section>\n`;
const tools = (left, right) => `        <div class="ab-tools it-f"><div>${left}</div>${right ? `<div>${right}</div>` : ''}</div>\n`;
const END = '    </main>\n';
const V = {};

// ---------- Overview and Access requests (live: the same page, /it/access) ----------
const accessTypes = ['Claude Subscription', 'Google Workspace', 'Slack', 'Notion', 'eZee Optimus (PMS)', 'eZee Centrix', 'Tally / ERP', 'Zoho', 'Razorpay / Payment Gateway', 'Meta Business Suite', 'Google Ads', 'Booking Engine Admin', 'GitHub / Code Repo', 'Internal Drive Folder', 'Marketing Tools', 'VPN Access', 'Laptop', 'Desktop / Workstation', 'Monitor', 'Mobile Phone', 'SIM Card', 'Headset', 'Keyboard & Mouse', 'Printer / Scanner Access', 'Access / ID Card', 'Charger / Power Bank', ...D.catalog.map(r => r[0].replace(/\s*[🔒👤]+/gu, '').trim())];
const accessTip = "Track every system an employee has access to (email, PMS, Slack, etc.). Granting a new access creates a record with the granter's email and timestamp. Revoking an access stamps it with the revoker's details. While any access is open, the F&F flow will refuse to mark the employee as Left.";
const accessPage = id => head(id, 'IT Access Grants', accessTip) + `      <nav class="pp-seg opx-seg it-pills" aria-label="IT sections"><a href="#${id}" class="on" aria-current="page">Access &amp; requests</a><a href="#it-reg">Asset register</a><a href="#it-lic">Software licences</a><a href="#it-set">Settings</a></nav>
      <div class="it-links"><a class="chip blue nodot" href="#it-req">Pending Asset Requests</a><a class="chip blue nodot" href="#it-off">Offboarding, Revoke Access</a><a class="chip blue nodot" href="#it-acat">Software Catalog (view)</a><a class="chip blue nodot" href="#it-cat">Manage Access Types</a><a class="chip blue nodot" href="#it-iss">IT Ticket Issue Categories</a></div>
` + kpis('mt-k3', [['Active grants', '0', '0 employees'], ['Revoked (history)', '2', 'closed access'], ['Catalog entries', '<a class="link" href="#it-cat">105</a>', 'manage in Catalog']])
  + card(`        <div class="ab-tools"><h3 class="ab-h">Grants</h3>${btn('Grant access', 'data-it-open="it-grant-d"', 1)}</div>
${tools(`${sel('', 'Employee', 'All employees', [])}${sel('', 'Access type', 'All access types', accessTypes)}<select class="opx-in" aria-label="Status">${opts(['Open only', 'Revoked only', 'All'])}</select><button type="button" class="btn-ghost" data-it-reset>Reset filters</button>`)}        ${empty('No grants matching the current filters.')}
`) + END;
V['it-ov'] = accessPage('it-ov');
V['it-access'] = accessPage('it-access');

V['it-off'] = head('it-off', 'Access Offboarding', "Revoke a departing employee's IT access in one place. Pick a person, then revoke the items they should no longer hold. Once all their access is revoked, the Full & Final exit flow will let HR mark them Left.")
  + kpis('mt-k3', [['Employees with open access', '0'], ['On notice / left still holding access', '0'], ['Open grants total', '0']])
  + card(tools(`<div class="pp-seg opx-seg fn-seg bc-seg" role="group" aria-label="Who to show" data-it-seg="x"><button type="button" class="on" aria-pressed="true" data-v="">Leaving</button><button type="button" aria-pressed="false" data-v="all">All with access</button></div>${q('Search name, code, department, property...', 'Search employees')}`)
  + `        <div class="mt-g2 it-two"><div class="it-pane">${empty('No employees match.')}</div><div class="it-pane">${empty('Select an employee to see and revoke their open access.')}</div></div>\n`) + END;

// ---------- Access Catalog (grouped list) ----------
const CATS = ['Finance', 'Banking', 'Property Management', 'Online Travel Agency (OTA)', 'HR', 'HR Compliance', 'Communication', 'Marketing', 'Design & Creative', 'Productivity', 'Website Management', 'Security', 'IT Infrastructure', 'Operations', 'Food & Dining', 'Procurement', 'Sales', 'Compliance'];
const flags = s => (s.includes('🔒') ? ' <span class="chip watch nodot" title="Sensitive (Finance/Banking)">sensitive</span>' : '') + (s.includes('👤') ? ' <span class="chip blue nodot" title="Personal account">personal</span>' : '');
const clean = s => esc(s.replace(/\s*[🔒👤]+/gu, '').trim());
const warn = s => s.split(' · ').map(x => `<span class="${x.startsWith('✓') ? 'it-ok' : 'it-warn'}">${esc(x.replace(/^[⚠✓]\s*/, ''))}</span>`).join(' · ');
const grpOrder = uniq(D.acatalog.map(r => r[0])).sort((a, b) => D.acatalog.findIndex(r => r[0] === a) - D.acatalog.findIndex(r => r[0] === b));
V['it-acat'] = head('it-acat', 'IT Access Catalog', 'The master list of access items, organised Category, Software Type, Software. For each, set the approver (decides yes/no), the provider (grants it), and the request attributes. Sensitive (Finance/Banking) and personal-account items are flagged. Never store a password here, only the login URL.')
  + card(`        <h3 class="ab-h">Add new access item</h3>
        <div class="it-form it-row"><input class="opx-in" type="text" placeholder="Name (e.g. Razorpay)" aria-label="Name">${sel('', 'Category', 'Category', CATS)}<input class="opx-in" type="text" placeholder="Description (optional)" aria-label="Description"><input class="opx-in opx-num" type="number" value="0" aria-label="Order"><button type="button" class="btn-solid" ${SAY}>+ Add</button></div>
        <p class="mt-note">After adding, click the row to set the software type, approver/provider, access level and other attributes.</p>
`)
  + card(tools(`${q('Search name / software / vendor...', 'Search access items')}${sel('g', 'Category', 'All categories', CATS)}`, `<span class="mt-note"><b data-it-n>105</b> of 105 items</span>`)
  + grpOrder.map(g => { const rows = D.acatalog.filter(r => r[0] === g); return `        <div class="it-grp" data-it-grp><h4 class="it-gh">${esc(g)} · ${rows.length}</h4>
` + table('it-act', ['Item', 'Software · type', 'Approver / provider', 'Active', 'Action'], rows.map(r => `<tr data-it-row data-g="${esc(g)}"${r[3].includes('not classified') ? ' class="it-unc"' : ''}><td class="wrap"><b>${clean(r[1])}</b>${flags(r[1] + r[2])}</td><td class="wrap">${r[3].includes('not classified') ? '<span class="it-warn">not classified</span>' : esc(r[3])}</td><td class="wrap">${warn(r[4])}</td><td><label class="it-chk"><input type="checkbox" checked ${SAY}> Active</label></td><td><button type="button" class="btn-ghost sm" ${SAY}>Remove</button></td></tr>`)) + '        </div>\n'; }).join('')) + END;

V['it-cat'] = head('it-cat', 'Software Catalog', 'Every software / access item and its owner, approver, vendor, licence and status. Managed on Software Catalog (view).')
  + card(tools(`<button type="button" class="btn-ghost" ${EXP}>Export CSV</button>${sel('g', 'Category', 'All categories', uniq(D.catalog.map(r => r[2])))}${sel('t', 'Type', 'All types', uniq(D.catalog.map(r => r[1]).filter(x => x !== '—')))}${sel('s', 'Status', 'All statuses', ['Active', 'Inactive'])}<label class="it-chk"><input type="checkbox" data-it-sens> Sensitive only</label>${q('Search name / software / vendor / dept...', 'Search catalog')}`, `<span class="mt-note"><b data-it-n>105</b> of 105</span>`)
  + table('it-catt', ['Software name', 'Software type', 'Category', 'Department', 'Access type', 'Owner', 'Approver', 'Provider/vendor', 'License', 'Login', 'Status'],
    D.catalog.map(r => `<tr data-it-row data-g="${esc(r[2])}" data-t="${esc(dash(r[1]))}" data-s="${esc(r[10])}"${r[0].includes('🔒') ? ' data-sens="1"' : ''}><td class="wrap">${clean(r[0])}${r[0].includes('🔒') ? ' <span title="Sensitive">&#128274;</span>' : ''}${r[0].includes('👤') ? ' <span title="Personal account">&#128100;</span>' : ''}</td>${r.slice(1, 6).map(x => `<td class="wrap">${esc(dash(x))}</td>`).join('')}<td><span class="it-warn" title="No approver set">&#9888;</span></td>${r.slice(7, 10).map(x => `<td class="wrap">${esc(dash(x))}</td>`).join('')}<td>${chip(r[10])}</td></tr>`))) + END;

// ---------- Requests ----------
V['it-req'] = head('it-req', 'Asset Requests', '0 awaiting approval · 0 ready to provision')
  + card(tools(`<div class="pp-seg opx-seg fn-seg bc-seg" role="group" aria-label="Request status" data-it-seg="x">${['Needs action', 'Pending Approval', 'Approved', 'Provisioned', 'Rejected', 'All'].map((x, i) => `<button type="button"${i ? ' aria-pressed="false"' : ' class="on" aria-pressed="true"'} data-v="${i ? x : ''}">${x}</button>`).join('')}</div>`) + `        ${empty('Nothing here')}\n`) + END;
V['it-iss'] = head('it-iss', 'Issue Categories', '28 live categories · these are the options an employee sees on the raise-a-ticket form. Changes apply immediately.')
  + card(`        <h3 class="ab-h">Add category</h3>
        <div class="it-form it-row"><label class="fld"><span>Name</span><input class="opx-in" type="text" placeholder="e.g. Door Access / Biometric" aria-label="Name"></label><label class="fld"><span>Description (optional)</span><input class="opx-in" type="text" placeholder="Shown to IT only, what belongs in this category" aria-label="Description"></label><button type="button" class="btn-solid" ${SAY}>+ Add</button></div>
`)
  + card(`        <div class="ab-tools"><h3 class="ab-h">Category list</h3><label class="it-chk"><input type="checkbox" data-say="No retired categories on live."> Show retired</label></div>
` + table('it-isst', ['>Order', 'Category', '>Tickets', 'Status', 'Actions'], D.issues.map(r => `<tr><td class="r num">${r[0]}</td><td class="wrap">${esc(r[1])}</td><td class="r num">${dash(r[2])}</td><td>${chip(r[3])}</td><td>${acts(['Edit', 'Retire', 'Delete'])}</td></tr>`))) + END;

// ---------- Assets ----------
const inv = D.inventory.flatMap(p => p.groups.flatMap(g => g.rows.map(r => [p.name, g.name, ...r])));
const cnt = (a, k) => a.reduce((m, r) => (m[r[k]] = (m[r[k]] || 0) + 1, m), {});
const byCat = Object.entries(cnt(inv, 3)).sort((a, b) => b[1] - a[1]);
const stOrder = ['Issued', 'Available', 'Damaged', 'Retired', 'In Repair', 'Lost'];
const bySt = cnt(inv, 6);
const val = s => +String(s).replace(/[^\d]/g, '') || 0;
const byVal = D.locations.map(r => [r[0], val(r[6])]).filter(r => r[1]).sort((a, b) => b[1] - a[1]).slice(0, 12);
const bars = (rows, fmt) => { const max = Math.max(...rows.map(r => r[1])); return `          <div class="opx-bars it-bars">${rows.map(([l, v]) => `<div><span title="${esc(l)}">${esc(l)}</span><div class="hbar">${v ? `<span style="width:${(v / max * 100).toFixed(1)}%"></span>` : ''}</div><b class="num">${fmt(v)}</b></div>`).join('')}</div>\n`; };
const inr = v => '₹' + v.toLocaleString('en-IN');
V['it-dash'] = head('it-dash', 'Executive Dashboard', 'Asset value, status, licences and renewals at a glance.', `<span class="chip na nodot">All properties</span><a class="link" href="#it-rep">Reports &#8594;</a>`)
  + kpis('mt-k4', [['Total assets', '570', '0 open tickets'], ['Total value', '₹19,35,194', 'purchase value'], ['In repair', '13', '28 lost/damaged'], ['Seats used / free', '0 / 0', '0 total seats']])
  + kpis('mt-k4', [['Licences expiring 30d', '0', 'renew soon'], ['Warranty/AMC expiring 30d', '0', 'assets'], ['Annual licence cost', '₹0', 'annualised'], ['Lost / damaged', '28', 'needs attention']])
  + `      <div class="mt-g2">\n` + card(`        <h3 class="ab-h">Asset value by property</h3>\n` + bars(byVal, inr))
  + card(`        <h3 class="ab-h">Assets by category</h3>\n` + bars(byCat, v => v)) + `      </div>\n      <div class="mt-g2">\n`
  + card(`        <h3 class="ab-h">Lifecycle status distribution</h3>\n` + bars(stOrder.map(s => [s, bySt[s] || 0]), v => v))
  + card(`        <h3 class="ab-h">Quick links</h3>
        <div class="it-ql"><a class="link" href="#it-rep">Expiring warranties &amp; licences &#8594;</a><a class="link" href="#it-rep">Licence utilisation &#8594;</a><a class="link" href="#it-rep">Asset valuation &#8594;</a><a class="link" href="#it-rep">Disposal register &#8594;</a><a class="link" href="#it-audit">Physical audits &#8594;</a></div>
`) + `      </div>\n` + END;

const brand = b => { const i = b.indexOf(' SN '); return i < 0 ? esc(b) : `${esc(b.slice(0, i))}<small>SN ${esc(b.slice(i + 4))}</small>`; };
const ACATS = D.acats.map(r => r[1]).filter(x => x !== 'test');
const newAsset = `        <div class="it-panel" id="it-new-asset" hidden>
          <div class="it-form it-grid">${[['Category *', `<select class="opx-in" aria-label="Category">${opts(['Select', ...uniq(D.acats.map(r => r[2]).filter(x => x !== '—'))])}</select>`], ['Asset name *', `<select class="opx-in" aria-label="Asset name" disabled>${opts(['Pick a category first'])}</select>`], ['Asset tag', '<input class="opx-in" type="text" placeholder="IHPL-LAP-001" aria-label="Asset tag">'], ['Brand', '<input class="opx-in" type="text" aria-label="Brand">'], ['Model', '<input class="opx-in" type="text" aria-label="Model">'], ['Serial no.', '<input class="opx-in" type="text" aria-label="Serial no.">'], ['Property', `<select class="opx-in" aria-label="Property">${opts(['Select', ...PROPS])}</select>`], ['Department', `<select class="opx-in" aria-label="Department">${opts(['Select'])}</select>`], ['Sub-location', '<input class="opx-in" type="text" placeholder="room / desk" aria-label="Sub-location">'], ['Purchase value (₹)', '<input class="opx-in" type="number" min="0" aria-label="Purchase value">'], ['Purchase date', '<input class="opx-in" type="date" aria-label="Purchase date">'], ['Assign to employee (optional)', '<input class="opx-in" type="text" placeholder="Search by name or ID, leave blank to keep in stock" aria-label="Assign to employee">'], ['Assignment date', '<input class="opx-in" type="date" aria-label="Assignment date">']].map(([l, c]) => `<label class="fld"><span>${l}</span>${c}</label>`).join('')}</div>
          <div class="ab-acts"><button type="button" class="btn-solid" ${SAY}>Add asset &#8594;</button></div>
        </div>\n`;
V['it-reg'] = head('it-reg', 'Asset Register', '570 asset(s). Hardware across all properties.')
  + card(tools(`<a class="link" href="#it-acats">Categories</a><a class="link" href="#it-lbl">QR labels</a><a class="link" href="#it-mov">Movement ledger</a>`, `<button type="button" class="btn-ghost" title="Download the full asset register as Excel" ${EXP}>Excel</button><button type="button" class="btn-ghost" title="Download the full asset register as PDF" ${EXP}>PDF</button><button type="button" class="btn-solid" data-it-tog="it-new-asset" data-alt="Cancel"><svg class="i ic-s"><use href="#plus"/></svg>New asset</button>`)
  + newAsset + tools(`${sel('c', 'Category', 'All categories', uniq(D.register.map(r => r[3])))}${sel('p', 'Property', 'All properties', uniq(D.register.map(r => r[5].split(' · ')[0])))}${sel('s', 'Status', 'All status', stOrder)}${q('Search tag / brand / serial...', 'Search assets')}`)
  + table('it-regt', ['<input type="checkbox" aria-label="Select all" title="Select all">', 'Tag', 'Brand', 'Assign date', 'Asset name', 'Category', 'Location', 'Holder', 'Status', 'Actions'],
    D.register.map(r => `<tr data-it-row data-c="${esc(r[3])}" data-p="${esc(r[5].split(' · ')[0])}" data-s="${esc(r[7])}"><td><input type="checkbox" aria-label="Select asset" title="Select asset"></td><td class="num">${esc(r[0])}</td><td class="wrap it-br" title="${esc(r[1])}">${brand(r[1])}</td><td class="num">${dash(r[2])}</td><td class="wrap">${esc(r[3])}</td><td class="wrap">${esc(r[4])}</td><td class="wrap">${esc(r[5])}</td><td class="wrap">${esc(dash(r[6]))}</td><td>${chip(r[7])}</td><td>${acts(['Edit', 'Open', 'Delete'])}</td></tr>`))) + END;

V['it-bulk'] = head('it-bulk', 'Bulk Asset Register', '331 item(s) across 88 holding(s) · 262 in-use · 53 available · 2 in-repair · 14 in-scrap.')
  + card(tools(`${sel('c', 'Category', 'All categories', uniq(D.bulk.map(r => r[1])))}${sel('p', 'Property', 'All properties', uniq(D.bulk.map(r => r[7])))}${q('Search category / property...', 'Search bulk assets')}`, `<button type="button" class="btn-solid" data-say="Opens the new bulk asset form on live."><svg class="i ic-s"><use href="#plus"/></svg>New bulk asset</button>`)
  + table('it-bulkt', ['Asset name', 'Category', '>Total', '>In-use', '>Available', '>In-repair', '>In-scrap', 'Property', 'Sub-location', 'Notes', 'Actions'],
    D.bulk.map(r => `<tr data-it-row data-c="${esc(r[1])}" data-p="${esc(r[7])}"><td class="wrap">${esc(r[0])}</td><td class="wrap">${esc(r[1])}</td>${r.slice(2, 7).map(x => `<td class="r num">${dash(x)}</td>`).join('')}<td class="wrap">${esc(r[7])}</td><td class="wrap">${esc(dash(r[8]))}</td><td class="it-note" title="${esc(r[9])}">${esc(dash(r[9]))}</td><td>${acts([r[10], 'Edit', 'Delete'])}</td></tr>`))) + END;

V['it-inv'] = head('it-inv', 'Asset Inventory', 'Every asset by property and sub-location, with its holder and value.', `<button type="button" class="btn-ghost" data-say="Imports a file on live, so it is not done in the mockup.">Import assets</button>`)
  + kpis('mt-k4', [['Assets shown', '<span data-it-n>570</span>'], ['Assigned', '451'], ['Unassigned', '119'], ['Total value', '₹19,35,194']])
  + card(tools(`${sel('p', 'Property', 'All properties', D.inventory.map(p => p.name))}${sel('c', 'Category', 'All categories', uniq(inv.map(r => r[3])))}${sel('s', 'Status', 'Any status', stOrder)}${sel('a', 'Assignment', 'All', ['Assigned', 'Unassigned'])}${q('tag / serial / brand / holder...', 'Search inventory')}`, `<button type="button" class="btn-ghost" ${EXP}>Export Excel</button>`)
  + D.inventory.map(p => `        <details class="it-acc" open data-it-grp><summary><b>${esc(p.name)}</b><span>${esc(p.sum)}</span></summary>
${p.groups.map(g => `          <div class="it-grp" data-it-grp><h4 class="it-gh">${esc(g.name)} · ${g.n}</h4>
` + table('it-invt', ['Tag', 'Category', 'Item', 'Serial', 'Status', 'Holder', '>Value'], g.rows.map(r => `<tr data-it-row data-p="${esc(p.name)}" data-c="${esc(r[1])}" data-s="${esc(r[4])}" data-a="${r[5] === 'Unassigned' ? 'Unassigned' : 'Assigned'}"><td class="num">${esc(r[0])}</td><td class="wrap">${esc(r[1])}</td><td class="wrap">${esc(r[2])}</td><td class="wrap">${esc(dash(r[3]))}</td><td>${esc(r[4])}</td><td class="wrap">${esc(r[5])}</td><td class="r num">${dash(r[6])}</td></tr>`)) + '          </div>\n').join('')}        </details>\n`).join('')) + END;

V['it-lbl'] = head('it-lbl', 'QR Label Sheet, 570 asset(s)', 'IT asset register labels to print: one QR code per asset with its tag, model and property.', `<span class="chip na nodot">All properties</span><button type="button" class="btn-solid" data-say="Opens the print dialog on live.">Print labels</button>`)
  + card(`        <div class="it-lbls">${D.labels.map(r => `<div class="it-lb"><svg class="it-qr" aria-hidden="true"><use href="#qr"/></svg><div><b class="num">${esc(r[0])}</b><span>${esc(r[1])}</span><small>${esc(r[2])}</small></div></div>`).join('')}</div>
        <p><a class="link" href="#it-reg">&#8592; Back to Asset Register</a></p>
`) + END;

V['it-loc'] = head('it-loc', 'Assets by Location', 'Serialized asset count & value, plus bulk-item quantities, per property. Click a property to see its category breakdown, then a category to drill into its items.')
  + card(table('it-loct', ['Property', '>Assets', '>Issued', '>In repair', '>Lost/damaged', '>Bulk items', '>Value'], D.locations.map(r => `<tr><td class="wrap"><b>${esc(r[0])}</b></td>${r.slice(1, 6).map(x => `<td class="r num">${dash(x)}</td>`).join('')}<td class="r num">${esc(r[6].replace('₹ ', '₹'))}</td></tr>`))
  + `        <p><a class="link" href="#it-reg">Open the full register &#8594;</a></p>\n`) + END;
V['it-ppl'] = head('it-ppl', 'Assets by Employee', 'Everything one person holds: hardware, software licences, IT access and uniforms.')
  + card(tools(q('Search employee name / code...', 'Search employees'))) + END;
V['it-room'] = head('it-room', 'Room Assets', 'Fixed assets inside guest rooms & common areas (TVs, ACs, furniture), per-room list with condition.')
  + card(tools(`${sel('', 'Property', 'All properties', PROPS)}${q('Search area / item...', 'Search room assets')}`, btn('Add room asset', 'data-it-open="it-room-d"', 1)) + `        ${empty('No room assets yet.')}\n`) + END;
const REPORTS = ['Assets by Location', 'Assets by Employee', 'Assets by Category', 'Asset Valuation', 'Expiring Warranties & Licences', 'Disposal Register', 'Licence Utilisation', 'Audit Variance'];
V['it-rep'] = head('it-rep', 'Reports', 'Run, view and export asset reports as Excel or PDF.')
  + card(`        <div class="it-form it-row"><label class="fld"><span>Report</span><select class="opx-in" aria-label="Report">${opts(REPORTS)}</select></label><label class="fld"><span>Property</span><select class="opx-in" aria-label="Property">${opts(['All properties', ...PROPS])}</select></label><button type="button" class="btn-ghost" ${EXP}>Export Excel</button><button type="button" class="btn-ghost" data-say="Opens the print dialog on live.">Print / PDF</button></div>
        <p class="mt-note">Count &amp; value per property, with status breakdown.</p>
        <h3 class="ab-h">Assets by Location</h3>
` + table('it-rept', ['Property', '>Assets', '>Issued', '>In repair', '>Lost/damaged', '>Disposed', '>Value (₹)'], D.reports.map(r => `<tr><td class="wrap">${esc(r[0])}</td>${r.slice(1).map(x => `<td class="r num">${x}</td>`).join('')}</tr>`))) + END;

// ---------- Asset upkeep ----------
const EVENTS = ['Created', 'Issued', 'Returned', 'Transferred', 'Sent to repair', 'Repair done', 'Status change', 'Disposed'];
const ts = w => { const m = w.match(/^(\d+) (\w+), (\d\d:\d\d)$/); const mo = { Jan: '01', Feb: '02', Mar: '03', Apr: '04', May: '05', Jun: '06', Jul: '07', Aug: '08', Sept: '09', Sep: '09', Oct: '10', Nov: '11', Dec: '12' }; return m ? `2026-${mo[m[2]] || '12'}-${m[1].padStart(2, '0')} ${m[3]}` : w; };
const asset = a => { const m = a.match(/^(.*?)\s*(IHPL-\S+)$/); return m ? `<a class="link" href="#it-reg">${esc(m[1])}</a> <span class="num">${esc(m[2])}</span>` : esc(a); };
V['it-mov'] = head('it-mov', 'Movement Ledger', 'Every asset event: created, issued, returned, transferred, repaired, status changed, disposed. Showing the most recent 300 movements.')
  + card(tools(`<div class="pp-seg opx-seg fn-seg bc-seg it-wrapseg" role="group" aria-label="Event" data-it-seg="e"><button type="button" class="on" aria-pressed="true" data-v="">All</button>${EVENTS.map(x => `<button type="button" aria-pressed="false" data-v="${x}">${x}</button>`).join('')}</div>`)
  + table('it-movt', ['When', 'Event', 'Asset', 'Details', 'By'], D.moves.map(r => `<tr data-it-row data-e="${esc(r[1])}"><td class="num" title="${ts(r[0])}">${esc(r[0])}</td><td>${esc(r[1])}</td><td class="wrap">${asset(r[2])}</td><td class="wrap">${esc(r[3].replace(/^— /, '').replace(/—/g, '-'))}</td><td>${esc(r[4])}</td></tr>`))) + END;
V['it-repair'] = head('it-repair', 'Repair Bucket', 'Every asset currently out for repair (open maintenance tickets).')
  + kpis('mt-k3', [['In repair', '0'], ['High priority', '0'], ['Logged repair cost', '₹0']])
  + card(`        ${empty('Nothing in repair right now.')}
        <p class="mt-note">Resolve a repair from the asset's page (its maintenance ticket). <a class="link" href="#it-reg">Asset register &#8594;</a></p>
`) + END;
const scrapOpts = D.register.filter(r => r[7] !== 'Retired').slice(0, 30).map(r => `${r[0]} · ${r[1]} · ${r[3]} · ${r[5].split(' · ')[0]} · ${r[7]}`);
V['it-scrap'] = head('it-scrap', 'Scrap Requests', 'Raise a scrap request and track its status. Founder approval is required before an asset is written off.')
  + card(`        <div class="ab-tools"><h3 class="ab-h">Request scrap</h3><button type="button" class="btn-ghost" data-it-tog="it-scrap-f" data-alt="+ Request scrap">Cancel</button></div>
        <div class="it-panel" id="it-scrap-f">
          <div class="it-form it-grid"><label class="fld it-span"><span>Asset * (555 available)</span><select class="opx-in" aria-label="Asset">${opts(['Select an asset', ...scrapOpts])}</select></label><label class="fld it-span"><span>Reason *</span><input class="opx-in" type="text" placeholder="e.g. Beyond economic repair" aria-label="Reason"></label><label class="it-chk"><input type="checkbox"> Replacement needed</label><label class="fld"><span>Condition photo (optional)</span><input type="file" accept="image/*" aria-label="Condition photo"></label></div>
          <div class="ab-acts"><button type="button" class="btn-solid" ${SAY}>Submit for founder approval</button></div>
        </div>
`) + card(`        <h3 class="ab-h">All requests (0)</h3>\n        ${empty('No scrap requests yet. Click "+ Request scrap".')}\n`) + END;
V['it-sappr'] = head('it-sappr', 'Scrap Approvals', 'Approve or reject assets proposed for scrapping. Approving writes the asset off (Disposed); rejecting reverts it to its previous status.')
  + card(`        <h3 class="ab-h">Awaiting approval (0)</h3>\n        ${empty('Nothing pending.')}\n`) + END;
V['it-audit'] = head('it-audit', 'Physical Audits', 'Verify assets are physically present at a property: scan/confirm, flag missing or extra, then sign off.')
  + card(`        <div class="it-form it-row"><label class="fld"><span>Property</span><select class="opx-in" aria-label="Property">${opts(['Select', ...PROPS])}</select></label><label class="fld"><span>Title (optional)</span><input class="opx-in" type="text" placeholder="e.g. Q2 verification" aria-label="Title"></label><button type="button" class="btn-solid" ${SAY}>Start audit &#8594;</button></div>
` + table('it-audt', ['Started', 'Property', 'Title', '>Present', '>Missing', '>Pending', 'Status', ''], D.audits.map(r => `<tr><td class="num" title="2026-06-06">${esc(r[0])}</td><td>${esc(r[1])}</td><td>${dash(r[2])}</td><td class="r num">${r[3]}</td><td class="r num">${r[4]}</td><td class="r num">${r[5]}</td><td>${chip(r[6])}</td><td><button type="button" class="btn-ghost sm" data-say="Opens the audit sheet on live.">Open</button></td></tr>`))) + END;
V['it-warr'] = head('it-warr', 'Warranty &amp; AMC', 'Assets whose warranty or AMC is expired or expiring within 60 days.')
  + card(tools(`<div class="pp-seg opx-seg fn-seg bc-seg" role="group" aria-label="Window" data-it-seg="x"><button type="button" aria-pressed="false" data-v="30">30d</button><button type="button" class="on" aria-pressed="true" data-v="">60d</button><button type="button" aria-pressed="false" data-v="90">90d</button></div>`)
  + `        <div class="mt-g2 it-two"><div class="it-pane"><h3 class="ab-h">Warranties (0)</h3>${empty('Nothing in the window.')}</div><div class="it-pane"><h3 class="ab-h">AMC contracts (0)</h3>${empty('Nothing in the window.')}</div></div>\n`) + END;

// ---------- Setup ----------
V['it-vend'] = head('it-vend', 'Vendors', 'Suppliers & service providers for hardware, AMCs and repairs. ZOHO Books stays the system of record for purchasing.')
  + card(tools(q('Search vendor / category...', 'Search vendors'), btn('New vendor', 'data-it-open="it-vend-d"', 1)) + `        ${empty('No vendors yet.')}\n`) + END;
V['it-acats'] = head('it-acats', 'Asset Categories', 'Master list of asset types your team issues. Serialized = each item has a unique tag / serial (laptops, phones). Bulk = just an issuance log (uniforms, T-shirts).')
  + card(`        <div class="ab-tools"><h3 class="ab-h">Asset categories</h3><button type="button" class="btn-solid" data-it-tog="it-acat-f" data-alt="Cancel"><svg class="i ic-s"><use href="#plus"/></svg>Add category</button></div>
        <div class="it-panel" id="it-acat-f" hidden>
          <div class="it-form it-grid"><label class="fld"><span>Name *</span><input class="opx-in" type="text" placeholder="e.g. Laptop" aria-label="Name"></label><label class="fld"><span>Category</span><input class="opx-in" type="text" placeholder="e.g. Computer Hardware" aria-label="Category"></label><label class="fld"><span>Tracking</span><select class="opx-in" aria-label="Tracking">${opts(['Serialized (each unique)', 'Bulk (issuance only)'])}</select></label><label class="fld"><span>Order</span><input class="opx-in" type="number" value="0" aria-label="Order"></label><label class="fld"><span>Active</span><select class="opx-in" aria-label="Active">${opts(['Active', 'Inactive'])}</select></label><label class="fld"><span>Notes</span><input class="opx-in" type="text" aria-label="Notes"></label></div>
          <div class="ab-acts"><button type="button" class="btn-solid" ${SAY}>Save</button></div>
        </div>
` + table('it-acatt', ['>Order', 'Name', 'Category', 'Tracking', 'Active', 'Notes', 'Actions'], D.acats.map(r => `<tr><td class="r num">${r[0]}</td><td class="wrap">${esc(r[1])}</td><td class="wrap">${esc(dash(r[2]))}</td><td>${esc(r[3])}</td><td>${r[4] === '✓' ? '&#10003;' : esc(r[4])}</td><td>${esc(dash(r[5]))}</td><td>${acts(['Edit', '&#10005;'])}</td></tr>`))) + END;
V['it-lic'] = head('it-lic', 'Software Licences', 'The licences the company pays for: seats, cost and renewals. Allocate a seat to an employee or device, and track free seats and upcoming renewals. This complements IT Access Grants (which records who can log in); a seat here records who we pay for.')
  + kpis('mt-k4', [['Licences', '0', '24 properties + org-wide'], ['Seats used / total', '0 / 0', '0 free'], ['Expiring in 30 days', '0', 'renewals due'], ['Annualised cost', '₹0', 'from per-seat + cycle']])
  + card(`        <div class="ab-tools"><h3 class="ab-h">Licence register</h3>${btn('Add licence', 'data-it-open="it-lic-d"', 1)}</div>
${tools(`${sel('', 'Property', 'All properties', ['Organisation-wide', ...PROPS])}${sel('', 'Type', 'All types', ['Perpetual', 'Subscription', 'OEM', 'Volume', 'Open source'])}${sel('', 'Status', 'All statuses', ['Active', 'Expiring', 'Expired', 'Cancelled'])}${q('Search name / publisher...', 'Search licences')}<button type="button" class="btn-ghost" data-it-reset>Reset filters</button>`)}        ${empty('No licences matching the current filters.')}
`) + END;
const assignee = D.moves[0][4];
V['it-set'] = head('it-set', 'IT Settings', 'Who receives IT ticket notifications, and who new tickets are assigned to.')
  + card(`        <h3 class="ab-h">Admin notification inbox</h3>
        <p class="mt-note">Gets a copy of every IT ticket notification. Leave blank to send no admin copy. Several addresses may be entered, separated by commas.</p>
        <div class="it-form it-grid"><label class="fld it-span"><span>Admin company email</span><input class="opx-in" type="email" value="admin@company.example" aria-label="Admin company email"></label></div>
        <div class="it-links">${['New Ticket', 'Assigned', 'In Progress', 'Resolved', 'Final Review', 'Closed'].map(x => `<span class="chip good nodot">&#10003; ${x}</span>`).join('')}</div>
        <p class="mt-note">Each event above is mailed to the admin inbox as well as the people on the ticket.</p>
`) + card(`        <h3 class="ab-h">IT desk assignee</h3>
        <p class="mt-note">Every new IT Support ticket is routed to this person. Blank email = resolved live from the name.</p>
        <div class="it-form it-grid"><label class="fld"><span>Assignee name</span><input class="opx-in" type="text" value="${assignee}" aria-label="Assignee name"></label><label class="fld"><span>Assignee email</span><input class="opx-in" type="email" value="admin@company.example" aria-label="Assignee email"></label></div>
        <div class="ab-tools"><span class="mt-note">Last changed 30/9/2026, 12:59:15 pm</span><button type="button" class="btn-solid" ${SAY}>Save settings</button></div>
`) + END;

// ---------- dialogs ----------
const dlg = (id, t, body, b) => `    <dialog class="hlp-photo dre ab-dlg" id="${id}" aria-labelledby="${id}-t">
      <form method="dialog">
        <div class="hp-h"><b id="${id}-t">${t}</b><button type="button" data-ab-x aria-label="Close"><svg class="i"><use href="#x"/></svg></button></div>
        <div class="dre-body">
${body}        </div>
        <div class="he-foot"><button type="button" class="btn-ghost" data-ab-x>Cancel</button><button class="btn-solid" type="button" ${SAY}>${b}</button></div>
      </form>
    </dialog>\n`;
const f = (l, c) => `<label class="fld"><span>${l}</span>${c}</label>`;
const inp = (l, ph, type) => f(l, `<input type="${type || 'text'}"${ph ? ` placeholder="${ph}"` : ''} aria-label="${l.replace(/ \*$/, '')}">`);
const dsel = (l, a) => f(l, `<select aria-label="${l.replace(/ \*$/, '')}">${opts(a)}</select>`);
const two = (a, b) => `          <div class="dre-row two">${a}${b}</div>\n`;
const dialogs = dlg('it-grant-d', 'Grant IT access', two(dsel('Employee', ['Select']), dsel('Access type', ['Select', ...accessTypes])) + two(inp('Account ID / username (optional)', 'e.g. name@company.example'), f('Notes (optional)', '<textarea rows="2" placeholder="Role, license tier, special permissions..." aria-label="Notes"></textarea>')), 'Grant access')
  + dlg('it-room-d', 'Add room asset', two(dsel('Property *', ['Select', ...PROPS]), dsel('Area type', ['Guest room', 'Common area'])) + two(inp('Room / area *', '101 / Lobby / Cafe'), inp('Item *', 'TV / AC / Bed')) + two(inp('Category', 'Electronics / Furniture'), f('Quantity', '<input type="number" min="1" value="1" aria-label="Quantity">')) + two(inp('Condition', 'Good / Worn / Damaged'), f('Notes', '<textarea rows="2" aria-label="Notes"></textarea>')), 'Save')
  + dlg('it-vend-d', 'New vendor', two(inp('Name *'), inp('Category', 'Hardware / AMC / Repair')) + two(inp('Contact person'), inp('Phone')) + two(inp('Email'), inp('GST number')) + two(inp('Zoho vendor ID'), inp('Address')) + two(f('Notes', '<textarea rows="2" aria-label="Notes"></textarea>'), '<label class="it-chk"><input type="checkbox" checked> Active</label>'), 'Save')
  + dlg('it-lic-d', 'Add software licence', two(inp('Product name', 'e.g. Microsoft 365 Business Standard'), inp('Publisher / vendor', 'e.g. Microsoft')) + two(inp('Edition (optional)'), dsel('Type', [['Subscription', 'Subscription'], 'Perpetual', 'OEM', 'Volume', 'Open source'])) + two(dsel('Property', ['Organisation-wide', ...PROPS]), f('Total seats', '<input type="number" min="1" value="1" aria-label="Total seats">')) + two(inp('Per-seat cost', '', 'number'), dsel('Billing cycle', ['Select', 'Monthly', 'Quarterly', 'Annual', 'One-time'])) + two('<label class="it-chk"><input type="checkbox"> Unlimited / site licence (no seat cap)</label>', '<label class="it-chk"><input type="checkbox"> Auto-renews</label>') + two(inp('Purchase date', '', 'date'), inp('Renewal / expiry date', '', 'date')) + two(f('Reminder lead (days)', '<input type="number" min="0" value="30" aria-label="Reminder lead">'), inp('Licence key (optional, stored hidden)', 'XXXXX-XXXXX-XXXXX')) + `          ${f('Notes (optional)', '<textarea rows="2" aria-label="Notes"></textarea>')}\n`, 'Add licence');

// ---------- sidebar ----------
const GROUPS = [['Access', 'itacc', [['it-access', 'Access requests'], ['it-off', 'Access Offboarding'], ['it-acat', 'Access Catalog'], ['it-cat', 'Catalog']]],
  ['Requests', 'itreq', [['it-req', 'Pending Asset Requests'], ['it-iss', 'Issue Categories']]],
  ['Assets', 'itast', [['it-dash', 'Asset Dashboard'], ['it-reg', 'Asset Register'], ['it-bulk', 'Bulk Asset Register'], ['it-inv', 'Asset Inventory'], ['it-lbl', 'Labels'], ['it-loc', 'Assets by Location'], ['it-ppl', 'Assets by Employee'], ['it-room', 'Room Assets'], ['it-rep', 'Asset Reports']]],
  ['Asset upkeep', 'itup', [['it-mov', 'Movement Ledger'], ['it-repair', 'Repair Bucket'], ['it-scrap', 'Scrap Requests'], ['it-sappr', 'Approvals'], ['it-audit', 'Physical Audits'], ['it-warr', 'Warranty · AMC']]],
  ['Setup', 'itset', [['it-vend', 'Vendors'], ['it-acats', 'Asset Categories'], ['it-lic', 'Software Licences'], ['it-set', 'IT Settings']]]];
const ids = ['it-ov', ...GROUPS.flatMap(g => g[2].map(p => p[0]))];
must(ids.length === 26 && ids.every(i => V[i]), 'views ' + ids.filter(i => !V[i]));
rep1(`          <a href="#ab-zoho" data-fv="ab-zoho">Zoho posting</a>\n        </div>\n      </div>\n    </nav>`,
`          <a href="#ab-zoho" data-fv="ab-zoho">Zoho posting</a>\n        </div>\n      </div>
      <div class="lbl">TECH &amp; CONTROL</div>
      <a href="#it-ov" class="parent" data-view="it" aria-expanded="false"><svg class="i"><use href="#chip"/></svg>IT<svg class="i caret"><use href="#chev"/></svg></a>
      <div class="subnav" id="it-sub" aria-label="IT sections" hidden>
        <a href="#it-ov" data-fv="it-ov">Overview</a>
${GROUPS.map(([n, k, ps]) => `        <a href="#${ps[0][0]}" data-${k}="1" class="has-dd">${n}<svg class="i dd"><use href="#chevd"/></svg></a>
        <div class="sub2" id="${k}-sub" hidden>
${ps.map(([i, t]) => `          <a href="#${i}" data-fv="${i}">${t}</a>`).join('\n')}
        </div>`).join('\n')}
      </div>
    </nav>`, 'nav end');
// icons: IT (chip, as on live) and the QR placeholder for labels
rep1('  <symbol id="grid" viewBox="0 0 24 24">', `  <symbol id="chip" viewBox="0 0 24 24"><rect x="7" y="7" width="10" height="10" rx="1.5"/><path d="M10 3.5V7M14 3.5V7M10 17v3.5M14 17v3.5M3.5 10H7M3.5 14H7M17 10h3.5M17 14h3.5"/></symbol>
  <symbol id="qr" viewBox="0 0 21 21"><path fill="currentColor" stroke="none" d="M0 0h7v7H0zM1 1v5h5V1zM2 2h3v3H2zM14 0h7v7h-7zM15 1v5h5V1zM16 2h3v3h-3zM0 14h7v7H0zM1 15v5h5v-5zM2 16h3v3H2zM8 0h2v2H8zM11 1h2v3h-2zM8 3h2v3H8zM9 8h3v2H9zM0 8h2v2H0zM3 9h3v2H3zM13 8h2v3h-2zM16 9h2v2h-2zM19 8h2v4h-2zM8 11h2v3H8zM11 12h3v2h-3zM15 12h3v3h-3zM8 15h3v2H8zM12 15h2v3h-2zM19 14h2v2h-2zM8 18h3v3H8zM15 16h2v3h-2zM18 17h3v2h-3zM13 19h4v2h-4z"/></symbol>
  <symbol id="grid" viewBox="0 0 24 24">`, 'icon anchor');

// ---------- views, routing ----------
const all = ids.map(i => V[i]).join('') + dialogs;
must(!/[—–]/.test(all), 'dash in UI text');
must(!/IHPL\d|@moustache|\b\d{10}\b/.test(all), 'unmasked data');
rep1('    <main class="content view mtv fnv bpv tfv" id="view-tf-proj" hidden>', all + '    <main class="content view mtv fnv bpv tfv" id="view-tf-proj" hidden>', 'view anchor');
rep1('const SECTIONS = [', `const ITVIEWS = {${ids.map(i => `'${i}':'view-${i}'`).join(', ')}};\nconst SECTIONS = [`, 'SECTIONS start');
rep1(`, ['ab','ab-sub',ABVIEWS]];`, `, ['ab','ab-sub',ABVIEWS], ['it','it-sub',ITVIEWS]];`, 'SECTIONS end');
rep1('PHVIEWS, BKVIEWS, ABVIEWS), inSec', 'PHVIEWS, BKVIEWS, ABVIEWS, ITVIEWS), inSec', 'route list');
rep1('const SUBS = [', `const SUBS = [${GROUPS.map(([, k, ps]) => `['${k}-sub','[data-${k}]',h => ${JSON.stringify(ps.map(p => p[0]))}.includes(h)]`).join(', ')}, `, 'SUBS');
rep1(`'fn-setup':"MMS Finance Setup", `, `'fn-setup':"MMS Finance Setup", 'it-ov':"MMS IT", ${GROUPS.flatMap(g => g[2]).map(([i, t]) => `'${i}':"MMS IT ${t.replace(/"/g, '')}"`).join(', ')}, `, 'titles');

// ---------- CSS ----------
const css = `.itv .it-k{margin-bottom:12px}
.itv .hlp-kpis em{font-style:normal;font-size:var(--fs-12);color:var(--muted)}
.itv .hlp-kpis .link{color:var(--good-fg);font-size:inherit}
.itv .it-pills{margin-bottom:10px}
.itv .it-links{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px}
.itv .it-links a.chip{text-decoration:none}
.itv .it-f .opx-in{width:auto;max-width:260px}
.itv .it-f .ab-q{min-width:240px}
.itv .it-form{display:flex;flex-wrap:wrap;align-items:flex-end;gap:10px;margin:8px 0 12px}
.itv .it-form .fld{min-width:200px}
.itv .it-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr))}
.itv .it-grid .fld{min-width:0}
.itv .it-span{grid-column:span 2}
.itv .it-row>input.opx-in:not(.opx-num),.itv .it-row>select.opx-in{width:auto;flex:1 1 200px}
.itv .it-panel{border:1px solid var(--border);border-radius:var(--r-12);padding:12px;margin-bottom:12px;background:var(--surface-2)}
.itv .it-chk{display:inline-flex;align-items:center;gap:6px;font-size:var(--fs-13);color:var(--text);white-space:nowrap}
.itv .it-acts{display:inline-flex;flex-wrap:wrap;gap:2px 10px}
.itv .it-acts .btn-ghost.sm{height:auto;min-height:0;padding:0;border:0;border-radius:0;background:none;font-size:var(--fs-12);color:var(--accent-ink);text-decoration:underline}
.itv .it-grp+.it-grp,.itv .it-acc+.it-acc{margin-top:14px}
.itv .it-gh{margin:0 0 6px;font-size:var(--fs-13);font-weight:var(--fw-semibold);color:var(--ink)}
.itv .it-warn{color:var(--watch-fg)}
.itv .it-ok{color:var(--good-fg)}
.itv tr.it-unc>td{background:var(--act-bg)}
.itv .it-br small{display:block;font-size:var(--fs-11-5);color:var(--muted)}
.itv .it-note{max-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.itv .it-two .it-pane{border:1px solid var(--border);border-radius:var(--r-12);padding:12px;min-height:160px}
.itv .it-ql{display:flex;flex-direction:column;gap:10px}
.itv .it-bars>div{grid-template-columns:minmax(0,200px) minmax(0,1fr) 90px}
.itv .it-wrapseg{flex-wrap:wrap}
.itv .it-acc{border:1px solid var(--border);border-radius:var(--r-12);padding:10px 12px}
.itv .it-acc>summary{display:flex;flex-wrap:wrap;align-items:baseline;gap:4px 12px;cursor:pointer;font-size:var(--fs-14);color:var(--ink)}
.itv .it-acc>summary span{font-size:var(--fs-12);color:var(--muted)}
.itv .it-acc[open]>summary{margin-bottom:10px}
.itv .it-lbls{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:10px}
.itv .it-lb{display:flex;gap:10px;align-items:center;padding:10px;border:1px solid var(--border);border-radius:var(--r-10)}
.itv .it-lb div{display:flex;flex-direction:column;min-width:0}
.itv .it-lb b{font-size:var(--fs-13);color:var(--ink)}
.itv .it-lb span,.itv .it-lb small{font-size:var(--fs-11-5);color:var(--muted);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.itv .it-qr{width:48px;height:48px;flex:none;color:var(--ink)}
.itv .it-t{table-layout:fixed;width:100%}
.itv table.it-t th,.itv table.it-t td{white-space:normal}
.itv .it-invt td.wrap{overflow-wrap:anywhere !important}
.itv .it-t .num{white-space:nowrap}
`;
// column shares for the wide tables (fixed layout, as in Admin Billing)
const cols = (cls, w) => { must(Math.abs(w.reduce((a, b) => a + b, 0) - 100) < 0.01, cls + ' widths'); return w.map((x, i) => `.itv .${cls}>thead>tr>th:nth-child(${i + 1}){width:${x}%}\n`).join(''); };
const widths = cols('it-regt', [3, 9, 15, 8, 10, 14, 13, 9, 8, 11]) + cols('it-bulkt', [11, 10, 5, 5, 6, 6, 6, 11, 9, 17, 14]) + cols('it-catt', [12, 11, 11, 10, 9, 5, 6, 11, 8, 5, 12])
  + cols('it-movt', [11, 10, 25, 40, 14]) + cols('it-invt', [11, 18, 22, 12, 9, 17, 11]) + cols('it-act', [26, 24, 26, 10, 14]) + cols('it-isst', [8, 50, 10, 12, 20])
  + cols('it-acatt', [7, 26, 24, 10, 7, 10, 16]) + cols('it-loct', [34, 11, 11, 11, 11, 11, 11]) + cols('it-rept', [34, 11, 11, 11, 11, 11, 11]) + cols('it-audt', [11, 18, 15, 10, 10, 10, 14, 12]);
const cssAnchor = '.abv .ab-bt{table-layout:fixed;width:100%}\n';
rep1(cssAnchor, cssAnchor + css + widths, 'css anchor');

// ---------- JS ----------
rep1('/* ---------- v2-01 + v2-04:', `/* ---------- fix139: IT: filters, search, segments, inline panels, dialogs ---------- */
(() => {
  const apply = sec => {
    const fs = [...sec.querySelectorAll('[data-it-f]')].map(s => [s.dataset.itF, s.value]).filter(x => x[1]);
    sec.querySelectorAll('[data-it-seg]').forEach(g => { const on = g.querySelector('.on'); if (on && on.dataset.v && g.dataset.itSeg !== 'x') fs.push([g.dataset.itSeg, on.dataset.v]); });
    const qi = sec.querySelector('[data-it-q]'), qq = qi ? qi.value.trim().toLowerCase() : '', sens = sec.querySelector('[data-it-sens]');
    let n = 0;
    sec.querySelectorAll('[data-it-row]').forEach(r => { const ok = fs.every(([k, v]) => r.dataset[k] === v) && (!sens || !sens.checked || r.dataset.sens) && (!qq || r.textContent.toLowerCase().includes(qq)); r.hidden = !ok; if (ok) n++; });
    [...sec.querySelectorAll('[data-it-grp]')].reverse().forEach(g => { g.hidden = !g.querySelector('[data-it-row]:not([hidden])'); });
    sec.querySelectorAll('.it-none').forEach(x => { x.hidden = !!x.closest('table').querySelector('[data-it-row]:not([hidden])') || !x.closest('table').querySelector('[data-it-row]'); });
    const main = sec.closest('main'); main.querySelectorAll('[data-it-n]').forEach(c => { c.textContent = n; });
  };
  const secOf = el => el.closest('section') || el.closest('main');
  document.addEventListener('change', e => { if (e.target.closest('.itv') && e.target.matches('[data-it-f],[data-it-sens]')) apply(secOf(e.target)); });
  document.addEventListener('input', e => { if (e.target.matches('[data-it-q]')) apply(secOf(e.target)); });
  document.addEventListener('click', e => {
    const s = e.target.closest('[data-it-seg] button');
    if (s) { const g = s.parentElement; g.querySelectorAll('button').forEach(b => { b.classList.toggle('on', b === s); b.setAttribute('aria-pressed', b === s); }); apply(secOf(g)); return; }
    const o = e.target.closest('[data-it-open]'); if (o) { document.getElementById(o.dataset.itOpen).showModal(); return; }
    const t = e.target.closest('[data-it-tog]');
    if (t) { const p = document.getElementById(t.dataset.itTog), open = p.hidden, alt = t.dataset.alt; p.hidden = !open; t.dataset.alt = t.textContent.trim(); t.textContent = alt; t.setAttribute('aria-expanded', open); return; }
    const r = e.target.closest('[data-it-reset]'); if (r) { const sec = secOf(r); sec.querySelectorAll('select').forEach(x => { x.selectedIndex = 0; }); sec.querySelectorAll('[data-it-q]').forEach(x => { x.value = ''; }); apply(sec); }
  });
})();

/* ---------- v2-01 + v2-04:`, 'JS anchor');
fs.writeFileSync(F, h);
console.log('fix139 done on ' + F + ': ' + ids.length + ' pages, ' + (all.length / 1024).toFixed(0) + ' KB');
