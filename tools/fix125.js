// fix125: Property Handover section, copied from live MS (look-only capture 7 Dec 2026).
// Sidebar as on live: Overview, Handovers (live shows the same list on both). Each handover opens its own page with
// the four live tabs: Handover Gates, Requirements & Assets, Inspections & Snag Register, Completion & Document.
// Start handover opens the live form as a dialog (shared .hlp-photo.dre component). Anything that saves on live
// (create handover, tick or N/A an item, add item, add area, new inspection, mark complete) only explains itself.
const fs = require('fs');
const F = 'mms-home.html';
let h = fs.readFileSync(F, 'utf8');
if (h.includes('id="view-ph-ov"')) { console.log('fix125 already applied'); process.exit(1); }
const must = (c, m) => { if (!c) { console.error('fix125: ' + m); process.exit(2); } };
const rep1 = (a, b, l) => { must(h.split(a).length === 2, 'expected once: ' + l); h = h.replace(a, b); };
const esc = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const S = ' <span>/</span> ';
const head = (crumb, title, note, ctl) => `      <section class="f-head">\n        <div><div class="crumb">Property Handover${crumb ? S + crumb : ''}</div><h1>${title}</h1>${note ? `<p class="mt-note">${note}</p>` : ''}</div>${ctl ? `\n        <div class="hlp-ctl">${ctl}</div>` : ''}\n      </section>\n`;
const view = (id, inner) => `    <main class="content view mtv fnv bpv bcv phv" id="view-${id}" hidden>\n${inner}    </main>\n`;
const say = (t, why, cls) => `<button class="${cls || 'btn-ghost sm'}" type="button" data-say="${esc(why)}">${t}</button>`;
const SAVES = 'This saves on live, so it is not done in the mockup.';
const NOTE = 'BD signs the property and starts the handover. Operations and Transformation then work the pre-opening gates, asset requirements and inspections in parallel, until Operations accepts the property and it goes live. Lease and Management Contract properties only.';

// ---------- handovers as on live ----------
const HO = [
  { id: 'ph-ka', name: 'Kings Abode', keys: '', model: 'Fixed Lease', signed: '5 Aug', signedF: '2026-08-05', target: '2026-08-31', late: '98d late' },
  { id: 'ph-in', name: 'Indore UC', keys: '20 keys', model: 'Fixed Lease', signed: '30 Oct', signedF: '2026-10-30', target: '', late: '' },
];
const START = `<button class="btn-solid" type="button" data-ph-start><svg class="i ic-s"><use href="#plus"/></svg>Start handover</button>`;
const list = () => `      <section class="card panel">
        <div class="mod-h"><div><h3>In handover <span class="muted">(2)</span></h3><p class="mt-note">Operations · pre-opening</p></div></div>
        <div class="tbl-wrap"><table class="compact fn-t ph-tbl"><thead><tr><th>Property</th><th>Model</th><th class="r">Signed</th><th>Target</th><th class="r">Gates</th><th class="r">Open points</th><th>Ready</th><th>Status</th></tr></thead>
          <tbody>${HO.map(o => `<tr><td><a class="link" href="#${o.id}">${o.name}</a>${o.keys ? `<small class="ph-sub">${o.keys}</small>` : ''}</td><td>${o.model}</td><td class="r num">${o.signed}</td><td class="num">${o.target || '-'}${o.late ? `<small class="ph-sub bad">${o.late}</small>` : ''}</td><td class="r num">0/6</td><td class="r num">-</td><td><span class="ph-rd"><span class="hbar"><span style="width:0%"></span></span><b class="num">0%</b></span></td><td><span class="chip watch nodot">In handover</span></td></tr>`).join('\n          ')}</tbody></table></div>
      </section>\n`;

const vOv = view('ph-ov', head('', 'Property Handover', NOTE, START) + list());
const vList = view('ph-list', head('Handovers', 'Handovers', NOTE, START) + list());

