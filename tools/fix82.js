// HR follow-up:
//  - Exits & F&F > Workforce & Attrition opens all its pages (Overview, Property detail, Hiring & retention, Insights,
//    Exit reasons) through a page strip, as on live; the same strip shows under Analytics.
//  - Uniforms: Overview gets the two live tables (Missing measurement, Missing orders); the sidebar keeps only the
//    6 live sections (Overview, Setup, Measure & order, Issue, Stock, Checks & reports); the other pages open from a strip.
//  - IT Access rebuilt to read plainly: how it works, who has access (Open / Revoked / All), a working Grant access
//    dialog, and the other IT pages explained.
//  - Location HR overview: property figures, what needs attention, sub-department table; Summary filters.
// Usage: node tools/fix82.js mms-home.html
const fs = require('fs');
const file = process.argv[2]; let s = fs.readFileSync(file, 'utf8');
if (s.includes('/* fix82')) { console.error('already applied'); process.exit(1); }
if (!s.includes('/* fix81')) throw new Error('needs fix81');
const rep = (a, b, n = 1) => { const c = s.split(a).length - 1; if (c !== n) throw new Error(`expected ${n}x, got ${c}: ${a.slice(0, 90)}`); s = s.split(a).join(b); };
const I = (id, c = 'ic-s') => `<svg class="i${c ? ' ' + c : ''}"><use href="#${id}"/></svg>`;
const chip = (t, c = 'na') => `<span class="chip ${c} nodot">${t}</span>`;
// put html right after the page header of a view
const afterHead = (id, html) => { const v = s.indexOf(`id="view-${id}"`); if (v < 0) throw new Error('view ' + id); const e = s.indexOf('      </section>\n', v) + 17; s = s.slice(0, e) + html + s.slice(e); };
const viewRange = id => { const a = s.indexOf(`    <main class="content view mtv hr2v" id="view-${id}" hidden>`); if (a < 0) throw new Error('range ' + id); return [a, s.indexOf('    </main>', a)]; };

/* =====================================================================
   1. Workforce & Attrition page strip (both under Exits and under Analytics)
   ===================================================================== */
const WFP = [['view-hr-wf', 'Overview'], ['view-hr-wfprop', 'Property detail'], ['view-hr-wfhire', 'Hiring &amp; retention'], ['view-hr-wfins', 'Insights'], ['view-hr-wfexr', 'Exit reasons']];
WFP.forEach((p, i) => afterHead(p[0].slice(5), `      <nav class="pp-seg hr-subt hr-subrow wf-subt" aria-label="Workforce &amp; Attrition pages">${WFP.map((q, j) => `<a href="#hr-wf" data-wf="${j}"${j === i ? ' class="on" aria-current="page"' : ''}>${q[1]}</a>`).join('')}</nav>\n`));
const EXW = ['hr-ex-wf', 'hr-ex-wfp', 'hr-ex-wfh', 'hr-ex-wfi', 'hr-ex-wfx'];
rep('          <a href="#hr-ex-wf" data-fv="hr-ex-wf">Workforce &amp; Attrition</a>\n',
  '          <a href="#hr-ex-wf" data-fv="hr-ex-wf">Workforce &amp; Attrition</a>\n' + EXW.slice(1).map((h, i) => `          <a href="#${h}" data-fv="${h}" data-tabof="hr-ex-wf">${WFP[i + 1][1]}</a>\n`).join(''));
rep("'hr-ex-wf':'view-hr-wf', ", "'hr-ex-wf':'view-hr-wf', 'hr-ex-wfp':'view-hr-wfprop', 'hr-ex-wfh':'view-hr-wfhire', 'hr-ex-wfi':'view-hr-wfins', 'hr-ex-wfx':'view-hr-wfexr', ");
rep("['hr-exits','hr-exitemp','hr-ex-wf','hr-resig']", "['hr-exits','hr-exitemp','hr-ex-wf','hr-ex-wfp','hr-ex-wfh','hr-ex-wfi','hr-ex-wfx','hr-resig']");
rep("'hr-ex-wf':'MMS HR Workforce & Attrition', ", "'hr-ex-wf':'MMS HR Workforce & Attrition', 'hr-ex-wfp':'MMS HR Workforce Property detail', 'hr-ex-wfh':'MMS HR Workforce Hiring & retention', 'hr-ex-wfi':'MMS HR Workforce Insights', 'hr-ex-wfx':'MMS HR Workforce Exit reasons', ");

