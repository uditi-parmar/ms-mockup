// HR, matched to live MS (read 3 Dec 2026, look-only):
//  - Exits & F&F tabs as on live: Exits & Resignations, Exit Employee Data (new), Workforce & Attrition, Resignation Requests.
//    Exit Report moves to Analytics as Monthly Exits.
//  - Attendance & leave: Manual Presents (new) and Monthly Attendance tabs, in live order.
//  - Uniforms: every live sub-page (Setup, Measure & order, Issue, Stock, Checks & reports).
//  - IT Access: cleaner layout (grouped section links, grants table with a working Show filter).
//  - Analytics: Workforce overview table has the live columns only; Property detail, Hiring & retention, Insights and
//    Exit reasons are their own pages; the "full page" duplicate is removed; Monthly Attendance and Monthly Exits added.
//  - Settings: Bulk Import tab.  - No box inside a page scrolls on its own (lists and card columns expand).
//  - Location HR opens its sub-pages: Summary, Weekly Roster, Daily Roster, Position Requests.
// People are made up (Employee NN, IHPL9xxx). Usage: node tools/fix81.js mms-home.html
const fs = require('fs');
const file = process.argv[2]; let s = fs.readFileSync(file, 'utf8');
if (s.includes('/* fix81')) { console.error('already applied'); process.exit(1); }
const rep = (a, b, n = 1) => { const c = s.split(a).length - 1; if (c !== n) throw new Error(`expected ${n}x, got ${c}: ${a.slice(0, 90)}`); s = s.split(a).join(b); };
const cut = (startMark, endMark) => { const a = s.indexOf(startMark); if (a < 0) throw new Error('cut start ' + startMark.slice(0, 60)); const b = s.indexOf(endMark, a); if (b < 0) throw new Error('cut end'); const out = s.slice(a, b); s = s.slice(0, a) + s.slice(b); return out; };

/* ---------- small HTML helpers ---------- */
const I = (id, c = 'ic-s') => `<svg class="i${c ? ' ' + c : ''}"><use href="#${id}"/></svg>`;
const dash = '<span class="na">-</span>';
const chip = (t, c = 'na') => `<span class="chip ${c} nodot">${t}</span>`;
const V = (id, crumb, h1, note, body, ctl = '') => `    <main class="content view mtv hr2v" id="view-${id}" hidden>
      <section class="f-head">
        <div><div class="crumb">HR <span>/</span> ${crumb}</div><h1>${h1}</h1>${note ? `<p class="mt-note">${note}</p>` : ''}</div>${ctl}
      </section>
${body}
    </main>

`;
const th = h => h.map(x => x.startsWith('r:') ? `<th class="r">${x.slice(2)}</th>` : `<th>${x}</th>`).join('');
const T = (heads, rows, cls = '', foot = '') => `        <div class="tbl-wrap"><table class="compact${cls ? ' ' + cls : ''}"><thead><tr>${th(heads)}</tr></thead><tbody>${rows}</tbody>${foot}</table></div>`;
const tr = (cells, attr = '') => `<tr${attr}>${cells.map(c => typeof c === 'number' ? `<td class="r num">${c}</td>` : `<td>${c === '' || c == null ? dash : c}</td>`).join('')}</tr>`;
const empty = (n, t) => `<tr><td colspan="${n}"><div class="mt-empty">${t}</div></td></tr>`;
const card = (h3, inner, ic = 'tasklist', extra = '') => `      <section class="card panel">
        <div class="mod-h"><h3>${I(ic, '')}${h3}</h3>${extra}</div>
${inner}
      </section>`;
const kpis = (tiles, cls = 'mt-k3') => `      <div class="hlp-kpis ${cls} card">${tiles.map(t => `<div><small>${t[0]}</small><b class="num${t[2] ? ' ' + t[2] : ''}">${t[1]}</b>${t[3] ? `<em>${t[3]}</em>` : ''}</div>`).join('')}</div>`;
const step = (prev, n, next) => `      <div class="uw-step">${prev ? `<a class="link" href="#${prev[0]}">← ${prev[1]}</a>` : '<span>Start of the process</span>'}<span>Step ${n} of 6</span>${next ? `<a class="link" href="#${next[0]}">${next[1]} →</a>` : '<span>End of the process</span>'}</div>`;
const note = t => `        <p class="mt-note">${t}</p>`;

/* =====================================================================
   1. Exits & F&F
   ===================================================================== */
const EX = [
  ['Associate','Rishikesh Select','Left','HR','03-Dec-2026','04-Nov-2026','4m','Better opportunity','','Not started'],
  ['Laundry Boy','Kings Abode Ranakpur','Pending','Manager','03-Dec-2026','28-Nov-2026','2m','Absconded','HR','Not due'],
  ['Executive','Udaipur Verandah','Left','HR','03-Dec-2026','03-Dec-2026','6m','Absconded','','Not started'],
  ['Intern','Jawai Luxuria','Left','HR','03-Dec-2026','03-Dec-2026','5m','Absconded','','Not started'],
  ['KST','Jawai Luxuria','Left','HR','03-Dec-2026','03-Dec-2026','2m','Absconded','','Not started'],
  ['Laundry Boy','Kings Abode Ranakpur','Pending','Manager','03-Dec-2026','15-Nov-2026','2m','Absconded','HR','Not due'],
  ['Associate','Mcleodganj Select','Left','HR','03-Dec-2026','31-Oct-2026','10m','Health','','Not started'],
  ['Commi II','Jawai Luxuria','Left','HR','03-Dec-2026','03-Dec-2026','5m','Absconded','','Not started'],
  ['Steward','Nainital Select','Pending','Manager','03-Dec-2026','26-Nov-2026','35d','Absconded','HR','Not due'],
  ['Associate','Udaipur Select Haridasji','On notice','Self','02-Dec-2026','28-Dec-2026','6m','Written reason','MH','Not due'],
  ['Associate','Gokarna Luxuria','Left','Manager','02-Dec-2026','16-Oct-2026','29d','Personal reasons','H','Not started'],
  ['Associate','Jaipur Hostel','Left','Self','02-Dec-2026','23-Nov-2026','37d','Written reason','MH','Not started'],
  ['Commi III','Sisodia Bagh','On notice','HR','02-Dec-2026','27-Dec-2026','3m','Better opportunity','','Not due'],
  ['Manager','Head Office','Left','HR','02-Dec-2026','30-Nov-2026','5m','Performance','','Not started'],
  ['Helper','Jaipur Hostel','Left','HR','02-Dec-2026','02-Dec-2026','3m','Absconded','','Not started'],
  ['Head Chef','Sisodia Bagh','On notice','HR','02-Dec-2026','27-Dec-2026','3m','Better opportunity','','Not due'],
  ['Supervisor','Gokarna Luxuria','Left','Manager','02-Dec-2026','04-Nov-2026','2m','Absconded','H','Not started'],
  ['Steward','Udaipur Verandah','Left','Self','02-Dec-2026','15-Nov-2026','6m','Higher studies','MH','Not started'],
  ['KST','Jaipur Hostel','Left','HR','02-Dec-2026','02-Dec-2026','3m','Missing','','Not started'],
  ['Executive','Sisodia Bagh','Left','HR','02-Dec-2026','14-Nov-2026','0d','Absconded','','Not started']];
const stc = { Left: 'na', Pending: 'act', 'On notice': 'watch' };
const appr = a => a === 'HR' ? chip('HR pending', 'watch') : a === 'MH' ? chip('Mgr ✓', 'good') + ' ' + chip('HR ✓', 'good') : a === 'H' ? chip('HR ✓', 'good') : dash;
const exRows = EX.map((r, i) => tr([`<span class="nm">Employee ${201 + i}</span>`, `<span class="num">IHPL${9501 + i * 7}</span>`, r[0], r[1], chip(r[2], stc[r[2]]), r[3], `<span class="num">${r[4]}</span>`, `<span class="num">${r[5]}</span>`, r[6],
  r[7] === 'Missing' ? chip('Missing', 'bad') : r[7], appr(r[8]), chip(r[9], r[9] === 'Not due' ? 'na' : 'watch'), `<button class="btn-ghost sm" type="button" data-nd="Exit record editor">${I('pen')}Edit</button>`],
  ` data-st="${r[2]}" data-rs="${r[7]}"`)).join('');
const PROPS = ['All properties','Gokarna Luxuria','Goa Luxuria','Head Office','Jaipur Hostel','Jawai Luxuria','Kings Abode Ranakpur','Mcleodganj Select','Nainital Select','Rishikesh Select','Sisodia Bagh','Udaipur Select Haridasji','Udaipur Verandah'];
const exitEmp = V('hr-exitemp', 'Exits &amp; F&amp;F <span>/</span> Exit Employee Data', 'Exit Employee Data', 'Everyone who has left, is on notice or has an exit waiting for approval, with the reason, approvals and F&amp;F status.',
  kpis([['Pending approval', 7, 'bad'], ['On notice', 12], ['Left', 358], ['No request on file', 258, 'bad'], ['Reason missing', 64, 'bad'], ['End date missing', 13, 'bad']], 'hr-k6') + `
      <section class="card panel" aria-labelledby="xe-h">
        <div class="mod-h"><h3 id="xe-h">${I('users', '')}Exit employees <span class="muted" id="xe-k">Showing 20 of 377</span></h3>
          <div class="pp-seg hr2-seg xe-seg" role="group" aria-label="Show"><button type="button" class="on" data-xf="">All 377</button><button type="button" data-xf="Pending">Pending 7</button><button type="button" data-xf="On notice">On notice 12</button><button type="button" data-xf="Left">Left 358</button><button type="button" data-xf="Absconded">Absconded 138</button><button type="button" data-xf="Missing">Missing data 240</button></div></div>
        <form class="hlp-ctl hr-f" novalidate><label class="fld grow"><span>Search</span><input type="search" id="xe-q" placeholder="Search name or code"></label><label class="fld"><span>Property</span><select>${PROPS.map(p => `<option>${p}</option>`).join('')}</select></label><label class="fld"><span>Department</span><select><option>All departments</option><option>Operations</option><option>Kitchen</option><option>Housekeeping</option><option>Front Office</option></select></label><label class="fld"><span>Request date</span><input type="date"></label><button class="btn-ghost" type="reset">Clear</button><button class="btn-ghost hr-x" type="button" data-x="Export CSV">${I('down')}Export CSV</button></form>
${T(['Name', 'Emp ID', 'Designation', 'Property', 'Status', 'Exit type', 'Requested', 'End', 'Tenure', 'Reason', 'Approvals', 'F&amp;F', ''], exRows, 'xe-t')}
${note('Showing 20 of 377. Sorted by request date, newest first, people with no request on file come last. End = last working day. The 20 most recent rows as on live; names and codes are made up.')}
      </section>`);