// ---------- detail page ----------
const GATES = [
  ['Documentation &amp; Legal', 'Agreement, KYC, registrations · owner: BD + Finance', 'BD + Finance', [['Signed lease / management agreement uploaded', 1, 'BD + Finance'], ['Owner KYC &amp; PAN verified', 1, 'BD + Finance'], ['GST registration for location added', 0, 'Finance'], ['Property added in PMS + bank account mapped (Zoho)', 0, 'Finance']]],
  ['Civil / Fit-out', 'Brand-standard fit-out &amp; signage · owner: Projects / Engineering', '', [['Painting per brand palette', 0, 'Projects / Engineering'], ['Room fit-out &amp; furniture', 0, 'Projects / Engineering'], ['Waterproofing &amp; plumbing pressure test', 0, 'Projects / Engineering'], ['Electrical load sanction', 1, 'Projects / Engineering'], ['Exterior signage installed', 1, 'Projects / Engineering']]],
  ['Systems &amp; Utilities', 'HLP baseline, IT, connectivity, PMS · owner: IT + Engineering', '', [['Electricity meter live + first HLP reading captured', 1, 'IT + Engineering'], ['Water connection &amp; storage', 1, 'IT + Engineering'], ['Broadband / WiFi live', 1, 'IT'], ['CCTV + NVR configured', 0, 'IT'], ['eZee PMS + rate plans configured', 1, 'IT'], ['Smart door locks paired', 0, 'IT'], ['DG set / diesel logging setup', 0, 'IT + Engineering']]],
  ['Licenses &amp; Compliance', 'Statutory approvals · owner: Legal / Ops', 'Legal / Ops', [['Trade license', 1, 'Legal / Ops'], ['Tourism / hotel registration', 1, 'Legal / Ops'], ['FSSAI (F&amp;B)', 0, 'Legal / Ops'], ['Property insurance', 1, 'Legal / Ops'], ['Fire NOC', 1, 'Legal / Ops'], ['Bar / liquor license', 0, 'Legal / Ops']]],
  ['Assets &amp; Inventory', 'Room / area-wise requirements verified, then they flow to the Asset Register on completion · owner: Operations + Engineering', '', [['All areas captured with their requirement list', 0, 'Operations + Engineering'], ['Mandatory items verified with quantity, condition &amp; photo', 1, 'Operations + Engineering']]],
  ['Operations Acceptance', 'GM, staffing, SOPs, opening stock · owner: Operations', 'Operations', [['GM assigned', 1, 'Operations'], ['Core team hired', 0, 'Operations'], ['Staff trained on SOPs', 0, 'Operations'], ['Opening inventory stocked (linen, amenities, F&amp;B)', 0, 'Operations'], ['Ops final acceptance sign-off', 1, 'Operations']]],
];
const reqOpen = GATES.reduce((a, g) => a + g[3].filter(i => i[1]).length, 0);
must(reqOpen === 15, 'required items ' + reqOpen);
const gate = ([t, sub, signer, items], i) => `        <section class="card panel ph-gate">
          <div class="ph-gh"><span class="ph-no">${i + 1}</span><div><h3>${t}</h3><p class="mt-note">${sub}</p></div><span class="chip na nodot">0 / ${items.length}</span></div>
          <ul class="ph-items">${items.map(([n, req, own]) => `<li><label><input type="checkbox" data-say="${SAVES}"><span>${n}</span>${req ? '<span class="chip act nodot">Required</span>' : ''}</label><small>${own}</small>${say('N/A', SAVES)}</li>`).join('')}</ul>
          <div class="bc-row"><span class="mt-note">Gate sign-off pending: ${items.filter(x => x[1]).length} required item(s) open.</span>${signer ? `<em class="mt-note">Only ${signer}, BD lead or a founder can sign this gate.</em>` : ''}</div>
          <div>${say('+ Add item', SAVES, 'link')}</div>
        </section>\n`;