/* =====================================================================
   2. Uniforms: overview tables, 6 sections with page strips
   ===================================================================== */
const MM = [['Goa Luxuria', 'Manager'], ['Goa Luxuria', 'Associate'], ['Goa Luxuria', 'Gardener'], ['Goa Luxuria', 'Helper'], ['Gokarna Luxuria', 'Steward'], ['Jaipur Hostel', 'KST'], ['Jawai Luxuria', 'Commi II'], ['Mcleodganj Select', 'Associate']];
const MO = [['Gokarna Luxuria', 'Steward', '5/5'], ['Gokarna Luxuria', 'Associate', '5/5'], ['Gokarna Luxuria', 'Associate', '4/4'], ['Gokarna Luxuria', 'Associate', '5/5'], ['Gokarna Luxuria', 'Housekeeping Associate', '4/4'], ['Goa Luxuria', 'Commi III', '5/5'], ['Goa Luxuria', 'Steward', '4/4'], ['Jaipur Hostel', 'Associate', '4/4']];
const ovTables = `      <div class="mt-g2 uo-g">
        <section class="card panel" aria-labelledby="uo-mm-h">
          <div class="mod-h"><h3 id="uo-mm-h">${I('pen', '')}Missing measurement <span class="muted">(403)</span><span class="tip-i" title="Active staff with no uniform measurement on record. Measure them before anything can be ordered.">${I('info')}</span></h3><a class="btn-ghost sm" href="#hr-umeas">Open Measurement ${I('arrow')}</a></div>
          <div class="tbl-wrap"><table class="compact"><thead><tr><th>Employee</th><th>Property</th><th>Designation</th></tr></thead><tbody>${MM.map((r, i) => `<tr><td><span class="nm">Employee ${121 + i}</span><small class="hr-s">IHPL${9701 + i * 4}</small></td><td>${r[0]}</td><td>${r[1]}</td></tr>`).join('')}</tbody></table></div>
          <p class="mt-note">First 8 of 403. <a class="link" href="#hr-unofill">See the full list</a></p>
        </section>
        <section class="card panel" aria-labelledby="uo-mo-h" id="uo-mo">
          <div class="mod-h"><h3 id="uo-mo-h">${I('cart', '')}Missing orders <span class="muted">(53)</span><span class="tip-i" title="Measured people with no purchase order yet. Tick them and Request: the vendor gets one email with their sizes.">${I('info')}</span></h3><div class="hlp-ctl"><button class="btn-ghost sm" type="button" id="uo-all">Tick all 53</button><button class="btn-solid sm" type="button" id="uo-req">Request (0)</button><button class="btn-ghost sm" type="button" data-say="Nobody on this list has been issued a uniform yet.">Already issued (0)</button></div></div>
          <div class="tbl-wrap"><table class="compact"><thead><tr><th><span class="vh">Pick</span></th><th>Employee</th><th>Property</th><th>Designation</th><th class="r">Sizes</th></tr></thead><tbody>${MO.map((r, i) => `<tr><td><input type="checkbox" class="hr-cb uo-cb" aria-label="Pick Employee ${141 + i}"></td><td><span class="nm">Employee ${141 + i}</span><small class="hr-s">IHPL${9801 + i * 5}</small></td><td>${r[0]}</td><td>${r[1]}</td><td class="r num">${r[2]}</td></tr>`).join('')}</tbody></table></div>
          <p class="mt-note">First 8 of 53. Sizes = garments with a size recorded out of those the role gets. Names and codes are made up.</p>
        </section>
      </div>
`;
rep('      <section class="card panel" aria-labelledby="hru-st-h">', ovTables + '      <section class="card panel" aria-labelledby="hru-st-h">');

