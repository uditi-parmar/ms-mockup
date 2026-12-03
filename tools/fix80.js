// HR hiring round (live MS read 3 Dec 2026, view only):
//  - Employees: Quick Edit opens an "Edit employee" popup with the live fields.
//  - Add New Employee: live's 4 tabs (New Position, New Onboarding, My Requests, Approvals); missing onboarding fields
//    (Salary structure type, option lists, Bank details / Notes as text boxes); square checkboxes.
//  - Open Positions: top tiles aligned; By Department / By Location / By Ageing views work.
//  - Candidate Pipeline and Offers Register get live's sub-pages as a segmented switch:
//    Candidates · New · BGV · Referrals and Offers · New · Salary Calculator (New candidate and New offer pages added).
//  - Salary calculator starts from ₹24,750 instead of ₹30,000.
// Usage: node tools/fix80.js mms-home.html
const fs = require('fs');
const file = process.argv[2]; let s = fs.readFileSync(file, 'utf8');
if (s.includes('/* fix80')) { console.error('already applied'); process.exit(1); }
const rep = (a, b, n = 1) => { const c = s.split(a).length - 1; if (c !== n) throw new Error(`expected ${n}x, got ${c}: ${a.slice(0, 90)}`); s = s.split(a).join(b); };
const between = (startMark, endMark, from = 0) => { const a = s.indexOf(startMark, from); if (a < 0) throw new Error('mark ' + startMark.slice(0, 60)); const b = s.indexOf(endMark, a); if (b < 0) throw new Error('end ' + endMark.slice(0, 60)); return [a, b + endMark.length]; };
const seg = (label, items, on) => `<nav class="pp-seg hr-subt" aria-label="${label}">${items.map(([h, t]) => `<a href="#${h}"${h === on ? ' class="on" aria-current="page"' : ''}>${t}</a>`).join('')}</nav>`;
const CAND = [['hr-cand', 'Candidates'], ['hr-cnew', 'New'], ['hr-bgv', 'BGV'], ['hr-refs', 'Referrals']];
const OFF = [['hr-offers', 'Offers'], ['hr-onew', 'New'], ['hr-calc', 'Salary Calculator']];

/* ===== 1. Employees: Quick Edit popup ===== */
rep(`<td><button class="btn-ghost sm" type="button" data-nd="Quick edit panel">Quick Edit</button></td>`,
    `<td><button class="btn-ghost sm hrp-qe-b" type="button" aria-haspopup="dialog">Quick Edit</button></td>`);