const sw = (tabs) => `      <div class="pp-seg opx-seg fn-seg bc-seg" role="group" aria-label="Handover sections" data-fn-sw>${tabs.map(([k, t], i) => `<button type="button" data-fn-k="${k}"${i ? '' : ' class="on"'} aria-pressed="${!i}">${t}</button>`).join('')}</div>\n`;
const pane = (k, on, inner) => `      <div class="fn-pane ph-pane" data-fn-p="${k}"${on ? '' : ' hidden'}>\n${inner}      </div>\n`;
const CHECK = [[0, 'All handover gates signed off', '0 of 6 signed'], [0, 'Required checklist items complete', '15 required item(s) open'], [1, 'Mandatory asset requirements verified', '0 verified item(s) ready to post'], [1, 'All blocking inspection points closed', 'Snag register clear'], [0, 'Operations acceptance sign-off', 'Pending: sign the Operations Acceptance gate']];
const detail = o => view(o.id, head(`<a href="#ph-ov">Overview</a>`, o.name, '', `<a class="btn-ghost sm" href="#ph-ov">&#8592; All handovers</a>`)
  + `      <section class="card panel ph-hd">
        <div><small class="bc-lbl">BD · Signed · Property handover</small>
          <p class="ph-meta"><span>Signed ${o.signedF}</span><span>${o.model}${o.keys ? ' · ' + o.keys : ''}</span>${o.target ? `<span>Target ${o.target}</span>` : ''}<span class="chip act nodot">In handover${o.late ? ' · ' + o.late : ''}</span></p>
          <p class="mt-note">0 of 6 gates signed · 0 open observation(s) · 0/0 requirements verified</p></div>
        <div class="ph-ready"><b class="num">0%</b><small>Ready</small></div>
      </section>\n`
  + sw([['g', 'Handover Gates'], ['r', 'Requirements &amp; Assets'], ['i', 'Inspections &amp; Snag Register'], ['c', 'Completion &amp; Document']])
  + pane('g', true, GATES.map(gate).join(''))
  + pane('r', false, `        <section class="card panel">
          <p class="mt-note ph-m0">Requirements are captured room / area-wise, the same structure as the PMS Asset Register. Verify each item with quantity, condition, tag/serial and photo. <b>On completion every verified item posts into this property's Asset Register under its own area, no re-entry.</b></p>
          <p class="mt-note ph-m0">0 areas · 0 items · 0 verified · 0 pending</p>
          <div class="bc-row bc-left"><label class="fld bc-nolbl ph-area"><span>New area</span><input type="text" placeholder="New area (Reception, Room 101, Dorm...)" aria-label="New area"></label><label class="fld bc-nolbl ph-kind"><span>Area type</span><select aria-label="Area type"><option>Common area</option></select></label>${say('+ Add area', SAVES, 'btn-solid')}</div>
        </section>
        <section class="card panel"><p class="empty-s">No areas yet. Add the first one above.</p></section>\n`)
  + pane('i', false, `        <section class="card panel">
          <div class="mod-h"><div><small class="bc-lbl">Snag / action register</small><p class="mt-note">Every point raised in any inspection lands here. <b>Each blocking point must reach Done before the handover can be completed.</b></p><p class="mt-note"><span class="bad">0 blocking open</span> · 0 closed</p></div><div class="hlp-ctl">${say('+ New inspection report', SAVES, 'btn-solid')}</div></div>
          <p class="mt-note ph-m0">No observations yet.</p>
        </section>\n`)
  + pane('c', false, `        <section class="card panel">
          <small class="bc-lbl">Completion checklist: all must pass</small>
          <ul class="ph-chk">${CHECK.map(([ok, t, s]) => `<li class="${ok ? 'ok' : 'no'}"><span aria-hidden="true">${ok ? '&#10003;' : '&#10005;'}</span><div><b>${t}</b><small>${s}</small></div></li>`).join('')}</ul>
          <div class="bc-row bc-left"><button class="btn-solid" type="button" disabled>&#128274; Mark handover complete</button><span class="mt-note">Founder approval required for completion.</span></div>
          <p class="mt-note ph-m0">On completion: verified assets post to the property Asset Register, the property flips to Operations (live), and the sign-off trail is stamped.</p>
        </section>
        <section class="card panel"><small class="bc-lbl">Sign-off trail</small><p class="mt-note ph-m0">Nothing signed yet.</p></section>
        <section class="card panel"><small class="bc-lbl">Handover document</small><p class="mt-note ph-m0">Bundles all gate checklists with sign-off names &amp; timestamps, the final asset register, every inspection report with its observation timeline, licence &amp; agreement references, and the BD / Ops / Founder sign-off page.</p><div>${say('&#128196; Preview handover document', 'The handover document was not opened on live, so it is not designed here.')}</div></section>\n`));