const SEC = [['Setup', [['hr-umast', 'Uniform Masters'], ['hr-uitems', 'Items'], ['hr-uvend', 'Uniform Vendor']]],
  ['Measure &amp; order', [['hr-umeas', 'Measurement'], ['hr-usheet', 'Printable Blank Sheet'], ['hr-ureq', 'Requirement'], ['hr-uorder', 'Order Queue'], ['hr-upo', 'Purchase Orders'], ['hr-uissue', 'Issue Uniform']]],
  ['Issue', [['hr-udisp', 'Receive &amp; Dispatch'], ['hr-uwait', 'Allotment'], ['hr-uassign', 'Assignments'], ['hr-uclear', 'Clearance']]],
  ['Stock', [['hr-uinv', 'Inventory'], ['hr-uledger', 'Stock Ledger'], ['hr-ureg', 'Register']]],
  ['Checks &amp; reports', [['hr-urecon', 'Reconciliation'], ['hr-unofill', 'Measurement Not Filled'], ['hr-urep', 'Reports']]]];
SEC.forEach((g, gi) => g[1].forEach((p, i) => afterHead(p[0], `      <nav class="pp-seg hr-subt hr-subrow" aria-label="${g[0]} pages">${g[1].map((q, j) => `<a href="#${q[0]}"${j === i ? ' class="on" aria-current="page"' : ''}><span class="num">${gi + 2}.${j + 1}</span> ${q[1]}</a>`).join('')}</nav>\n`)));
const uniOld = ['hr-uniform', 'hr-umast', 'hr-uitems', 'hr-uvend', 'hr-umeas', 'hr-usheet', 'hr-ureq', 'hr-uorder', 'hr-upo', 'hr-uissue', 'hr-udisp', 'hr-uwait', 'hr-uassign', 'hr-uclear', 'hr-uinv', 'hr-uledger', 'hr-ureg', 'hr-urecon', 'hr-unofill', 'hr-urep'];
const s0 = s.indexOf('<div class="sub2" id="hruni-sub" hidden>'), s1 = s.indexOf('</div>', s0);
const oldList = s.slice(s0, s1); uniOld.forEach(h => { if (!oldList.includes(`data-fv="${h}"`)) throw new Error('uni link ' + h); });
s = s.slice(0, s0) + '<div class="sub2" id="hruni-sub" hidden>\n          <a href="#hr-uniform" data-fv="hr-uniform">Overview</a>\n'
  + SEC.map(g => g[1].map((p, i) => i ? `          <a href="#${p[0]}" data-fv="${p[0]}" data-tabof="${g[1][0][0]}">${p[1]}</a>` : `          <a href="#${p[0]}" data-fv="${p[0]}">${g[0]}</a>`).join('\n')).join('\n') + '\n        ' + s.slice(s1);
rep('<div class="crumb">HR <span>/</span> Uniforms</div><h1>Employee Uniform</h1>', '<div class="crumb">HR <span>/</span> Uniforms <span>/</span> Overview</div><h1>Employee Uniform</h1>');

/* =====================================================================
   3. IT Access, rebuilt
   ===================================================================== */
const [ia0, ia1] = viewRange('hr-itacc');
const SYS = ['Google Workspace mail', 'PMS login (eZee)', 'Microsoft 365', 'Zoho Books', 'Biometric punch app', 'Shared drive: Operations'];
const OTHER = [['Offboarding: Revoke Access', 'Offboarding revoke page', 'Everyone who has left but still has access somewhere. Revoke it in one go.', 'lock'],
  ['Manage Access Types', 'Access types editor', 'The systems and access levels you can grant, such as email, PMS or a shared drive.', 'cog'],
  ['Software Catalog', 'Software catalog', 'All 105 software and systems the company uses, with the owner of each.', 'grid'],
  ['Software licences', 'Software licences page', 'Paid licences: seats bought, seats used and when each renews.', 'file'],
  ['Asset register', 'Asset register', 'Laptops, phones and other devices, and who holds each one.', 'brief'],
  ['Pending Asset Requests', 'Pending asset requests page', 'Device requests from employees that are waiting for IT.', 'tasklist'],
  ['IT Settings', 'IT settings', 'The IT team, approvers and who gets notified.', 'gear'],
  ['IT Ticket Issue Categories', 'IT ticket categories', 'The categories people pick when they raise an IT ticket.', 'clip']];
