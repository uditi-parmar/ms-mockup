// fix155 (user request 8 Dec 2026): Operations gets the Room inventory group that live MS has
// (Operations command center › Room inventory): Room inventory hub, Room inventory tracker, Inventory Budgets,
// Items, Periods, Standards, Variance. Content follows the live pages (Bhimtal Select, December 2026).
// Replaces the "Room inventory pages have not been designed yet" placeholder link.
// Runs on the file given (default mms-home.html).
const fs = require('fs');
const F = process.argv[2] || 'mms-home.html';
let h = fs.readFileSync(F, 'utf8');
if (h.includes('id="opri-sub"')) { console.log('fix155 already applied'); process.exit(1); }
const must = (c, m) => { if (!c) { console.error('fix155: ' + m); process.exit(2); } };
const rep1 = (a, b, l) => { must(h.split(a).length === 2, 'expected once: ' + l); h = h.replace(a, b); };

// property select, copied from the Laundry item catalogue page
const lv = h.indexOf('id="view-op-lditm"'); must(lv > 0, 'lditm');
const sm = h.slice(lv, lv + 6000).match(/<label class="fld"><span>Property<\/span><select>[\s\S]*?<\/select><\/label>/); must(sm, 'prop select');
const PROP = sm[0];
const ROOMS = [['Superior Double Room with AC', 2], ['Deluxe Double Room Non AC', 6], ['King Room with AC', 3], ['Deluxe Twin Room Non AC', 4], ['2BHK Attic Apartment', 1], ['2BHK Standard Apartment', 1]];
const head = (crumb, h1, note, ctl) => `      <section class="f-head">
        <div><div class="crumb">Operations <span>/</span> Room inventory <span>/</span> ${crumb}</div><h1>${h1}</h1>${note ? `<p class="mt-note">${note}</p>` : ''}</div>
        ${ctl ? `<div class="hlp-ctl">${ctl}</div>` : ''}
      </section>`;
const view = (id, body) => `    <main class="content view mtv opv ldv riv" id="view-${id}" hidden>
${body}
    </main>

`;
const empty = (n, t) => `<tr><td colspan="${n}" class="ri-empty">${t}</td></tr>`;
const roomInputs = (pre) => ROOMS.map(([r]) => `<label class="fld"><span>${r}</span><input type="number" min="0" placeholder="0" aria-label="${pre} ${r}"></label>`).join('');

// ---------- 1. Room inventory hub ----------
const hub = view('op-ri', `${head('Room inventory hub', 'Inventory Consumption', 'Monthly stock-take with Budget projection vs Actual consumption variance per room category.')}
      <div class="hlp-kpis card mt-k4"><div><small>Properties</small><b class="num">47</b></div><div><small>Items defined</small><b class="num">0</b></div><div><small>Open periods</small><b class="num">46</b></div><div><small>In audit</small><b class="num">0</b></div></div>
      <div class="ld-cards">
        <a class="card panel ld-card" href="#op-riper"><span class="ld-ic"><svg class="i"><use href="#clock"/></svg></span><div><div class="ld-ch"><b>Monthly Inventory Consumption</b><span class="chip blue nodot">46 open · 0 for audit · 0 audited</span></div><p>Create a monthly period, set the budget room nights per room category, count opening, purchases and closing stocks, and review variance.</p><span class="ld-go">Open periods &rarr;</span></div></a>
        <a class="card panel ld-card" href="#op-riitm"><span class="ld-ic"><svg class="i"><use href="#tasklist"/></svg></span><div><div class="ld-ch"><b>Item Master</b><span class="chip blue nodot">0 items defined</span></div><p>Define what each room type consumes per room night (or per day), used to project monthly consumption against the budget.</p><span class="ld-go">Manage items &rarr;</span></div></a>
        <a class="card panel ld-card" href="#op-ristd"><span class="ld-ic"><svg class="i"><use href="#zap"/></svg></span><div><div class="ld-ch"><b>Standard Consumption</b><span class="chip blue nodot">Per Room Category · Time-based</span></div><p>Per-Room-Category par overrides and time-based consumption schedules. E.g. a Quad Room consumes 4 dental kits vs 2 for a Double; floor cleaner at 5 L / week.</p><span class="ld-go">Set standards &rarr;</span></div></a>
        <a class="card panel ld-card" href="#op-ribud"><span class="ld-ic"><svg class="i"><use href="#chart"/></svg></span><div><div class="ld-ch"><b>Budgets</b><span class="chip blue nodot">46 open periods</span></div><p>Set the budget room nights per room category and drive the projected consumption that suggests purchases for the month.</p><span class="ld-go">Manage budgets &rarr;</span></div></a>
        <a class="card panel ld-card" href="#op-rivar"><span class="ld-ic"><svg class="i"><use href="#trend"/></svg></span><div><div class="ld-ch"><b>Variance Analysis</b><span class="chip blue nodot">vs Standard · vs Budget</span></div><p>Compare actual consumption against both Standard (par × actual RN) and Budget Projection (par × budget RN) across every period and item.</p><span class="ld-go">Open variance &rarr;</span></div></a>
      </div>
      <section class="card panel">
        <div class="mod-h"><h3>How it works</h3></div>
        <p class="mt-note">Three tabs on every period: Stock Count for counts, Budget &amp; Purchases for planning, Variance Analysis for review.</p>
        <div class="ri-acts"><a class="btn-ghost" href="#op-riitm">Step 1 · Define items</a><a class="btn-solid" href="#op-riper">Step 2 · Open a period</a></div>
      </section>`);