/* =====================================================================
   2. Attendance: Manual Presents
   ===================================================================== */
const manual = V('hr-manual', 'Attendance &amp; leave <span>/</span> Manual Presents', 'Manual Present', '',
  `      <section class="card panel" aria-labelledby="mpr-h">
        <div class="mod-h"><h3 id="mpr-h">${I('calcheck', '')}Manual updates</h3><form class="hlp-ctl hr-f" novalidate data-msg="Nothing was marked by hand in that month either."><label class="fld"><span>Month</span><select id="mpr-m"><option>December 2026</option><option selected>November 2026</option><option>October 2026</option><option>September 2026</option></select></label><button class="btn-solid" type="submit">Show</button></form></div>
        <div class="mt-empty" id="mpr-e">Nothing marked by hand in November 2026.</div>
${note('Days marked by hand on Team Leaves for the month picked. Manual pay days = the month\'s pay days with these days counted. HR Operations approves them; an approved day is locked for payroll.')}
      </section>`);

/* =====================================================================
   3. Uniforms
   ===================================================================== */
const U = (id, crumb, h1, n, body, ctl = '') => V(id, 'Uniforms <span>/</span> ' + crumb, h1, n, body, ctl);
const prop1 = `<span class="chip blue nodot">${I('building')}Bhimtal Select</span>`;
const pnote = note('This page works on one property at a time. Live opens on the first property of the top-bar Location (Bhimtal Select); switch it there.');
const uItems = U('hr-uitems', 'Setup <span>/</span> Items', 'Item Master', 'Every uniform garment, its size, category and the stock level that raises a warning.',
  card('Items <span class="muted">(8)</span>', T(['Name', 'Size', 'Category', 'SKU', 'Unit', 'r:Min threshold', 'Active', ''],
    [['Apron','M','Apron'],['Chef Coat','M','CHEF_COAT'],['Jacket / Blazer','L','Jacket'],['Jacket / Blazer','M','Jacket'],['Shirt (HS Chinese Collar)','M','Shirt'],['Trouser','M','Trouser'],['Name Tag','-','Name Tag'],['Shoes','8','Shoes']]
      .map(r => tr([`<span class="nm">${r[0]}</span>`, r[1] === '-' ? '' : r[1], r[2], '', 'pcs', 0, chip('Active', 'good'), `<button class="btn-ghost sm" type="button" data-nd="Item editor">${I('pen')}Edit</button>`])).join('')), 'clip')
  + '\n' + note('The first 4 items are as on live; the other 4 are sample rows in the same pattern. No item has a SKU or a minimum level yet.'));
const uVend = U('hr-uvend', 'Setup <span>/</span> Uniform Vendor', 'Uniform Vendor', 'Property: All properties. Change it with the property selector at the top.',
  `      <section class="card panel" aria-labelledby="uv-e-h">
        <div class="mod-h"><div><h3 id="uv-e-h">${I('bell', '')}Vendor email</h3><p>Every request from Uniform Overview &gt; Missing orders is emailed here, from the HR mailbox.</p></div></div>
        <form class="hlp-ctl hr-f" novalidate data-msg="Vendor email kept on this page only (mockup)."><label class="fld grow"><span>Vendor email</span><input type="email" placeholder="vendor@example.com"></label><button class="btn-solid" type="submit">Save</button></form>
      </section>
      <section class="card panel" aria-labelledby="uv-p-h">
        <div class="mod-h"><h3 id="uv-p-h">${I('wallet', '')}Payments</h3><div class="hlp-ctl"><div class="pp-seg hr2-seg" role="group" aria-label="Payments"><button type="button" class="on">Not paid (1)</button><button type="button" data-msg="No order has been marked paid yet.">Paid (0)</button></div><button class="btn-solid" type="button" data-say="Tick an order first.">Mark paid (0)</button></div></div>
${T(['Employee', 'Items', 'r:Pieces', 'Ordered', 'Received', ''], tr([`<span class="nm">Employee 41</span><small class="hr-s">IHPL9441 · Associate · Goa Luxuria</small>`, '4 items', 6, '<span class="num">01 Dec 2026</span>', '<span class="num">01 Dec 2026</span>', `<button class="btn-ghost sm" type="button" data-nd="Order detail">View</button>`]), '', '<tfoot><tr><td>Total</td><td></td><td class="r num">6</td><td></td><td></td><td></td></tr></tfoot>')}
      </section>`);
const uMeas = U('hr-umeas', 'Measure &amp; order <span>/</span> Measurement', 'Measurement', 'Every person at the property and their uniform status. Measure one, or the whole property by sheet.',
  kpis([['Staff at Bhimtal Select', 0, '', 'need a uniform'], ['Not measured', 0], ['Holding', 0]]) + `
      <section class="card panel" aria-labelledby="um-h">
        <div class="mod-h"><h3 id="um-h">${I('users', '')}Staff</h3><div class="hlp-ctl">${prop1}<a class="btn-ghost" href="#hr-usheet">Print a blank sheet ${I('arrow')}</a></div></div>
        <div class="hlp-ctl hr-f"><label class="fld grow"><span>Search staff</span><input type="search" placeholder="Search staff"></label><div class="pp-seg hr2-seg" role="group" aria-label="Show"><button type="button" class="on">Needs action (0)</button><button type="button">Everyone (0)</button></div><button class="btn-ghost" type="button" data-nd="Measure by sheet screen">Do a whole property by sheet ${I('arrow')}</button></div>
        <div class="mt-empty">Nobody matches that filter.</div>
${pnote}
      </section>
${step(null, 1, ['hr-uorder', 'Step 2: Order Queue'])}`);
const SH = ['Shirt: chest / छाती', 'Shirt: length / लंबाई', 'Shoulder / कंधा', 'Sleeve / आस्तीन', 'Trouser: waist / कमर', 'Trouser: length / लंबाई', 'Hip / कूल्हा', 'Shoe size (UK) / जूते का नाप'];
const uSheet = U('hr-usheet', 'Measure &amp; order <span>/</span> Printable Blank Sheet', 'Uniform measurement sheet · वर्दी नाप फॉर्म', 'Bilingual paper form for measuring on the floor. Print, or save as PDF: "Save as PDF" keeps the Hindi correct.',
  `      <section class="card panel us-sheet" aria-label="Measurement sheet">
        <div class="mod-h"><div><h3>INDIA HOSTELS PVT LTD</h3><p>Uniform measurement sheet · वर्दी नाप फॉर्म</p></div><span class="mt-note">Date / दिनांक ________ · Taken by / नापने वाले ________</span></div>
        <div class="us-g">${['Employee name / कर्मचारी का नाम', 'Designation / पद', 'Department / विभाग', 'Property / प्रॉपर्टी', 'Segment / सेगमेंट'].map(f => `<div><small>${f}</small><i></i></div>`).join('')}</div>
        <p class="mt-note">All body measurements in INCHES, to the quarter inch. Shoe size is UK, half sizes only. · सभी नाप इंच में लिखें, चौथाई इंच तक</p>
        <div class="us-g">${SH.map(f => `<div><small>${f}</small><i></i></div>`).join('')}</div>
      </section>`, `<div class="hlp-ctl"><button class="btn-solid" type="button" data-say="Opens the print dialog on live.">${I('file')}Print / Save as PDF</button></div>`);
const uReq = U('hr-ureq', 'Measure &amp; order <span>/</span> Requirement', 'Uniform Requirement', "Raise a property's bulk uniform requirement.",
  `      <section class="card panel" aria-labelledby="ur-h">
        <div class="mod-h"><h3 id="ur-h">${I('cart', '')}Requirement</h3>${prop1}</div>
        <div class="mt-empty">No designations to request: either this property has no active staff in HR, or their designations are not mapped yet (Uniform Masters &gt; Alias mapper).</div>
        <div class="hlp-ctl"><button class="btn-solid" type="button" disabled>Submit requirement (0 net sets)</button></div>
${note('Goes to HR for approval. In-stock inventory is netted out; garment quantities you edit are ordered exactly as entered.')}
      </section>`);
const uOrder = U('hr-uorder', 'Measure &amp; order <span>/</span> Order Queue', 'Uniform order queue', 'Who is waiting, and whose measurements are still missing.',
  step(['hr-umeas', 'Step 1: Measurement'], 2, ['hr-upo', 'Step 3: Purchase Orders']) + '\n' + kpis([['Ready to order · Bhimtal Select', 0], ['Measurement missing', 0], ['Awaiting handover', 0]]) + `
      <section class="card panel" aria-labelledby="uo-h">
        <div class="mod-h"><h3 id="uo-h">${I('tasklist', '')}Queue</h3><div class="hlp-ctl"><button class="btn-ghost" type="button" data-say="Nobody is ready to order.">Select all ready</button><button class="btn-ghost" type="button" data-say="Nothing selected.">Clear</button><button class="btn-solid" type="button" disabled>Raise PO for 0 selected</button></div></div>
        <div class="hlp-ctl hr-f"><label class="fld grow"><span>Search people</span><input type="search" placeholder="Search people"></label><label class="pp-chk"><input type="checkbox">Ready to order only</label></div>
        <div class="mt-empty">Nobody at this property is waiting on a uniform. A new hire appears here once approved with "Uniform required" ticked; an existing employee appears once they are measured on step 1.</div>
${pnote}
      </section>
${step(['hr-umeas', 'Step 1: Measurement'], 2, ['hr-upo', 'Step 3: Purchase Orders'])}`);
const ISS = [['Employee 41', 'IHPL9441', 'Goa Luxuria', 'Associate', '4/4', 'Received 01 Dec 2026 · 6 of 6 in stock', 'Issue', 0],
  ['Employee 42', 'IHPL9458', 'Goa Luxuria', 'Associate', '5/5', 'Ordered 01 Dec 2026 · waiting for the vendor', 'Mark received', 0],
  ['Employee 43', 'IHPL9334', 'Gokarna Luxuria', 'Executive', '4/4', 'Ordered 02 Dec 2026 · waiting for the vendor', 'Mark received', 0],
  ['Employee 44', 'IHPL9466', 'Goa Luxuria', 'Commi II', '5/5', 'Ordered 02 Dec 2026 · waiting for the vendor', 'Mark received', 0],
  ['Employee 45', 'IHPL9470', 'Gokarna Luxuria', 'Associate', '4/4', 'Ordered 02 Dec 2026 · waiting for the vendor', 'Mark received', 0],
  ['Employee 46', 'IHPL9402', 'Goa Luxuria', 'Associate', '4/4', 'Issued 28 Nov 2026', '', 1],
  ['Employee 47', 'IHPL9391', 'Jaipur Hostel', 'KST', '5/5', 'Issued 25 Nov 2026', '', 1],
  ['Employee 48', 'IHPL9377', 'Goa Luxuria', 'Steward', '4/4', 'Issued 20 Nov 2026', '', 1]];
