// fix156 (user request 8 Dec 2026): the remaining Operations tabs that live MS shows in the Rooms Ops step bar.
// 1. New group Operations › Rooms Ops: Overview (command center), Guest profiling, Room list, Reports.
// 2. Laundry gets the linen stock tabs from the live Laundry menu: Purchase Request, Stock Take, Reports, Configuration.
// Guest names are Person A, B...; booking and eZee ids are masked. Content read from live on 8 Dec 2026.
// Runs on the file given (default mms-home.html).
const fs = require('fs');
const F = process.argv[2] || 'mms-home.html';
let h = fs.readFileSync(F, 'utf8');
if (h.includes('id="opro-sub"')) { console.log('fix156 already applied'); process.exit(1); }
const must = (c, m) => { if (!c) { console.error('fix156: ' + m); process.exit(2); } };
const rep1 = (a, b, l) => { must(h.split(a).length === 2, 'expected once: ' + l); h = h.replace(a, b); };
const lv = h.indexOf('id="view-op-lditm"'); must(lv > 0, 'lditm');
const sm = h.slice(lv, lv + 6000).match(/<label class="fld"><span>Property<\/span><select>[\s\S]*?<\/select><\/label>/); must(sm, 'prop select');
const PROP = sm[0];
const head = (grp, crumb, h1, note, ctl) => `      <section class="f-head">
        <div><div class="crumb">Operations <span>/</span> ${grp} <span>/</span> ${crumb}</div><h1>${h1}</h1>${note ? `<p class="mt-note">${note}</p>` : ''}</div>
        ${ctl ? `<div class="hlp-ctl">${ctl}</div>` : ''}
      </section>`;
const view = (id, cls, body) => `    <main class="content view mtv opv ${cls}" id="view-${id}" hidden>
${body}
    </main>

`;
const pick = (what) => `<div class="mt-empty pp-big"><svg class="i"><use href="#info"/></svg><b>Pick one property in the left panel</b><span>${what} belongs to one property. Choose a single property.</span></div>`;

// ================= Rooms Ops =================
const ro = view('op-ro', 'rov', `${head('Rooms Ops', 'Overview', 'Rooms Ops · Command Center', 'Linen movement, room-inventory consumption and per-property room catalogue.')}
      <div class="opx-bar"><div class="pp-seg opx-seg" role="group" aria-label="Rooms Ops modules"><a href="#op-rogp">Guest Profiling</a><a href="#op-rorep">Overview</a><a href="#op-ldtrk">Laundry</a><a href="#op-ri">Inventory Consumption</a><a href="#op-rorl">Property Room Inventory</a></div></div>
      <section class="card panel">
        <div class="mod-h"><h3><svg class="i"><use href="#drop"/></svg>Laundry</h3></div>
        <div class="ro-links">${[['op-ldtrk', 'Daily Tracker'], ['op-ldsum', 'Monthly Summary'], ['op-ldcrn', 'Consumption / RN'], ['op-ldana', 'Analytics'], ['op-ldrep', 'Custom Period Report'], ['op-ldstd', 'Standard Consumption'], ['op-lditm', 'Item Catalogue']].map(([id, t]) => `<a href="#${id}"><svg class="i"><use href="#drop"/></svg>${t}</a>`).join('')}</div>
      </section>`);

