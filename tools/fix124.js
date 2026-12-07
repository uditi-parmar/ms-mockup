// fix124: Audit section, copied from live MS (look-only capture 7 Dec 2026, property picked on live: Head Office).
// Sidebar as on live: Overview; Audits (All audits, Start New Audit); Action points (Action Points, Dashboard);
// Risk audits (Assessments, Dashboard, Trends, Risk Template); Question bank.
// - Recent audits: the 10 audits already captured from live for HR > Internal Audits (auditor shown as a placeholder).
// - Action points, risk assessments, heat-map and trends show what live shows for Head Office: empty, all zero.
// - Risk Template: all 115 points in 12 banks as on live (em dashes in live text written as commas).
// - Question bank pages did not open for this account on live, so the page lists them and says so.
// Anything that saves on live (start audit, new assessment, edit, remove, upload) only explains itself.
const fs = require('fs');
const F = 'mms-home.html';
let h = fs.readFileSync(F, 'utf8');
if (h.includes('id="view-au-ov"')) { console.log('fix124 already applied'); process.exit(1); }
const must = (c, m) => { if (!c) { console.error('fix124: ' + m); process.exit(2); } };
const rep1 = (a, b, l) => { must(h.split(a).length === 2, 'expected once: ' + l); h = h.replace(a, b); };
const esc = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const amp = s => String(s).replace(/&/g, '&amp;');
const S = ' <span>/</span> ';
const head = (crumb, title, note, ctl) => `      <section class="f-head">\n        <div><div class="crumb">Audit${crumb ? S + crumb : ''}</div><h1>${title}</h1>${note ? `<p class="mt-note">${note}</p>` : ''}</div>${ctl ? `\n        <div class="hlp-ctl">${ctl}</div>` : ''}\n      </section>\n`;
const view = (id, inner) => `    <main class="content view mtv fnv bpv bcv auv" id="view-${id}" hidden>\n${inner}    </main>\n`;
const card = (title, note, inner, ctl, cls) => `      <section class="card panel${cls ? ' ' + cls : ''}">\n        <div class="mod-h"><div><h3>${title}</h3>${note ? `<p class="mt-note">${note}</p>` : ''}</div>${ctl ? `<div class="hlp-ctl">${ctl}</div>` : ''}</div>\n${inner}      </section>\n`;
const th = t => typeof t === 'string' ? `<th>${t}</th>` : `<th class="${t[1] || 'r'}">${t[0]}</th>`;
const tbl = (cls, ths, rows) => `        <div class="tbl-wrap"><table class="compact fn-t${cls ? ' ' + cls : ''}"><thead><tr>${ths.map(th).join('')}</tr></thead>\n          <tbody>${rows.join('\n          ')}</tbody></table></div>\n`;
const none = (n, t) => `<tr><td colspan="${n}" class="empty-s">${t}</td></tr>`;
const kpis = (cls, a) => `      <div class="hlp-kpis card${cls ? ' ' + cls : ''}">${a.map(([k, v, e, c]) => `<div><small>${k}</small><b class="num${c ? ' ' + c : ''}">${v}</b>${e ? `<em>${e}</em>` : ''}</div>`).join('')}</div>\n`;
const say = (t, why, cls) => `<button class="${cls || 'btn-ghost sm'}" type="button" data-say="${esc(why)}">${t}</button>`;
const sel = (label, opts) => `<label class="fld bc-nolbl au-f"><span>${label}</span><select aria-label="${label}">${opts.map(o => `<option>${o}</option>`).join('')}</select></label>`;
const srch = (ph) => `<label class="fld bc-nolbl au-q"><span>Search</span><input type="search" placeholder="${ph}" aria-label="Search"></label>`;
const sw = (label, tabs, on = 0) => `      <div class="pp-seg opx-seg fn-seg bc-seg" role="group" aria-label="${label}" data-fn-sw>${tabs.map(([k, t], i) => `<button type="button" data-fn-k="${k}"${i === on ? ' class="on"' : ''} aria-pressed="${i === on}">${t}</button>`).join('')}</div>\n`;
const pane = (k, on, inner) => `      <div class="fn-pane" data-fn-p="${k}"${on ? '' : ' hidden'}>\n${inner}      </div>\n`;
const ovc = (t, p, href, open) => `<section class="card panel bc-ovc"><h3>${t}</h3>${p ? `<p class="mt-note">${p}</p>` : ''}${href ? `<a class="link" href="${href}">${open || 'Open'} &#8594;</a>` : ''}</section>`;
const SAVES = 'This saves on live, so it is not done in the mockup.';
const NOPEN = 'This page did not open for this account on live, so it is not designed here.';
const CYC = 'Review Based Risk Assessments';

// ---------- recent audits (as captured from live for HR > Internal Audits) ----------
const AU = [['Rishikesh Select', '10 Nov', 'Draft', '64.47%', 176, 97, 38], ['Goa Luxuria', '10 Nov', 'Draft', '', 0, 0, 0], ['Goa Luxuria', '27 Oct', 'Submitted', '58.42%', 163, 116, 32], ['Nainital Select', '28 Sep', 'Submitted', '51.79%', 130, 121, 60],
  ['Rishikesh Riverside', '11 Aug', 'Submitted', '47.47%', 122, 135, 54], ['Rishikesh Select Mohanchatti', '6 Aug', 'Submitted', '58.49%', 155, 110, 46], ['Udaipur Luxuria', '2 Jul', 'Submitted', '64.71%', 154, 84, 73],
  ['Udaipur Select Haridasji', '1 Jul', 'Submitted', '62.26%', 160, 97, 54], ['Udaipur Verandah', '30 Jun', 'Submitted', '65.91%', 174, 90, 47], ['Jaipur Hostel', '18 May', 'Submitted', '60%', 186, 124, 61]];
