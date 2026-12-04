// fix92: Maintenance additions (4 Dec 2026), read from live ms.moustachehotels.com (look-only).
// Requests group: new "Maintenance request" page (live /maintenance/new).
// Utilities (HLP) group: Standards, Consumption / RN, Variance pages (live /maintenance/hlp/standards, /consumption, /variance),
// placed between Daily readings and Budget as on live. The existing "Maintenance request" buttons now open the new page.
// Usage: node tools/fix92.js mms-home.html   (refuses to run twice)
const fs = require('fs');
const file = process.argv[2] || 'mms-home.html';
let h = fs.readFileSync(file, 'utf8');
if (h.includes('id="view-mt-new"')) { console.error('fix92 already applied'); process.exit(1); }

const once = (from, to, label) => {
  const n = h.split(from).length - 1;
  if (n !== 1) throw new Error(`${label}: expected 1 match, found ${n}`);
  h = h.replace(from, () => to);
};
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/* ---------- live data: Consumption / RN, December 2026, days 1-4 (cells as on live; _ = blank) ---------- */
const CRN = `Delhi Cowork|_,_,_,_,-|_,_,_,_,-|_,_,_,_,-
Goa Luxuria|54,54,49,33,190|_,1240,680,_,1920|_,23.0,13.9,_,10.1
Gokarna Luxuria|4,11,10,11,36|453,422,644,744,2263|113.3,38.4,64.4,67.6,62.9
Head Office|_,_,_,_,-|_,_,_,_,-|_,_,_,_,-
Jaipur Hostel|75,45,42,41,203|_,_,_,_,-|_,_,_,_,0.0
Jawai Luxuria|2,3,5,_,10|7,4,6,6,22|3.4,1.2,1.2,_,2.2
Kings Abode Ranakpur|8,6,3,1,18|150,166,186,179,681|18.8,27.7,62.0,179.0,37.8
Koksar Luxuria|7,9,14,10,40|9,3,5,_,18|1.3,0.4,0.4,_,0.4
Mcleodganj Select|16,18,12,11,57|268,361,327,_,956|16.8,20.1,27.3,_,16.8
Moustache Hostel Tapovan, Rishikesh|_,_,_,_,-|_,_,_,_,-|_,_,_,_,-
Moustache Luxuria Jim Corbett|_,_,_,1,1|_,_,_,_,-|_,_,_,_,0.0
Mussoorie Select|21,19,14,22,76|330,_,_,_,330|15.7,_,_,_,4.3
Nainital Select|19,16,19,22,76|360,400,320,440,1520|18.9,25.0,16.8,20.0,20.0
Ranthambore|4,6,7,5,22|80,116,122,134,452|20.0,19.3,17.4,26.8,20.5
Rishikesh Luxuria|_,_,_,_,-|_,_,_,_,-|_,_,_,_,-
Rishikesh Riverside|11,11,14,14,50|_,_,_,_,-|_,_,_,_,0.0
Rishikesh Select|13,8,7,11,39|_,57,21,69,147|_,7.1,3.0,6.3,3.8
Rishikesh Select Mohanchatti|7,3,2,9,21|420,570,570,570,2130|60.0,190.0,285.0,63.3,101.4
Sales B2C|_,_,_,_,-|_,_,_,_,-|_,_,_,_,-
Sisodia Bagh|18,18,7,18,61|_,_,_,_,-|_,_,_,_,0.0
Udaipur Luxuria|7,7,8,8,30|_,_,561,_,561|_,_,70.1,_,18.7
Udaipur Select Haridasji|7,7,20,19,53|297,298,271,386,1252|42.4,42.6,13.6,20.3,23.6
Udaipur Verandah|13,19,19,17,68|918,416,495,461,2290|70.6,21.9,26.1,27.1,33.7`.split('\n').map(l => l.split('|'));
const PROPS = CRN.map(r => r[0]);
const inr = s => /^\d{4,}$/.test(s) ? Number(s).toLocaleString('en-IN') : s;
const cell = s => s === '_' ? '' : s === '-' ? '-' : inr(s);
const MONTHS = ['December 2026','November 2026','October 2026','September 2026','August 2026','July 2026','June 2026','May 2026','April 2026','March 2026','February 2026','January 2026','December 2025'];
const monthOpts = MONTHS.map(m => `<option>${m}</option>`).join('');
const propOpts = sel => PROPS.map(p => `<option${p === sel ? ' selected' : ''}>${esc(p)}</option>`).join('');

/* ---------- 1. sidebar ---------- */
once(`<a href="#mt-myreq" data-fv="mt-myreq">My Requests</a>
        </div>`, `<a href="#mt-myreq" data-fv="mt-myreq">My Requests</a>
          <a href="#mt-new" data-fv="mt-new">Maintenance request</a>
        </div>`, 'sidebar requests');