const GP = [['53', 'Deluxe Twin Room Non AC', '8 Dec · Tue', 'Walk-in', 'Unpaid'], ['98', 'Deluxe Twin Room Non AC', '8 Dec · Tue', 'Booking.com', 'Paid'], ['16', '2 rooms', '8 Dec · Tue', 'Walk-in', 'Unpaid'], ['38', 'King Room with AC', '8 Dec · Tue', 'makemytrip', 'Paid'], ['18', 'Deluxe Double Room Non AC', '8 Dec · Tue', 'makemytrip', 'Paid'], ['32', '2BHK Standard Apartment', '9 Dec · Wed', 'B2C', 'Partial'], ['07', 'Deluxe Double Room Non AC × 2', '9 Dec · Wed', 'Booking.com', 'Paid'], ['06', '2BHK Standard Apartment', '10 Dec · Thu', 'Booking.com', 'Paid'], ['65', 'Deluxe Double Room Non AC × 3', '11 Dec · Fri', 'makemytrip', 'Paid'], ['81', 'Deluxe Twin Room Non AC', '11 Dec · Fri', 'Walk-in', 'Unpaid'], ['89', 'Superior Double Room with AC', '12 Dec · Sat', 'makemytrip', 'Paid'], ['90', 'Deluxe Double Room Non AC × 2', '12 Dec · Sat', 'makemytrip', 'Paid'], ['00', '2BHK Standard Apartment', '12 Dec · Sat', 'B2C', 'Partial'], ['24', 'Deluxe Twin Room Non AC × 2', '12 Dec · Sat', 'Walk-in', 'Unpaid'], ['49', 'Deluxe Twin Room Non AC', '13 Dec · Sun', 'B2C', 'Partial'], ['04', '2BHK Standard Apartment', '13 Dec · Sun', 'makemytrip', 'Paid'], ['01', 'Superior Double Room with AC', '13 Dec · Sun', 'B2C', 'Partial'], ['69', '2BHK Standard Apartment', '14 Dec · Mon', 'Booking.com', 'Paid']];
const payChip = p => `<span class="chip ${p === 'Paid' ? 'good' : p === 'Partial' ? 'watch' : 'act'} nodot">${p}</span>`;
const gp = view('op-rogp', 'rov', `${head('Rooms Ops', 'Guest profiling', 'Guest profiling &amp; arrivals', 'Call every confirmed booking before arrival, ideally 3 to 5 days ahead. · Bhimtal Select', PROP)}
      <div class="opx-bar"><div class="pp-seg opx-seg" role="group" aria-label="Guest profiling view"><button type="button" class="on" aria-pressed="true">Guest profiling pending <b>42</b></button><button type="button" aria-pressed="false" data-rvm-x="Today's arrivals">Today's arrivals <b>5</b></button></div></div>
      <div class="hlp-kpis opx-k card" style="--opx-n:3"><div><small>To profile</small><b class="num">42</b></div><div><small>In progress</small><b class="num">0</b></div><div><small>Occasions flagged</small><b class="num">0</b></div></div>
      <section class="card panel">
        <div class="tbl-wrap"><table class="compact ro-t"><thead><tr><th>Guest</th><th>Booking</th><th>Room</th><th>Check-in</th><th>Source</th><th>Payment</th><th>G.P. status</th><th class="r">Action</th></tr></thead><tbody>
${GP.map(([b, r, d, s, p], i) => `          <tr><td><b>Person ${String.fromCharCode(65 + i)}</b><small class="ro-sub">New guest</small></td><td class="num">••••${b}</td><td class="wrap">${r}</td><td>${d}</td><td>${s}</td><td>${payChip(p)}</td><td><span class="chip watch nodot">Pending</span></td><td class="r"><button class="btn-ghost sm" type="button" data-rvm-x="Start call">Start call</button></td></tr>`).join('\n')}
        </tbody></table></div>
        <p class="mt-note">Showing 18 of 42 bookings.</p>
      </section>`);