const auRows = AU.map(r => `<tr><td>${r[0]}</td><td class="num">${r[1]}</td><td>Auditor A</td><td><span class="chip ${r[2] === 'Draft' ? 'watch' : 'good'} nodot">${r[2]}</span></td><td class="r num">${r[3] || '-'}</td><td class="r num">${r[4]}</td><td class="r num">${r[5]}</td><td class="r num">${r[6]}</td><td class="r num">0</td><td>${say('Open', 'The audit report was not opened on live, so it is not designed here.', 'link')}</td></tr>`);
const auTbl = tbl('au-tbl', ['Property', 'Date', 'Auditor', 'Status', ['Score'], ['Pass'], ['Fail'], ['NA'], ['Pending'], ['', 'r']], auRows);
const START = `<a class="btn-solid" href="#au-new"><svg class="i ic-s"><use href="#plus"/></svg>Start new audit</a>`;
const AUNOTE = 'Properties, dates, statuses and scores as captured from live; the auditor is a placeholder.';

// ======================================================================
// Overview (live /audit: Internal Audits)
// ======================================================================
const vOv = view('au-ov', head('', 'Internal Audits', 'Run the property master checklist, record observations, generate the report, and track follow-up action points.', START)
  + `      <section class="card panel bc-flt">\n${sw('Audit shortcuts', [['ap', '1 · Action points'], ['ra', '2 · Risk audits']])}`
  + pane('ap', true, `        <div class="au-lnks"><a class="bc-chipl" href="#au-ap">Action Points</a><a class="bc-chipl" href="#au-apd">Dashboard</a></div>\n`)
  + pane('ra', false, `        <div class="au-lnks"><a class="bc-chipl" href="#au-ra">Assessments</a><a class="bc-chipl" href="#au-rad">Dashboard</a><a class="bc-chipl" href="#au-rat">Trends</a><a class="bc-chipl" href="#au-rt">Risk Template</a></div>\n`)
  + `      </section>\n`
  + card(`Recent audits <span class="muted">(10)</span>`, AUNOTE, auTbl));

// ======================================================================
// Audits: All audits, Start New Audit
// ======================================================================
const vAll = view('au-all', head('Audits', 'All audits', 'Every internal audit by date and property, with a button to start a new one.', START)
  + card(`Audits <span class="muted">(10)</span>`, AUNOTE, auTbl));

const AREAS = [['Engineering', 62], ['F&amp;B Production', 47], ['F&amp;B Service', 74], ['Front Office', 42], ['Housekeeping', 38], ['Human Resource', 19], ['Marketing', 21], ['Revenue', 8]];
const PROPS = ['Head Office', 'Goa Luxuria', 'Gokarna Luxuria', 'Jaipur Hostel', 'Jawai Luxuria', 'Kings Abode Ranakpur', 'Koksar Luxuria', 'Mcleodganj Select', 'Moustache Hostel Tapovan, Rishikesh', 'Moustache Luxuria Jim Corbett', 'Mussoorie Select', 'Nainital Select', 'Ranthambore', 'Rishikesh Luxuria', 'Rishikesh Riverside', 'Rishikesh Select', 'Rishikesh Select Mohanchatti', 'Sisodia Bagh', 'Udaipur Luxuria', 'Udaipur Select Haridasji', 'Udaipur Verandah'];
const vNew = view('au-new', head('Audits', 'Start new audit', 'Pick a property and the departments to check, then begin a fresh audit against the master checklist.')
  + `      <section class="card panel au-form">
        <div class="au-2"><label class="fld"><span>Property</span><select aria-label="Property">${PROPS.map(p => `<option>${p}</option>`).join('')}</select></label><label class="fld"><span>Audit date</span><input type="date" value="2026-12-07" aria-label="Audit date"></label></div>
        <fieldset class="au-scope"><legend>Audit scope</legend>
          <label class="au-opt"><input type="radio" name="au-scope" value="full" checked><span><b>Full property audit</b><small>All 8 areas · 311 questions</small><em>The complete Property Master Checklist. Use this for quarterly or annual audits.</em></span></label>
          <label class="au-opt"><input type="radio" name="au-scope" value="some"><span><b>Specific areas only</b><small>Tick the areas you want to cover</small><em>Use for surprise spot-checks or follow-ups when you only need to audit Housekeeping, F&amp;B Production, etc.</em></span></label>
        </fieldset>
        <div class="au-areas" hidden>
          <div class="bc-row"><h4>Audit areas</h4><div class="hlp-ctl"><button class="link" type="button" data-au-all="1">Select all</button><button class="link" type="button" data-au-all="0">Select none</button></div></div>
          <div class="au-grid">${AREAS.map(([a, n]) => `<label class="au-area"><input type="checkbox" checked data-q="${n}"><span>${a}</span><small>${n} questions</small></label>`).join('')}</div>
          <p class="mt-note" data-au-cnt>8 of 8 areas selected · 311 questions will be loaded.</p>
        </div>
        <label class="fld"><span>Notes (optional)</span><textarea rows="3" placeholder="Context for this audit, e.g. quarterly review, surprise spot-check" aria-label="Notes"></textarea></label>
        <div class="bc-row au-end">${say('Start audit &#8594;', SAVES, 'btn-solid')}</div>
      </section>\n`);