s = s.slice(0, ia0) + `    <main class="content view mtv hr2v" id="view-hr-itacc" hidden>
      <section class="f-head">
        <div><div class="crumb">HR <span>/</span> Assets &amp; documents <span>/</span> IT Access</div><h1>IT Access</h1><p class="mt-note">Which employee can log in to which system: email, PMS, software. Grant access when someone joins, revoke it when they leave.</p></div>
        <div class="hlp-ctl"><button class="btn-solid ia-grant" type="button">${I('plus')}Grant access</button></div>
      </section>
      <section class="card panel ia-how" aria-label="How IT access works">
        <div><b class="ia-n">1</b><span><b>Grant</b><small>Pick the employee and the system. Do this when someone joins or needs a new tool.</small></span></div>
        <div><b class="ia-n">2</b><span><b>Track</b><small>Every open access is listed below, with who granted it and when.</small></span></div>
        <div><b class="ia-n">3</b><span><b>Revoke</b><small>When someone leaves or changes role, revoke it here or in Offboarding: Revoke Access.</small></span></div>
      </section>
      <div class="hlp-kpis mt-k3 card"><div><small>Open access</small><b class="num" id="ia-ko">0</b><em>people who can log in to a system today</em></div><div><small>Revoked</small><b class="num" id="ia-kr">2</b><em>closed, kept as history</em></div><div><small>Systems in the catalog</small><b class="num">105</b><em>email, PMS and software you can grant</em></div></div>
      <section class="card panel" aria-labelledby="ia-g-h">
        <div class="mod-h"><h3 id="ia-g-h">${I('lock', '')}Who has access</h3>
          <div class="hlp-ctl"><div class="pp-seg hr2-seg ia-seg" role="group" aria-label="Show"><button type="button" class="on" data-ia="open">Open (<span id="ia-co">0</span>)</button><button type="button" data-ia="rev">Revoked (<span id="ia-cr">2</span>)</button><button type="button" data-ia="all">All (<span id="ia-ca">2</span>)</button></div>
          <label class="fld"><span>Search</span><input type="search" id="ia-q" placeholder="Employee or system"></label></div></div>
        <div class="tbl-wrap"><table class="compact"><thead><tr><th>Employee</th><th>System</th><th>Granted on</th><th>Granted by</th><th>Status</th><th></th></tr></thead><tbody id="ia-b">
          <tr class="ia-none"><td colspan="6"><div class="mt-empty">Nobody has open IT access right now.<br><button class="btn-solid sm ia-grant" type="button">${I('plus')}Grant access</button></div></td></tr>
          <tr data-ia="rev" hidden><td><span class="nm">Employee 61</span><small class="hr-s">IHPL9611 · Front Office</small></td><td>Google Workspace mail</td><td class="num">14 Jun 2026</td><td>IT Admin</td><td>${chip('Revoked 30 Sep 2026')}</td><td></td></tr>
          <tr data-ia="rev" hidden><td><span class="nm">Employee 62</span><small class="hr-s">IHPL9622 · Reservations</small></td><td>PMS login (eZee)</td><td class="num">02 Jul 2026</td><td>IT Admin</td><td>${chip('Revoked 18 Oct 2026')}</td><td></td></tr>
        </tbody></table></div>
        <p class="mt-note">Open = the person can log in today. Revoked rows stay as history. The 2 revoked rows use made-up names; anything you grant here is kept on this page only.</p>
      </section>
      <section class="card panel" aria-labelledby="ia-o-h">
        <div class="mod-h"><div><h3 id="ia-o-h">${I('grid', '')}Other IT pages</h3><p>The rest of the IT module, and what each page is for.</p></div></div>
        <div class="ia-other">${OTHER.map(o => `<button type="button" data-nd="${o[1]}">${I(o[3], '')}<span><b>${o[0]}</b><small>${o[2]}</small></span></button>`).join('')}</div>
      </section>
      <dialog class="hlp-photo dre ia-dlg" id="ia-dlg" aria-labelledby="ia-dlg-t">
        <form method="dialog" id="ia-dlg-f" novalidate>
          <div class="hp-h"><b id="ia-dlg-t">Grant access</b><button type="button" class="ia-x" aria-label="Close">${I('x', '')}</button></div>
          <div class="dre-body">
            <p class="dre-intro">Give one employee access to one system. It shows as Open in the list until it is revoked.</p>
            <div class="dre-row two">
              <label class="fld"><span>Employee</span><select id="ia-emp">${['Employee 63 · IHPL9633 · Front Office', 'Employee 64 · IHPL9644 · Housekeeping', 'Employee 65 · IHPL9655 · Finance', 'Employee 66 · IHPL9666 · Sales'].map(o => `<option>${o}</option>`).join('')}</select></label>
              <label class="fld"><span>System</span><select id="ia-sys">${SYS.map(o => `<option>${o}</option>`).join('')}</select></label>
              <label class="fld"><span>From</span><input type="date" id="ia-from" value="2026-12-03"></label>
              <label class="fld"><span>Note (optional)</span><input type="text" placeholder="e.g. joining this week"></label>
            </div>
          </div>
          <div class="he-foot"><span class="he-sp"></span><button type="button" class="btn-ghost ia-x">Cancel</button><button class="btn-solid" value="save">Grant access</button></div>
        </form>
      </dialog>
` + s.slice(ia1);
rep(/* the old IT Access show filter from fix81 is replaced below */ "  /* IT Access: Show filter */\n", "  /* IT Access: Show filter (replaced by fix82) */\n");