once(`<a href="#mt-hlp-read" data-fv="mt-hlp-read">Daily readings</a>
          <a href="#mt-hlp-budget" data-fv="mt-hlp-budget">Budget</a>`, `<a href="#mt-hlp-read" data-fv="mt-hlp-read">Daily readings</a>
          <a href="#mt-hlp-std" data-fv="mt-hlp-std">Standards</a>
          <a href="#mt-hlp-crn" data-fv="mt-hlp-crn">Consumption / RN</a>
          <a href="#mt-hlp-var" data-fv="mt-hlp-var">Variance</a>
          <a href="#mt-hlp-budget" data-fv="mt-hlp-budget">Budget</a>`, 'sidebar hlp');

/* ---------- 2. views ---------- */
const SUGG = ['Leak','Light not working','AC issue','Water pressure','Plumbing','Furniture','Breakage','Seepage','Not Working'];
const vNew = `    <main class="content view mtv" id="view-mt-new" hidden>
      <section class="f-head">
        <div><div class="crumb">Maintenance <span>/</span> Requests <span>/</span> Maintenance request</div><h1>Maintenance request</h1></div>
        <div class="hlp-ctl"><a class="btn-ghost" href="#mt-myreq">My Requests</a></div>
      </section>
      <form class="mtn" id="mtn-f" novalidate>
        <section class="card panel">
          <label class="fld"><span>Property</span><select id="mtn-prop">${propOpts('Delhi Cowork')}</select></label>
        </section>
        <section class="card panel">
          <label class="fld"><span>Where is the issue?</span><select id="mtn-area"><option>Select an area...</option></select></label>
        </section>
        <section class="card panel">
          <div class="pp-form one">
            <label class="fld"><span>What needs to be fixed?</span><textarea id="mtn-txt" rows="4" maxlength="500" placeholder="Example: Tap is leaking under the wash basin"></textarea><small class="mtn-cnt"><span id="mtn-n">0</span>/500</small></label>
          </div>
          <p class="mtn-lab">Quick suggestions</p>
          <div class="mtn-sug" id="mtn-sug">${SUGG.map(s => `<button class="chip blue nodot" type="button">${s}</button>`).join('')}</div>
        </section>
        <section class="card panel">
          <div class="mod-h"><h3>Add media</h3><span class="mt-note">photo, video or audio - helps us understand better</span></div>
          <div class="mtn-drop">
            <p>Take a photo, or choose photos / videos / audio from your device.</p>
            <div class="mtn-btns"><button class="btn-ghost" type="button" data-rvm-x="Take photo">Take photo</button><button class="btn-ghost" type="button" data-rvm-x="Choose files">Choose files</button></div>
          </div>
        </section>
        <div class="mtn-sub"><span class="mt-note">Photo helps the team fix it faster</span><button class="btn-solid" type="button" data-rvm-x="Submit request">Submit request</button></div>
      </form>
    </main>
`;

const FY = ['April 2026','May 2026','June 2026','July 2026','August 2026','September 2026','October 2026','November 2026','December 2026','January 2027','February 2027','March 2027'];
const vStd = `    <main class="content view mtv" id="view-mt-hlp-std" hidden>
      <section class="f-head">
        <div><div class="crumb">Maintenance <span>/</span> Utilities (HLP) <span>/</span> Standards</div><h1>Standard usage per day - FY 2026-27</h1></div>
        <div class="hlp-ctl"><label class="fld"><span>Property</span><select>${propOpts('Delhi Cowork')}</select></label><label class="fld"><span>Financial year</span><select><option>FY 2027-28</option><option selected>FY 2026-27</option><option>FY 2025-26</option><option>FY 2024-25</option><option>FY 2023-24</option></select></label></div>
      </section>
      <section class="card panel">
        <div class="tbl-wrap"><table class="compact mts-tbl" id="mts-tbl"><thead><tr><th>Month</th><th class="r">Fixed daily (kWh)</th><th class="r">Per room-night (kWh)</th><th>Notes</th><th>Last updated</th></tr></thead><tbody>
${FY.map(m => `          <tr><td><span class="nm">${m}</span><span class="chip na nodot sm">Not set</span></td><td class="r"><input class="opx-in opx-num" type="number" value="0" aria-label="${m} fixed daily kWh"></td><td class="r"><input class="opx-in opx-num" type="number" value="0" aria-label="${m} per room-night kWh"></td><td><input class="opx-in" type="text" placeholder="optional context" aria-label="${m} notes"></td><td>-</td></tr>`).join('\n')}
        </tbody></table></div>
        <div class="mts-foot"><span class="mt-note" id="mts-st">No unsaved changes.</span><button class="btn-solid" type="button" id="mts-save" data-rvm-x="Save all">Save all (0)</button></div>
      </section>
    </main>
`;