// ======================================================================
// Action points: Action Points, Dashboard
// ======================================================================
const NOAP = 'No action points for the chosen property.';
const vAp = view('au-ap', head('Action points', 'Action Points', 'Every follow-up point from audits, by status, with filters for department, assignee and priority, plus overdue days.',
  say('&#8595; Excel', 'There are no action points to export for the chosen property.') + say('&#8595; PDF', 'There are no action points to export for the chosen property.') + `<a class="btn-ghost sm" href="#au-apd">Dashboard</a>`)
  + `      <section class="card panel bc-flt">
        <div class="pp-seg opx-seg fn-seg bc-seg" role="group" aria-label="Status">${['All', 'Open', 'Submitted / In review', 'Closed', 'Overdue', 'Reopened', 'Cancelled'].map((t, i) => `<button type="button"${i ? ` aria-pressed="false" data-say="${NOAP}"` : ' class="on" aria-pressed="true"'}>${t} <span class="au-n">0</span></button>`).join('')}</div>
        <div class="bc-row"><div class="bc-row bc-left">${srch('Search title, property, dept, assignee...')}${sel('Department', ['All departments'])}${sel('Assignee', ['All assignees'])}${sel('Priority', ['All priorities'])}</div><span class="mt-note">0 shown</span></div>
      </section>\n`
  + `      <section class="card panel"><p class="empty-s">${NOAP}</p></section>\n`);

const vApd = view('au-apd', head('Action points', 'Action Points · Dashboard', 'Charts of audit action points: what is overdue, who holds them, how many close each week, worst critical ones.')
  + kpis('', [['Total points', '0'], ['Open', '0', '', 'bad'], ['Closed', '0', '', 'good'], ['Overdue', '0', '', 'bad'], ['Closure %', '0%', '', 'bad']])
  + `      <div class="au-2">\n`
  + card('By property', '', tbl('', ['Group', ['Total'], ['Open'], ['Closed'], ['Overdue'], ['Closure']], [none(6, NOAP)]), say('Sort: volume', 'Nothing to sort for the chosen property.', 'link'))
  + card('By department', '', tbl('', ['Group', ['Total'], ['Open'], ['Closed'], ['Overdue'], ['Closure']], [none(6, NOAP)]), say('Sort: volume', 'Nothing to sort for the chosen property.', 'link'))
  + `      </div>\n`
  + card('Open points by age', '', kpis('mt-k4', [['0-7 days', '0'], ['8-14 days', '0'], ['15-30 days', '0'], ['30+ days', '0']]).replace('      <div class="hlp-kpis card', '        <div class="hlp-kpis'))
  + card('Assignee performance', '', tbl('', ['Assignee', ['Assigned'], ['Closed'], ['Closure %'], ['Avg cycle'], ['Overdue'], ['Reopened']], [none(7, NOAP)])));

// ======================================================================
// Risk audits: Assessments, Dashboard, Trends, Risk Template
// ======================================================================
const cyc = (d) => `<span class="chip blue nodot au-cyc">${CYC}${d ? ' · ' + d : ''}</span>`;
const vRa = view('au-ra', head('Risk audits', 'Risk Assessment', 'Risk assessment cycles: start a new one and see each property\'s progress, rating spread and department risk.',
  `<a class="btn-ghost sm" href="#au-rad">Dashboard</a>` + say('+ New assessment', SAVES, 'btn-solid'))
  + `      <div>${cyc('2025-07-01 to 2026-07-01')}</div>\n`
  + kpis('mt-k4', [['Properties', '0/0', 'submitted · 0 draft · 0 not started'], ['Coverage', '0%', '0 of 0 cells rated'], ['Flagged points', '0', 'marked for attention'], ['Risk cells', '0 / 0 / 0', 'high / medium / low']])
  + card('Property overall rating', '', `        <div class="bc-chips"><span class="chip act nodot">High Risk: 0</span><span class="chip watch nodot">Medium Risk: 0</span><span class="chip good nodot">Low Risk: 0</span><span class="chip na nodot">Pending: 0</span></div>\n`)
  + card(CYC, '2025-07-01 to 2026-07-01 · 0 properties', `        <div class="bc-row bc-left">${srch('Search property...')}${sel('Tier', ['All tiers'])}${sel('Status', ['All statuses'])}${sel('Rating', ['All ratings'])}</div>\n        <p class="empty-s">The chosen property is not part of the risk assessment.</p>\n`));

const vRad = view('au-rad', head('Risk audits', 'Risk Heat-map', 'Heat map of the current risk assessment: each property\'s High, Medium or Low risk for every department.',
  say('&#8595; Export Excel', 'There is nothing to export for this assessment.'))
  + `      <div>${cyc('')}</div>\n`
  + `      <section class="card panel bc-flt">
        <div class="bc-row bc-left"><span class="mt-note">Legend:</span><span class="chip act nodot">High Risk</span><span class="chip watch nodot">Medium Risk</span><span class="chip good nodot">Low Risk</span><span class="chip na nodot">Pending</span><span class="chip na nodot">N/A (out of tier)</span><span class="mt-note">&#9873; = flagged points · &#128206; = evidence attached</span></div>
        <div class="bc-row bc-left"><b>Evidence coverage</b><span class="mt-note">0/0 applicable departments have evidence · 0 attachments total</span></div>
      </section>\n`
  + `      <section class="card panel"><p class="empty-s">No properties to show for this assessment.</p></section>\n`);

const vRat = view('au-rat', head('Risk audits', 'Risk Trends', 'Compare risk assessment cycles over time: overall risk spread, coverage, flags and high-risk departments.')
  + `      <section class="card panel"><p class="mt-note au-m0">Only one assessment so far. Create another cycle to see period-over-period trends.</p></section>\n`
  + `      <div class="au-2">\n` + card(CYC, '1 Jul 2025 to 1 Jul', kpis('mt-k3', [['Coverage', '0%'], ['Submitted', '0/0'], ['Flagged', '0']]).replace('      <div class="hlp-kpis card', '        <div class="hlp-kpis') + `        <p class="mt-note au-m0">H 0 · M 0 · L 0</p>\n`) + `      </div>\n`
  + card('High-risk properties per department (by cycle)', '', `        <p class="empty-s">No high-risk departments recorded yet.</p>\n`));