const NODATA = 'Bir Hostel, Delhi Cowork, Delhi Hostel, Goa Luxuria, Head Office, Jaisalmer Hostel, Jawai Luxuria, Jodhpur Hostel, Kings Abode Ranakpur, Lonavala Hostel, Mcleodganj Select, Moustache Camps Jaisalmer, Mussoorie Select, Nainital Hostel, Nainital Select, Rishikesh Select, Sales B2C, Srinagar Hostel, Udaipur Hostel, Udaipur Verandah';
const RT = [['2BHK Attic Apartment', '08', 1, 8], ['2BHK Standard Apartment', '07', 1, 13], ['Deluxe Double Room Non AC', '04', 6, 59], ['Deluxe Twin Room Non AC', '05', 4, 50], ['King Room with AC', '06', 3, 18], ['Superior Double Room with AC', '03', 2, 14]];
const RM = [['101', 'Superior Double Room'], ['102', 'Deluxe Double Room'], ['103', 'Premium double Room With Balcony'], ['104', 'Deluxe Double Room'], ['105', 'Premium double Room With Balcony'], ['106', 'Deluxe Triple Room']];
const man = (t, l) => `<input class="opx-in opx-num" type="number" placeholder="MANUAL" aria-label="${l} ${t}">`;
const rl = view('op-rorl', 'rov', `${head('Rooms Ops', 'Room list', 'Property Room Inventory', '', `<label class="fld"><span>Property</span><select aria-label="Property"><option selected>All properties</option></select></label><label class="fld"><span>Search</span><input type="search" placeholder="Search room no, type" aria-label="Search room number or type"></label>`)}
      <div class="hlp-kpis opx-k card" style="--opx-n:3"><div><small>Total rooms</small><b class="num">1,000</b><em>across selected properties</em></div><div><small>Total max occupancy</small><b class="num">338</b><em>sum of room capacities</em></div><div><small>Properties synced</small><b class="num">27</b><em>47 accessible to you</em></div></div>
      <p class="ro-warn"><b>No room data yet for:</b> ${NODATA}. Turn on eZee sync in <a href="#ezee">Settings › Integrations › eZee</a>, or wait for the next sync cycle.</p>
      <section class="card panel">
        <div class="mod-h"><div><h3>Room Type Settings</h3><p class="mt-note">Set inventory type + manual capacity once per room type. Applies to all rooms of that type below.</p></div>
          <div class="ro-ctl"><label class="fld"><span>Month</span><input type="month" value="2026-12" aria-label="Month"></label><button class="btn-ghost sm" type="button" data-rvm-x="Refresh nights">Refresh nights</button><button class="btn-ghost sm" type="button" data-rvm-x="eZee IDs">eZee IDs</button><button class="btn-solid sm" type="button" disabled>Save</button></div></div>
        <details class="ro-log" open><summary>eZee sync log</summary><p>eZee: get_sales_report returned no rows; falling back to ArrivalList. <span class="chip nodot">×13</span></p><p>eZee: No eZee credentials on file, using cached data only.</p></details>
        <div class="tbl-wrap"><table class="compact ro-t"><thead><tr><th>Property</th><th>Room Type</th><th class="r">Rooms</th><th>Inventory Type</th><th class="r">Max Adults</th><th class="r">Max Children</th><th class="r">Max Occupancy</th><th class="r">Room Nights<small>Dec 2026 · cache</small></th></tr></thead><tbody>
${RT.map(([t, id, n, rn]) => `          <tr><td>Bhimtal Select</td><td class="wrap"><b>${t}</b><small class="ro-sub">••••${id}</small></td><td class="r num">${n}</td><td><select class="opx-in" aria-label="Inventory type ${t}"><option>Choose</option></select></td><td class="r">${man(t, 'Max adults')}</td><td class="r">${man(t, 'Max children')}</td><td class="r">${man(t, 'Max occupancy')}</td><td class="r num">${rn}</td></tr>`).join('\n')}
        </tbody></table></div>
        <p class="mt-note">Showing 6 of 193 room types.</p>
      </section>
      <section class="card panel">
        <div class="mod-h"><h3>Rooms</h3></div>
        <div class="tbl-wrap"><table class="compact ro-t"><thead><tr><th>Property</th><th>Room No</th><th>Room Type</th><th>Inventory Type</th><th class="r">Max Occupancy</th></tr></thead><tbody>
${RM.map(([n, t]) => `          <tr><td>Udaipur Select Haridasji</td><td class="num"><b>${n}</b></td><td>${t}</td><td class="ro-mut">Not set</td><td class="r"></td></tr>`).join('\n')}
        </tbody></table></div>
        <p class="mt-note">Showing 6 of 1,000 rooms.</p>
      </section>`);