const opt = a => a.map(o => `<option>${o}</option>`).join('');
const QE = `
      <dialog class="hlp-photo dre hrp-qe" id="hrp-qe" aria-labelledby="hrp-qe-t">
        <form method="dialog" id="hrp-qe-f" novalidate>
          <div class="hp-h"><b id="hrp-qe-t">Edit employee</b><button type="button" class="hrp-qe-x" aria-label="Close"><svg class="i"><use href="#x"/></svg></button></div>
          <div class="dre-body">
            <p class="dre-intro">Designation, Department, Sub-Department and Property must come from the Settings lists. To add a new value, go to Settings first.</p>
            <div class="dre-row two">
              <label class="fld"><span>Employee code</span><input type="text" id="qe-code" readonly><small>Only the HR Head can change an employee code.</small></label>
              <label class="fld"><span>Full name</span><input type="text" id="qe-name"></label>
              <label class="fld"><span>Designation</span><select id="qe-des"></select></label>
              <label class="fld"><span>Department</span><select id="qe-dept">${opt(['Admin','Business Controller','Business Development','Corporate F&amp;B','Engineering','Finance','Human Resources','Internal Audit','IT','Legal &amp; Compilance','Management','Marketing','Operations','Revenue','Sales - B2B','Sales - B2C','Transformation'])}</select></label>
              <label class="fld"><span>Sub-department</span><select id="qe-sub"></select></label>
              <label class="fld"><span>Property</span><select id="qe-prop">${opt(['Gokarna Luxuria','Goa Luxuria','Head Office','Jaipur Hostel','Jawai Luxuria','Kings Abode Ranakpur','Mussoorie Select','Nainital Select','Udaipur Verandah'])}</select></label>
              <label class="fld"><span>Reporting manager</span><select id="qe-mgr"><option>Employee 34</option><option>Employee 12</option><option>Employee 7</option></select></label>
              <label class="fld"><span>Work email</span><input type="email" id="qe-wmail" placeholder="name@example.com"></label>
              <label class="fld"><span>Personal email</span><input type="email" placeholder="name@example.com"></label>
              <label class="fld"><span>Phone</span><input type="tel" placeholder="98xxxxxx10"></label>
              <label class="fld"><span>Account holder name</span><input type="text" placeholder="Leave blank to keep what is saved"></label>
              <label class="fld"><span>Account number</span><input type="text" inputmode="numeric" placeholder="Leave blank to keep what is saved"></label>
              <label class="fld"><span>IFSC code</span><input type="text" placeholder="Leave blank to keep what is saved"></label>
              <label class="fld"><span>Date of birth</span><input type="date"></label>
              <label class="fld"><span>Date of joining</span><input type="date" id="qe-doj"></label>
              <label class="fld"><span>Employee type</span><select>${opt(['Full Time','Part Time','Intern'])}</select></label>
              <label class="fld"><span>Status</span><select id="qe-st">${opt(['Active','On notice','Exited'])}</select></label>
              <label class="fld"><span>Probation</span><select id="qe-prob">${opt(['Probation','Permanent'])}</select><small>New hires start Probation automatically. Moving to Permanent is manual: nothing does it for you once 90 days pass. Leaving it as Probation is how you extend it.</small></label>
              <label class="fld"><span>Leave band</span><select>${opt(['PL 21','PL 14','PL 7'])}</select><small>Annual paid-leave entitlement band (PL 7 / 14 / 21).</small></label>
              <label class="fld"><span>Week-off rule</span><select>${opt(['- auto by unit -','Corporate','Property'])}</select><small>Leave blank to auto-set: Corporate for Head Office/Delhi Cowork, Property otherwise.</small></label>
              <label class="fld"><span>Performance improvement plan</span><select>${opt(['- Not on PIP -','On PIP'])}</select></label>
            </div>
            <label class="fld"><span>Notes</span><textarea rows="2"></textarea></label>
            <div class="fld"><span>Supporting documents</span><div class="tm-up"><label class="btn-ghost sm">Upload file<input type="file" class="tm-file" hidden></label><small>PDF / image / docx · max 25 MB each.</small></div></div>
          </div>
          <div class="he-foot"><button type="button" class="btn-ghost hrp-qe-pw">Punch password</button><span class="he-sp"></span><button type="button" class="btn-ghost hrp-qe-x">Cancel</button><button class="btn-solid" value="save">Save</button></div>
        </form>
      </dialog>`;
{ const [a, b] = between('<main class="content view mtv hr2v" id="view-hr-emp" hidden>', '</main>'); s = s.slice(0, b - 7) + QE + '\n    ' + s.slice(b - 7); }