/* =====================================================================
   4. Location HR overview, Summary filters
   ===================================================================== */
const [l0, l1] = viewRange('hr-lochr');
const SD = [['F&amp;B - Service', 8, 8, 0, 0], ['Front Desk', 7, 5, 1, 1], ['Gardening', 1, 1, 0, 0], ['Housekeeping', 8, 7, 1, 0], ['Kitchen - Production', 8, 3, 5, 0], ['Kitchen - Others', 3, 3, 0, 0], ['Maintenance', 1, 1, 0, 0], ['Security', 4, 2, 2, 0]];
const pct = (a, b) => Math.round(a / b * 100);
const ATT = [['bad', 'users', '9 open positions', 'Kitchen - Production 5, Security 2, Front Desk 1, Housekeeping 1.', 'hr-lsum', 'See them in Summary'],
  ['bad', 'cal', "Next week's roster is 0% set", 'Front Desk: 0 of 15 days set for Mon 07 to Wed 09.', 'hr-lweek', 'Set the roster'],
  ['bad', 'moon', 'No night cover on 3 days', 'Front Desk: nobody on night on Mon 07, Tue 08 and Wed 09.', 'hr-lweek', 'Add night shifts'],
  ['watch', 'clock', '2 people with no rest for 7+ days', 'Front Desk: Employee 426 and Employee 477.', 'hr-lweek', 'Give a weekly off'],
  ['watch', 'lock', '1 position on hold', 'Assistant General Manager, Front Desk.', 'hr-lsum', 'Open Summary']];