// ---------- 2. Room inventory tracker ----------
const months = ['Jan 2026', 'Feb 2026', 'Mar 2026', 'Apr 2026', 'May 2026', 'Jun 2026', 'Jul 2026', 'Aug 2026', 'Sept 2026', 'Oct 2026', 'Nov 2026', 'Dec 2026', 'Jan 2027'];
const trk = view('op-ritrk', `${head('Room inventory tracker', 'Room Inventory Management', 'Stock tracker for December 2026. Type Closing on the last day of the month. Consumption fills in automatically.', PROP + `<label class="fld"><span>Month</span><select aria-label="Month">${months.map(m => `<option${m === 'Dec 2026' ? ' selected' : ''}>${m}</option>`).join('')}</select></label>`)}
      <div class="hlp-kpis card mt-k4"><div><small>Items attached</small><b class="num">0</b><em>0 categories</em></div><div><small>Total Purchases</small><b class="num">0</b><em>Units added this month</em></div><div><small>Total Consumption</small><b class="num">0</b><em>Opening + Purchases − Closing</em></div><div><small>Closings pending</small><b class="num">0</b><em>Items not yet counted</em></div></div>
      <section class="card panel">
        <div class="mod-h"><div><h3>Inventory Categories</h3><p class="mt-note">0 items attached to this property · December 2026</p></div></div>
        <p class="ri-none">No items attached to this property yet. <a href="#op-ristd">Attach items via Standard Consumption &rarr;</a></p>
      </section>`);

// ---------- 3. Inventory Budgets ----------
const fy = ['Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar'];
const bud = view('op-ribud', `${head('Inventory Budgets', 'Inventory Budgets', 'Auto-computed from the Room-Nights Budget × per-Room-Category par on Standard Consumption. Time-based items budget against their schedule.', PROP + `<label class="fld"><span>FY</span><select aria-label="Financial year"><option>FY 25-26</option><option selected>FY 26-27</option><option>FY 27-28</option></select></label>`)}
      <section class="card panel">
        <div class="ri-range"><span class="mt-note">or</span><label class="fld"><span>From</span><input type="month" aria-label="From month"></label><label class="fld"><span>To</span><input type="month" aria-label="To month"></label><button class="btn-ghost" type="button" data-rvm-x="Apply range">Apply range</button><button class="btn-ghost" type="button" data-rvm-x="Export to Excel"><svg class="i ic-s"><use href="#down"/></svg>Export to Excel</button></div>
        <p class="ri-none">No occupancy budget set for this FY yet. Head to Room-Nights Budget to enter occupancy %.</p>
      </section>
      <section class="card panel">
        <div class="mod-h"><div><h3>Per-item expected consumption</h3><p class="mt-note">Units = per-night par × budgeted Room Nights + time-based monthly equivalent.</p></div><label class="ri-ck"><input type="checkbox"> Show items with zero budget</label></div>
        <div class="tbl-wrap"><table class="compact ri-t"><thead><tr><th>Item</th><th>Unit</th>${fy.map(m => `<th class="r">${m}</th>`).join('')}<th class="r">FY Total</th></tr></thead><tbody>${empty(15, 'No items with a budget for this FY yet.')}</tbody></table></div>
      </section>`);