/* ===== 2. Add New Employee: 4 tabs, missing fields, square checkboxes ===== */
{
  const [h0, h1] = between('<main class="content view mtv" id="view-tm-hire" hidden>', '</main>');
  const hire = s.slice(h0, h1);
  const np0 = hire.indexOf('<section class="card panel" aria-labelledby="tmh-np-h">'), np1 = hire.indexOf('</section>', np0) + 10;
  const my0 = hire.indexOf('<section class="card panel" aria-labelledby="tmh-my-h">'), my1 = hire.indexOf('</section>', hire.indexOf('</div>\n      </section>', my0)) + 10;
  const ap0 = hire.indexOf('<section class="card panel" aria-labelledby="tmh-ap-h">'), ap1 = hire.indexOf('</section>', ap0) + 10;
  if (np0 < 0 || my0 < 0 || ap0 < 0) throw new Error('hire sections');
  const ren = x => x.replace(/tmh-(np|my|ap)-h/g, 'tma-$1-h');
  const npS = ren(hire.slice(np0, np1)).replace('<section class="card panel"', '<section class="card panel" data-ap="pos" hidden');
  const myS = ren(hire.slice(my0, my1)).replace('<section class="card panel"', '<section class="card panel" data-ap="req" hidden');
  const apS = ren(hire.slice(ap0, ap1)).replace('<section class="card panel"', '<section class="card panel" data-ap="ap" hidden');
  const [a0, a1] = between('<main class="content view mtv" id="view-tm-addemp" hidden>', '</main>');
  let v = s.slice(a0, a1);
  const R = (x, y) => { if (v.split(x).length !== 2) throw new Error('addemp: ' + x.slice(0, 70)); v = v.replace(x, y); };
  R('<p class="mt-note">Hiring, opened on the new-onboarding form: add a direct hire against an open position.</p></div>',
    '<p class="mt-note">Hiring, opened on the new-onboarding form: add a direct hire against an open position.</p></div>\n        <div class="hlp-ctl"><div class="pp-seg ae-seg" role="tablist" aria-label="Hiring"><button type="button" role="tab" data-ap="pos" aria-selected="false">+ New Position</button><button type="button" role="tab" data-ap="onb" class="on" aria-selected="true">+ New Onboarding</button><button type="button" role="tab" data-ap="req" aria-selected="false">My Requests</button><button type="button" role="tab" data-ap="ap" aria-selected="false">Approvals</button></div></div>');
  R('<section class="card panel" aria-labelledby="tmh-ob-h">', npS + '\n      <section class="card panel" aria-labelledby="tmh-ob-h" data-ap="onb">');
  R('<label class="fld"><span>Employee type *</span><select><option>Temporary (Temp code)</option></select></label>',
    '<label class="fld"><span>Employee type *</span><select><option>Temporary (Temp code)</option><option>Permanent (IHPL code)</option></select></label>\n          <label class="fld"><span>Salary structure type *</span><select><option>- pick one -</option><option>IHPL: payroll in MS; intern = flat, no PF/ESI</option><option>Management Contract: flat, no PF/ESI; pay sheet emailed to HR</option><option>Invoice Payroll: flat, no PF/ESI; vendor invoice to Finance</option></select></label>');
  R('<label class="fld"><span>Salary date (day of month)</span><select><option>-</option></select></label>',
    `<label class="fld"><span>Salary date (day of month)</span><select><option>-</option>${Array.from({ length: 28 }, (_, i) => `<option>${i + 1}</option>`).join('')}</select></label>`);
  R('<label class="fld"><span>Staff food</span><select><option>-</option></select></label>',
    '<label class="fld"><span>Staff food</span><select><option>-</option><option>Meals on Duty</option><option>All Meals</option><option>No Meals</option></select></label>');
  R('<label class="fld"><span>Bank details</span><input type="text"></label>\n          <label class="fld tm-s3"><span>Notes</span><input type="text"></label>',
    '<label class="fld span3"><span>Bank details</span><textarea rows="2" placeholder="Account holder, bank, A/c no., IFSC"></textarea></label>\n          <label class="fld span3"><span>Notes</span><textarea rows="2"></textarea></label>');
  R('<div class="fld span3"><span>Uniform</span><label class="pp-chk tm-chk"><input type="checkbox">Uniform required - tick if this role is issued a stitched uniform. Measurements are taken now and go to the tailor.</label></div>',
    '<div class="fld span3"><label class="pp-chk tm-chk tm-uni"><input type="checkbox"><span><b>Uniform required</b><small>Tick if this role is issued a stitched uniform. Measurements are taken now and go to the tailor.</small></span></label></div>');
  v = v.replace(/<\/section>\n    <\/main>$/, '</section>\n      ' + myS + '\n      ' + apS + '\n    </main>');
  if (!v.includes('data-ap="req" hidden')) throw new Error('addemp tail');
  s = s.slice(0, a0) + v + s.slice(a1);
}

/* ===== 3. Open Positions: views ===== */
rep('<div class="pp-seg hr2-seg" role="group" aria-label="View"><button type="button" class="on">List</button><button type="button" data-msg="Only the List view was captured from the live app.">By Department</button><button type="button" data-msg="Only the List view was captured from the live app.">By Location</button><button type="button" data-msg="Only the List view was captured from the live app.">By Ageing</button></div>',
    '<div class="pp-seg hr2-seg op-vw" role="group" aria-label="View"><button type="button" class="on" data-v="list">List</button><button type="button" data-v="dept">By Department</button><button type="button" data-v="loc">By Location</button><button type="button" data-v="age">By Ageing</button></div>');
rep('<div class="mt-empty hr2-ope" hidden>No open positions match the filters.</div>',
    '<div class="op-alt" hidden></div>\n        <div class="mt-empty hr2-ope" hidden>No open positions match the filters.</div>');