const uIssue = U('hr-uissue', 'Measure &amp; order <span>/</span> Issue Uniform', 'Issue Uniform', 'Property: All properties. Change it with the property selector at the top.',
  `      <section class="card panel" aria-labelledby="ui-h">
        <div class="mod-h"><h3 id="ui-h">${I('brief', '')}Uniforms to issue <span class="muted">1 ready to issue from stock · 4 waiting for the vendor · 3 issued</span></h3><div class="hlp-ctl"><div class="pp-seg hr2-seg ui-seg" role="group" aria-label="Show"><button type="button" class="on" data-ui="0">Not issued (5)</button><button type="button" data-ui="1">Issued (3)</button></div><button class="btn-ghost" type="button" data-nd="Missing orders list">Missing orders ${I('arrow')}</button></div></div>
${T(['Employee', 'Property', 'Designation', 'Sizes recorded', 'Status', ''], ISS.map(r => tr([`<span class="nm">${r[0]}</span><small class="hr-s">${r[1]}</small>`, r[2], r[3], `<span class="num">${r[4]}</span>`, chip(r[5].split(' · ')[0], r[7] ? 'good' : r[6] === 'Issue' ? 'blue' : 'watch') + (r[5].includes(' · ') ? `<small class="hr-s">${r[5].split(' · ')[1]}</small>` : ''),
    r[6] ? `<button class="${r[6] === 'Issue' ? 'btn-solid' : 'btn-ghost'} sm" type="button" data-say="${r[0]}: ${r[6] === 'Issue' ? 'issued' : 'marked received'} (mockup only, not saved).">${r[6]}</button>` : ''], ` data-iss="${r[7]}"${r[7] ? ' hidden' : ''}`)).join(''))}
${note('The first 3 rows are as on live; the others are sample rows. Names and codes are made up.')}
      </section>`);
const uDisp = U('hr-udisp', 'Issue <span>/</span> Receive &amp; Dispatch', 'Receive &amp; Dispatch', 'Received from the vendor, checked garment by garment, then sent on.',
  step(['hr-upo', 'Step 3: Purchase Orders'], 4, ['hr-uwait', 'Step 5: Allotment']) + `
      <section class="card panel" aria-labelledby="ud-h">
        <div class="mod-h"><h3 id="ud-h">${I('handover', '')}Orders</h3><div class="hlp-ctl">${prop1}<div class="pp-seg hr2-seg" role="group" aria-label="Show"><button type="button" class="on">Per-employee POs</button><button type="button">Fabric consignments (legacy)</button><button type="button">Requirement approvals</button></div></div></div>
        <div class="mt-empty">No purchase orders at this property yet. Raise one from step 2, the order queue.</div>
      </section>
${step(['hr-upo', 'Step 3: Purchase Orders'], 4, ['hr-uwait', 'Step 5: Allotment'])}`);
const uAssign = U('hr-uassign', 'Issue <span>/</span> Assignments', 'Assignments', '',
  `      <p class="hr-ban">${I('info', '')}<span>This register has no assignments. Uniform handover is recorded on Allotment, which is where the 1-year lifecycle and the recovery value live. <a class="link" href="#hr-uwait">Go to Allotment ${I('arrow', '')}</a></span></p>
      <section class="card panel" aria-labelledby="ua-h">
        <div class="mod-h"><h3 id="ua-h">${I('clip', '')}Assignments</h3><div class="hlp-ctl"><label class="fld"><span>Status</span><select><option>All statuses</option><option>Open</option><option>Done</option></select></label><button class="btn-solid" type="button" data-nd="New assignment form">${I('plus')}New assignment</button></div></div>
${T(['Code', 'Employee', 'Property', 'Responsible', 'Target', 'Status', 'Photo'], empty(7, 'No assignments. Click + New assignment to log one.'))}
      </section>`);
const CLR = [['Employee 51', 'IHPL9439', 'Absconded', '04 Nov 26'], ['Employee 52', 'IHPL9440', 'Absconded', '26 Oct 26'], ['Employee 53', 'IHPL9391', 'Left', '03 Oct 26'], ['Employee 54', 'IHPL9321', 'Absconded', '26 Sep 26']];
const uClear = U('hr-uclear', 'Issue <span>/</span> Clearance', 'Exit Clearance', 'People who have left with a uniform still on record: confirm it came back, or flag the value for F&amp;F recovery.',
  card('Exits waiting for clearance', T(['Employee', 'Department', 'Exit reason', 'Exit date', 'Status', 'r:Recovery (₹)', 'Actions'], CLR.map(r => tr([`<span class="nm">${r[0]}</span><small class="hr-s">${r[1]}</small>`, 'Operations', r[2], `<span class="num">${r[3]}</span>`, chip('Pending', 'watch'), '',
    `<span class="hlp-ctl"><button class="btn-ghost sm" type="button" data-say="${r[0]}: marked all returned (mockup only).">All returned</button><button class="btn-ghost sm" type="button" data-say="${r[0]}: flagged for F&amp;F recovery (mockup only).">Flag F&amp;F recovery</button></span>`])).join('').replace(/<td><span class="na">-<\/span><\/td><td><span class="hlp-ctl">/g, '<td class="r"><span class="na">-</span></td><td><span class="hlp-ctl">')), 'users')
  + '\n' + note('The first 4 rows as on live; names and codes are made up.'));
const uInv = U('hr-uinv', 'Stock <span>/</span> Inventory', 'Uniform Inventory', 'Live stock: what was received, what went out and what is still on the shelf.',
  card('Received stock', T(['Item', 'Size', 'Property', 'r:Received', 'r:Issued', 'r:In stock'], [['Name Tag', '32', 2 - 1], ['Shirt (HS Chinese Collar)', '23', 2], ['Shoes', '03', 1], ['Trouser', '06', 2]]
    .map(r => tr([r[0], `<span class="num">${r[1]}</span>`, 'Goa Luxuria', r[2], 0, r[2]])).join(''), '', '<tfoot><tr><td>Total</td><td></td><td></td><td class="r num">6</td><td class="r num">0</td><td class="r num">6</td></tr></tfoot>'), 'cart',
    `<div class="hlp-ctl"><a class="btn-ghost" href="#hr-ureq">← Request</a><a class="btn-ghost" href="#hr-uassign">Assignment →</a><a class="btn-ghost" href="#hr-uissue">Issue Uniform ${I('arrow')}</a></div>`) + `
      <section class="card panel" aria-labelledby="uis-h">
        <div class="mod-h"><h3 id="uis-h">${I('grid', '')}Uniform sets</h3></div>
        <div class="mt-empty">Sets are kept per property. Choose one property in the selector at the top to see and manage its sets.</div>
      </section>`);