s = s.slice(0, l0) + `    <main class="content view mtv hr2v" id="view-hr-lochr" hidden>
      <section class="f-head">
        <div><div class="crumb">HR <span>/</span> Location HR <span>/</span> Overview</div><h1>Location HR</h1><p class="mt-note">Position coverage, weekly offs, daily staffing and position requests for one property.</p></div>
        <div class="hlp-ctl"><span class="chip blue nodot">${I('building')}Gokarna Luxuria</span><a class="btn-ghost" href="#hr-lweek">${I('cal')}Build weekly roster</a><a class="btn-solid" href="#hr-lpos">${I('plus')}Position request</a></div>
      </section>
      <div class="hlp-kpis hr-k6 card"><div><small>Positions</small><b class="num">40</b><em>approved seats</em></div><div><small>Working</small><b class="num ok">30</b><em>75% filled</em></div><div><small>Open</small><b class="num bad">9</b><em>no one hired yet</em></div><div><small>On hold</small><b class="num">1</b><em>not being hired for</em></div><div><small>On duty today</small><b class="num">4 of 5</b><em>Front Desk · M 2 · E 1 · N 1</em></div><div><small>Sub-departments</small><b class="num">8</b><em>teams with their own roster</em></div></div>
      <div class="lh-g">
        <section class="card panel" aria-labelledby="lh-sd-h">
          <div class="mod-h"><div><h3 id="lh-sd-h">${I('people3', '')}Sub-departments</h3><p>Seats and people per team, with direct links to its weekly and daily roster.</p></div></div>
          <div class="tbl-wrap"><table class="compact lh-sd"><thead><tr><th>Sub-department</th><th class="r">Positions</th><th class="r">Working</th><th class="r">Open</th><th class="r">On hold</th><th>Filled</th><th></th></tr></thead><tbody>${SD.map(r => `<tr><td><span class="nm">${r[0]}</span></td><td class="r num">${r[1]}</td><td class="r num">${r[2]}</td><td class="r num${r[3] ? ' bad' : ''}">${r[3] || '<span class="na">-</span>'}</td><td class="r num">${r[4] || '<span class="na">-</span>'}</td><td><span class="lh-bar"><i style="width:${pct(r[2], r[1])}%"></i></span><small class="hr-s">${pct(r[2], r[1])}%</small></td><td><span class="hlp-ctl"><a class="btn-ghost sm" href="#hr-lweek">Weekly</a><a class="btn-ghost sm" href="#hr-lday">Daily</a></span></td></tr>`).join('')}</tbody>
            <tfoot><tr><td>Total</td><td class="r num">40</td><td class="r num">30</td><td class="r num bad">9</td><td class="r num">1</td><td><small class="hr-s">75%</small></td><td></td></tr></tfoot></table></div>
        </section>
        <section class="card panel" aria-labelledby="lh-at-h">
          <div class="mod-h"><h3 id="lh-at-h">${I('bell', '')}Needs attention</h3><span class="chip act nodot">5</span></div>
          <ul class="lh-att">${ATT.map(a => `<li><span class="lh-ic ${a[0]}">${I(a[1], '')}</span><span><b>${a[2]}</b><small>${a[3]}</small><a class="link" href="#${a[4]}">${a[5]} ${I('arrow', '')}</a></span></li>`).join('')}</ul>
        </section>
      </div>
      <p class="mt-note">Shown for Gokarna Luxuria; switch the property with the Location selector in the top bar. Roster figures are for Front Desk, the sub-department read from live.</p>
` + s.slice(l1);
// Summary: status chips and sub-department filter that work
const lsf = `        <div class="hlp-ctl hr-f lr-sf"><div class="pp-seg hr2-seg" role="group" aria-label="Status"><button type="button" class="on" data-ls="">All 40</button><button type="button" data-ls="Working">Working 30</button><button type="button" data-ls="Open">Open 9</button><button type="button" data-ls="On Hold">On hold 1</button></div><label class="fld"><span>Sub-department</span><select id="ls-sd"><option value="">All sub-departments</option>${SD.map(r => `<option>${r[0]}</option>`).join('')}</select></label></div>\n`;
const lsAt = s.indexOf('<table class="compact lr-sum">'); const lsWrap = s.lastIndexOf('        <div class="tbl-wrap">', lsAt); if (lsAt < 0 || lsWrap < 0) throw new Error('summary table');
s = s.slice(0, lsWrap) + lsf + s.slice(lsWrap);
rep('<a href="#hr-lsum" data-fv="hr-lsum">Location HR Summary</a>', '<a href="#hr-lsum" data-fv="hr-lsum">Summary</a>');

/* =====================================================================
   5. CSS
   ===================================================================== */