/* ===== 4. Candidates / Offers sub-pages ===== */
// sidebar: sub-pages stay routable but show as one tab each
rep('          <a href="#hr-cand" data-fv="hr-cand">Candidate Pipeline</a>\n          <a href="#hr-offers" data-fv="hr-offers">Offers Register</a>\n          <a href="#hr-calc" data-fv="hr-calc">Salary &amp; Offer Calculator</a>\n          <a href="#hr-refs" data-fv="hr-refs">Referrals</a>\n          <a href="#hr-bgv" data-fv="hr-bgv">Background Verification</a>\n',
    '          <a href="#hr-cand" data-fv="hr-cand">Candidate Pipeline</a>\n          <a href="#hr-cnew" data-fv="hr-cnew" data-tabof="hr-cand">New candidate</a>\n          <a href="#hr-bgv" data-fv="hr-bgv" data-tabof="hr-cand">Background Verification</a>\n          <a href="#hr-refs" data-fv="hr-refs" data-tabof="hr-cand">Referrals</a>\n          <a href="#hr-offers" data-fv="hr-offers">Offers Register</a>\n          <a href="#hr-onew" data-fv="hr-onew" data-tabof="hr-offers">New offer</a>\n          <a href="#hr-calc" data-fv="hr-calc" data-tabof="hr-offers">Salary &amp; Offer Calculator</a>\n');