// ---------- 4. Items (Item Master) ----------
const BATH = [['Air Freshner - Godrej', 'Time-based', 'pcs', ''], ['Bathroom Tissue', 'Per-night', 'pcs', ''], ['Body Lotion - Kimrica The Indian Apothecary', 'Per-night', 'ml', ''], ['Bubble Bath', 'Per-night', 'Pcs', '1'], ['Conditioner - Kimrica The Indian Apothecary', 'Per-night', 'ml', ''], ['Dental Kit - Brown Paper Pouch', 'Per-night', 'pcs', ''], ['Handwash - Kimrica The Indian Apothecary', 'Per-night', 'ml', ''], ['Hygiene Strip', 'Per-night', 'pcs', ''], ['Shampoo - Kimrica The Indian Apothecary', 'Per-night', 'ml', ''], ['Shaving Kit - Brown Paper Pouch', 'Per-night', 'pcs', ''], ['Shower Gel - Kimrica The Indian Apothecary', 'Per-night', 'ml', ''], ['Toilet Roll', 'Per-night', 'pcs', '']];
const CATS = [['Bathroom', 12, 'Essential toiletries and bathroom supplies'], ['Cleaning Supplies', 25, 'Housekeeping and cleaning products'], ['Kitchen Supplies', 15, 'Kitchen and dining supplies'], ['Room Essentials', 9, 'In-room amenities and essentials']];
const catHead = ([n, c, d]) => `<div class="ri-cat"><div><b>${n}</b><span class="chip blue nodot">${c} Items</span><p class="mt-note">${d}</p></div><button class="btn-ghost sm" type="button" data-rvm-x="Add item to ${n}"><svg class="i ic-s"><use href="#plus"/></svg>Add Item</button></div>`;
const itm = view('op-riitm', `${head('Items', 'Item Master', 'Define standard consumables for each inventory category', `<button class="btn-ghost" type="button" data-rvm-x="Bulk Upload">Bulk Upload</button><button class="btn-solid" type="button" data-rvm-x="Add Item"><svg class="i ic-s"><use href="#plus"/></svg>Add Item</button>`)}
      <div class="hlp-kpis card mt-k4">${CATS.map(([n, c]) => `<div><small>${n}</small><b class="num">${c}</b><em>items defined</em></div>`).join('')}</div>
      <section class="card panel">
        <div class="mod-h"><div><h3>Inventory Categories</h3><p class="mt-note">61 items defined across 4 categories</p></div><span class="chip nodot">Category View</span></div>
        ${catHead(CATS[0])}
        <div class="tbl-wrap"><table class="compact ri-t"><thead><tr><th>Item Name</th><th>Unit</th><th class="r">Min. Threshold</th><th class="r">Actions</th></tr></thead><tbody>
${BATH.map(([n, t, u, m]) => `          <tr><td class="wrap"><b>${n}</b> <span class="chip ${t === 'Time-based' ? 'watch' : 'blue'} nodot">${t}</span></td><td>${u}</td><td class="r num">${m}</td><td class="r"><button class="btn-ghost sm" type="button" data-rvm-x="Edit ${n}">Edit</button></td></tr>`).join('\n')}
        </tbody></table></div>
        ${CATS.slice(1).map(catHead).join('\n        ')}
      </section>`);