rep('.chip.band-top{', `/* fix82: page strip under the header (sub-pages of one tab); uniform overview; IT Access; Location HR overview */
.hr-subrow{align-self:flex-start;flex-wrap:wrap;max-width:100%}
.hr-subrow .num{color:var(--muted);font-weight:var(--fw-medium)}
.hr-subrow a.on .num{color:inherit}
.uo-g{align-items:start}
.tip-i{display:inline-flex;margin-left:6px;color:var(--muted);cursor:help;vertical-align:middle}
.ia-how{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;padding:14px 16px}
.ia-how>div{display:flex;gap:10px;align-items:flex-start}
.ia-how span{display:flex;flex-direction:column;gap:2px}
.ia-how small,.ia-other small{font-size:var(--fs-12);color:var(--muted);font-weight:var(--fw-regular)}
.ia-n{display:inline-flex;align-items:center;justify-content:center;flex:none;width:26px;height:26px;border-radius:var(--r-round);background:var(--sel-bg);color:var(--sel-fg);font-size:var(--fs-12)}
.ia-other{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}
.ia-other button{display:flex;gap:10px;align-items:flex-start;text-align:left;padding:12px;border:1px solid var(--border);border-radius:var(--r-12);background:var(--surface);color:var(--ink);font:inherit;cursor:pointer}
.ia-other button:hover{border-color:var(--accent-line);background:var(--surface-2)}
.ia-other button>.i{flex:none;color:var(--icon-blue)}
.ia-other span{display:flex;flex-direction:column;gap:3px;min-width:0}
.ia-other b{font-size:var(--fs-13)}
#view-hr-itacc .mt-empty .btn-solid{margin-top:10px}
.lh-g{display:grid;grid-template-columns:minmax(0,1.7fr) minmax(0,1fr);gap:16px;align-items:start}
.lh-bar{display:inline-block;width:60px;height:6px;margin-right:6px;border-radius:var(--r-pill);background:var(--surface-2);overflow:hidden;vertical-align:middle}
.lh-bar i{display:block;height:100%;background:var(--accent)}
.lh-sd .hr-s{display:inline}
.lh-sd td:nth-child(6){white-space:nowrap}
.lh-att{list-style:none;margin:0;padding:0;display:flex;flex-direction:column}
.lh-att li{display:flex;gap:10px;padding:10px 0;border-top:1px solid var(--line)}
.lh-att li:first-child{border-top:0;padding-top:0}
.lh-att span:last-child{display:flex;flex-direction:column;gap:2px;min-width:0}
.lh-att small{font-size:var(--fs-12);color:var(--muted)}
.lh-att .link{font-size:var(--fs-12)}
.lh-ic{display:inline-flex;align-items:center;justify-content:center;flex:none;width:28px;height:28px;border-radius:var(--r-8)}
.lh-ic.bad{background:var(--act-bg);color:var(--act-fg)}
.lh-ic.watch{background:var(--watch-bg);color:var(--watch-fg)}
.lr-sf{justify-content:space-between}
@media (max-width:1400px){.ia-other{grid-template-columns:repeat(2,minmax(0,1fr))}}
.chip.band-top{`);
// the old grouped-buttons styles from fix81 are no longer used
rep(`.ia-nav.ia-sec{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;padding:14px 16px}
.ia-grp{display:flex;flex-direction:column;gap:8px;min-width:0;padding-left:12px;border-left:1px solid var(--border)}
.ia-grp:first-child{padding-left:0;border-left:0}
.ia-grp small{font-size:var(--fs-11);font-weight:var(--fw-semibold);color:var(--muted);text-transform:uppercase;letter-spacing:.04em}
.ia-grp>div{display:flex;flex-wrap:wrap;gap:6px}
#view-hr-itacc .mt-empty .btn-solid{margin-top:10px}
`, '');

/* =====================================================================
   6. JS
   ===================================================================== */