// Risk Template: 12 banks, 115 points. Row: area|parameter|point|source ('-' when live shows none).
const BANKS = [
  ['Human Resource', 'Scope: tier A · 15 properties', `Hiring & Onboarding|Operational|Is onboarding completed and updated in the HR system within the defined TAT — is any delayed onboarding recorded?|HR
Hiring & Onboarding|Operational|Are any key positions — GM, AGM, TOM, Restaurant Manager, Head Chef — currently vacant for more than the acceptable period?|HR Summary / HR
Hiring & Onboarding|Financial|Is the actual manpower cost within the budgeted P&L figure — is there a measurable cost variance for the current month?|Business Controller
Attendance & Discipline|Compliance|What is the leave percentage for the current period — is total leave days vs total working days within the acceptable threshold?|HR / HR Software
Training & Performance|Operational|Are OKRs and incentive plans formally communicated to location in-charge — is coverage measurable for the current period?|HR
Employee Engagement & Culture|Operational|Is attrition data tracked and reviewed for the last 6 months — is the attrition rate within the acceptable benchmark?|HR`],
  ['Finance', 'Scope: tier A · 15 properties', `Cash Control|Financial|Is Dynamic Currency Conversion (DCC) being used for digital payments through Paytm — is the process documented and compliant?|Account / Business Controller
Cash Control|Financial|Is there a defined process to reconcile credit card and UPI collections against Ezee system entries and the Summary Report?|GM / Account
Cash Control|Financial|Are there discrepancies identified between Swiggy and Zomato sales reports and the Optimus system — is the variance within accepted limits?|GM / Account / Business Controller
Audit & Closure|Operational|Is the night audit completed without delays each day — are there any instances of delayed or missed night audits in the last month?|Account / Revenue
Billing Compliance|Compliance|Are all bills properly signed, authorized by the approving authority, and uploaded to the system within defined timelines?|Account
Billing Compliance|Operational|Is the Purchase Order created in ZOHO as per the defined approval and documentation guidelines — are any gaps observed?|Account
Billing Compliance|Compliance|Are invoices generated and filed in ZOHO as per the prescribed guidelines — are any backdated or incorrectly coded invoices found?|Account
Expense Monitoring|Financial|Are utility expenses in line with last year actuals and current period budget — is there an unexplained variance?|Business Controller`],
  ['Marketing', 'Scope: tier C · 37 properties', `Property Branding Compliance|Operational|Is a segment-appropriate menu curated by the Marketing team and made available to the property as per the brand segment standard?|-`],
  ['Revenue', 'Scope: tier C · 37 properties', `Revenue Fundamentals|Operational|Is ADR dropping vs last year, budget, and market benchmarks — is the variance measurable and above the acceptable threshold?|-
Revenue Fundamentals|Financial|Is occupancy dropping vs last year, budget, and market comparable — is the shortfall measurable and above acceptable threshold?|-
Revenue Fundamentals|Operational|Is the property review score declining vs last year — is the month-on-month trend negative for the last 3 months?|-
Revenue Team Alignment|Financial|Is the GP process being followed — is the GP worksheet implemented, verified by the revenue team, and complete for the current period?|-
Revenue Team Alignment|Compliance|Is a proper closing note maintained for each reservation and shift — are any gaps or missing entries observed?|-
Revenue Team Alignment|Financial|What is the count of refund cases processed without proper documentation or management approval in the last 30 days?|-
Revenue Efficiency|Financial|What is the booking conversion ratio — Bookings vs Enquiries — and is it within the acceptable benchmark for the property segment?|-
Property Updates & Maintenance Impact|Operational|Is there a delay in Booking.com commission payment — is the number of days delayed within the acceptable limit?|-
Property Updates & Maintenance Impact|Operational|Is there a delay in Ezee payment settlement — is the number of delayed days tracked and within acceptable limits?|-
Property Updates & Maintenance Impact|Financial|Is extra income from upselling and ancillary services below the defined benchmark — is the actual vs expected variance measurable?|-`],
  ['Engineering', 'Scope: tier A · 15 properties', ''],
  ['Housekeeping', 'Scope: tier A · 15 properties', `-|Financial|Has a housekeeping material stock take been completed within the last 6 months — are results documented in the master file?|Master File
-|Financial|Has an in-room amenity stock take been conducted within the last 6 months — is the count accurate and recorded?|Master File
Lost & Found|Compliance|Is a Lost and Found register implemented and actively maintained at the location — are all entries logged with date, item, and room number?|GM
Deep Cleaning|Operational|Is there a predefined and documented room-wise deep cleaning schedule in place for the current month — are completions signed off by the supervisor?|GM
Equipment|Compliance|Is the monthly equipment stock take completed and documented — are cross-checks conducted against the master equipment list?|Master File`],
  ['Front Office', 'Scope: tier A · 15 properties', `-|Operational|Are backdated or bulk uploads being observed instead of real-time uploads — is the frequency of delayed uploads tracked?|Finance
Front Office Controls|Financial|Is the proportion of cash transactions high relative to total collections — is the cash vs digital ratio above the acceptable risk threshold?|Finance / GM
Front Office Controls|Financial|Are frequent refunds or system adjustments observed in the property reports — is the count and percentage within acceptable limits?|Finance / GM`],
  ['F&B Service', 'Scope: tier C · 37 properties', `-|Financial|Is the average order value (AOV) being tracked and analyzed against the prior period benchmark — is there a measurable declining trend?|Business Controller
Beverage Service|Financial|Is beverage cost percentage within the defined benchmark — is there a measurable variance requiring investigation?|GM / Business Controller`],
  ['F&B Kitchen', 'Scope: tier C · 37 properties', `Staff Hygiene & Kitchen Discipline|Financial|Is the labor cost percentage within the defined budget benchmark — is the actual vs budget variance measurable for the current period?|Business Controller
Staff Hygiene & Kitchen Discipline|Financial|Is the wastage percentage within the defined benchmark — is actual wastage vs standard ratio within the acceptable threshold?|GM
Staff Hygiene & Kitchen Discipline|Financial|Is daily consumption reconciled against POS sales — is the variance within acceptable limits and reviewed by the Head Chef?|GM / Business Controller
Staff Hygiene & Kitchen Discipline|Operational|Is the indenting and purchase approval process followed — is the count of approved vs total indents measurable for the current month?|GM / Finance
Kitchen Controls|Financial|Is the daily complimentary food sheet maintained and tracked — is the value of comps within the approved budget for the current month?|GM / Business Controller
Kitchen Controls|Operational|Is staff meal production count tracked daily — is the meals per staff count reconciled against the standard for the current month?|GM / Business Controller
Kitchen Controls|Financial|Is breakfast consumption tracked against covers — is the consumption vs covers variance measurable and within the defined benchmark?|GM / Business Controller
Kitchen Controls|Financial|Is kitchen raw material inventory tracked and reconciled — is the variance between indents, receiving, and consumption within limits?|GM / Business Controller
Kitchen Controls|Operational|Is the F&B kitchen equipment inventory maintained and updated — are all items tracked with condition status noted?|GM / Business Controller`],
  ['B2C', 'Scope: tier C · 37 properties', `-|Operational|Is the Google My Business (GMB) address and map pin verified for accuracy — is there any address or pin mismatch observed?|-
-|Operational|Are Wi-Fi credentials — SSID and password — accurately communicated to the B2C team and up to date in the directory?|-
-|Operational|Is parking information consistently and correctly communicated across OTA listings, the website, and the B2C directory?|-
-|Operational|Is driver stay information — charges, availability, and process — accurately communicated to the B2C team and documented?|-
Call Quality & Information Accuracy|Operational|Do B2C call audits indicate misinformation on basic property policies — is the error rate from sampled calls within acceptable limits?|-
Booking & Payment Compliance|Compliance|Are there any unauthorized booking amendments done by B2C agents — is the count of such cases tracked and reported?|-
Booking & Payment Compliance|Operational|Are clear and complete notes added in Ezee bookings by B2C agents — is the percentage of bookings with complete notes measurable?|-
Booking & Payment Compliance|Financial|Is payment correctly communicated and collected as per policy at the booking and check-in stage — are discrepancies tracked?|-
B2C Communication & Coordination|Operational|Are infrastructure or facility changes at the property communicated to the B2C team on time — are any gaps in communication recorded?|-
B2C Communication & Coordination|Operational|Are temporary facility closures proactively communicated to guests before arrival — is the lead time within acceptable limits?|-
B2C Communication & Coordination|Operational|Are nearby disturbances — construction, events, road closures — proactively communicated to guests prior to check-in?|-
B2C Communication & Coordination|Operational|Are sudden operational issues reported immediately to the B2C team — is the escalation turnaround within the defined response window?|-
B2C Communication & Coordination|Operational|Are repeated complaints on the same issue tracked and addressed with a root cause action — is the repeat complaint rate declining?|-`],
  ['B2B', 'Scope: tier C · 37 properties', `Rate Parity & Distribution|Financial|Is rate parity maintained across all B2B partner channels — are there any discrepancies between rates quoted and rates loaded on OTAs?|-
Rate Parity & Distribution|Financial|Are B2B rate contracts updated and signed for all active corporate and agent accounts — are any contracts expired or missing?|-
Rate Parity & Distribution|Compliance|Are B2B agent commission payments processed within the defined turnaround time — are there any delayed or disputed payments?|-
Booking & Documentation|Operational|Are B2B bookings entered in Ezee with complete notes — guest name, company, rate plan, and special requests — without gaps?|-
Booking & Documentation|Compliance|Are signed agreements or LOAs available on file for all active B2B accounts — are any accounts operating without a current agreement?|-
Booking & Documentation|Financial|Are B2B billing disputes tracked and resolved within the defined SLA — is the count of pending disputes within acceptable limits?|-
Performance & Revenue|Financial|Is B2B contribution to total room revenue tracked monthly — is the B2B revenue share within the defined benchmark for the property?|-
Performance & Revenue|Financial|Is the average B2B room rate and occupancy being monitored — is there a measurable decline vs last year or defined target?|-
Performance & Revenue|Operational|Are corporate account relationship reviews being conducted — is there any at-risk account flagged for reduced business in the last 3 months?|-
Payment & Credit Control|Financial|Are credit-on-account balances tracked and reviewed — is the outstanding amount within the approved credit limit per account?|-
Payment & Credit Control|Financial|Are B2B invoices raised and dispatched on time as per the billing cycle — are there any delayed invoices or missing documentation?|-
Communication & Coordination|Operational|Are property updates — facility changes, rate revisions, seasonal closures — communicated to B2B partners within the required lead time?|-
Communication & Coordination|Operational|Are B2B escalations and complaints tracked and resolved within defined timelines — is there a repeat issue pattern requiring corrective action?|-
Compliance|Compliance|Are no-show and early departure charges for B2B accounts applied correctly as per the signed agreement and property policy?|-`],
  ['Review Based (Rannkly)', 'Scope: tier C · 37 properties · manual (Rannkly)', `Staff Behavior|Operational|Are guests referencing rude tone, lack of greeting, or unwillingness to help from staff in recent reviews?|Rannkly
Staff Behavior|Operational|Are reviews citing slow response times or staff ignoring guest requests without resolution?|Rannkly
Staff Behavior|Operational|Are guests flagging unavailability of staff during peak hours or late-night operations?|Rannkly
Staff Behavior|Compliance|Are there review mentions of staff arguments, misbehavior, or conduct falling below brand standards?|Rannkly
Staff Behavior|Compliance|Are guests raising concerns around staff entering rooms without permission or breaching guest privacy?|Rannkly
Staff Behavior|Financial|Are reviews or complaints indicating staff soliciting or accepting extra money outside of defined charges?|Rannkly
Cleaning & Maintenance|Operational|Are guests referencing dirty or stained linen affecting room experience in reviews?|Rannkly
Cleaning & Maintenance|Operational|Are reviews citing visible dust, unclean surfaces, or inadequate room cleaning standards?|Rannkly
Cleaning & Maintenance|Operational|Are guests complaining about unclean washrooms, foul smell, or persistent stains in common areas?|Rannkly
Cleaning & Maintenance|Compliance|Are reviews reporting insects, cockroaches, or other hygiene hazards within the property?|Rannkly
Cleaning & Maintenance|Compliance|Are guests flagging improper waste disposal, overflowing bins, or foul odour in common areas?|Rannkly
Property Atmosphere|Operational|Are noise complaints from other guests or staff activity appearing in review feedback?|Rannkly
Property Atmosphere|Operational|Are guests commenting negatively on dull ambience, poor lighting, or uninspiring property vibe?|Rannkly
Property Atmosphere|Operational|Are reviews highlighting overcrowding or poorly managed common areas impacting guest experience?|Rannkly
Property Atmosphere|Compliance|Are neighbourhood complaints about loud or late-night music from the property being escalated?|Rannkly
Property Atmosphere|Financial|Is local authority involvement in operations arising from guest or neighbourhood complaints recorded?|Rannkly
Facilities|Operational|Are guests frequently citing non-functional or very slow Wi-Fi as a concern in reviews?|Rannkly
Facilities|Operational|Are amenities — AC, geyser, TV — reported as non-functional or below standard in guest reviews?|Rannkly
Facilities|Operational|Are guests flagging non-availability of facilities promised at booking — parking, power backup, or other amenities?|Rannkly
Facilities|Operational|Are reviews reflecting a general breakdown in property maintenance standards across multiple facilities?|Rannkly
Facilities|Compliance|Are there mismatches between OTA listing details and actual facilities available at the property?|Rannkly
Facilities|Compliance|Are guests complaining about hidden charges applied for basic facilities not disclosed at booking?|Rannkly
Comfort|Operational|Are reviews citing uncomfortable beds, inadequate pillows, or poor sleep quality as a recurring concern?|Rannkly
Comfort|Operational|Are room temperature issues — AC not cooling adequately or insufficient ventilation — appearing in reviews?|Rannkly
Comfort|Operational|Are guests reporting excessive noise within rooms affecting sleep quality or comfort?|Rannkly
Comfort|Compliance|Are reviews indicating rooms that fail to meet basic livable comfort standards expected at the segment level?|Rannkly
Security|Operational|Are guests flagging absence of a security guard or lack of visible safety measures at the property?|Rannkly
Security|Operational|Are reviews citing poor lighting in corridors, parking areas, or property entry points?|Rannkly
Security|Compliance|Are guests mentioning an unsafe environment, theft incidents, or suspicious activity in reviews?|Rannkly
Security|Compliance|Are reviews indicating absence of CCTV coverage or broken locks in guest-accessible areas?|Rannkly
Location|Operational|Are guests reporting difficulty locating the property or poor directional signage in reviews?|Rannkly
Location|Operational|Are bad road conditions or accessibility challenges frequently mentioned as guest concerns in reviews?|Rannkly
Location|Compliance|Are there reviews citing a mismatch between the map pin location and the actual property address?|Rannkly
Location|Compliance|Are guests flagging misleading proximity claims — listed near a landmark but located significantly further?|Rannkly
Value for Money|Operational|Are guests stating that the service quality does not justify the price charged during their stay?|Rannkly
Value for Money|Compliance|Are there reviews indicating non-transparency in pricing or billing discrepancies on final settlement?|Rannkly
Food Quality & Hygiene|Operational|Are guests complaining about poor food taste, stale items, or inconsistent quality in F&B reviews?|Rannkly
Food Quality & Hygiene|Operational|Are reviews flagging limited menu options or frequent unavailability of listed items?|Rannkly
Food Quality & Hygiene|Operational|Are guests referencing long food service wait times or excessive delay in order delivery in reviews?|Rannkly
Food Quality & Hygiene|Operational|Are reviews citing food served cold or not matching order specifications at delivery?|Rannkly
Food Quality & Hygiene|Compliance|Are there reports of food poisoning, stomach illness, or hygiene-related health concerns in guest reviews?|Rannkly
Food Quality & Hygiene|Compliance|Are guests citing unhygienic kitchen practices or visible cleanliness failures in food preparation areas?|Rannkly
Food Quality & Hygiene|Financial|Are guests flagging overpricing of food relative to portion size or quality delivered?|Rannkly
Food Quality & Hygiene|Financial|Are there reviews indicating non-transparent billing in food orders — extra charges or bill vs menu mismatches?|Rannkly`],
];
const B = BANKS.map(([n, sc, t]) => ({ n, sc, r: t ? t.split('\n').map(l => l.split('|').map(x => x.replace(/ — /g, ', ').trim())) : [] }));
const total = B.reduce((a, b) => a + b.r.length, 0);
must(total === 115 && B.length === 12, 'risk points ' + total);
B.forEach(b => b.r.forEach(r => must(r.length === 4, 'row cols in ' + b.n)));
const PCH = { Operational: 'blue', Financial: 'watch', Compliance: 'na' };
const bankPane = (b, i) => pane('rb' + i, i === 0, `        <p class="mt-note au-m0">${amp(b.sc)}</p>\n`
  + tbl('au-rtt', [['#', 'r'], 'Area', 'Parameter', 'RA point', 'Source', ['Actions', 'r']], b.r.length ? b.r.map((r, k) => `<tr><td class="r num">${k + 1}</td><td>${amp(r[0])}</td><td><span class="chip ${PCH[r[1]]} nodot">${r[1]}</span></td><td class="wrap">${amp(r[2])}</td><td>${amp(r[3])}</td><td class="r"><span class="au-acts">${say('Edit', SAVES, 'link')}${say('Remove', SAVES, 'link')}</span></td></tr>`)
    : [none(6, `No points in this bank. ${b.n} is intentionally empty.`)])
  + `        <div class="au-2 au-rtf"><div class="bc-row"><span>Add a point to <b>${amp(b.n)}</b></span>${say('+ New point', SAVES, 'btn-solid')}</div>`
  + `<div><b>Risk Assessment Points Template</b><p class="mt-note">Upload a CSV of points for <b>${amp(b.n)}</b>. Columns: area, parameter, ra_point, source.</p><div class="bc-row bc-left">${say('&#8595; Download template', 'The template file was not downloaded from live.')}${say('&#8593; Choose CSV', SAVES)}${say('Clear bank', SAVES)}</div></div></div>\n`);