// ---------- Start handover dialog ----------
const DLG = `    <dialog class="hlp-photo dre ph-dlg" id="ph-start" aria-labelledby="ph-start-t">
      <form method="dialog">
        <div class="hp-h"><b id="ph-start-t">Start a property handover</b><button type="button" data-ph-x aria-label="Close"><svg class="i"><use href="#x"/></svg></button></div>
        <div class="dre-body">
          <p class="dre-intro">Applies to <b>Lease</b> and <b>Management Contract</b> properties only. The six standard gates and their checklists are created automatically, and Operations + Transformation work them from there.</p>
          <label class="fld"><span>Signed lead (optional)</span><select aria-label="Signed lead"><option>Not linked to a lead</option></select></label>
          <p class="dre-intro ph-nho"><b>Not handed over (4):</b> Sarthi lodging homestays (Max Up), Dreams Udaipur (Max Up), La-Hostel (Zostel) Leh (Franchise), Traverse Luxe hostel (Franchise). Handover applies to Lease and Management Contract only.</p>
          <label class="fld"><span>Property name *</span><input type="text" aria-label="Property name"></label>
          <div class="dre-row two"><label class="fld"><span>Model</span><input type="text" placeholder="Lease / Management" aria-label="Model"></label><label class="fld"><span>Keys</span><input type="number" aria-label="Keys"></label></div>
          <div class="dre-row two"><label class="fld"><span>Signed on</span><input type="date" aria-label="Signed on"></label><label class="fld"><span>Target handover</span><input type="date" aria-label="Target handover"></label></div>
        </div>
        <div class="he-foot"><button type="button" class="btn-ghost" data-ph-x>Cancel</button>${say('Create handover', SAVES, 'btn-solid')}</div>
      </form>
    </dialog>\n`;

// ---------- insert ----------
const ALL = vOv + vList + HO.map(detail).join('') + DLG;
must(!/[—–]/.test(ALL), 'dash in UI text');
rep1('    <main class="content view mtv fnv bpv tfv" id="view-tf-proj" hidden>', ALL + '    <main class="content view mtv fnv bpv tfv" id="view-tf-proj" hidden>', 'tf view');

const NAV = `      <a href="#ph-ov" class="parent" data-view="ph" aria-expanded="false"><svg class="i"><use href="#handover"/></svg>Property Handover<svg class="i caret"><use href="#chev"/></svg></a>
      <div class="subnav" id="ph-sub" aria-label="Property Handover sections" hidden>
        <a href="#ph-ov" data-fv="ph-ov">Overview</a>
        <a href="#ph-list" data-fv="ph-list">Handovers</a>
      </div>
`;
rep1('      <a href="#"><svg class="i"><use href="#handover"/></svg>Property Handover</a>\n', NAV, 'handover link');

const IDS = ['ph-ov', 'ph-list', 'ph-ka', 'ph-in'];
rep1('const SECTIONS = [', `const PHVIEWS = {${IDS.map(i => `'${i}':'view-${i}'`).join(', ')}};\nconst SECTIONS = [`, 'sections');
rep1("['au','au-sub',AUVIEWS]]", "['au','au-sub',AUVIEWS], ['ph','ph-sub',PHVIEWS]]", 'sections au');
rep1('AUVIEWS), inSec', 'AUVIEWS, PHVIEWS), inSec', 'route all');
const TT = { 'ph-ov': 'Property Handover', 'ph-list': 'Property Handover Handovers', 'ph-ka': 'Property Handover Kings Abode', 'ph-in': 'Property Handover Indore UC' };
rep1(`'fn-setup':"MMS Finance Setup",`, `'fn-setup':"MMS Finance Setup", ${Object.entries(TT).map(([k, v]) => `'${k}':"MMS ${v}"`).join(', ')},`, 'titles');