rep('/* ---------- Founder area tabs ---------- */', `/* fix82: Workforce page strip, uniform Missing orders, IT Access, Location HR Summary filters */
(() => {
  const say = MS.toast, $$ = (q, r = document) => [...r.querySelectorAll(q)];
  /* Workforce strip: under Exits the pages keep the Exits hashes, elsewhere the Analytics ones */
  const AN = ['hr-wf', 'hr-wf-prop', 'hr-wf-hire', 'hr-wf-ins', 'hr-wf-exr'], EX = ['hr-ex-wf', 'hr-ex-wfp', 'hr-ex-wfh', 'hr-ex-wfi', 'hr-ex-wfx'];
  const wf = () => { const h = location.hash.slice(1); const set = EX.includes(h) ? EX : AN; $$('.wf-subt a').forEach(a => a.href = '#' + set[+a.dataset.wf]); };
  addEventListener('hashchange', wf); wf();
  /* Uniform overview: Missing orders picks */
  const mo = document.getElementById('uo-mo');
  if(mo){ const cnt = () => { const n = $$('.uo-cb:checked', mo).length; document.getElementById('uo-req').textContent = \`Request (\${n})\`; return n; };
    mo.addEventListener('change', cnt);
    document.getElementById('uo-all').addEventListener('click', () => { const all = $$('.uo-cb', mo); const on = all.some(c => !c.checked); all.forEach(c => c.checked = on); cnt(); });
    document.getElementById('uo-req').addEventListener('click', () => { const n = cnt(); say(n ? \`Order request for \${n} people would be emailed to the vendor (mockup only, not sent).\` : 'Tick at least one person first.'); }); }
  /* IT Access */
  const iv = document.getElementById('view-hr-itacc'), dlg = document.getElementById('ia-dlg');
  if(iv && dlg){ let mode = 'open';
    const run = () => { const q = document.getElementById('ia-q').value.trim().toLowerCase(); const rows = $$('#ia-b tr[data-ia]');
      let shown = 0; rows.forEach(r => { const m = (mode === 'all' || r.dataset.ia === mode) && (!q || r.textContent.toLowerCase().includes(q)); r.hidden = !m; if(m) shown++; });
      iv.querySelector('.ia-none').hidden = shown > 0 || mode !== 'open';
      const o = rows.filter(r => r.dataset.ia === 'open').length, rv = rows.length - o;
      document.getElementById('ia-co').textContent = o; document.getElementById('ia-cr').textContent = rv; document.getElementById('ia-ca').textContent = rows.length;
      document.getElementById('ia-ko').textContent = o; document.getElementById('ia-kr').textContent = rv; };
    iv.addEventListener('click', e => {
      const sb = e.target.closest('[data-ia]'); if(sb && sb.tagName === 'BUTTON'){ mode = sb.dataset.ia; run(); return; }
      if(e.target.closest('.ia-grant')){ dlg.showModal(); return; }
      if(e.target.closest('.ia-x')){ dlg.close(); return; }
      const rk = e.target.closest('.ia-rv'); if(rk){ const r = rk.closest('tr'); r.dataset.ia = 'rev'; r.cells[4].innerHTML = '<span class="chip na nodot">Revoked 03 Dec 2026</span>'; r.cells[5].innerHTML = ''; run(); say(r.querySelector('.nm').textContent + ': access revoked (mockup only).'); } });
    dlg.addEventListener('click', e => { if(e.target === dlg) dlg.close(); });
    document.getElementById('ia-dlg-f').addEventListener('submit', e => { e.preventDefault(); const em = document.getElementById('ia-emp').value.split(' · '), sys = document.getElementById('ia-sys').value;
      const d = new Date(document.getElementById('ia-from').value || '2026-12-03').toLocaleDateString('en-GB', {day:'2-digit', month:'short', year:'numeric'});
      const tr = document.createElement('tr'); tr.dataset.ia = 'open';
      tr.innerHTML = \`<td><span class="nm">\${em[0]}</span><small class="hr-s">\${em[1]} · \${em[2]}</small></td><td>\${MS.esc(sys)}</td><td class="num">\${d}</td><td>You</td><td><span class="chip good nodot">Open</span></td><td><button class="btn-ghost sm ia-rv" type="button">Revoke</button></td>\`;
      document.getElementById('ia-b').insertBefore(tr, document.querySelector('#ia-b tr[data-ia="rev"]')); dlg.close(); mode = 'open';
      $$('.ia-seg button', iv).forEach(b => b.classList.toggle('on', b.dataset.ia === 'open')); run(); say(\`\${em[0]} can now use \${sys} (mockup only, not saved).\`); });
    document.getElementById('ia-q').addEventListener('input', run); }
  /* Location HR Summary: status and sub-department filters */
  const ls = document.getElementById('view-hr-lsum');
  if(ls){ let st = ''; const sd = document.getElementById('ls-sd');
    const run = () => { let grp = null, keep = 0;
      $$('.lr-sum tbody tr', ls).forEach(r => { if(r.classList.contains('lr-grp')){ if(grp) grp.hidden = !keep; grp = r; keep = 0; return; }
        const c = r.cells; const m = (!st || c[7].textContent.trim() === st) && (!sd.value || c[1].textContent.trim() === sd.value.replace('&amp;', '&')); r.hidden = !m; if(m) keep++; });
      if(grp) grp.hidden = !keep; };
    ls.addEventListener('click', e => { const b = e.target.closest('[data-ls]'); if(b){ st = b.dataset.ls; run(); } }); sd.addEventListener('change', run); }
})();

/* ---------- Founder area tabs ---------- */`);

fs.writeFileSync(file, s); console.log('ok');