const vRt = view('au-rt', head('Risk audits', 'Risk Assessment Question Bank', 'The question bank for risk assessments: add, edit and arrange the risk points rated at each property.')
  + `      <section class="card panel bc-flt">\n        <p class="mt-note au-m0">115 active RA point(s) across 12 banks.</p>\n`
  + sw('Risk bank', B.map((b, i) => ['rb' + i, `${amp(b.n)} <span class="au-n">${b.r.length}</span>`]))
  + B.map(bankPane).join('') + `      </section>\n`);

// ======================================================================
// Question bank (pages did not open for this account on live)
// ======================================================================
const qc = (t, p) => `<section class="card panel bc-ovc"><h3>${t}</h3><p class="mt-note">${p}</p>${say('Open &#8594;', NOPEN, 'link')}</section>`;
const vQb = view('au-qb', head('Question bank', 'Question bank', 'The audit checklist questions and how they are organised. These pages did not open for this account on live.')
  + `      <div class="bc-ov">${[
    qc('Audit Template', 'The audit checklist questions by department and area: add, edit, reorder or retire questions.'),
    qc('History', 'Log of every change to audit departments, areas and questions: who changed what, and when.'),
    qc('Structure', 'Set up the departments and areas that audit questions are grouped under, and their order.'),
    qc('Trash', 'Audit questions that were deleted, with the date removed, so they can be checked or brought back.'),
  ].join('')}</div>\n`);