// ---------- 5. Periods ----------
const per = view('op-riper', `${head('Periods', 'Monthly Inventory Consumption', 'One row per month. Set the budget room nights per Room Category upfront, that drives the Projection used on the Budget &amp; Variance tabs. Click a row to record stock counts and explain material variances.', PROP)}
      <section class="card panel">
        <div class="mod-h"><div><h3>Start or refresh a monthly period</h3><p class="mt-note">Create the month, seed budget room nights, and open the stock-count workflow.</p></div><a class="btn-ghost sm" href="#op-ristd">Standard items &rarr;</a></div>
        <div class="ri-range"><label class="fld"><span>Month *</span><input type="month" value="2026-12" aria-label="Month"></label><label class="fld ri-grow"><span>Notes (optional)</span><input type="text" aria-label="Notes"></label><button class="btn-solid" type="button" data-rvm-x="Open period">Open period &rarr;</button></div>
        <h4 class="ri-h4">Budget room nights by Room Category</h4><p class="mt-note">Drives the Projection on the Budget &amp; Variance tabs.</p>
        <div class="ri-grid">${roomInputs('Budget room nights')}</div><p class="ri-tot">Budget total: <b>0</b></p>
        <h4 class="ri-h4">Actual room nights occupied by Room Category</h4><p class="mt-note">Optional now. You can edit these later from the Stock Count tab.</p>
        <div class="ri-grid">${roomInputs('Actual room nights')}</div><p class="ri-tot">Actual total: <b>0</b></p>
        <p class="mt-note">Re-running the same month updates the room-nights values and creates any missing item rows. Define items first in Item Master.</p>
      </section>
      <section class="card panel">
        <div class="mod-h"><div><h3>Period history</h3><p class="mt-note">Open a month to count stock, plan purchases, or complete variance review.</p></div><a class="btn-ghost sm" href="#op-riitm">Define items first &rarr;</a></div>
        <div class="tbl-wrap"><table class="compact ri-t"><thead><tr><th>Month</th><th class="r">Room nights</th><th>Status</th><th>Notes</th><th class="r"></th></tr></thead><tbody>
${['2026-12', '2026-10', '2026-09', '2026-06'].map(m => `          <tr><td><b>${m}</b></td><td class="r num">0</td><td><span class="chip blue nodot">open</span></td><td></td><td class="r"><button class="btn-ghost sm" type="button" data-rvm-x="Open ${m}">Open &rarr;</button></td></tr>`).join('\n')}
        </tbody></table></div>
      </section>`);