const ATT = [['Goa Luxuria', '2026-05'], ['Goa Luxuria', '2026-06'], ['Head Office', '2026-06'], ['Bhimtal Select', '2026-06'], ['Mcleodganj Select', '2026-06'], ['Nainital Select', '2026-07']];
const rep = view('op-rorep', 'rov', `${head('Rooms Ops', 'Reports', 'Rooms Ops · Overview', 'Linen movement and inventory consumption for December 2026 across every property you have access to.')}
      <div class="hlp-kpis opx-k card" style="--opx-n:5"><div><small>Properties</small><b class="num">47</b><em>You can access</em></div><div><small>MTD Given</small><b class="num">9,803</b><em>December 2026 · linen pieces</em></div><div><small>MTD Received</small><b class="num">10,282</b><em>December 2026</em></div><div><small>MTD Linen Cost</small><b class="num">₹1,32,741</b><em>December 2026</em></div><div><small>Open Periods</small><b class="num">46</b><em>Inventory consumption</em></div></div>
      <section class="card panel">
        <div class="mod-h"><div><h3><svg class="i"><use href="#clock"/></svg>Needs your attention</h3><p class="mt-note">Pending items routed to you. Click through to act.</p></div></div>
        <ul class="opx-list">${ATT.map(([p, m]) => `<li><span><b>${p}</b><small>Open inventory period · ${m}</small></span><a class="chip blue nodot" href="#op-riper">1</a></li>`).join('')}</ul>
      </section>`);

// ================= Laundry linen stock =================
const lpr = view('op-ldpr', 'ldv', `${head('Laundry', 'Purchase Request', 'Purchase Request', 'Raise a linen purchase request and follow it through approval, purchase order and receipt', `<button class="btn-solid" type="button" data-rvm-x="Raise requirement">+ Raise requirement</button><button class="btn-ghost" type="button" data-rvm-x="Install app"><svg class="i ic-s"><use href="#down"/></svg>Install app</button>`)}
      <div class="hlp-kpis opx-k card" style="--opx-n:3"><div><small>To approve</small><b class="num">0</b></div><div><small>My requests</small><b class="num">0</b></div><div><small>All properties</small><b class="num">0</b></div></div>
      <section class="card panel">
        <div class="mod-h"><div><h3><svg class="i"><use href="#cart"/></svg>Requests</h3></div></div>
        <div class="opx-filt"><label class="fld"><span>Stage</span><select aria-label="Stage"><option>All stages</option></select></label><label class="fld"><span>Category</span><select aria-label="Category"><option>All categories</option></select></label><label class="fld"><span>Property</span><select aria-label="Property"><option>All properties</option></select></label><label class="fld"><span>Sort</span><select aria-label="Sort"><option>Newest first</option><option>Oldest first</option></select></label></div>
        <div class="mt-empty pp-big"><svg class="i"><use href="#info"/></svg><b>You have not raised anything yet</b><span>Tap &quot;Raise requirement&quot; to send your first one.</span></div>
      </section>`);
const ltk = view('op-ldtk', 'ldv', `${head('Laundry', 'Stock Take', 'Stock Take', 'Count the linen in a store item by item for the property chosen in the left menu')}
      <section class="card panel">
        <div class="mod-h"><div><h3><svg class="i"><use href="#calcheck"/></svg>Stock Take</h3></div></div>
        ${pick('A stock take')}
      </section>`);
const lrp = view('op-ldsrep', 'ldv', `${head('Laundry', 'Reports', 'Reports', 'Linen stock take results and stock movement for the property chosen in the left menu')}
      <section class="card panel">
        <div class="mod-h"><div><h3><svg class="i"><use href="#chart"/></svg>Reports</h3></div></div>
        ${pick('A report')}
      </section>`);
const lst = view('op-ldset', 'ldv', `${head('Laundry', 'Configuration', 'Configuration', 'Linen stock settings: item list, stores, rooms and approvals')}
      <section class="card panel">
        <div class="mod-h"><div><h3><svg class="i"><use href="#cog"/></svg>Configuration · Item list</h3></div></div>
        <div class="pp-seg opx-seg opx-wrap" role="group" aria-label="Settings"><button type="button" class="on" aria-pressed="true">Item list</button><button type="button" aria-pressed="false" data-rvm-x="Stores">Stores</button><button type="button" aria-pressed="false" data-rvm-x="Rooms">Rooms</button><button type="button" aria-pressed="false" data-rvm-x="Approvals">Approvals</button></div>
        ${pick('Item list')}
      </section>`);

// ---------- insert views ----------
const ins = (afterId, html) => { const s = h.indexOf(`id="view-${afterId}"`); must(s > 0, afterId); const e = h.indexOf('</main>\n', s) + '</main>\n'.length; h = h.slice(0, e) + '\n' + html.replace(/\n\n$/, '\n') + h.slice(e); };
ins('op-ldstd', lpr + ltk + lrp + lst);
ins('op-rivar', ro + gp + rl + rep);