// ---------- insert views ----------
const ALL = vOv + vAll + vNew + vAp + vApd + vRa + vRad + vRat + vRt + vQb;
must(!/[—–]/.test(ALL), 'dash in UI text');
rep1('    <main class="content view mtv fnv bpv tfv" id="view-tf-proj" hidden>', ALL + '    <main class="content view mtv fnv bpv tfv" id="view-tf-proj" hidden>', 'tf view');

// ---------- sidebar ----------
const NAV = `      <a href="#au-ov" class="parent" data-view="au" aria-expanded="false"><svg class="i"><use href="#audit"/></svg>Audit<svg class="i caret"><use href="#chev"/></svg></a>
      <div class="subnav" id="au-sub" aria-label="Audit sections" hidden>
        <a href="#au-ov" data-fv="au-ov">Overview</a>
        <a href="#au-all" data-auaud="1" class="has-dd">Audits<svg class="i dd"><use href="#chevd"/></svg></a>
        <div class="sub2" id="auaud-sub" hidden>
          <a href="#au-all" data-fv="au-all">All audits</a>
          <a href="#au-new" data-fv="au-new">Start New Audit</a>
        </div>
        <a href="#au-ap" data-auap="1" class="has-dd">Action points<svg class="i dd"><use href="#chevd"/></svg></a>
        <div class="sub2" id="auap-sub" hidden>
          <a href="#au-ap" data-fv="au-ap">Action Points</a>
          <a href="#au-apd" data-fv="au-apd">Dashboard</a>
        </div>
        <a href="#au-ra" data-aura="1" class="has-dd">Risk audits<svg class="i dd"><use href="#chevd"/></svg></a>
        <div class="sub2" id="aura-sub" hidden>
          <a href="#au-ra" data-fv="au-ra">Assessments</a>
          <a href="#au-rad" data-fv="au-rad">Dashboard</a>
          <a href="#au-rat" data-fv="au-rat">Trends</a>
          <a href="#au-rt" data-fv="au-rt">Risk Template</a>
        </div>
        <a href="#au-qb" data-fv="au-qb">Question bank</a>
      </div>
`;
rep1('      <a href="#"><svg class="i"><use href="#audit"/></svg>Audit</a>\n', NAV, 'audit link');