rep("items = [...sub.querySelectorAll('a')]", "items = [...sub.querySelectorAll('a:not([data-tabof])')]");
rep("const on = !!i.dataset.fv && i.dataset.fv === h;", "const on = !!i.dataset.fv && (i.dataset.fv === h || i.dataset.fv === a.dataset.tabof);");
rep("'hr-cand':'view-hr-cand', ", "'hr-cand':'view-hr-cand', 'hr-cnew':'view-hr-cnew', 'hr-onew':'view-hr-onew', ");
rep("'hr-cand','hr-offers','hr-calc','hr-refs','hr-bgv'", "'hr-cand','hr-cnew','hr-offers','hr-onew','hr-calc','hr-refs','hr-bgv'");
{ const m = s.match(/'hr-cand':'MMS [^']*', /); if (!m) throw new Error('title'); s = s.replace(m[0], m[0] + "'hr-cnew':'MMS New Candidate', 'hr-onew':'MMS New Offer', "); }
// segmented switch in each page header
const hdr = (id, label, items) => {
  const [a, b] = between(`<main class="content view mtv hr2v" id="view-${id}" hidden>`, '</section>');
  let h = s.slice(a, b);
  if (h.includes('<div class="hlp-ctl">')) h = h.replace('<div class="hlp-ctl">', '<div class="hlp-ctl">' + seg(label, items, id));
  else h = h.replace(/<\/section>$/, `  <div class="hlp-ctl">${seg(label, items, id)}</div>\n      </section>`);
  s = s.slice(0, a) + h + s.slice(b);
};
hdr('hr-cand', 'Candidates pages', CAND); hdr('hr-refs', 'Candidates pages', CAND); hdr('hr-bgv', 'Candidates pages', CAND);
hdr('hr-offers', 'Offers pages', OFF); hdr('hr-calc', 'Offers pages', OFF);
rep('<button class="btn-solid" type="button" data-nd="New candidate form"><svg class="i ic-s"><use href="#plus"/></svg>New candidate</button>',
    '<a class="btn-solid" href="#hr-cnew"><svg class="i ic-s"><use href="#plus"/></svg>New candidate</a>');
rep('<button class="btn-solid" type="button" data-nd="New offer form"><svg class="i ic-s"><use href="#plus"/></svg>New offer</button>',
    '<a class="btn-solid" href="#hr-onew"><svg class="i ic-s"><use href="#plus"/></svg>New offer</a>');
rep('Click <button class="link hr-lnk" type="button" data-nd="New offer form">+ New offer</button> to create the first one.',
    'Click <a class="link" href="#hr-onew">+ New offer</a> to create the first one.');
const fld = (l, inner, cls = '') => `<label class="fld${cls}"><span>${l}</span>${inner}</label>`;
const NEWV = `
    <main class="content view mtv hr2v" id="view-hr-cnew" hidden>
      <section class="f-head">
        <div><div class="crumb">HR <span>/</span> Hiring &amp; onboarding <span>/</span> New candidate</div><h1>New Candidate</h1><p class="mt-note">If the phone/email already exists, the application is added to that candidate instead of creating a duplicate.</p></div>
        <div class="hlp-ctl">${seg('Candidates pages', CAND, 'hr-cnew')}</div>
      </section>
      <form class="hr-newf" data-msg="Candidate added to the Applied column (mockup only, not saved)." novalidate>
        <section class="card panel" aria-labelledby="cn-p-h">
          <div class="mod-h"><h3 id="cn-p-h"><svg class="i"><use href="#user"/></svg>Person</h3></div>
          <div class="pp-form">
            ${fld('Full name *', '<input type="text" placeholder="e.g. Priya Verma" required>')}
            ${fld('Phone', '<input type="tel" placeholder="98xxxxxx10">')}
            ${fld('Email', '<input type="email">')}
            ${fld('City', '<input type="text" placeholder="e.g. Jaipur">')}
            ${fld('Source', `<select>${opt(['Walk-in','Referral','Job portal','Agency','Social media','Other'])}</select>`)}
            ${fld('Expected salary (₹/month)', '<input type="number" min="0">')}
            ${fld('Current employer', '<input type="text">')}
            ${fld('Notes', '<input type="text" placeholder="anything from the first conversation">', ' grow2')}
          </div>
        </section>
        <section class="card panel" aria-labelledby="cn-a-h">
          <div class="mod-h"><h3 id="cn-a-h"><svg class="i"><use href="#brief"/></svg>Applying for</h3></div>
          <div class="pp-form">
            ${fld('Designation', '<input type="text" placeholder="e.g. Front Office Executive">')}
            ${fld('Department', '<input type="text" placeholder="e.g. Front Office">')}
            ${fld('Property', '<input type="text" placeholder="e.g. Moustache Jaipur">')}
          </div>
        </section>
        <div class="pp-act"><a class="btn-ghost" href="#hr-cand">Cancel</a><button class="btn-solid" type="submit">Add to pipeline <svg class="i ic-s"><use href="#arrow"/></svg></button></div>
      </form>
    </main>

    <main class="content view mtv hr2v" id="view-hr-onew" hidden>
      <section class="f-head">
        <div><div class="crumb">HR <span>/</span> Hiring &amp; onboarding <span>/</span> New offer</div><h1>New Offer</h1><p class="mt-note">Type the candidate's details and the CTC; the structure below works itself out.</p></div>
        <div class="hlp-ctl">${seg('Offers pages', OFF, 'hr-onew')}</div>
      </section>
      <form class="hr-newf" id="on-f" data-msg="Draft offer created (mockup only, not saved)." novalidate>
        <section class="card panel" aria-labelledby="on-c-h">
          <div class="mod-h"><h3 id="on-c-h"><svg class="i"><use href="#user"/></svg>Candidate</h3></div>
          <div class="pp-form">
            ${fld('Full name *', '<input type="text" placeholder="e.g. Rohit Sharma" required>')}
            ${fld('Email', '<input type="email" placeholder="for sending the offer">')}
            ${fld('Phone', '<input type="tel" placeholder="98xxxxxx10">')}
            ${fld('Designation', '<input type="text" placeholder="e.g. Front Office Executive">')}
            ${fld('Department', '<input type="text" placeholder="e.g. Front Office">')}
            ${fld('Property / location', '<input type="text" placeholder="e.g. Moustache Jaipur">')}
            ${fld('Expected joining date', '<input type="date">')}
            ${fld('Notes (internal)', '<input type="text" placeholder="anything worth remembering about this offer">', ' grow2')}
          </div>
        </section>
        <section class="card panel" aria-labelledby="on-p-h">
          <div class="mod-h"><h3 id="on-p-h"><svg class="i"><use href="#table"/></svg>Compensation</h3></div>
          <div class="pp-form">
            ${fld('Total CTC (₹ / month) *', '<input type="number" id="on-ctc" value="24750" min="0" step="250">')}
            ${fld('Basic % of gross', '<input type="number" id="on-basic" value="50" min="0" max="100">')}
            ${fld('HRA % of basic', '<input type="number" id="on-hra" value="50" min="0" max="100">')}
            ${fld('PF applicable?', `<select id="on-pf">${opt(['Yes','No'])}</select>`)}
            ${fld('ESI', `<select id="on-esi">${opt(['Auto','Not applicable'])}</select>`)}
            ${fld('Gratuity provision?', `<select>${opt(['No','Yes'])}</select>`)}
            ${fld('Conveyance (₹ / month)', '<input type="number" id="on-conv" value="0" min="0">')}
            ${fld('Professional tax', `<select id="on-pt">${opt(['Not applicable','Applicable'])}</select>`)}
            ${fld('Labour welfare fund (₹ / month)', '<input type="number" id="on-lwf" value="0" min="0">')}
          </div>
          <div class="hlp-kpis on-k"><div><small>Basic</small><b class="num" id="on-b"></b></div><div><small>HRA</small><b class="num" id="on-h"></b></div><div><small>Other allow.</small><b class="num" id="on-o"></b></div><div><small>Gross pay</small><b class="num" id="on-g"></b></div><div><small>Deductions</small><b class="num" id="on-d"></b></div></div>
          <div class="sc-net"><span>Net in hand (monthly)</span><b class="num" id="on-net"></b><small id="on-flags"></small></div>
          <p class="mt-note">Same rules as the Salary Calculator. Need to work backwards from a target in-hand figure? Use the <a class="link" href="#hr-calc">Salary Calculator</a> first, then enter the resulting CTC here.</p>
        </section>
        <div class="pp-act"><a class="btn-ghost" href="#hr-offers">Cancel</a><button class="btn-solid" type="submit">Create draft offer <svg class="i ic-s"><use href="#arrow"/></svg></button></div>
      </form>
    </main>
`;
{ const [a, b] = between('<main class="content view mtv hr2v" id="view-hr-offers" hidden>', '</main>'); s = s.slice(0, a) + NEWV.trimStart() + '\n    ' + s.slice(a); }

/* the HR pages' shared submit handler leaves this popup's own form alone */
rep("if(f.id === 'hrs-itf' || ", "if(f.id === 'hrs-itf' || f.id === 'hrp-qe-f' || ");

/* ===== 5. Calculator default ===== */
rep('<input type="number" id="sc-ctc" value="30000" min="0" step="500">', '<input type="number" id="sc-ctc" value="24750" min="0" step="250">');

/* ===== CSS ===== */
rep('.chip.band-top{', `/* fix80: segmented page switch as links; square checkboxes in forms; aligned Open Positions tiles; Edit employee popup; New offer tiles */
.pp-seg a{display:inline-flex;align-items:center;justify-content:center;flex:1;padding:0 14px;border-radius:var(--r-8);font-size:var(--fs-13);font-weight:var(--fw-semibold);color:var(--muted);text-decoration:none;white-space:nowrap}
.pp-seg a:hover{color:var(--ink)}
.pp-seg a.on{background:var(--accent);color:var(--on-accent)}
.pp-seg button[role=tab]{white-space:nowrap}
.pp-chk input{padding:0;border-radius:var(--r-4)}
.tm-uni{align-items:flex-start;padding:10px 12px;border:1px solid var(--border);border-radius:var(--r-10)}
.tm-uni input{margin-top:1px}
.tm-uni span{display:flex;flex-direction:column;gap:2px}
.tm-uni b{font-weight:var(--fw-semibold);color:var(--ink)}
.tm-uni small{font-size:var(--fs-12);color:var(--muted)}
.mtv [data-ap][hidden]{display:none}
.hr-k2row .hlp-kpis>div{justify-content:space-between}
.hr-k2row .hlp-kpis small{line-height:1.25}
.op-alt{display:flex;flex-direction:column;gap:14px}
.op-alt[hidden]{display:none}
.op-gh{display:flex;align-items:center;gap:8px;margin:0 0 6px;font-size:var(--fs-12);font-weight:var(--fw-semibold);letter-spacing:.06em;text-transform:uppercase;color:var(--ink)}
.op-gh .muted{text-transform:none;letter-spacing:0}
.hrp-qe{width:min(720px,94vw)}
.hrp-qe .fld small{font-size:var(--fs-11);line-height:1.35}
.hrp-qe .fld select{height:36px;width:100%;border-radius:var(--r-8)}
.hrp-qe .he-sp{flex:1}
.hr-newf{display:flex;flex-direction:column;gap:10px}
.pp-form .grow2{grid-column:span 2}
.on-k{grid-template-columns:repeat(5,minmax(0,1fr));border-radius:var(--r-12)}
.chip.band-top{`);

/* ===== JS ===== */
rep('/* ---------- Founder area tabs ---------- */', `/* ---------- fix80: Edit employee popup, Add New Employee tabs, Open Positions views, New offer structure ---------- */
(() => {
  const say = MS.toast, esc = MS.esc;
  /* Edit employee */
  const qe = document.getElementById('hrp-qe'); let row = null;
  const uniq = sel => [...new Set([...document.querySelectorAll(sel)].map(e => e.textContent.trim()).filter(Boolean))];
  const fillSel = (id, list, v) => { const el = document.getElementById(id); el.innerHTML = list.map(o => \`<option\${o === v ? ' selected' : ''}>\${esc(o)}</option>\`).join(''); };
  const setSel = (id, v) => { const el = document.getElementById(id); const o = [...el.options].find(x => x.text === v); if(o) el.value = o.value; };
  document.addEventListener('click', e => {
    const b = e.target.closest('.hrp-qe-b');
    if(b && qe){ row = b.closest('tr'); const c = row.cells;
      const name = row.querySelector('.nm').textContent, des = c[2].querySelector('.hr-s').textContent;
      document.getElementById('qe-code').value = c[1].textContent.trim(); document.getElementById('qe-name').value = name;
      fillSel('qe-des', uniq('#hrp-emp td:nth-child(3) .hr-s'), des); fillSel('qe-sub', uniq('#hrp-emp td:nth-child(5)'), c[4].textContent.trim());
      setSel('qe-dept', c[3].textContent.trim()); setSel('qe-prop', c[6].textContent.trim()); setSel('qe-mgr', c[7].textContent.trim());
      setSel('qe-prob', row.querySelector('.hrp-type').value); document.getElementById('hrp-qe-t').textContent = 'Edit employee: ' + name;
      qe.showModal(); return; }
    if(e.target.closest('.hrp-qe-x')) qe.close();
    if(e.target.closest('.hrp-qe-pw')) say('Punch password reset is not wired in this mockup.');
  });
  if(qe){ qe.addEventListener('click', e => { if(e.target === qe) qe.close(); });
    document.getElementById('hrp-qe-f').addEventListener('submit', e => { e.preventDefault(); qe.close(); if(!row) return; const c = row.cells;
      row.querySelector('.nm').textContent = document.getElementById('qe-name').value; c[2].querySelector('.hr-s').textContent = document.getElementById('qe-des').value;
      c[3].textContent = document.getElementById('qe-dept').value; c[4].textContent = document.getElementById('qe-sub').value; c[6].textContent = document.getElementById('qe-prop').value; c[7].textContent = document.getElementById('qe-mgr').value;
      row.querySelector('.hrp-type').value = document.getElementById('qe-prob').value;
      say(\`\${document.getElementById('qe-name').value} updated (mockup only, not saved).\`); }); }

  /* Add New Employee tabs */
  document.addEventListener('click', e => { const b = e.target.closest('.ae-seg button'); if(!b) return; const v = b.closest('main');
    b.parentElement.querySelectorAll('button').forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-selected', String(x === b)); });
    v.querySelectorAll('section[data-ap]').forEach(p => p.hidden = p.dataset.ap !== b.dataset.ap); });

  /* Open Positions views. Vacant-since as on live (Gokarna Luxuria, read 3 Dec 2026). */
  const SINCE = {'Associate':['29 Sep',64], 'Commi I':['31 May',186], 'Commi II':['31 May',186], 'Commi III':['31 May',186], 'Executive':['31 May',186], 'Head Chef':['31 May',186]};
  const NOTE = {list:'8 of the 9 Gokarna Luxuria rows, as captured from the live app.', dept:'Grouped by department, as on live. Understaffed means the department has open seats.',
    loc:'Grouped by property, as on live.', age:'Oldest vacancy first. Vacant-since dates as on live; the Security Guard seat has no date on live.'};
  document.addEventListener('click', e => { const b = e.target.closest('.op-vw button'); if(!b) return; const v = b.closest('main'); if(v.id === 'view-hr-recruit') return;
    const list = v.querySelector('.hr2-opw'), alt = v.querySelector('.op-alt'), k = b.dataset.v, note = v.querySelector('.hr2-opnote');
    if(note) note.textContent = NOTE[k];
    if(k === 'list'){ list.hidden = false; alt.hidden = true; return; }
    const head = list.querySelector('thead').outerHTML, rows = [...list.querySelectorAll('tbody tr')];
    const des = r => r.cells[2].textContent.trim(), tbl = (h, trs) => \`<div class="tbl-wrap"><table class="compact">\${h}<tbody>\${trs.join('')}</tbody></table></div>\`;
    if(k === 'age'){
      const h = head.replace('<th>Currently held by</th>', '<th>Vacant since</th><th>Currently held by</th>').replace(' hr2-all', '');
      const sorted = rows.slice().sort((x, y) => ((SINCE[des(y)] || [0,-1])[1]) - ((SINCE[des(x)] || [0,-1])[1]));
      alt.innerHTML = tbl(h, sorted.map(r => { const c = r.cloneNode(true), d = SINCE[des(r)]; const td = document.createElement('td'); td.className = 'num';
        td.innerHTML = d ? \`\${d[0]} · <b class="\${d[1] > 90 ? 'bad' : ''}">\${d[1]}d</b>\` : '<span class="na">-</span>'; c.insertBefore(td, c.cells[6]); return c.outerHTML; }));
    } else {
      const key = k === 'dept' ? 3 : 1, groups = {};
      rows.forEach(r => { const g = r.cells[key].textContent.trim(); (groups[g] = groups[g] || []).push(r.outerHTML); });
      alt.innerHTML = Object.keys(groups).sort().map(g => \`<div><h4 class="op-gh">\${esc(g)}\${k === 'dept' ? ' <span class="chip watch nodot">Understaffed</span>' : ''}<span class="muted">· \${groups[g].length} open</span></h4>\${tbl(head.replace(' hr2-all', ''), groups[g])}</div>\`).join('');
    }
    list.hidden = true; alt.hidden = false; });

  /* New offer: structure from a CTC, same rules as the Salary Calculator */
  const f = document.getElementById('on-f');
  if(f){ const IN = n => '₹ ' + Math.round(n).toLocaleString('en-IN'), val = id => +document.getElementById(id).value || 0;
    const calc = () => { const bp = val('on-basic') / 100, hp = val('on-hra') / 100, pfOn = document.getElementById('on-pf').value === 'Yes', esiAuto = document.getElementById('on-esi').value === 'Auto',
        conv = val('on-conv'), ptOn = document.getElementById('on-pt').value === 'Applicable', lwf = val('on-lwf');
      const parts = G => { const basic = Math.round(G * bp), hra = Math.round(basic * hp), other = Math.max(0, Math.round(G) - basic - hra - conv);
        const pf = pfOn ? Math.min(3000, Math.round(basic * 0.12)) : 0, esi = esiAuto && basic <= 21000, eEsi = esi ? Math.round(basic * 0.0325) : 0, wEsi = esi ? Math.round(basic * 0.0075) : 0;
        const gross = basic + hra + conv + other, pt = ptOn && gross >= 25000 ? 200 : 0;
        return {basic, hra, other, gross, esi, ded: pf + wEsi + pt + lwf, ctc: gross + pf + eEsi, net: gross - pf - wEsi - pt - lwf}; };
      const target = val('on-ctc'); let lo = 0, hi = target * 2 + 1000; for(let i = 0; i < 60; i++){ const m = (lo + hi) / 2; parts(m).ctc < target ? lo = m : hi = m; }
      const r = parts(Math.round((lo + hi) / 2)), set = (id, v) => document.getElementById(id).textContent = IN(v);
      set('on-b', r.basic); set('on-h', r.hra); set('on-o', r.other); set('on-g', r.gross); set('on-d', r.ded); set('on-net', r.net);
      document.getElementById('on-flags').textContent = (r.esi ? 'ESI charged' : 'No ESI') + (r.ctc !== target ? ' · CTC off by ₹' + Math.abs(r.ctc - target) + ' (rounding)' : ''); };
    f.addEventListener('input', calc); f.addEventListener('change', calc); calc(); }
})();

/* ---------- Founder area tabs ---------- */`);

fs.writeFileSync(file, s); console.log('ok');