const LG = [['Head Office', [['Front Office Shirt', 'L', 'Shirt', '', '', -1]]], ['Head Office (second store)', [['Jacket / Blazer', 'M', 'Jacket', 1, '', -1], ['Shirt / Chef Coat', 'M', 'Shirt', 2, '', -2]]]];
const uLedger = U('hr-uledger', 'Stock <span>/</span> Stock Ledger', 'Stock ledger · per property', "The older item-and-movement history, per property. Not today's stock.",
  `      <p class="hr2-warn">${I('info', '')}<span>Nothing has been written to this ledger for 162 days (last movement 24 Jun 2026). It is history, not today's stock.</span><a class="btn-ghost sm" href="#hr-uinv">Live stock is on Inventory ${I('arrow')}</a></p>
` + LG.map(g => card(`${g[0]} <span class="muted">${g[1].length} items tracked · ${g[1].length} below min threshold</span>`, T(['Item', 'Size', 'Category', 'r:Received', 'r:Issued', 'r:Returned', 'r:Damaged', 'r:Discarded', 'r:Lost', 'r:On hand', 'r:Min'],
    g[1].map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td class="r">${dash}</td><td class="r${r[3] ? ' num' : ''}">${r[3] || dash}</td>${`<td class="r">${dash}</td>`.repeat(4)}<td class="r num bad">${r[5]}</td><td class="r">${dash}</td></tr>`).join('')), 'table2')).join('\n'));
const uReg = U('hr-ureg', 'Stock <span>/</span> Register', 'Employee Register', 'Every uniform held by every employee, with its status.',
  `      <section class="card panel" aria-labelledby="urg-h">
        <div class="mod-h"><h3 id="urg-h">${I('users', '')}Register</h3><button class="btn-ghost hr-x" type="button" data-x="Download Excel">${I('down')}Download Excel</button></div>
        <form class="hlp-ctl hr-f" novalidate data-msg="No uniforms match."><label class="fld"><span>Property</span><select>${PROPS.map(p => `<option>${p}</option>`).join('')}</select></label><label class="fld"><span>Department</span><select><option>All departments</option></select></label><label class="fld"><span>Status</span><select><option>All statuses</option><option>Assigned</option><option>Returned</option><option>Retired</option></select></label><button class="btn-solid" type="submit">Apply</button></form>
        <div class="mt-empty">No uniforms match.</div>
      </section>`);
const uRecon = U('hr-urecon', 'Checks &amp; reports <span>/</span> Reconciliation', 'Uniform reconciliation', 'Ordered vs received vs actually handed over.',
  step(['hr-uwait', 'Step 5: Allotment'], 6, null) + '\n' + kpis([['With the GM, not yet issued · Bhimtal Select', 0, '', 'received from the vendor, not yet with an employee'], ['In transit', 0], ['Handed over', 0], ['Ordered', 0]], 'mt-k4') + `
      <section class="card panel" aria-labelledby="urc-h">
        <div class="mod-h"><h3 id="urc-h">${I('chart', '')}Reconciliation</h3><div class="hlp-ctl"><label class="pp-chk"><input type="checkbox">Only rows with a gap</label><a class="btn-ghost" href="#hr-uorder">Order queue ${I('arrow')}</a><a class="btn-ghost" href="#hr-uwait">Allotment ${I('arrow')}</a></div></div>
        <div class="mt-empty">Nothing ordered or handed over at this property yet. Rows appear once a PO is placed or a uniform is allotted.</div>
${pnote}
      </section>
${step(['hr-uwait', 'Step 5: Allotment'], 6, null)}`);
const NF = [['Goa Luxuria', 'Associate'], ['Goa Luxuria', 'Commi III'], ['Gokarna Luxuria', 'Steward'], ['Gokarna Luxuria', 'Associate'], ['Jaipur Hostel', 'KST'], ['Jawai Luxuria', 'Commi II'], ['Mcleodganj Select', 'Associate'], ['Mussoorie Select', 'Steward'], ['Nainital Select', 'Housekeeping Associate'], ['Rishikesh Select', 'Associate'], ['Sisodia Bagh', 'Commi I'], ['Udaipur Verandah', 'Executive']];
const uNofill = U('hr-unofill', 'Checks &amp; reports <span>/</span> Uniform Measurement Not Filled', 'Uniform Measurement Not Filled', 'Active staff with no uniform measurement on record.',
  card('Missing measurement <span class="muted">(403)</span>', T(['Employee', 'Property', 'Designation'], NF.map((r, i) => tr([`<span class="nm">Employee ${101 + i}</span><small class="hr-s">IHPL${9601 + i * 3}</small>`, r[0], r[1]])).join('')), 'users',
    `<a class="btn-ghost" href="#hr-umeas">Open Measurement ${I('arrow')}</a>`) + '\n' + note('First 12 of 403 shown. Sample rows with made-up names.'));
const RP = ['Stock on hand', 'Assignment register', 'Expiring &amp; replacement', 'Consumption &amp; loss', 'Requirement vs fulfilment', 'Stitching', 'Procurement', 'Dispatch &amp; receipt', 'Vendor / material usage', 'Coverage', 'Exit clearance', 'Movement ledger'];
const uRep = U('hr-urep', 'Checks &amp; reports <span>/</span> Reports', 'Uniform Reports', 'Stock, assignments, expiry, consumption, with CSV.',
  `      <section class="card panel ia-nav ur-tabs" aria-label="Reports">${RP.map((r, i) => i ? `<button type="button" data-nd="${r} report">${r}</button>` : `<button type="button" class="on">${r}</button>`).join('')}</section>
      <section class="card panel" aria-labelledby="urp-h">
        <div class="mod-h"><div><h3 id="urp-h">${I('chart', '')}Stock on hand <span class="muted">17 rows</span></h3><p>Every bucket per property &amp; designation: raw, stitched, ready-made, in-stitching, assigned, retired.</p></div><div class="hlp-ctl"><label class="fld"><span>Property</span><select>${PROPS.map(p => `<option>${p}</option>`).join('')}</select></label><button class="btn-ghost hr-x" type="button" data-x="Download CSV">${I('down')}Download CSV</button></div></div>
${T(['Property', 'Designation', 'r:Raw', 'r:In-stitching', 'r:Stitched', 'r:Ready-made', 'r:Assigned', 'r:Returned', 'r:Retired'],
  [['Mcleodganj Select', 'Maintenance / Security / Driver · Gardener', 0, 0, 1, 0, 1, 0, 0], ['Rishikesh Select Mohanchatti', 'F&amp;B Production (Kitchen) · CDP', 0, 0, 0, 4, 0, 0, 0], ['Rishikesh Select Mohanchatti', 'F&amp;B Production (Kitchen) · Commis I', 0, 0, 0, 4, 0, 0, 0]].map(r => tr(r)).join(''))}
${note('First 3 of 17 rows, as on live.')}
      </section>`);

/* =====================================================================
   4. Analytics: Exit reasons page
   ===================================================================== */
const XR = `No property saved|13|5|1|0|0|0|2|0|0|0|0|5|Absconded|38.5%|x
Head Office|36|7|9|1|1|0|1|4|8|0|0|5|Better opportunity|25%
Goa Luxuria|31|12|3|0|2|0|2|5|3|0|0|4|Absconded|38.7%
Jaipur Hostel|28|11|5|2|0|1|2|2|1|0|0|4|Absconded|39.3%
Mcleodganj Select|27|11|3|0|1|0|4|0|1|1|0|6|Absconded|40.7%
Udaipur Verandah|24|7|4|0|1|3|1|0|4|0|0|4|Absconded|29.2%
Rishikesh Luxuria|21|10|2|0|0|0|2|0|2|0|0|5|Absconded|47.6%
Jawai Luxuria|20|14|2|0|0|0|0|0|2|0|0|2|Absconded|70%
Nainital Select|20|7|5|0|0|0|0|0|5|1|0|2|Absconded|35%
Rishikesh Select Mohanchatti|20|7|3|0|1|0|4|2|2|0|0|1|Absconded|35%
Mussoorie Select|19|7|3|0|0|0|1|0|6|0|0|2|Absconded|36.8%
Udaipur Select Haridasji|13|3|1|0|0|0|1|1|2|0|0|5|Absconded|23.1%
Rishikesh Riverside|10|3|1|0|1|0|2|0|2|0|0|1|Absconded|30%
Udaipur Luxuria|9|5|1|0|0|0|0|2|1|0|0|0|Absconded|55.6%
Gokarna Luxuria|8|6|0|0|0|0|1|0|1|0|0|0|Absconded|75%
Ranthambore|8|2|3|0|0|0|0|0|0|0|0|3|Better opportunity|37.5%
Sisodia Bagh|7|4|1|1|0|0|0|0|0|0|0|1|Absconded|57.1%
Moustache Luxuria Jim Corbett|5|3|1|0|0|0|0|1|0|0|0|0|Absconded|60%
Rishikesh Select|5|2|1|0|0|0|0|1|1|0|0|0|Absconded|40%
Kings Abode Ranakpur|3|3|0|0|0|0|0|0|0|0|0|0|Absconded|100%`.split('\n').map(l => l.split('|'));
const xn = v => `<td class="r num${v === '0' ? ' muted' : ''}">${v}</td>`;
const xrRows = XR.map(r => `<tr><td>${r[0]}</td>${r.slice(1, 13).map(xn).join('')}<td>${r[13]}<small class="hr-s">${r[14]} of exits</small></td><td>${r[15] ? chip('No property', 'bad') + ` <button class="link hr-lnk" type="button" data-nd="Exit data fix screen">Fix</button>` : chip('OK', 'good')}</td></tr>`).join('');
const wfHead = h1 => s.slice(s.indexOf('<section class="f-head">', s.indexOf('id="view-hr-wf"')), s.indexOf('</section>', s.indexOf('id="view-hr-wf"')) + 10)
  .replace('HR <span>/</span> Analytics <span>/</span> Workforce &amp; Attrition', 'HR <span>/</span> Analytics &amp; reports <span>/</span> ' + h1)
  .replace('<h1>Workforce &amp; Attrition</h1>', `<h1>${h1}</h1>`);
const wfView = (id, h1, note2, body) => `    <main class="content view mtv hr2v" id="view-${id}" hidden>
      ${wfHead(h1).replace(/<p class="mt-note">[^<]*(<[^/][^>]*>[^<]*<\/[a-z]+>[^<]*)*<\/p>/, `<p class="mt-note">${note2}</p>`)}
${body}
    </main>

`;
const xrView = wfView('hr-wfexr', 'Exit reasons', 'Why people left, by property, for the selected months. Each exit counts once, under the reason on its record.',
  `      <section class="card panel" aria-labelledby="hrw-xr-h">
        <div class="mod-h"><h3 id="hrw-xr-h">${I('chart', '')}Exit reasons by property</h3></div>
${T(['Property', 'r:Exits', 'r:Absconded', 'r:Better opportunity', 'r:End of contract', 'r:Health', 'r:Higher studies', 'r:Other', 'r:Performance', 'r:Personal reasons', 'r:Relocation', 'r:Retirement', 'r:Missing', 'Top reason', 'Remark'], xrRows, 'hrw-xr',
  '<tfoot><tr><td>All properties</td>' + '314|124|48|4|7|4|21|18|41|2|0|45'.split('|').map(v => `<td class="r num">${v}</td>`).join('') + '<td>Absconded</td><td></td></tr></tfoot>')}
${note('All 20 property rows and the total, as on live. Missing = an exit with no reason on its record.')}
      </section>`);

/* ---------- split the Workforce sections into their own pages ---------- */
const secPD = cut('      <section class="card panel" aria-labelledby="hrw-pd-h">', '      <section class="card panel" aria-labelledby="hrw-hr-h">');
const secHR = cut('      <section class="card panel" aria-labelledby="hrw-hr-h">', '      <section class="card panel" aria-labelledby="hrw-in-h">');
let secIN = cut('      <section class="card panel" aria-labelledby="hrw-in-h">', '    </main>');
const liveNote = '        <p class="mt-note">On live, Overview, Property detail, Hiring &amp; retention and Insights are four tabs of this page; all four are shown here, one below the other.</p>\n';
if (!secIN.includes(liveNote)) throw new Error('insights note'); secIN = secIN.replace(liveNote, '');
const wfPages = wfView('hr-wfprop', 'Property detail', 'One property at a time: seats against people, monthly movement and who left. Driven by the top-bar Location.', secPD.replace(/\n$/, ''))
  + wfView('hr-wfhire', 'Hiring &amp; retention', 'How long seats stay open, who walked out, how much hiring only replaces leavers, and how offers convert.', secHR.replace(/\n$/, ''))
  + wfView('hr-wfins', 'Insights', 'Plain-language findings written from the numbers on the other Workforce pages.', secIN.replace(/\n$/, ''))
  + xrView;

/* ---------- Workforce overview: live columns only ---------- */
rep('<th>Property / team</th><th>Model</th><th class="r">Budget</th><th class="r">Actual</th><th class="r">Gap</th><th class="r">Fill %</th><th class="r">Avg on-roll</th><th class="r">Joined</th><th class="r">Exits</th><th class="r">Attrition</th><th class="r">Left &lt;=90d</th><th class="r">Interns</th><th class="r">Priority</th>',
  '<th>Property / team</th><th class="r">Budget</th><th class="r">On board</th><th class="r">Gap</th><th class="r">Fill %</th><th class="r">Joined</th><th class="r">Exits</th><th class="r">Attrition</th><th class="r">Left &lt;=90d</th><th class="r">Priority</th>');
rep("${td(`<button class=\"link hr-lnk\" type=\"button\" data-nd=\"People list for this row\">${r[0]}</button>`)}${td(`<span class=\"chip ${r[1] === 'Lease' ? 'blue' : 'na'} nodot\">${r[1]}</span>`)}${n(r[2])}${n(r[3])}${n(r[4],'bad')}${n(r[5])}${n(r[6])}${n(r[7])}${n(r[8])}${n(r[9],'bad')}${n(r[10])}${n(r[11])}${n(r[12],'n')}",
  "${td(`<button class=\"link hr-lnk\" type=\"button\" data-nd=\"People list for this row\">${r[0]}</button><small class=\"hr-s\">${r[1]}</small>`)}${n(r[2])}${n(r[3])}${n(r[4],'bad')}${n(r[5])}${n(r[7])}<td class=\"r num\">${r[8]}${r[11] ? `<small class=\"hr-s\">+${r[11]} interns finished</small>` : ''}</td><td class=\"r num bad\">${r[9]}<small class=\"hr-s\">avg ${r[6]} on roll</small></td>${n(r[10])}${n(r[12],'n')}");

/* ---------- remove the "full page" duplicate ---------- */
const c0 = s.indexOf('    <main class="content view mtv hr2v" id="view-hr-wf-classic" hidden>'); const c1 = s.indexOf('</main>', c0) + 7;
if (c0 < 0) throw new Error('classic'); s = s.slice(0, c0) + s.slice(c1).replace(/^\n+/, '\n');
rep('          <a href="#hr-wf-classic" data-fv="hr-wf-classic">Workforce &amp; Attrition: full page</a>\n', '');
rep("'hr-wf-classic':'view-hr-wf-classic', ", '');
rep("'hr-wf-classic':'MMS HR Workforce & Attrition: full page', ", '');
rep("'hr-wf-ins','hr-wf-classic','hr-perf'", "'hr-wf-ins','hr-perf'");
if (s.includes('hr-wf-classic')) throw new Error('classic leftovers');
rep("const WF = {'hr-wf-prop':'hrw-pd-h', 'hr-wf-hire':'hrw-hr-h', 'hr-wf-ins':'hrw-in-h'};", "const WF = {}; /* fix81: the Workforce sections are their own pages now */");

/* =====================================================================
   5. IT Access
   ===================================================================== */
const ia0 = s.indexOf('<section class="card panel ia-nav" aria-label="IT sections">'), ia1 = s.indexOf('    </main>', ia0);
if (ia0 < 0) throw new Error('itacc');
const IAG = [['Access', [['Access &amp; requests'], ['Offboarding: Revoke Access', 'Offboarding revoke page'], ['Manage Access Types', 'Access types editor']]],
  ['Assets', [['Asset register', 'Asset register'], ['Pending Asset Requests', 'Pending asset requests page']]],
  ['Software', [['Software licences', 'Software licences page'], ['Software Catalog', 'Software catalog']]],
  ['Setup', [['Settings', 'IT settings'], ['IT Ticket Issue Categories', 'IT ticket categories']]]];
s = s.slice(0, ia0) + `<section class="card panel ia-nav ia-sec" aria-label="IT sections">${IAG.map(g => `<div class="ia-grp"><small>${g[0]}</small><div>${g[1].map(b => b[1] ? `<button type="button" data-nd="${b[1]}">${b[0]}</button>` : `<button type="button" class="on" aria-current="page">${b[0]}</button>`).join('')}</div></div>`).join('')}</section>
      <div class="hlp-kpis mt-k3 card"><div><small>Active grants</small><b class="num">0</b><em>0 employees</em></div><div><small>Revoked (history)</small><b class="num">2</b><em>closed access</em></div><div><small>Catalog entries</small><b class="num">105</b><em>manage in Software Catalog</em></div></div>
      <section class="card panel" aria-labelledby="ia-g-h">
        <div class="mod-h"><h3 id="ia-g-h">${I('lock', '')}Grants <span class="muted" id="ia-k">0 open</span></h3>
          <form class="hlp-ctl hr-f" novalidate id="ia-f"><label class="fld"><span>Employee</span><select><option>All employees</option></select></label><label class="fld"><span>Access type</span><select><option>All access types</option><option>Email</option><option>PMS login</option><option>Software licence</option></select></label><label class="fld"><span>Show</span><select id="ia-show"><option>Open only</option><option>Revoked</option><option>All</option></select></label><button class="btn-ghost" type="reset">Reset filters</button></form></div>
        <div class="tbl-wrap"><table class="compact"><thead><tr><th>Employee</th><th>Access type</th><th>Granted on</th><th>Granted by</th><th>Status</th><th></th></tr></thead><tbody id="ia-b">
          <tr class="ia-none"><td colspan="6"><div class="mt-empty">No grants matching the current filters.<br><button class="btn-solid sm" type="button" data-nd="Grant access form">${I('plus')}Grant access</button></div></td></tr>
          <tr class="ia-rev" hidden><td><span class="nm">Employee 61</span><small class="hr-s">IHPL9611 · Front Office</small></td><td>Google Workspace mail</td><td class="num">14 Jun 2026</td><td>IT Admin</td><td>${chip('Revoked 30 Sep 2026')}</td><td>${dash}</td></tr>
          <tr class="ia-rev" hidden><td><span class="nm">Employee 62</span><small class="hr-s">IHPL9622 · Reservations</small></td><td>PMS login (eZee)</td><td class="num">02 Jul 2026</td><td>IT Admin</td><td>${chip('Revoked 18 Oct 2026')}</td><td>${dash}</td></tr>
        </tbody></table></div>
        <p class="mt-note">No access is open right now. Pick "Revoked" or "All" under Show to see the 2 closed grants (made-up names).</p>
      </section>
` + s.slice(ia1);
rep('<h1>IT Access Grants</h1><p class="mt-note">Who has been given which software or system access, and what was revoked.</p></div>\n      </section>',
  `<h1>IT Access Grants</h1><p class="mt-note">Who has been given which software or system access, and what was revoked.</p></div>\n        <div class="hlp-ctl"><button class="btn-solid" type="button" data-nd="Grant access form">${I('plus')}Grant access</button></div>\n      </section>`);

/* =====================================================================
   6. Location HR sub-pages
   ===================================================================== */
const L = (id, crumb, h1, n, body, ctl = '') => V(id, 'Location HR <span>/</span> ' + crumb, h1, n, body, ctl);
let ec = 0; const emp = () => `Employee ${301 + ec++}`;
const SUM = [['F&amp;B', 'F&amp;B - Service', [['F&amp;B Manager', 'IHPL9288', '29.08.2026'], ['Steward', 'IHPL9432', '15.10.2026'], ['Steward', 'INT958', '08.09.2026'], ['Steward', 'INT988', '01.11.2026'], ['Steward', 'IHPL9287', '29.08.2026'], ['Steward', 'IHPL9342', '10.09.2026'], ['Steward', 'IHPL9289', '29.08.2026'], ['Steward', 'IHPL9460', '01.11.2026']]],
  ['Front Office', 'Front Desk', [['AGM', '', '', 'On Hold'], ['Executive', '', '', 'Open'], ['Associate', 'IHPL9331', '07.09.2026'], ['Associate', 'IHPL9340', '10.09.2026'], ['Associate', 'IHPL9427', '13.10.2026'], ['Associate', 'IHPL9426', '13.10.2026'], ['Manager', 'IHPL9477', '15.11.2026']]],
  ['Engineering', 'Gardening', [['Gardener', 'INT989', '01.10.2026']]],
  ['Housekeeping', 'Housekeeping', [['Supervisor', 'IHPL9285', '28.08.2026'], ['Associate', 'IHPL9332', '06.09.2026'], ['Associate', 'IHPL9336', '08.09.2026'], ['Associate', 'INT978', '17.09.2026'], ['Associate', 'IHPL9282', '24.08.2026'], ['Associate', 'IHPL9351', '20.09.2026'], ['Associate', 'IHPL9362', '25.09.2026'], ['Associate', '', '', 'Open']]],
  ['Kitchen', 'Kitchen - Production', [['Head Chef', '', '', 'Open'], ['CDP', 'IHPL9301', '01.09.2026'], ['Commi I', '', '', 'Open'], ['Commi II', '', '', 'Open'], ['Commi II', 'IHPL9318', '05.09.2026'], ['Commi III', '', '', 'Open'], ['Commi III', '', '', 'Open'], ['Commi III', 'IHPL9344', '12.09.2026']]],
  ['Kitchen', 'Kitchen - Others', [['KST', 'IHPL9305', '02.09.2026'], ['KST', 'IHPL9329', '07.09.2026'], ['Dishwasher', 'INT961', '15.09.2026']]],
  ['Engineering', 'Maintenance', [['Technician', 'IHPL9310', '03.09.2026']]],
  ['Security', 'Security', [['Security Guard', 'IHPL9315', '04.09.2026'], ['Security Guard', 'IHPL9356', '22.09.2026'], ['Security Guard', '', '', 'Open'], ['Security Guard', '', '', 'Open']]]];
const sumRows = SUM.map(g => `<tr class="lr-grp"><td colspan="11"><b>${g[1].toUpperCase()}</b> <span class="muted">${g[2].length} position${g[2].length > 1 ? 's' : ''}</span></td></tr>` + g[2].map(p => tr([g[0], g[1], '', `<span class="nm">${p[0]}</span>`, p[1] ? `<span class="num">${p[1]}</span>` : '', p[1] ? emp() : (p[3] === 'Open' ? '<span class="muted">(awaiting)</span>' : ''), p[2] ? `<span class="num">${p[2]}</span>` : '',
  chip(p[3] || 'Working', p[3] === 'Open' ? 'act' : p[3] === 'On Hold' ? 'watch' : 'good'), '', '', ''])).join('')).join('');
const lSum = L('hr-lsum', 'Summary', 'Location HR Summary', 'All positions, status, candidate, DOJ, salary, stay, food, and assignment details.',
  `      <section class="card panel" aria-labelledby="ls-h">
        <div class="mod-h"><div><h3 id="ls-h">${I('building', '')}Gokarna Luxuria</h3><p>40 positions · On Hold: 1 · Open: 9 · Working: 30</p></div><div class="hlp-ctl"><span class="chip na nodot">View-only</span><a class="btn-ghost" href="#hr-openreq">${I('plus')}Add Position</a><button class="btn-ghost hr-x" type="button" data-x="Excel">${I('down')}Excel</button></div></div>
${T(['Department', 'Sub dept', 'Sub-sub dept', 'Position', 'Emp code', 'Candidate', 'DOJ', 'Status', 'Food', 'Stay', 'Salary date'], sumRows, 'lr-sum')}
${note('Group counts, statuses and dates follow live. Names and codes are made up; the Department column and the rows live did not list one by one are sample values.')}
      </section>`);
const WD = ['Mon 30', 'Tue 01', 'Wed 02', 'Thu 03', 'Fri 04', 'Sat 05', 'Sun 06', 'Mon 07', 'Tue 08', 'Wed 09'];
const sc = c => c === 'Off' ? '<span class="lr-s off">Off</span>' : c === 'x' ? '<span class="lr-s ns">Not set</span>' : c === '+' ? '<span class="lr-s add">+ set</span>' : `<span class="lr-s ${c[0].toLowerCase()}">${c}</span>`;
const WK = [['Employee 331', 'IHPL9331', '', 'E 2–11|E 2–11|E 2–11|Off|E 2–11|E 2–11|E 2–11|x|x|x'], ['Employee 340', 'IHPL9340', '', 'M 8–5|M 8–5|Off|M 8–6|M 9–6|M 9–6|M 9–6|x|x|x'],
  ['Employee 427', 'IHPL9427', '', 'N 11–8|Off|M 8–5|E 2–11|M 8–5|M 8–5|M 8–5|x|x|x'], ['Employee 426', 'IHPL9426', '7 days no rest', 'Off|N 11–8|N 11–8|N 11–8|N 11–8|N 11–8|N 11–8|x|x|x'],
  ['Employee 477', 'IHPL9477', '7 days no rest', 'M 10–7|M 10–7|M 10–7|M 10–7|M 10–7|M 10–7|Off|x|x|x']];
const wkRows = `<tr><td><span class="muted">Open</span><small class="hr-s">Assistant General Manager · On Hold</small></td>${WD.map(() => `<td>${sc('+')}</td>`).join('')}</tr>` + WK.map(r => `<tr><td><span class="nm">${r[0]}</span><small class="hr-s">${r[1]}${r[2] ? ` · <span class="bad">${r[2]}</span>` : ''}</small></td>${r[3].split('|').map(c => `<td>${sc(c)}</td>`).join('')}</tr>`).join('');
const SUBD = ['F&amp;B - Service', 'Front Desk', 'Gardening', 'Housekeeping', 'Kitchen - Production', 'Kitchen - Others', 'Maintenance', 'Security'];
const subSel = `<label class="fld"><span>Sub-department</span><select class="lr-sd">${SUBD.map(d => `<option${d === 'Front Desk' ? ' selected' : ''}>${d}</option>`).join('')}<option>Everyone: all sub-departments</option></select></label>`;
const lWeek = L('hr-lweek', 'Weekly Roster', 'Roster: Front Desk', 'Pick shifts, mark weekly offs, and publish one sub-department at a time. Gokarna Luxuria.',
  kpis([['On duty today', '4 of 5', '', 'M 2 · E 1 · N 1'], ['Next week ready', '0%', 'bad', 'Mon 07 to Wed 09: 0 of 15 days set'], ['On leave in 10 days', 0, '', 'None'], ['Shift over 14 h', 0, '', 'None'], ['Night cover', 3, 'bad', 'days with none: Mon 07, Tue 08, Wed 09'], ['No rest 7+ days', 2, 'bad', 'people']], 'hr-k6') + `
      <section class="card panel" aria-labelledby="lw-h">
        <div class="mod-h"><h3 id="lw-h">${I('cal', '')}30 Nov to 09 Dec 2026</h3><form class="hlp-ctl hr-f" novalidate data-msg="Only the Front Desk roster was captured, so the grid stays the same.">${subSel}<button class="btn-ghost" type="submit">Show</button><button class="btn-ghost hr-x" type="button" data-x="Download sheet">${I('down')}Download sheet</button><button class="btn-ghost" type="button" data-nd="Roster upload screen">${I('down', 'ic-s hr-up')}Upload roster</button><a class="btn-ghost" href="#hr-lday">Daily view ${I('arrow')}</a></form></div>
        <div class="ck-legend lr-leg"><span>${sc('M')} starts 5 to 11 AM</span><span>${sc('E')} starts 12 to 5 PM</span><span>${sc('N')} starts 6 PM to 4 AM</span><span>${sc('Off')}</span><span>${sc('x')}</span></div>
${T(['Name', ...WD], wkRows, 'lr-wk')}
${note('Front Desk, Gokarna Luxuria, as on live; names and codes are made up. Click "+ set" on a live roster to pick a shift; here it is display only.')}
      </section>`);
const hrsOf = (a, b) => { const o = new Set(); for (let h = a; h !== b; h = (h + 1) % 24) o.add(h); return o; };
const DY = [['Assistant General Manager', '<span class="muted">(awaiting)</span>', 'On Hold', null], ['Associate', 'Employee 331', 'Off', null], ['Associate', 'Employee 340', '08:00 to 18:00', hrsOf(8, 18)],
  ['Associate', 'Employee 427', '14:00 to 23:00', hrsOf(14, 23)], ['Associate', 'Employee 426', '23:00 to 08:00', hrsOf(23, 8)], ['Manager', 'Employee 477', '10:00 to 19:00', hrsOf(10, 19)]];
const tot = [...Array(24)].map((_, h) => DY.filter(r => r[3] && r[3].has(h)).length);
const lab = ['12A', '', '', '3A', '', '', '6A', '', '', '9A', '', '', '12P', '', '', '3P', '', '', '6P', '', '', '9P', '', ''];
const dyRows = DY.map((r, i) => `<tr><td class="r num">${i + 1}</td><td>${r[0]}</td><td><span class="nm">${r[1]}</span><small class="hr-s">${r[2] === 'On Hold' ? chip('On Hold', 'watch') : chip('Working', 'good')} ${r[3] ? r[2] : r[2] === 'Off' ? 'Off' : ''}</small></td><td><span class="lr-hrs">${[...Array(24)].map((_, h) => `<i${r[3] && r[3].has(h) ? ' class="on"' : ''}></i>`).join('')}</span></td><td class="r num">${r[3] ? r[3].size : dash}</td></tr>`).join('');
const lDay = L('hr-lday', 'Daily Roster', 'Daily Roster: Front Desk', 'Hourly coverage for the day, including off-duty and overnight coverage. Gokarna Luxuria, Thu 03 Dec 2026.',
  `      <section class="card panel" aria-labelledby="ld-h">
        <div class="mod-h"><h3 id="ld-h">${I('clock', '')}Thu 03 Dec 2026</h3><form class="hlp-ctl hr-f" novalidate data-msg="Only today's Front Desk roster was captured.">${subSel}<button class="btn-ghost" type="submit">← Prev day</button><button class="btn-ghost" type="submit">Today</button><button class="btn-ghost" type="submit">Next day →</button><a class="btn-ghost" href="#hr-lweek">Edit weekly ${I('arrow')}</a></form></div>
${T(['r:#', 'Position', 'Staff / status', `Hours <span class="lr-hrs lab">${lab.map(l => `<span>${l}</span>`).join('')}</span>`, 'r:Hrs'], dyRows, 'lr-day',
  `<tfoot><tr><td></td><td>Total on-floor</td><td></td><td><span class="lr-hrs tot">${tot.map(v => `<b>${v}</b>`).join('')}</span></td><td class="r num">${tot.reduce((a, b) => a + b, 0)}</td></tr></tfoot>`)}
${note('Each bar is one hour, midnight to midnight; a filled hour means the person is on the floor. Live shows one column per hour; here the 24 hours share one column so the table fits the page. Names are made up.')}
      </section>`);
const PR = [['Executive', 'Front Office / Front Desk', 'Normal', '14,000 – 18,000', '15 Oct', 'Employee 371 · 02/10/2026', 'Replacement for an associate who left in September. Night shift cover.', 'Approved'],
  ['Commi III', 'Kitchen / Kitchen - Production', 'Urgent', '12,000 – 15,000', '01 Nov', 'Employee 372 · 20/10/2026', 'Second cook needed for the breakfast buffet during peak season.', 'Approved'],
  ['Security Guard', 'Engineering / Security', 'Normal', '11,000 – 13,000', '10 Nov', 'Employee 371 · 28/10/2026', 'Gate cover for the new parking area.', 'Rejected']];
const lPos = L('hr-lpos', 'Position Requests', 'Position Requests', 'Raise, approve, and track requests to add or close property positions. Gokarna Luxuria.',
  `      <section class="card panel" aria-labelledby="lp-n-h">
        <div class="mod-h"><h3 id="lp-n-h">${I('plus', '')}Raise new position request</h3></div>
        <form class="lr-form hr-f" novalidate data-msg="Position request kept on this page only (mockup, not raised).">
          <label class="fld"><span>Property</span><select><option>Gokarna Luxuria</option></select></label><label class="fld"><span>Designation</span><select><option>Associate</option><option>Executive</option><option>Steward</option><option>Commi III</option><option>Security Guard</option></select></label><label class="fld"><span>Department</span><select><option>Front Office</option><option>F&amp;B</option><option>Kitchen</option><option>Housekeeping</option><option>Engineering</option></select></label><label class="fld"><span>Sub-department</span><select>${SUBD.map(d => `<option>${d}</option>`).join('')}</select></label>
          <label class="fld"><span>Urgency</span><select><option>Normal</option><option>Urgent</option></select></label><label class="fld"><span>Salary from (₹)</span><input type="number" placeholder="12000"></label><label class="fld"><span>Salary to (₹)</span><input type="number" placeholder="16000"></label><label class="fld"><span>Date of joining</span><input type="date"></label>
          <label class="fld lr-span"><span>Justification / JD</span><textarea rows="3" placeholder="Why this position is needed, and what the person will do"></textarea></label>
          <div class="hlp-ctl lr-span"><button class="btn-solid" type="submit">Submit request</button></div>
        </form>
      </section>
      <section class="card panel" aria-labelledby="lp-p-h">
        <div class="mod-h"><h3 id="lp-p-h">${I('tasklist', '')}Pending · 0</h3></div>
        <div class="mt-empty">No position requests waiting for a decision.</div>
      </section>
      <section class="card panel" aria-labelledby="lp-d-h">
        <div class="mod-h"><h3 id="lp-d-h">${I('check', '')}Decided</h3></div>
${T(['Property', 'Designation', 'Dept / sub-dept', 'Urgency', 'Salary (₹)', 'DOJ', 'Raised by', 'Justification / JD', 'Status', 'Action'], PR.map(r => tr(['Gokarna Luxuria', `<span class="nm">${r[0]}</span>`, r[1], chip(r[2], r[2] === 'Urgent' ? 'act' : 'na'), `<span class="num">${r[3]}</span>`, `<span class="num">${r[4]}</span>`, r[5], `<span class="lr-jd">${r[6]}</span>`, chip(r[7], r[7] === 'Approved' ? 'good' : 'bad'), ''])).join(''), 'lr-pr')}
${note('Sample decided requests with made-up names; the live pending queue was empty. Approved requests appear at HR &gt; Open Positions and on the Location HR Summary.')}
      </section>`);

/* ---------- insert all new views before Location HR ---------- */
rep('    <main class="content view mtv hr2v" id="view-hr-lochr" hidden>',
  exitEmp + manual + uItems + uVend + uMeas + uSheet + uReq + uOrder + uIssue + uDisp + uAssign + uClear + uInv + uLedger + uReg + uRecon + uNofill + uRep + wfPages + lSum + lWeek + lDay + lPos
  + '    <main class="content view mtv hr2v" id="view-hr-lochr" hidden>');

/* ---------- existing pages: links to the new pages, notes that are no longer true ---------- */
rep('<div class="crumb">HR <span>/</span> Exits &amp; F&amp;F <span>/</span> Exit Requests</div>', '<div class="crumb">HR <span>/</span> Exits &amp; F&amp;F <span>/</span> Exits &amp; Resignations</div>');
rep('<div class="crumb">HR <span>/</span> Exits &amp; F&amp;F <span>/</span> Exit Report</div>', '<div class="crumb">HR <span>/</span> Analytics &amp; reports <span>/</span> Monthly Exits</div>');
rep('<div class="crumb">HR <span>/</span> Uniforms <span>/</span> Who is waiting</div>', '<div class="crumb">HR <span>/</span> Uniforms <span>/</span> Issue <span>/</span> Allotment</div>');
rep('<div class="hlp-ctl"><a class="btn-ghost" href="#hr-uniform">Inventory <svg class="i ic-s"><use href="#arrow"/></svg></a><a class="btn-ghost" href="#hr-uniform">Requirement <svg class="i ic-s"><use href="#arrow"/></svg></a></div>',
  '<div class="hlp-ctl"><a class="btn-ghost" href="#hr-uinv">Inventory <svg class="i ic-s"><use href="#arrow"/></svg></a><a class="btn-ghost" href="#hr-ureq">Requirement <svg class="i ic-s"><use href="#arrow"/></svg></a></div>');
rep('<div class="uw-step"><a class="link" href="#hr-upo">← Step 4: Receive &amp; Dispatch</a><span>Step 5 of 6</span><a class="link" href="#hr-uniform">Step 6: Reconciliation →</a></div>',
  '<div class="uw-step"><a class="link" href="#hr-udisp">← Step 4: Receive &amp; Dispatch</a><span>Step 5 of 6</span><a class="link" href="#hr-urecon">Step 6: Reconciliation →</a></div>');
rep('<div class="crumb">HR <span>/</span> Uniforms <span>/</span> Purchase Orders</div>', '<div class="crumb">HR <span>/</span> Uniforms <span>/</span> Measure &amp; order <span>/</span> Purchase Orders</div>');
rep('<a class="link" href="#hr-uniform">Go to the order queue', '<a class="link" href="#hr-uorder">Go to the order queue');
rep('<div class="uw-step"><a class="link" href="#hr-uniform">← Step 2: Order Queue</a><span>Step 3 of 6</span><a class="link" href="#hr-uwait">Step 4: Receive &amp; Dispatch →</a></div>',
  '<div class="uw-step"><a class="link" href="#hr-uorder">← Step 2: Order Queue</a><span>Step 3 of 6</span><a class="link" href="#hr-udisp">Step 4: Receive &amp; Dispatch →</a></div>');
rep('<div class="crumb">HR <span>/</span> Uniforms <span>/</span> Uniform Masters</div>', '<div class="crumb">HR <span>/</span> Uniforms <span>/</span> Setup <span>/</span> Uniform Masters</div>');
rep('      <p class="mt-note">The uniform sub-pages (Masters, Items, Measurement, Order Queue, Purchase Orders, Receive &amp; Dispatch, Allotment, Reconciliation, Inventory, Stock Ledger, Requirement, Reports) were not opened in the live capture and are not designed yet. On live they sit in a numbered tab strip on this page (Overview, Setup, Measure &amp; order, Issue, Stock, Checks &amp; reports); the strip is left out because navigation lives in the sidebar.</p>\n', '');
rep('<button class="btn-ghost sm" type="button" data-nd="Item List (global) page">Open the item list <svg class="i ic-s"><use href="#arrow"/></svg></button>', '<a class="btn-ghost sm" href="#hr-uitems">Open the item list <svg class="i ic-s"><use href="#arrow"/></svg></a>');
rep('<div class="hlp-ctl"><button class="btn-solid" type="button" data-nd="Location HR Summary page">Staffing summary</button><button class="btn-ghost" type="button" data-nd="Weekly roster for all departments"><svg class="i ic-s"><use href="#cal"/></svg>Build weekly roster - all departments</button><button class="btn-ghost" type="button" data-nd="Position requests page"><svg class="i ic-s"><use href="#plus"/></svg>Position requests</button></div>',
  '<div class="hlp-ctl"><a class="btn-solid" href="#hr-lsum">Staffing summary</a><a class="btn-ghost" href="#hr-lweek"><svg class="i ic-s"><use href="#cal"/></svg>Build weekly roster - all departments</a><a class="btn-ghost" href="#hr-lpos"><svg class="i ic-s"><use href="#plus"/></svg>Position requests</a></div>');
rep(' The Summary, Roster, Reports and Positions sub-pages of Location HR were not designed in this mockup; on live they sit in a tab strip on this page, left out because navigation lives in the sidebar.</p>', '</p>');
rep('<div class="crumb">HR <span>/</span> Location HR</div>', '<div class="crumb">HR <span>/</span> Location HR <span>/</span> Overview</div>');
rep('<a class="link" href="#hr-lochr">Location HR &gt; Position Requests</a>', '<a class="link" href="#hr-lpos">Location HR &gt; Position Requests</a>');
rep('on <a class="link" href="#hr-lochr">Location HR Summary</a>', 'on <a class="link" href="#hr-lsum">Location HR Summary</a>');

/* =====================================================================
   7. Sidebar groups, routes, titles
   ===================================================================== */
rep(`        <a href="#hr-resig" data-hrexi="1" class="has-dd">Exits &amp; F&amp;F<svg class="i dd"><use href="#chevd"/></svg></a>
        <div class="sub2" id="hrexi-sub" hidden>
          <a href="#hr-resig" data-fv="hr-resig">Resignation Requests</a>
          <a href="#hr-exits" data-fv="hr-exits">Exit Requests</a>
          <a href="#hr-exitrep" data-fv="hr-exitrep">Exit Report</a>
        </div>`, `        <a href="#hr-exits" data-hrexi="1" class="has-dd">Exits &amp; F&amp;F<svg class="i dd"><use href="#chevd"/></svg></a>
        <div class="sub2" id="hrexi-sub" hidden>
          <a href="#hr-exits" data-fv="hr-exits">Exits &amp; Resignations</a>
          <a href="#hr-exitemp" data-fv="hr-exitemp">Exit Employee Data</a>
          <a href="#hr-ex-wf" data-fv="hr-ex-wf">Workforce &amp; Attrition</a>
          <a href="#hr-resig" data-fv="hr-resig">Resignation Requests</a>
        </div>`);
rep(`          <a href="#hr-leave" data-fv="hr-leave">Leave Requests</a>
          <a href="#hr-lbal" data-fv="hr-lbal">Leave Balance</a>
          <a href="#hr-reg" data-fv="hr-reg">Regularization</a>
          <a href="#hr-compoff" data-fv="hr-compoff">Comp-off Claims</a>
          <a href="#hr-ledger" data-fv="hr-ledger">Comp Off Ledger</a>
          <a href="#hr-rules" data-fv="hr-rules">Attendance Rules</a>`, `          <a href="#hr-leave" data-fv="hr-leave">Leave Requests</a>
          <a href="#hr-compoff" data-fv="hr-compoff">Comp-off Claims</a>
          <a href="#hr-reg" data-fv="hr-reg">Regularization</a>
          <a href="#hr-manual" data-fv="hr-manual">Manual Presents</a>
          <a href="#hr-lbal" data-fv="hr-lbal">Leave Balance</a>
          <a href="#hr-ledger" data-fv="hr-ledger">Comp Off Ledger</a>
          <a href="#hr-rules" data-fv="hr-rules">Attendance Rules</a>
          <a href="#hr-matt" data-fv="hr-matt">Monthly Attendance</a>`);
const UNI = [['hr-uniform', 'Overview'], ['hr-umast', 'Uniform Masters'], ['hr-uitems', 'Items'], ['hr-uvend', 'Uniform Vendor'], ['hr-umeas', 'Measurement'], ['hr-usheet', 'Printable Blank Sheet'], ['hr-ureq', 'Requirement'], ['hr-uorder', 'Order Queue'], ['hr-upo', 'Purchase Orders'], ['hr-uissue', 'Issue Uniform'],
  ['hr-udisp', 'Receive &amp; Dispatch'], ['hr-uwait', 'Allotment'], ['hr-uassign', 'Assignments'], ['hr-uclear', 'Clearance'], ['hr-uinv', 'Inventory'], ['hr-uledger', 'Stock Ledger'], ['hr-ureg', 'Register'], ['hr-urecon', 'Reconciliation'], ['hr-unofill', 'Measurement Not Filled'], ['hr-urep', 'Reports']];
rep(`          <a href="#hr-uniform" data-fv="hr-uniform">Uniform Module</a>
          <a href="#hr-uwait" data-fv="hr-uwait">Who is waiting</a>
          <a href="#hr-upo" data-fv="hr-upo">Purchase Orders</a>
          <a href="#hr-umast" data-fv="hr-umast">Uniform Masters</a>`, UNI.map(u => `          <a href="#${u[0]}" data-fv="${u[0]}">${u[1]}</a>`).join('\n'));
const ANA = [['hr-wf', 'Workforce &amp; Attrition'], ['hr-wf-prop', 'Property detail'], ['hr-wf-hire', 'Hiring &amp; retention'], ['hr-wf-ins', 'Insights'], ['hr-wf-exr', 'Exit reasons'], ['hr-perf', 'Performance Analytics'], ['hr-gaps', 'Tracking Gaps'], ['hr-head', 'Headcount Analytics'], ['hr-reports', 'All Reports'], ['hr-an-matt', 'Monthly Attendance'], ['hr-exitrep', 'Monthly Exits'], ['hr-audit', 'Internal Audits']];
rep(`          <a href="#hr-wf" data-fv="hr-wf">Workforce &amp; Attrition</a>
          <a href="#hr-perf" data-fv="hr-perf">Performance Analytics</a>
          <a href="#hr-gaps" data-fv="hr-gaps">Tracking Gaps</a>
          <a href="#hr-head" data-fv="hr-head">Headcount Analytics</a>
          <a href="#hr-reports" data-fv="hr-reports">All Reports</a>
          <a href="#hr-matt" data-fv="hr-matt">Monthly Attendance</a>
          <a href="#hr-audit" data-fv="hr-audit">Internal Audits</a>`, ANA.map(u => `          <a href="#${u[0]}" data-fv="${u[0]}">${u[1]}</a>`).join('\n'));
rep(`          <a href="#hr-settings" data-fv="hr-settings">Settings</a>
          <a href="#hr-fix" data-fv="hr-fix">Data fix</a>`, `          <a href="#hr-settings" data-fv="hr-settings">Settings</a>
          <a href="#hr-set-imp" data-fv="hr-set-imp">Bulk Import</a>
          <a href="#hr-fix" data-fv="hr-fix">Data fix</a>`);
const LOC = [['hr-lochr', 'Overview'], ['hr-lsum', 'Location HR Summary'], ['hr-lweek', 'Weekly Roster'], ['hr-lday', 'Daily Roster'], ['hr-lpos', 'Position Requests']];
rep('        <a href="#hr-lochr" data-fv="hr-lochr">Location HR</a>\n', `        <a href="#hr-lochr" data-hrloc="1" class="has-dd">Location HR<svg class="i dd"><use href="#chevd"/></svg></a>
        <div class="sub2" id="hrloc-sub" hidden>
${LOC.map(u => `          <a href="#${u[0]}" data-fv="${u[0]}">${u[1]}</a>`).join('\n')}
        </div>
`);
// routes
rep("'hr-wf-hire':'view-hr-wf', 'hr-wf-ins':'view-hr-wf', 'hr-wf-prop':'view-hr-wf', ", "'hr-wf-hire':'view-hr-wfhire', 'hr-wf-ins':'view-hr-wfins', 'hr-wf-prop':'view-hr-wfprop', ");
rep("'hr-lochr':'view-hr-lochr'};", "'hr-lochr':'view-hr-lochr', 'hr-exitemp':'view-hr-exitemp', 'hr-ex-wf':'view-hr-wf', 'hr-manual':'view-hr-manual', 'hr-an-matt':'view-hr-matt', 'hr-set-imp':'view-hr-import', 'hr-wf-exr':'view-hr-wfexr', "
  + UNI.filter(u => !/^hr-(uniform|umast|upo|uwait)$/.test(u[0])).map(u => `'${u[0]}':'view-${u[0]}'`).join(', ') + ", 'hr-lsum':'view-hr-lsum', 'hr-lweek':'view-hr-lweek', 'hr-lday':'view-hr-lday', 'hr-lpos':'view-hr-lpos'};");
rep("['hrexi-sub','[data-hrexi]',h => ['hr-resig','hr-exits','hr-exitrep'].includes(h)]", "['hrexi-sub','[data-hrexi]',h => ['hr-exits','hr-exitemp','hr-ex-wf','hr-resig'].includes(h)]");
rep("'hr-compoff','hr-ledger','hr-rules'].includes(h)]", "'hr-compoff','hr-ledger','hr-rules','hr-manual','hr-matt'].includes(h)]");
rep("['hruni-sub','[data-hruni]',h => ['hr-uniform','hr-uwait','hr-upo','hr-umast'].includes(h)]", `['hruni-sub','[data-hruni]',h => [${UNI.map(u => `'${u[0]}'`).join(',')}].includes(h)]`);
rep("['hran-sub','[data-hran]',h => ['hr-wf','hr-wf-prop','hr-wf-hire','hr-wf-ins','hr-perf','hr-gaps','hr-head','hr-reports','hr-matt','hr-audit'].includes(h)]", `['hran-sub','[data-hran]',h => [${ANA.map(u => `'${u[0]}'`).join(',')}].includes(h)]`);
rep("['hrset-sub','[data-hrset]',h => ['hr-settings','hr-fix',", "['hrloc-sub','[data-hrloc]',h => [" + LOC.map(u => `'${u[0]}'`).join(',') + "].includes(h)], ['hrset-sub','[data-hrset]',h => ['hr-settings','hr-set-imp','hr-fix',");
// titles
rep("'hr-exits':'MMS HR Exit Requests', 'hr-exitrep':'MMS HR Exit Report', ", "'hr-exits':'MMS HR Exits & Resignations', 'hr-exitrep':'MMS HR Monthly Exits', 'hr-exitemp':'MMS HR Exit Employee Data', 'hr-ex-wf':'MMS HR Workforce & Attrition', 'hr-manual':'MMS HR Manual Present', 'hr-an-matt':'MMS HR Monthly Attendance', 'hr-set-imp':'MMS HR Bulk Import', 'hr-wf-exr':'MMS HR Workforce Exit reasons', "
  + UNI.filter(u => !/^hr-(uniform|umast|upo|uwait)$/.test(u[0])).map(u => `'${u[0]}':'MMS HR Uniform ${u[1].replace('&amp;', '&')}'`).join(', ') + ", 'hr-lsum':'MMS Location HR Summary', 'hr-lweek':'MMS Location HR Weekly Roster', 'hr-lday':'MMS Location HR Daily Roster', 'hr-lpos':'MMS Location HR Position Requests', ");
rep("'hr-uwait':'MMS HR Uniform Allotment'", "'hr-uwait':'MMS HR Uniform Allotment'");

/* =====================================================================
   8. CSS: no inner scrolling anywhere, new pieces
   ===================================================================== */
rep('.chip.band-top{', `/* fix81: nothing inside a page scrolls on its own; lists and card columns grow with their content */
main.view .hr-scroll,main.view .hr-list,main.view .hr-pick,main.view .bdm-cards,main.view .bdm-secs{max-height:none;overflow:visible}
main.view .dh-add{max-height:none;overflow:visible}
/* fix81: IT Access sections grouped; Location HR rosters; uniform sheet */
.ia-nav.ia-sec{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;padding:14px 16px}
.ia-grp{display:flex;flex-direction:column;gap:8px;min-width:0;padding-left:12px;border-left:1px solid var(--border)}
.ia-grp:first-child{padding-left:0;border-left:0}
.ia-grp small{font-size:var(--fs-11);font-weight:var(--fw-semibold);color:var(--muted);text-transform:uppercase;letter-spacing:.04em}
.ia-grp>div{display:flex;flex-wrap:wrap;gap:6px}
#view-hr-itacc .mt-empty .btn-solid{margin-top:10px}
.ur-tabs{padding:10px 12px}
.lr-s{display:inline-flex;align-items:center;padding:2px 6px;border-radius:var(--r-6);font-size:var(--fs-11);font-weight:var(--fw-semibold);white-space:nowrap}
.lr-s.m{background:var(--good-bg);color:var(--good-fg)}
.lr-s.e{background:var(--watch-bg);color:var(--watch-fg)}
.lr-s.n{background:var(--sel-bg);color:var(--sel-fg)}
.lr-s.off{background:var(--na-bg);color:var(--na-fg)}
.lr-s.ns{background:var(--miss-bg);color:var(--miss-fg)}
.lr-s.add{border:1px dashed var(--border);color:var(--muted)}
.lr-leg{flex-wrap:wrap}
.lr-grp td{background:var(--surface-2);font-size:var(--fs-11)}
.lr-hrs{display:grid;grid-template-columns:repeat(24,minmax(0,1fr));gap:2px;min-width:240px}
.lr-hrs i{display:block;height:14px;border-radius:var(--r-3);background:var(--surface-2)}
.lr-hrs i.on{background:var(--accent)}
.lr-hrs.lab{margin-top:4px}
.lr-hrs.lab span{font-size:var(--fs-9);color:var(--muted);white-space:nowrap;overflow:visible}
.lr-hrs.tot b{font-size:var(--fs-11);font-weight:var(--fw-semibold);text-align:center}
table.lr-day td:nth-child(4),table.lr-day th:nth-child(4){width:55%}
.lr-form{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}
.lr-form .lr-span{grid-column:1/-1}
.lr-jd{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.us-g{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px 18px}
.us-g div{display:flex;flex-direction:column;gap:18px}
.us-g small{font-size:var(--fs-12);color:var(--muted)}
.us-g i{display:block;border-bottom:1px solid var(--border-strong)}
.chip.band-top{`);

/* =====================================================================
   9. JS: small interactions on the new pages, cards that open the new pages
   ===================================================================== */
rep('/* ---------- Founder area tabs ---------- */', `/* fix81: HR pages added from live (Exit Employee Data, Uniforms, Location HR ...) */
(() => {
  const say = MS.toast, $$ = (q, r = document) => [...r.querySelectorAll(q)];
  document.addEventListener('click', e => { const b = e.target.closest('[data-say]'); if(b){ e.preventDefault(); say(b.dataset.say); } });
  /* Exit Employee Data: status chips and search narrow the rows */
  const xe = document.getElementById('view-hr-exitemp');
  if(xe){ let f = ''; const q = xe.querySelector('#xe-q');
    const run = () => { const v = q.value.trim().toLowerCase(); let k = 0;
      $$('.xe-t tbody tr', xe).forEach(r => { const m = (!f || r.dataset.st === f || r.dataset.rs === f) && (!v || r.textContent.toLowerCase().includes(v)); r.hidden = !m; if(m) k++; });
      xe.querySelector('#xe-k').textContent = \`Showing \${k} of the 20 latest\`; };
    xe.addEventListener('click', e => { const b = e.target.closest('[data-xf]'); if(b){ f = b.dataset.xf; run(); } });
    q.addEventListener('input', run); xe.querySelector('form').addEventListener('reset', () => setTimeout(run, 0)); }
  /* Issue Uniform: Not issued / Issued */
  const ui = document.getElementById('view-hr-uissue');
  if(ui) ui.addEventListener('click', e => { const b = e.target.closest('[data-ui]'); if(!b) return; $$('tr[data-iss]', ui).forEach(r => r.hidden = r.dataset.iss !== b.dataset.ui); });
  /* IT Access: Show filter */
  const sh = document.getElementById('ia-show');
  if(sh){ const run = () => { const v = sh.value; const rev = v !== 'Open only';
      $$('#ia-b .ia-rev').forEach(r => r.hidden = !rev); document.querySelector('#ia-b .ia-none').hidden = rev;
      document.getElementById('ia-k').textContent = v === 'Open only' ? '0 open' : '2 revoked'; };
    sh.addEventListener('change', run); document.getElementById('ia-f').addEventListener('reset', () => setTimeout(run, 0)); }
  /* Manual Presents: the month in the empty message follows the select */
  const mm = document.getElementById('mpr-m');
  if(mm) mm.addEventListener('change', () => { document.getElementById('mpr-e').textContent = \`Nothing marked by hand in \${mm.value}.\`; });
  /* cards and step buttons that now have a page */
  const toLink = (b, h) => { const a = document.createElement('a'); a.className = b.className.includes('btn') ? b.className : 'link'; a.href = '#' + h; a.innerHTML = b.innerHTML; b.replaceWith(a); };
  const UC = {'Uniform Masters':'hr-umast', 'Item List (global)':'hr-uitems', 'Printable Blank Sheet':'hr-usheet', 'Inventory':'hr-uinv', 'Stock Ledger (history)':'hr-uledger', 'Requirement':'hr-ureq', 'Reports':'hr-urep',
    'Location HR Summary':'hr-lsum', 'Weekly Roster':'hr-lweek', 'Everyone - All Sub-departments':'hr-lweek', 'Daily Roster':'hr-lday', 'Position Requests':'hr-lpos'};
  $$('#hru-cards .hr2-card, #hrl-cards .hr2-card').forEach(c => { const h = UC[c.querySelector('b').textContent]; const b = c.querySelector('button.link'); if(h && b) toLink(b, h); });
  const US = {'Measurement':'hr-umeas', 'Order Queue':'hr-uorder', 'Purchase Orders':'hr-upo', 'Receive & Dispatch':'hr-udisp', 'Allotment':'hr-uwait', 'Reconciliation':'hr-urecon'};
  $$('#hru-steps tr').forEach(r => { const h = US[r.querySelector('.nm').textContent]; const b = r.querySelector('button'); if(h && b) toLink(b, h); });
  $$('#hrl-sd button').forEach(b => toLink(b, b.textContent === 'Weekly' ? 'hr-lweek' : 'hr-lday'));
})();

/* ---------- Founder area tabs ---------- */`);

fs.writeFileSync(file, s); console.log('ok');