// ---------- routing ----------
const IDS = ['au-ov', 'au-all', 'au-new', 'au-ap', 'au-apd', 'au-ra', 'au-rad', 'au-rat', 'au-rt', 'au-qb'];
rep1('const SECTIONS = [', `const AUVIEWS = {${IDS.map(i => `'${i}':'view-${i}'`).join(', ')}};\nconst SECTIONS = [`, 'sections');
rep1("['bc','bc-sub',BCVIEWS]]", "['bc','bc-sub',BCVIEWS], ['au','au-sub',AUVIEWS]]", 'sections bc');
rep1('BCVIEWS), inSec', 'BCVIEWS, AUVIEWS), inSec', 'route all');
rep1('const SUBS = [', `const SUBS = [['auaud-sub','[data-auaud]',h => ["au-all","au-new"].includes(h)], ['auap-sub','[data-auap]',h => ["au-ap","au-apd"].includes(h)], ['aura-sub','[data-aura]',h => ["au-ra","au-rad","au-rat","au-rt"].includes(h)], `, 'subs');
const TT = { 'au-ov': 'Audit Overview', 'au-all': 'Audit All audits', 'au-new': 'Audit Start New Audit', 'au-ap': 'Audit Action Points', 'au-apd': 'Audit Action Points Dashboard', 'au-ra': 'Audit Risk Assessments', 'au-rad': 'Audit Risk Heat-map', 'au-rat': 'Audit Risk Trends', 'au-rt': 'Audit Risk Template', 'au-qb': 'Audit Question bank' };
rep1(`'fn-setup':"MMS Finance Setup",`, `'fn-setup':"MMS Finance Setup", ${Object.entries(TT).map(([k, v]) => `'${k}':"MMS ${v}"`).join(', ')},`, 'titles');