// ---------- 6. Standards ----------
const rh = ROOMS.map(([r, n]) => `<th class="r">${r}<small>${n} room${n > 1 ? 's' : ''}</small></th>`).join('');
const std = view('op-ristd', `${head('Standards', 'Standard Consumption', 'For each Room Category, set how much of each item is consumed per occupied night. Items consumed on a recurring schedule (not per night) live in the time-based table at the bottom.', PROP)}
      <section class="card panel">
        <div class="mod-h"><div><h3>Per-Room-Category consumption</h3><p class="mt-note">0 items across 6 Room Categories. Click "+" in a cell to add an item to that category, or use "+ Add item" to pull an item from Item Master.</p></div><button class="btn-ghost sm" type="button" data-rvm-x="Add item"><svg class="i ic-s"><use href="#plus"/></svg>Add item</button></div>
        <div class="tbl-wrap"><table class="compact ri-t"><thead><tr><th>Item</th><th>Unit</th><th class="r">Global / RN</th>${rh}</tr></thead><tbody>${empty(9, 'No items added yet. Click + Add item above to pull items from Item Master.')}</tbody></table></div>
      </section>
      <section class="card panel">
        <div class="mod-h"><div><h3>Per check-in consumption</h3><p class="mt-note">Items issued once at check-in regardless of length of stay (dental kit, shaving kit, hygiene strip…). Only items flagged "Per check-in" in Item Master appear here.</p></div><button class="btn-ghost sm" type="button" data-rvm-x="Add item"><svg class="i ic-s"><use href="#plus"/></svg>Add item</button></div>
        <h4 class="ri-h4">Average Length of Stay (nights / check-in)</h4>
        <div class="ri-grid">${ROOMS.map(([r]) => `<label class="fld"><span>${r}</span><input type="number" min="1" step="0.1" placeholder="1.0" aria-label="ALOS ${r}"></label>`).join('')}</div>
        <p class="mt-note">Budgeted check-ins = budgeted room-nights ÷ ALOS. Leave blank to default to 1 night per check-in.</p>
        <div class="tbl-wrap"><table class="compact ri-t"><thead><tr><th>Item</th><th>Unit</th>${ROOMS.map(([r]) => `<th class="r">${r}<small>ALOS 1.0</small></th>`).join('')}</tr></thead><tbody>${empty(8, 'No per-check-in items yet. Click + Add item above to pick items marked "Per check-in" in Item Master.')}</tbody></table></div>
      </section>
      <section class="card panel">
        <div class="mod-h"><div><h3>Time-based consumption</h3><p class="mt-note">Items consumed on a fixed schedule, not per night.</p></div><button class="btn-ghost sm" type="button" data-rvm-x="Add item"><svg class="i ic-s"><use href="#plus"/></svg>Add item</button></div>
        <div class="tbl-wrap"><table class="compact ri-t"><thead><tr><th>Item</th><th>Unit</th><th class="r">Quantity</th><th>Frequency</th></tr></thead><tbody>${empty(4, 'No time-based items yet. Click + Add item above to pick items marked Time-based in Item Master.')}</tbody></table></div>
      </section>`);

// ---------- 7. Variance ----------
const vcat = ([n, , d]) => `      <section class="card panel">
        <div class="mod-h"><div><h3>${n}</h3><p class="mt-note">0 lines · ${d}</p></div></div>
        <div class="tbl-wrap"><table class="compact ri-t"><thead><tr><th>Month</th><th>Item</th><th class="r">Par</th><th class="r">Standard</th><th class="r">Projection</th><th class="r">Actual</th><th class="r">Δ vs Std</th><th class="r">Δ vs Budget</th><th>Explanation</th></tr></thead><tbody>${empty(9, 'No entries yet for this category.')}</tbody></table></div>
      </section>`;
const vari = view('op-rivar', `${head('Variance', 'Variance Analysis', 'Standard = par × actual room nights · Projection = par × budget room nights. Two variance columns compare actual consumption against each benchmark independently.', PROP + `<label class="fld"><span>Period</span><select aria-label="Period"><option selected>All periods</option><option>2026-12</option><option>2026-10</option><option>2026-09</option><option>2026-06</option></select></label>`)}
      <div class="hlp-kpis opx-k card" style="--opx-n:5"><div><small>Lines</small><b class="num">0</b></div><div><small>Standard</small><b class="num">0</b></div><div><small>Projection</small><b class="num">0</b></div><div><small>Actual</small><b class="num">0</b></div><div><small>Δ vs Std</small><b class="num">0</b></div></div>
      <section class="card panel">
        <div class="mod-h"><div><h3>From Ezee · Occupancy basis</h3><p class="mt-note">Room nights &amp; check-ins extracted from synced reservations. Bookings that span two months are pro-rated; cancellations and no-shows excluded.</p></div><div class="ri-mini"><span><small>Room nights</small><b class="num">1,042</b></span><span><small>Check-ins</small><b class="num">695</b></span></div></div>
        <div class="tbl-wrap"><table class="compact ri-t"><thead><tr><th>Month</th><th class="r">Room nights (Ezee)</th><th class="r">Check-ins (Ezee)</th><th class="r">Room nights (period record)</th></tr></thead><tbody>
${[['2026-12', 172, 98], ['2026-10', 254, 165], ['2026-09', 169, 126], ['2026-06', 447, 306]].map(([m, a, b]) => `          <tr><td><b>${m}</b></td><td class="r num">${a}</td><td class="r num">${b}</td><td class="r num">0</td></tr>`).join('\n')}
        </tbody></table></div>
      </section>
${CATS.map(vcat).join('\n')}`);