const vCrn = `    <main class="content view mtv" id="view-mt-hlp-crn" hidden>
      <section class="f-head">
        <div><div class="crumb">Maintenance <span>/</span> Utilities (HLP) <span>/</span> Consumption / RN</div><h1>Daily kWh per property per room night</h1></div>
        <div class="hlp-ctl"><label class="fld"><span>Month</span><select>${monthOpts}</select></label></div>
      </section>
      <section class="card panel">
        <div class="tbl-wrap"><table class="compact mtc-tbl"><thead><tr><th>Property</th><th>Metric</th><th class="r">1</th><th class="r">2</th><th class="r">3</th><th class="r">4</th><th class="r mtc-s">Σ Month</th></tr></thead><tbody>
${CRN.map(r => ['Room nights','Actual kWh','Per-RN kWh'].map((lab, i) => {
  const v = r[i + 1].split(',');
  return `          <tr${i === 0 ? ' class="mtc-g"' : ''}>${i === 0 ? `<td rowspan="3"><span class="nm">${esc(r[0])}</span></td>` : ''}<td class="mtc-m">${lab}</td>${v.slice(0, 4).map(x => `<td class="r num${i ? ' mtc-' + i : ''}">${cell(x)}</td>`).join('')}<td class="r num mtc-s${i ? ' mtc-' + i : ''}">${cell(v[4])}</td></tr>`;
}).join('\n')).join('\n')}
        </tbody></table></div>
        <p class="mt-note">Per-RN kWh is shown only for days that have both a room-night count and a kWh reading. Σ Month Per-RN is Σ Actual ÷ Σ Room nights (weighted, not an average of daily averages).</p>
      </section>
    </main>
`;

const vVar = `    <main class="content view mtv" id="view-mt-hlp-var" hidden>
      <section class="f-head">
        <div><div class="crumb">Maintenance <span>/</span> Utilities (HLP) <span>/</span> Variance</div><h1>Variance analysis</h1></div>
        <div class="hlp-ctl"><label class="fld"><span>Property</span><select>${propOpts('Delhi Cowork')}</select></label><label class="fld"><span>Month</span><select>${monthOpts}</select></label><label class="fld"><span>Utility</span><select><option>Electricity (kWh)</option><option>Diesel (L)</option><option>Water (tankers)</option></select></label><a class="btn-ghost" href="#mt-hlp-std">Edit standards</a></div>
      </section>
      <section class="card panel">
        <p class="mtv-warn"><b>Standard for Electricity:</b> Not set yet, <a href="#mt-hlp-std">set it here</a>. Variance assumes 0.</p>
        <div class="hlp-kpis">
          <div><small>Days with reading</small><b class="num">0</b></div>
          <div><small>Σ Room nights</small><b class="num">0</b></div>
          <div><small>Σ Standard</small><b class="num">0.0 kWh</b></div>
          <div><small>Σ Actual</small><b class="num">0.0 kWh</b></div>
          <div><small>Σ Over standard</small><b class="num ok">0.0 kWh</b></div>
        </div>
      </section>
      <section class="card panel">
        <div class="tbl-wrap"><table class="compact"><thead><tr><th>Date</th><th class="r">Room nights</th><th class="r">Standard (kWh)</th><th>Actual (kWh)</th><th class="r">Variance</th><th class="r">Variance %</th></tr></thead><tbody>
${[1, 2, 3, 4].map(d => `          <tr><td>${d} Dec</td><td class="r num">0</td><td class="r num">0.0</td><td class="mt-note">No reading</td><td class="r">-</td><td class="r">-</td></tr>`).join('\n')}
        </tbody></table></div>
        <p class="mt-note">Standard = fixed + (room nights × per-RN). A blank Standard means no norm has been set for this property and month. Edit it in <a href="#mt-hlp-std">Standards</a>.</p>
      </section>
    </main>
`;

once(`    <main class="content view mtv" id="view-mt-hlp" hidden>`, vNew + vStd + vCrn + vVar + `    <main class="content view mtv" id="view-mt-hlp" hidden>`, 'views anchor');