// ---------- behaviour: Start new audit scope and area count ----------
const js = `/* ---------- fix124: Audit, Start new audit (scope, areas) ---------- */
(() => {
  const v = document.getElementById('view-au-new'); if (!v) return;
  const box = v.querySelector('.au-areas'), cnt = v.querySelector('[data-au-cnt]');
  const count = () => { const c = [...box.querySelectorAll('input[type=checkbox]')], on = c.filter(x => x.checked);
    cnt.textContent = on.length + ' of ' + c.length + ' areas selected · ' + on.reduce((a, x) => a + +x.dataset.q, 0) + ' questions will be loaded.'; };
  v.addEventListener('change', e => { if (e.target.name === 'au-scope') box.hidden = e.target.value !== 'some'; if (e.target.type === 'checkbox') count(); });
  v.addEventListener('click', e => { const b = e.target.closest('[data-au-all]'); if (!b) return; box.querySelectorAll('input[type=checkbox]').forEach(x => x.checked = b.dataset.auAll === '1'); count(); });
})();
`;
const jsAnchor = '/* ---------- v2-01 + v2-04:';
rep1(jsAnchor, js + '\n' + jsAnchor, 'js anchor');

// ---------- CSS ----------
const css = `.auv .au-lnks{display:flex;flex-wrap:wrap;gap:8px}
.auv .au-n{margin-left:4px;color:var(--muted);font-variant-numeric:tabular-nums}
.auv .pp-seg button.on .au-n{color:inherit;opacity:.8}
.auv .au-2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;align-items:start}
.auv .au-2>.card{margin:0}
.auv .au-m0{margin:0}
.auv .au-cyc{height:auto;padding:4px 12px}
.auv .au-q{min-width:300px}
.auv .au-form textarea{padding:10px 12px;border:1px solid var(--control-line);border-radius:var(--control-radius);background:var(--control-bg);font:var(--fw-medium) var(--fs-13) var(--font);color:var(--ink);resize:vertical}
.auv .au-form textarea::placeholder{color:var(--faint);font-weight:var(--fw-regular)}
.auv .au-f{min-width:170px}
.auv .au-form{gap:14px}
.auv .au-scope{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin:0;padding:0;border:0}
.auv .au-scope legend{margin-bottom:6px;font-size:var(--label-size);font-weight:var(--label-weight);color:var(--label-fg)}
.auv .au-opt{display:flex;gap:10px;align-items:flex-start;padding:12px 14px;border:1px solid var(--border);border-radius:var(--r-12);cursor:pointer}
.auv .au-opt:has(input:checked){border-color:var(--icon-blue);background:var(--pale)}
.auv .au-opt span{display:flex;flex-direction:column;gap:2px}
.auv .au-opt b{font-weight:var(--fw-semibold);color:var(--ink)}
.auv .au-opt small{font-size:var(--fs-12-5);color:var(--muted)}
.auv .au-opt em{font-style:normal;font-size:var(--fs-12-5);color:var(--text)}
.auv .au-areas{display:flex;flex-direction:column;gap:10px;padding:12px 14px;border:1px solid var(--border);border-radius:var(--r-12);background:var(--surface-2)}
.auv .au-areas[hidden]{display:none}
.auv .au-areas h4{margin:0;font-size:var(--fs-13-5);font-weight:var(--fw-semibold);color:var(--ink)}
.auv .au-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
.auv .au-area{display:flex;align-items:center;gap:8px;padding:8px 12px;border:1px solid var(--border);border-radius:var(--r-8);background:var(--surface);font-size:var(--fs-13);color:var(--ink);cursor:pointer}
.auv .au-area span{flex:1}
.auv .au-area small{color:var(--muted);font-size:var(--fs-12-5)}
.auv .au-end{justify-content:flex-end}
.auv .au-rtt td.wrap{white-space:normal;min-width:280px}
.auv .au-rtt td:nth-child(2){white-space:normal;min-width:140px}
.auv .au-acts{display:inline-flex;gap:10px}
.auv .au-rtf{margin-top:12px}
.auv .au-rtf>div{display:flex;flex-direction:column;gap:8px;padding:12px 14px;border:1px solid var(--border);border-radius:var(--r-12)}
.auv .au-rtf>.bc-row{flex-direction:row}
`;
const cssAnchor = '.bcv{--series-1:';
rep1(cssAnchor, css + cssAnchor, 'css anchor');

fs.writeFileSync(F, h);
console.log('fix124 done: ' + IDS.length + ' pages, ' + total + ' risk points');