// ---------- insert views after Standard consumption ----------
const sv = h.indexOf('id="view-op-ldstd"'); must(sv > 0, 'ldstd');
const se = h.indexOf('</main>\n', sv) + '</main>\n'.length;
h = h.slice(0, se) + '\n' + hub + trk + bud + itm + per + std + vari.replace(/\n\n$/, '\n') + h.slice(se);

// ---------- sidebar: placeholder link becomes the Room inventory group ----------
const IDS = [['op-ri', 'Room inventory hub'], ['op-ritrk', 'Room inventory tracker'], ['op-ribud', 'Inventory Budgets'], ['op-riitm', 'Items'], ['op-riper', 'Periods'], ['op-ristd', 'Standards'], ['op-rivar', 'Variance']];
rep1('        <a href="#" data-say="The Room inventory pages have not been designed yet.">Room inventory</a>\n',
`        <a href="#op-ri" data-opri="1" class="has-dd">Room inventory<svg class="i dd"><use href="#chevd"/></svg></a>
        <div class="sub2" id="opri-sub" hidden>
${IDS.map(([id, t]) => `          <a href="#${id}" data-fv="${id}">${t}</a>`).join('\n')}
        </div>
`, 'placeholder link');
// routing, open-group rule, titles
rep1("const OPVIEWS = {", "const OPVIEWS = {" + IDS.map(([id]) => `'${id}':'view-${id}', `).join(''), 'views map');
rep1("['opld-sub','[data-opld]',", `['opri-sub','[data-opri]',h => [${IDS.map(([id]) => `"${id}"`).join(',')}].includes(h)], ['opld-sub','[data-opld]',`, 'sections');
rep1(`'op-ldtrk':"MMS Laundry Daily tracker", `, `'op-ldtrk':"MMS Laundry Daily tracker", ` + IDS.map(([id, t]) => `'${id}':"MMS Room inventory ${t}", `).join(''), 'titles');

// ---------- CSS ----------
rep1('.ld-card>div{min-width:0;flex:1}', `.ld-card>div{min-width:0;flex:1}
.riv .ri-t th{white-space:normal;vertical-align:bottom}
.riv .ri-t th small{display:block;font-weight:var(--fw-regular);color:var(--muted)}
.riv .ri-empty{text-align:center;color:var(--muted);padding:18px 10px}
.riv .ri-none{margin:0;padding:14px;border-radius:var(--r-10);background:var(--surface-2);font-size:var(--fs-13);color:var(--muted)}
.riv .ri-none a{color:var(--icon-blue);font-weight:var(--fw-semibold)}
.riv .ri-acts{display:flex;gap:8px;margin-top:12px}
.riv .ri-range{display:flex;flex-wrap:wrap;align-items:flex-end;gap:12px;margin-bottom:12px}
.riv .ri-grow{flex:1;min-width:220px}
.riv .ri-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin:10px 0 6px}
.riv .ri-h4{margin:16px 0 2px;font-size:var(--fs-14);font-weight:var(--fw-semibold)}
.riv .ri-tot{margin:4px 0 0;font-size:var(--fs-13);color:var(--muted)}
.riv .ri-ck{display:flex;align-items:center;gap:6px;font-size:var(--fs-13);color:var(--muted)}
.riv .ri-cat{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px 0;border-top:1px solid var(--line)}
.riv .ri-cat b{font-size:var(--fs-14);font-weight:var(--fw-semibold);margin-right:8px}
.riv .ri-cat p{margin:2px 0 0}
.riv .ri-mini{display:flex;gap:18px}
.riv .ri-mini span{display:flex;flex-direction:column;align-items:flex-end}
.riv .ri-mini small{font-size:var(--fs-11-5);color:var(--muted)}
.riv .ri-mini b{font-size:var(--fs-16);font-weight:var(--fw-semibold)}`, 'css');
fs.writeFileSync(F, h);
console.log('fix155 done on ' + F);