const js = `/* ---------- fix125: Property Handover, Start handover dialog ---------- */
(() => {
  const d = document.getElementById('ph-start'); if (!d) return;
  document.addEventListener('click', e => { if (e.target.closest('[data-ph-start]')) { d.showModal(); return; } if (e.target.closest('[data-ph-x]')) d.close(); });
})();
`;
const jsAnchor = '/* ---------- v2-01 + v2-04:';
rep1(jsAnchor, js + '\n' + jsAnchor, 'js anchor');

const css = `.phv .ph-sub{display:block;font-size:var(--fs-12);color:var(--muted)}
.phv .ph-sub.bad{color:var(--act-fg)}
.phv .ph-rd{display:inline-flex;align-items:center;gap:8px}
.phv .ph-rd .hbar{width:80px}
.phv .ph-rd .hbar span{min-width:0}
.phv .ph-hd{flex-direction:row;justify-content:space-between;align-items:flex-start;gap:16px}
.phv .ph-meta{display:flex;flex-wrap:wrap;align-items:center;gap:12px;margin:6px 0;font-size:var(--fs-13);color:var(--text)}
.phv .ph-ready{display:flex;flex-direction:column;align-items:flex-end}
.phv .ph-ready b{font-size:var(--fs-24);font-weight:var(--fw-bold);color:var(--ink)}
.phv .ph-ready small{font-size:var(--fs-11);letter-spacing:.06em;text-transform:uppercase;color:var(--muted)}
.phv .ph-pane{display:flex;flex-direction:column;gap:16px}
.phv .ph-pane[hidden]{display:none}
.phv .ph-gh{display:flex;align-items:flex-start;gap:12px}
.phv .ph-gh>div{flex:1}
.phv .ph-gh h3{margin:0}
.phv .ph-no{display:grid;place-items:center;width:28px;height:28px;flex:none;border:1px solid var(--border);border-radius:var(--r-round);font-size:var(--fs-13);font-weight:var(--fw-semibold);color:var(--ink)}
.phv .ph-items{display:flex;flex-direction:column;margin:0;padding:0;list-style:none;border-top:1px solid var(--border)}
.phv .ph-items li{display:flex;align-items:center;gap:12px;padding:8px 0;border-bottom:1px solid var(--border);font-size:var(--fs-13);color:var(--ink)}
.phv .ph-items label{flex:1;display:flex;align-items:center;gap:10px;cursor:pointer}
.phv .ph-items small{color:var(--muted);font-size:var(--fs-12-5)}
.phv .ph-m0{margin:0}
.phv .ph-area{min-width:320px}
.phv .ph-kind{min-width:170px}
.phv .ph-chk{display:flex;flex-direction:column;gap:10px;margin:0;padding:0;list-style:none}
.phv .ph-chk li{display:flex;gap:10px;align-items:flex-start}
.phv .ph-chk li>span{width:18px;flex:none;font-weight:var(--fw-bold)}
.phv .ph-chk li.ok>span{color:var(--good-fg)}
.phv .ph-chk li.no>span{color:var(--act-fg)}
.phv .ph-chk div{display:flex;flex-direction:column;font-size:var(--fs-13);color:var(--ink)}
.phv .ph-chk small{color:var(--muted);font-size:var(--fs-12-5)}
.phv .btn-solid:disabled{opacity:.45;cursor:not-allowed}
.ph-dlg .ph-nho{padding:10px 12px;border:1px solid var(--border);border-radius:var(--r-10);background:var(--surface-2)}
`;
const cssAnchor = '.auv .au-lnks{';
rep1(cssAnchor, css + cssAnchor, 'css anchor');

fs.writeFileSync(F, h);
console.log('fix125 done: ' + IDS.length + ' pages');