// ---------- sidebar ----------
const RO = [['op-ro', 'Overview'], ['op-rogp', 'Guest profiling'], ['op-rorl', 'Room list'], ['op-rorep', 'Reports']];
const LS = [['op-ldpr', 'Purchase Request'], ['op-ldtk', 'Stock Take'], ['op-ldsrep', 'Reports'], ['op-ldset', 'Configuration']];
rep1('        <a href="#op-ldtrk" data-opld="1" class="has-dd">', `        <a href="#op-ro" data-opro="1" class="has-dd">Rooms Ops<svg class="i dd"><use href="#chevd"/></svg></a>
        <div class="sub2" id="opro-sub" hidden>
${RO.map(([id, t]) => `          <a href="#${id}" data-fv="${id}">${t}</a>`).join('\n')}
        </div>
        <a href="#op-ldtrk" data-opld="1" class="has-dd">`, 'laundry group');
rep1('          <a href="#op-ldstd" data-fv="op-ldstd">Standard consumption</a>\n', '          <a href="#op-ldstd" data-fv="op-ldstd">Standard consumption</a>\n' + LS.map(([id, t]) => `          <a href="#${id}" data-fv="${id}">${t}</a>\n`).join(''), 'laundry leaves');
rep1("const OPVIEWS = {", "const OPVIEWS = {" + [...RO, ...LS].map(([id]) => `'${id}':'view-${id}', `).join(''), 'views map');
rep1('"op-lditm","op-ldstd"].includes(h)]', '"op-lditm","op-ldstd",' + LS.map(([id]) => `"${id}"`).join(',') + '].includes(h)]', 'laundry section');
rep1("['opri-sub','[data-opri]',", `['opro-sub','[data-opro]',h => [${RO.map(([id]) => `"${id}"`).join(',')}].includes(h)], ['opri-sub','[data-opri]',`, 'sections');
rep1(`'op-ldtrk':"MMS Laundry Daily tracker", `, `'op-ldtrk':"MMS Laundry Daily tracker", ` + RO.map(([id, t]) => `'${id}':"MMS Rooms Ops ${t}", `).join('') + LS.map(([id, t]) => `'${id}':"MMS Laundry ${t}", `).join(''), 'titles');

// ---------- CSS ----------
rep1('.riv .ri-t th{white-space:normal;vertical-align:bottom}', `.riv .ri-t th{white-space:normal;vertical-align:bottom}
.rov .ro-t th{white-space:normal;vertical-align:bottom}
.rov .ro-t th small,.rov .ro-sub{display:block;font-weight:var(--fw-regular);font-size:var(--fs-11-5);color:var(--muted)}
.rov .ro-mut{color:var(--muted)}
.rov .ro-t .opx-num{width:100%;max-width:110px}
.rov .ro-links{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}
.rov .ro-links a{display:flex;align-items:center;gap:8px;padding:12px 14px;border:1px solid var(--line);border-radius:var(--r-10);color:var(--ink);font-size:var(--fs-13);font-weight:var(--fw-semibold);text-decoration:none}
.rov .ro-links a:hover{border-color:var(--icon-blue)}
.rov .ro-links .i{width:16px;color:var(--icon-blue)}
.rov .ro-warn{margin:0 0 16px;padding:12px 16px;border-radius:var(--r-12);background:var(--act-bg);color:var(--act-fg);font-size:var(--fs-13)}
.rov .ro-warn a{color:inherit;text-decoration:underline}
.rov .ro-ctl{display:flex;flex-wrap:wrap;align-items:flex-end;gap:8px}
.rov .ro-log{margin:0 0 12px;padding:10px 12px;border-radius:var(--r-10);background:var(--surface-2);font-size:var(--fs-12);color:var(--muted)}
.rov .ro-log summary{cursor:pointer;font-weight:var(--fw-semibold)}
.rov .ro-log p{margin:6px 0 0}`, 'css');
fs.writeFileSync(F, h);
console.log('fix156 done on ' + F);