/* ---------- 3. routing ---------- */
once(`'mt-reports':'view-mt-reports'};`, `'mt-reports':'view-mt-reports', 'mt-new':'view-mt-new', 'mt-hlp-std':'view-mt-hlp-std', 'mt-hlp-crn':'view-mt-hlp-crn', 'mt-hlp-var':'view-mt-hlp-var'};`, 'TVIEWS');
once(`['mtreq-sub','[data-mtreq]',h => ['mt-requests','mt-approvals','mt-myreq']`, `['mtreq-sub','[data-mtreq]',h => ['mt-requests','mt-approvals','mt-myreq','mt-new']`, 'SUBS mtreq');
once(`'mt-myreq':'MMS Maintenance My Requests'`, `'mt-myreq':'MMS Maintenance My Requests', 'mt-new':'MMS Maintenance Request', 'mt-hlp-std':'MMS HLP Standards', 'mt-hlp-crn':'MMS HLP Consumption per RN', 'mt-hlp-var':'MMS HLP Variance'`, 'titles');

/* ---------- 4. CSS ---------- */
once('</style>', `/* fix92: Maintenance request + HLP Standards, Consumption / RN, Variance */
.mtn{display:flex;flex-direction:column;gap:16px;max-width:760px}
.mtn .card.panel{margin:0}
.mtn .fld select{width:100%}
.pp-form.one{grid-template-columns:minmax(0,1fr)}
.mtn textarea{min-height:110px}
.mtn-cnt{align-self:flex-end}
.mtn-lab{margin:12px 0 8px;font-size:var(--fs-10);font-weight:var(--fw-semibold);letter-spacing:.06em;text-transform:uppercase;color:var(--muted)}
.mtn-sug{display:flex;flex-wrap:wrap;gap:8px}
.mtn-sug .chip{cursor:pointer;border:0}
.mtn-drop{display:flex;flex-direction:column;align-items:center;gap:10px;padding:20px;border:1px dashed var(--border-strong);border-radius:var(--r-12);background:var(--surface-2);text-align:center}
.mtn-drop p{margin:0;font-size:var(--fs-13);color:var(--ink)}
.mtn-btns{display:flex;gap:8px}
.mtn-sub{display:flex;align-items:center;justify-content:space-between;gap:12px}
.mts-tbl td .chip{margin-left:8px}
.mts-tbl .opx-in.opx-num{width:110px}
.mts-tbl td:nth-child(4) .opx-in{min-width:200px}
.mts-foot{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:12px}
.mtc-tbl .mtc-s{background:var(--surface-2);font-weight:var(--fw-semibold)}
.mtc-tbl .mtc-1{color:var(--icon-blue)}
.mtc-tbl .mtc-2{color:var(--good-fg)}
.mtc-tbl tr.mtc-g td{border-top:1px solid var(--border)}
.mtv-warn{margin:0 0 12px;font-size:var(--fs-13);color:var(--act-fg)}
.mtv-warn a{color:inherit;text-decoration:underline}
#view-mt-hlp-crn .mtc-tbl td.mtc-m{padding-left:var(--table-pad-x) !important}
#view-mt-hlp-var .mt-note a{color:var(--icon-blue)}
</style>`, 'style end');

/* ---------- 5. JS ---------- */
once(`document.querySelectorAll('.mtv .mt-newreq').forEach(b => b.addEventListener('click', () => say('The maintenance request form has not been designed yet.')));`,
  `document.querySelectorAll('.mtv .mt-newreq').forEach(b => b.addEventListener('click', () => { location.hash = '#mt-new'; }));`, 'newreq buttons');
once('/* ---------- Founder area tabs ---------- */', `/* ---------- Maintenance request + HLP standards (fix92) ---------- */
(() => {
  const t = document.getElementById('mtn-txt'), n = document.getElementById('mtn-n');
  if (t) { t.addEventListener('input', () => { n.textContent = t.value.length; });
    document.getElementById('mtn-sug').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return;
      t.value = (t.value ? t.value + ' ' : '') + b.textContent; t.value = t.value.slice(0, 500); n.textContent = t.value.length; t.focus(); }); }
  const tb = document.getElementById('mts-tbl');
  if (tb) { const dirty = new Set(), st = document.getElementById('mts-st'), sv = document.getElementById('mts-save');
    tb.addEventListener('input', e => { const tr = e.target.closest('tr'); if (tr) dirty.add(tr);
      st.textContent = dirty.size ? dirty.size + ' unsaved change' + (dirty.size > 1 ? 's' : '') + '.' : 'No unsaved changes.'; sv.textContent = 'Save all (' + dirty.size + ')'; });
    sv.addEventListener('click', () => { dirty.clear(); setTimeout(() => { st.textContent = 'No unsaved changes.'; sv.textContent = 'Save all (0)'; }); }); }
})();
/* ---------- Founder area tabs ---------- */`, 'js anchor');

fs.writeFileSync(file, h);
console.log('fix92 ok');
