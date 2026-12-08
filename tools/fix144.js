// fix144: Settings section (user request 7 Dec 2026), built from a read-only look at live MS (Settings pages under
// TECH & CONTROL; tabs and filters opened to read, nothing saved). Live sub-module bar: Overview, Master data (Master Data,
// Item List (global), Time zone), Integrations (Integrations, Ezee), Access, Design, Support (MS Issues, Tracker).
// Page names, counts, help texts and rows are live's; people are masked (Person A, B, ...) and em dashes dropped.
// Reuses the IT helpers (itv: filters, search, dialogs) and Admin Billing dialog markup. Runs on the file given.
const fs = require('fs'), path = require('path');
const F = process.argv[2] || 'mms-home.html';
let h = fs.readFileSync(F, 'utf8');
if (h.includes('id="view-set-ov"')) { console.log('fix144 already applied'); process.exit(1); }
const must = (c, m) => { if (!c) { console.error('fix144: ' + m); process.exit(2); } };
const rep1 = (a, b, l) => { must(h.split(a).length === 2, 'expected once: ' + l); h = h.replace(a, b); };
const D = require(path.join(__dirname, 'fix144-data.js'));
const esc = s => String(s).replace(/\s*—\s*/g, s === '—' ? '-' : ', ').replace(/–/g, '-').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const info = t => `<span class="ab-i" title="${esc(t)}" aria-label="${esc(t)}" tabindex="0"><svg class="i"><use href="#info"/></svg></span>`;
const SAY = 'data-say="This saves on live, so it is not done in the mockup."';
const EXP = 'data-say="Downloads a file on live, so it is not done in the mockup."';
const RUN = 'data-say="This runs on live, so it is not done in the mockup."';
const opts = a => a.map(o => `<option>${esc(o)}</option>`).join('');
const chip = (t, c) => `<span class="chip ${c} nodot">${esc(t)}</span>`;
const q = (ph, label) => `<label class="fld bc-nolbl ab-q"><input type="search" placeholder="${ph}" aria-label="${label}" data-it-q></label>`;
const kpis = (cls, a) => `      <div class="hlp-kpis ${cls} card it-k">${a.map(([l, v, s]) => `<div><small>${l}</small><b class="num">${v}</b>${s ? `<em>${s}</em>` : ''}</div>`).join('')}</div>\n`;
const empty = t => `<p class="empty-s">${t}</p>`;
const table = (cls, hd, rows) => `        <div class="tbl-wrap"><table class="compact fn-t it-t ${cls}"><thead><tr>${hd.map(x => x[0] === '>' ? `<th class="r">${x.slice(1)}</th>` : x[0] === '^' ? `<th class="fn-c">${x.slice(1)}</th>` : `<th>${x}</th>`).join('')}</tr></thead>
          <tbody>${rows.join('')}<tr class="it-none" hidden><td colspan="${hd.length}" class="empty-s">Nothing matches the filters.</td></tr></tbody></table></div>\n`;
const head = (id, title, tip, ctl) => `    <main class="content view mtv fnv bpv bcv abv itv setv" id="view-${id}" hidden>
      <section class="f-head">
        <div><div class="crumb">Settings</div><h1>${title}${tip ? ' ' + info(tip) : ''}</h1></div>${ctl ? `\n        <div class="hlp-ctl">${ctl}</div>` : ''}
      </section>\n`;
const card = (inner, cls) => `      <section class="card panel${cls ? ' ' + cls : ''}">\n${inner}      </section>\n`;
const tools = (left, right) => `        <div class="ab-tools it-f"><div>${left}</div>${right ? `<div>${right}</div>` : ''}</div>\n`;
const seg = (label, items, attr) => `<div class="pp-seg opx-seg fn-seg bc-seg" role="group" aria-label="${label}"${attr || ''}>${items.map((x, i) => `<button type="button"${i ? ' aria-pressed="false"' : ' class="on" aria-pressed="true"'} ${x[1]}>${x[0]}</button>`).join('')}</div>`;
// in-page tabs (live: buttons that swap panels on the same page)
const tabs = (label, list) => seg(label, list.map(([t, p]) => [t, `data-st-p="${p}"`]), ' data-st-tabs');
const pane = (id, inner, on) => `      <div class="st-pane" id="${id}"${on ? '' : ' hidden'}>\n${inner}      </div>\n`;
const tags = a => `<div class="st-tags">${a.map(x => `<span>${esc(x)}</span>`).join('')}</div>`;
const END = '    </main>\n';
const V = {};
const has = id => id.startsWith('set-') || h.includes(`id="view-${id}"`);

// ---------- Overview (live: a directory of every settings page) ----------
const DIR = [
  ['&#127970;', 'Master data', [['Master Data (canonical lists)', 'All org master lists in one view; flags property-table vs config mismatches.', 'set-md'], ['Properties', 'Property master: name, code, type, geofence, rooms & spaces catalogue.'], ['Departments & Designations', 'Departments, sub-departments and designations used across every portal.', 'set-md'], ['Time zone', 'The clock every date, time and today in the MS runs on. Ships as India (IST).', 'set-tz']]],
  ['&#128101;', 'HR', [['HR Settings (home)', 'Master HR configuration hub.', 'hr-settings'], ['Shifts', 'Shift definitions per property.', 'hr-shifts'], ['Statutory Holidays', 'Holiday calendar.', 'hr-hol'], ['Leave Formations', 'Leave policies (EL / SL / CL) by employment type.', 'hr-lf'], ['Salary Components', 'Earnings & deduction component catalogue.', 'hr-salc'], ['Document Templates', 'Employee document templates.', 'hr-doct'], ['Asset Categories', 'Asset types issued to employees.', 'it-acats'], ['Salary Role Defaults', 'Default salary roles used in property evaluations.', 'bd-salrole']]],
  ['&#128268;', 'Integrations', [['Integrations Hub', 'All external services in one place: status, config, credentials.', 'set-int'], ['eZee (PMS)', 'eZee API credentials & sync, per property.', 'set-ezee'], ['eZee Data Explorer', 'Read-only console: every eZee data category for one property, side by side.'], ['Airpay', 'Airpay merchant credentials, per property.', 'fn-rapset'], ['Paytm', '', 'fn-rptset'], ['Meta Lead Ads', 'Facebook/Instagram lead routing & allowlists.', 'bd-meta'], ['Merchant Mapping', 'Map payment-gateway merchant IDs to properties.', 'fn-rmer']]],
  ['&#9989;', 'Approvals', [['BD Lead Approvers', 'Department heads + backups for lead approval routing.', 'bd-deptap'], ['PO Approval Rules', 'Tiered purchase-order approval by amount / location / department.', 'fn-porule'], ['Requirement Approval Levels', 'Per-property approval chain for purchase requirements: add or remove a level, pick the approver by name or designation. Also categories and...']]],
  ['&#129309;', 'BD', [['BD Admin (home)', 'BD configuration hub.', 'bd-admin'], ['Sources & Products', 'Lead sources, products, round-robin pool, idle threshold.', 'bd-settings'], ['Stage Due Defaults', 'How long a lead may sit in each stage before going stale.', 'bd-dues'], ['Inspection Questions', 'Property inspection checklist management.', 'bd-inspq']]],
  ['&#128188;', 'B2B Settings', [['B2B Settings', 'Seasons, monthly targets, alert thresholds, city to executive routing.', 'b2b-set']]],
  ['&#9881;&#65039;', 'Operations', [['Operations Roles', 'Per-property role groups used by the task library.', 'op-roles'], ['Laundry Consumption Rules', 'Linen consumption & refresh rules per property / room type.', 'op-ldstd']]],
  ['&#128230;', 'Registers', [['Global Item List', 'The org-wide item master: SKU, category, tax, cost and stock-take cycle for every item.', 'set-items'], ['Fixed Asset Register', 'Per-property fixed asset register: stock-in, breakage and counts on each row. Company-operated properties only.', 'op-rgfix'], ['Non-Consumable Register', 'Durable F&B and accommodation assets per property.', 'op-rgnon'], ['Consumable Register', 'Consumables per property, with expected consumption per day or room night.', 'op-rgcon']]],
  ['&#128737;&#65039;', 'Access Control', [['Access Control (RBAC)', 'Roles, permissions and per-person assignments.', 'set-acc']]],
  ['&#127912;', 'Design', [['MS Config (design system)', 'Colours, type, radius, elevation and motion tokens for every UI surface.', 'set-des'], ['Typography', 'Font and the six size steps for the whole PMS, live, no deploy.', 'set-des']]]];
const tile = ([t, d, to]) => { const l = to && has(to); return `<${l ? `a href="#${to}"` : 'div'} class="st-tile">${`<b>${esc(t)}</b>`}${d ? `<span>${esc(d)}</span>` : ''}${l ? '<em>Open &#8594;</em>' : ''}</${l ? 'a' : 'div'}>`; };
V['set-ov'] = head('set-ov', 'Settings &amp; Configuration', 'Every settings and configuration page of the MS, grouped by area. Open a tile to go to its page.')
  + DIR.map(([ic, g, list]) => card(`        <h3 class="ab-h st-gh"><span aria-hidden="true">${ic}</span> ${g}</h3>\n        <div class="st-grid">${list.map(tile).join('')}</div>\n`)).join('') + END;

// ---------- Master data ----------
const MISS_CFG = ['Bhimtal Select', 'Bir Hostel', 'Coimbatore Hostel', 'Daman Hostel', 'Delhi Cowork', 'Delhi Hostel', 'Gangtok Hostel', 'Gokarna Luxuria', 'Jaisalmer Hostel', 'Jawai Luxuria', 'Jodhpur Hostel', 'Khajuraho Hostel', 'Kings Abode Ranakpur', 'Lonavala Hostel', 'Manali Hostel', 'Manali Select', 'Moustache Camps Jaisalmer', 'Moustache Hostel Palolem', 'Moustache Hostel Tapovan, Rishikesh', 'Moustache Luxuria Jim Corbett', 'Mukteshwar Select', 'Mussoorie Select', 'Nainital Hostel', 'Naukuchiatal Select', 'Pahalgam Hostel', 'Pushkar Hostel', 'Rishikesh Select Mohanchatti', 'Sales B2C', 'Shoja Hostel', 'Sisodia Bagh', 'Srinagar Hostel', 'Srinagar Houseboat Select', 'TST Test Property', 'Udaipur Hostel', 'Udaipur Select Haridasji', 'Udaipur Verandah', 'Varanasi Hostel', 'Varanasi Luxuria'];
const MISS_TBL = ['Gokarna Select', 'Mohanchatti Select', 'Mussoorie', 'Udaipur Select', 'Verandah (Udaipur)'];
const DEPTS = ['Admin', 'Business Controller', 'Business Development', 'Corporate F&B', 'Engineering', 'Finance', 'Human Resources', 'Internal Audit', 'IT', 'Legal & Compilance', 'Management', 'Marketing', 'Operations', 'Revenue', 'Sales - B2B', 'Sales - B2C', 'Transformation'];
const SUBD = [['Admin', ['PA to the Director']], ['Business Controller', ['Audit']], ['Corporate F&B', ['Corporate F&B', 'Corporate Kitchen']], ['Human Resources', ['Admin', 'HR OPS', 'Talent Acquisition']], ['IT', ['Generic', 'Software Development']], ['Marketing', ['Digital', 'Experiential']], ['Operations', ['Community Development', 'F&B - Bar', 'F&B - Service', 'Front Desk', 'Gardening', 'Housekeeping', 'Kitchen - Production', 'Kitchen - Bakery', 'Kitchen - Others', 'Maintenance', 'Property Management', 'Security']], ['Revenue', ['OTA Management', 'Revenue Management']], ['Sales - B2C', ['Sales - B2C']], ['Transformation', ['Interior', 'Projects']]];
const DESIG = ['Assistant General Manager', 'Assistant Manager', 'Assistant Vice President', 'Associate', 'Banquet Manager', 'Barista', 'Bartender', 'Butler', 'Captain', 'CDP', 'Cluster General Manager', 'Commi I', 'Commi II', 'Commi III', 'Compliance & Legal Associate', 'DCDP', 'Deputy AGM', 'Director', 'Driver', 'Electrician', 'Executive', 'Executive Chef', 'Gardener', 'General Manager', 'Head Chef', 'Helper', 'Intern', 'Junior Bartender', 'Junior Floor Manager', 'Junior Steward', 'KST', 'Laundry Boy', 'Manager', 'Painter', 'Partnerships Executive', 'Personal Assistant to Director', 'Plumber', 'Pool Boy', 'Security Guard', 'Senior Assosciate', 'Senior Captain', 'Senior CDP', 'Senior Executive', 'Senior Manager', 'Senior Steward', 'Steward', 'Store Manager', 'Supervisor', 'Team Lead', 'Technician', 'Uniform Manager', 'Valet', 'Vice President'];
const EXITR = ['Absconded', 'Better opportunity', 'End of contract', 'Health', 'Higher studies', 'Other', 'Performance', 'Personal reasons', 'Relocation', 'Retirement'];
const mh = (t, n) => `        <div class="ab-tools"><h3 class="ab-h">${t} · ${n}</h3><button type="button" class="btn-ghost" ${SAY}>Edit</button></div>\n`;
V['set-md'] = head('set-md', 'Master Data', 'All org master lists in one view; flags property-table vs config mismatches.')
  + card(`        <div class="ab-tools"><div><h3 class="ab-h">Properties</h3><p class="mt-note">49 in the Properties table · 16 in the legacy config list.</p></div><div>${chip('Mismatch, needs reconciling', 'watch')} <a class="link" href="#set-ov">Edit properties &#8594;</a></div></div>
        <div class="mt-g2 st-two"><div><h4 class="it-gh">In table, missing from config · 38</h4>${tags(MISS_CFG)}</div><div><h4 class="it-gh">In config, missing from table · 5</h4>${tags(MISS_TBL)}</div></div>
`)
  + `      <div class="mt-g2 st-two">\n` + card(mh('Departments', 17) + `        ${tags(DEPTS)}\n`) + card(mh('Exit Reasons', 10) + `        ${tags(EXITR)}\n`) + `      </div>\n`
  + card(mh('Sub-departments', 35) + table('st-subt', ['Department', 'Sub-departments'], SUBD.map(([d, s]) => `<tr><td><b>${esc(d)}</b></td><td class="wrap">${tags(s)}</td></tr>`)))
  + card(mh('Designations', 53) + `        ${tags(DESIG)}\n`)
  + `      <p class="mt-note st-foot">Read-only view. The migration target: properties already live in their own table; departments, designations and exit reasons get proper tables next (backup-guarded), after which every consumer reads from lib/masters.ts and the config CSVs are retired.</p>\n` + END;

// ---------- Item List (global) ----------
const ZO = { in: chip('in Zoho', 'good'), not: chip('not in Zoho', 'na'), push: `<button type="button" class="btn-ghost sm st-push" ${RUN}>Push to Zoho</button>` };
const cell = x => x === '!' ? '<span class="it-warn" title="Missing">-</span>' : esc(x);
V['set-items'] = head('set-items', 'Global Item List', 'The org-wide item master: SKU, category, tax, cost and stock-take cycle for every item.')
  + kpis('mt-k5', [['Item list', '1794'], ['Missing SKU', '0'], ['Consumable', '896'], ['Non consumable', '431'], ['Fixed Asset', '467']])
  + card(tools(`${q('Filter', 'Filter items')}<select class="opx-in" aria-label="Inventory type" data-it-f="t">${opts(['All types', 'Consumable', 'Non Consumable', 'Fixed assets']).replace('<option>All types', '<option value="">All types')}</select>`,
    `<button type="button" class="btn-ghost" ${EXP}>Export</button><button type="button" class="btn-ghost" ${SAY}>Import</button><button type="button" class="btn-ghost" ${RUN}>Sync Zoho</button><button type="button" class="btn-ghost" ${SAY}>Bulk add</button><button type="button" class="btn-ghost" ${RUN}>Generate SKUs</button><button type="button" class="btn-ghost" ${RUN}>Push to Zoho</button><button type="button" class="btn-solid" ${SAY}><svg class="i ic-s"><use href="#plus"/></svg>Add Item</button>`)
  + table('st-itemt', ['Inv. type', 'Category', 'Item name', 'Old SKU', 'New SKU', 'Dept.', 'Taxable', 'Account type', 'Product type', 'UOM', '>Cost price', 'Tax', 'Stock take', 'PPM', 'SKU action', 'Actions'],
    D.items.map(r => `<tr data-it-row data-t="${esc(r[0])}"><td class="wrap">${esc(r[0])}</td><td class="wrap">${esc(r[1])}</td><td class="wrap"><b>${esc(r[2])}</b></td><td>${esc(r[3])}</td><td>${esc(r[4])}</td><td>-</td><td>${esc(r[5])}</td>${r.slice(6, 9).map(x => `<td class="wrap">${esc(x)}</td>`).join('')}<td class="num r">${cell(r[9])}</td><td class="wrap">${esc(r[10])}</td><td class="wrap">${esc(r[11])}</td><td class="wrap">${esc(r[12])}</td><td>${ZO[r[13]]}</td><td><span class="it-acts"><button type="button" class="btn-ghost sm" data-say="Opens the item detail on live.">View</button><button type="button" class="btn-ghost sm" ${SAY}>Edit</button><button type="button" class="btn-ghost sm" ${SAY}>Disable</button></span></td></tr>`))
  + `        <div class="ab-tools"><span class="mt-note">Showing 1-25 of 1794 items · click a row for the full detail view</span><span class="st-pg"><button type="button" class="btn-ghost sm" disabled>&#8249;</button><b>1</b><button type="button" class="btn-ghost sm">2</button><span>...</span><button type="button" class="btn-ghost sm">72</button><button type="button" class="btn-ghost sm">&#8250;</button></span></div>\n`) + END;

// ---------- Time zone ----------
const TZ = ['Asia/Kolkata', 'Asia/Dubai', 'Asia/Kathmandu', 'Asia/Singapore', 'Europe/London', 'UTC'];
V['set-tz'] = head('set-tz', 'Time zone', 'The clock every date, time and "today" in the Management System runs on.')
  + `      <p class="mt-note st-lead">The clock every date, time and "today" in the Management System runs on. A change reaches everyone within a minute, no deploy.</p>\n`
  + card(`        <div class="ab-tools"><h3 class="ab-h">Organisation time zone</h3>${chip('Shipped default', 'blue')}</div>
        <div class="st-clock"><b class="num">05:29 pm</b><span>Mon, 07 Dec, 2026 · Asia/Kolkata · GMT+5:30</span></div>
        <div class="it-form"><label class="fld"><span>Time zone</span><select aria-label="Time zone" disabled>${opts(TZ)}</select></label><button type="button" class="btn-solid" disabled>Save time zone</button></div>
        <p class="mt-note">Type a city to filter. The offset shown is for today.</p>
        <p class="mt-note">Read-only, only a Founder or the Developer Head can change this.</p>
`)
  + `      <div class="mt-g2 st-two">\n` + card(`        <h3 class="ab-h">What this controls</h3>
        <ul class="st-ul"><li>What counts as "today" and "this month" on screens, exports and scheduled jobs.</li><li>How saved timestamps are printed. Stored values do not change, only how they are shown.</li></ul>
`) + card(`        <h3 class="ab-h">What it does not control</h3>
        <ul class="st-ul"><li>The server clock, which is always UTC (11:59 am now). That is why this setting exists.</li><li>The database's own default zone, and the times scheduled jobs start. Both are set once per install.</li><li>Screens not yet moved to this setting. They stay on India time until they are converted.</li></ul>
`) + `      </div>\n` + END;

// ---------- Integrations ----------
const INT = [
  ['Property management', [['eZee + Optimus (F&B)', 'Live bookings, room status and daily receipts from the hotel PMS. Also manages the built-in restaurant (Optimus / F&B) credentials, which share the same hotel code.', 'Consolidated', 'Per property', 'Database (encrypted) · property_ezee_config (AuthCode encrypted) + EZEE_AUTH_SECRET; Optimus login in rev_restaurants (password encrypted, same hotel code)', 'lib/ezee/', '41 enabled · 45 configured', 'set-ezee']]],
  ['Payments', [['Airpay', 'Pull settled payment-gateway transactions for reconciliation.', 'Consolidated', 'Per property', 'Database (encrypted) · property_airpay_config (secrets encrypted) + AIRPAY_API_BASE', 'lib/recon/airpay.ts', '44 active · 44 configured', 'fn-rapset'],
    ['Paytm', 'Receive settlement notifications via webhook for reconciliation.', 'Consolidated', 'Per merchant', 'Database · recon_webhook_config.secret (plaintext, flagged to encrypt)', 'lib/recon/paytmWebhook.ts', '', 'fn-rptset']]],
  ['Accounting', [['Zoho Books', 'Post receipts / expenses and read chart of accounts.', 'Consolidated', 'Global', 'Environment · ZOHO_CLIENT_ID / ZOHO_CLIENT_SECRET / ZOHO_REFRESH_TOKEN / ZOHO_ORG_ID', 'lib/zoho/', '', '']]],
  ['Lead ads', [['Meta Lead Ads', 'Receive Facebook / Instagram lead-form submissions as BD leads.', 'Inline · to migrate', 'Global', 'Env + Database · META_* env vars + bd_meta_lead_filters (allowlists)', 'app/api/webhooks/meta-leads/route.ts (inline)', '', 'bd-meta']]],
  ['Messaging', [['WATI (WhatsApp)', 'Send WhatsApp broadcasts and receive delivery / read status.', 'Consolidated', 'Global', 'Environment · WATI_WEBHOOK_SECRET (inbound status webhook)', 'lib/b2bWati.ts + inbound webhook', '', '']]],
  ['Email & calendar', [['Gmail', "Send email on the signed-in user's behalf.", 'Consolidated', 'Per user', 'Env + Database · GOOGLE_OAUTH_* / GMAIL_* env + user_google_tokens', 'lib/integrations/google/ + lib/email.ts', '', ''],
    ['Google Calendar', "Read the signed-in user's calendar events.", 'Consolidated', 'Per user', 'Env + Database · GOOGLE_OAUTH_* env + user_google_tokens', 'lib/integrations/google/', '', '']]]];
const icard = ([n, d, b, sc, cr, code, st, to], g) => `<div class="st-int"><span class="st-icat">${esc(g)}</span><div class="st-ih"><b>${esc(n)}</b>${chip(b, b.startsWith('Inline') ? 'watch' : 'good')}</div><p class="mt-note">${esc(d)}</p>
          <dl class="st-dl"><dt>Scope</dt><dd>${esc(sc)}</dd><dt>Credentials</dt><dd>${esc(cr)}</dd><dt>Code</dt><dd><code>${esc(code)}</code></dd>${st ? `<dt>Status</dt><dd>${esc(st)}</dd>` : ''}</dl>
          ${to && has(to) ? `<a class="link" href="#${to}">Configure &#8594;</a>` : '<span class="mt-note">No UI, configured via environment variables.</span>'}</div>`;
V['set-int'] = head('set-int', 'Integrations', 'All external services in one place: status, config, credentials.')
  + card(`        <div class="st-igrid">${INT.flatMap(([g, list]) => list.map(x => icard(x, g))).join('')}</div>\n`)
  + `      <p class="mt-note st-foot">"Consolidated" means the integration's code is a reusable client under lib/. "Inline · to migrate" means its API logic still lives inside a route and should be moved to lib/integrations/ (tracked follow-up).</p>\n` + END;

// ---------- Ezee ----------
const off = ['Nainital Hostel', 'Rishikesh Luxuria', 'Moustache Hostel Tapovan, Rishikesh', 'Sales B2C'];
V['set-ezee'] = head('set-ezee', 'eZee &amp; Optimus (F&amp;B) Integration', 'eZee API credentials and sync, per property, plus the built-in restaurant (Optimus) login where a property has one.', `<button type="button" class="btn-solid" ${RUN}><svg class="i ic-s"><use href="#refresh"/></svg>Sync all enabled properties now</button>`)
  + kpis('mt-k3', [['Properties configured', '45'], ['Sync enabled', '41'], ['With Optimus (F&amp;B)', String(D.ezee.filter(r => r[1]).length)]])
  + card(tools(`${q('Search property', 'Search properties')}<select class="opx-in" aria-label="Last sync" data-it-f="s"><option value="">All</option><option value="ok">Synced ok</option><option value="err">Error</option><option value="none">Not synced yet</option></select>`, `<span class="mt-note"><b data-it-n>45</b> of 45 properties</span>`)
  + table('st-ezt', ['Property', '^Sync enabled', '^Optimus (F&amp;B)', 'Last synced', 'Actions'], D.ezee.map(([p, o, ls]) => { const s = ls.includes('error') ? 'err' : ls.startsWith('Not') ? 'none' : 'ok'; return `<tr data-it-row data-s="${s}"><td><b>${esc(p)}</b></td><td class="fn-c"><input type="checkbox" aria-label="Sync enabled"${off.includes(p) ? '' : ' checked'} disabled></td><td class="fn-c">${o ? chip('Yes', 'blue') : '-'}</td><td class="wrap">${s === 'err' ? `<span class="it-warn">${esc(ls)}</span>` : s === 'none' ? '<span class="mt-note">Not synced yet.</span>' : esc(ls)}</td><td><span class="it-acts"><button type="button" class="btn-ghost sm" ${RUN}>Sync now</button><button type="button" class="btn-ghost sm" ${RUN}>Probe API</button><button type="button" class="btn-ghost sm" data-say="Shows the raw eZee response on live.">Show raw</button><button type="button" class="btn-ghost sm" data-it-open="set-ezee-d" data-st-prop="${esc(p)}" data-st-opt="${o}">Update</button></span></td></tr>`; })) + `        <p class="mt-note">Optimus authenticates with HTTP Basic auth: Username + API key, and sends the Optimus hotel code (this can differ from the eZee code) to identify the property. Endpoint: https://api.ipos247.com/v1.</p>\n`) + END;

// ---------- Access ----------
const roleRows = D.roles.map(([n, d, m, t]) => `<tr data-it-row data-t="${t}"><td class="wrap"><b>${esc(n)}</b></td><td class="wrap">${esc(d)}</td><td class="num r">${m}</td><td>${chip(t, t === 'System' ? 'blue' : 'na')}</td></tr>`);
const chg = D.changes.map(([t, by, w, r, to]) => `<li><small>${esc(t)}</small><div><b>${esc(by)}</b> · ${esc(w)}${r ? ` · <code>${esc(r)}</code>` : ''}${to ? ` &#8594; ${esc(to)}` : ''}</div></li>`).join('');
const L = i => 'Person ' + String(i + 1).padStart(2, '0');
V['set-acc'] = head('set-acc', 'Access Control', 'Roles, permissions and per-person assignments. Every assignment, scope change and role edit is logged.', `<button type="button" class="btn-ghost" ${EXP}>Access list (PDF)</button>`)
  + kpis('mt-k5', [['Roles', '147'], ['People', '406'], ['Scoped', '983'], ['Admins', '2'], ['Areas', '56']])
  + `      <div class="st-tabbar">${tabs('Access views', [['Roles', 'set-acc-r'], ['People', 'set-acc-p'], ['Report / Audit', 'set-acc-a']])}</div>\n`
  + pane('set-acc-r', card(tools(`<h3 class="ab-h">Role Library</h3>${q('Search roles', 'Search roles')}<select class="opx-in" aria-label="Role type" data-it-f="t"><option value="">All roles</option><option>System</option><option>Editable</option></select>`, `<span class="mt-note"><b data-it-n>${D.roles.length}</b> roles</span>`) + `        <p class="mt-note">All custom roles in the system.</p>\n` + table('st-rolet', ['Role', 'What it allows', '>Members', 'Type'], roleRows))
    + `      <div class="mt-g2 st-two">\n` + card(`        <h3 class="ab-h">Role Builder · Airpay recon, Allocator (Finance)</h3>
        <p class="mt-note">Allocate eZee bookings to an Airpay payment by hand on the reconciliation daily view. Nothing else.</p>
        <div class="st-pair">${seg('Areas shown', [['Granted 1', ''], ['All areas 53', '']], ' data-it-seg="x"')}</div>
        <ul class="st-list"><li><span class="chip blue nodot">P</span><div><b>Finance Operations</b><small>1 of 27 permissions</small></div></li></ul>
        <p class="mt-note">52 areas with no permissions hidden. <button type="button" class="btn-ghost sm st-lnk" data-say="Shows every area on live.">Show all areas</button></p>
`) + card(`        <h3 class="ab-h">Assignment &amp; Guardrails</h3>
        <p class="mt-note">Who can hold this role and at what scope.</p>
        <h4 class="it-gh">Property scope</h4><p class="mt-note">Scope is chosen per person when you assign this role: all properties, or a specific list. (Set it on the People tab.)</p>
        <h4 class="it-gh">Delegated admin guardrails</h4>
        <ul class="st-list"><li><span class="chip blue nodot">Full</span><div><b>Full Access Admin</b><small>Create roles, edit any role, assign any role across all properties.</small></div></li><li><span class="chip na nodot">Scoped</span><div><b>Scoped Access Admin</b><small>Assign approved roles only at their own properties.</small></div></li></ul>
        <h4 class="it-gh">Current assignments (2)</h4>
        <ul class="st-list"><li><span class="chip na nodot">PY</span><div><b>Person Y</b><small>All properties</small></div></li><li><span class="chip na nodot">PZ</span><div><b>Person Z</b><small>All properties</small></div></li></ul>
`) + `      </div>\n` + card(`        <h3 class="ab-h">Recent access changes</h3><p class="mt-note">Every assignment, scope change and role edit is logged.</p>\n        <ul class="st-log">${chg}</ul>\n`), 1)
  + pane('set-acc-p', `      <div class="mt-g2 st-two">\n` + card(tools(`<h3 class="ab-h">People Directory</h3>`, seg('People', [['All', 'data-v=""'], ['Has roles', 'data-v="y"'], ['No roles', 'data-v="n"']], ' data-it-seg="r"')) + table('st-pplt', ['Person', 'Property', '>Roles'], D.people.map(([p, n], i) => `<tr data-it-row data-r="${n ? 'y' : 'n'}"><td><b>${L(i)}</b></td><td class="wrap">${esc(p)}</td><td class="num r">${n}</td></tr>`)) + `        <p class="mt-note">Showing 24 of 500 people in the directory.</p>\n`)
    + card(`        <h3 class="ab-h">Effective Access</h3>\n        ${empty('Select a person to see and manage their access.')}\n`) + `      </div>\n`)
  + pane('set-acc-a', card(`        <h3 class="ab-h">Who can do what?</h3>
        <div class="it-form"><select class="opx-in" aria-label="Permission"><option>Choose a permission...</option></select><select class="opx-in" aria-label="Property"><option>Any property</option></select><button type="button" class="btn-solid" ${RUN}>Run</button></div>
`) + card(`        <h3 class="ab-h">Recent access changes</h3><p class="mt-note">Showing 12 of the latest 100 changes.</p>\n        <ul class="st-log">${chg}</ul>\n`)) + END;

// ---------- Design (MS Config) ----------
const opt = (n, d, on) => `<div class="st-opt${on ? ' on' : ''}"><b>${esc(n)}${on ? ' <span class="chip good nodot">shipped</span>' : ''}</b>${d ? `<span>${esc(d)}</span>` : ''}</div>`;
const knob = (t, d, where, list) => `<div class="st-knob"><h4 class="it-gh">${esc(t)}</h4><p class="mt-note">${esc(d)}</p><p class="st-where">${esc(where)}</p><div class="st-opts">${list.map(x => opt(...x)).join('')}</div></div>`;
const LAND = '      <p class="mt-note">Each card says where its value lands. Whole MS means every page moves the moment you save. Primitives only means components/ui and the Preview tab move now, and the rest of the MS follows as each area is converted; the audit counts what is left.</p>\n';
const TEXT = [['text primary', '--c-ink', 'Titles and figures', '15.04:1', '4.5:1', 1], ['text secondary', '--c-muted', 'Descriptions and labels', '7.90:1', '4.5:1', 1], ['text tertiary', '--c-ink3', 'Table cells and body copy', '5.86:1', '4.5:1', 1], ['text label', '--c-ink5', 'Column headers and small caps', '4.73:1', '4.5:1', 1], ['nav ink 2', '--c-ink-alt', 'Secondary text in the shell', '11.42:1', '4.5:1', 1], ['nav faint ink', '--c-faint', 'Section labels in the sidebar', '5.64:1', '4.5:1', 1], ['control edge', '--c-dust', 'Borders that ARE the boundary of a control, must clear 3:1', '2.02:1', '3:1', 0], ['inner card edge', '--c-card2-br', 'Its border. Must stay visible or the card melts into the well', '2.02:1', '1.5:1', 1], ['ok text', '--c-ok-flat', 'Success text and borders', '7.41:1', '4.5:1', 1]];
V['set-des'] = head('set-des', 'MS Config', 'Colours, type, radius, elevation and motion tokens for every UI surface.', seg('Theme', [['Light', ''], ['Dark', '']], ' data-it-seg="x"'))
  + `      <p class="mt-note st-lead">Each theme is edited separately: a colour that works on cream rarely works on slate. You can see these values but not change them. Founders and the Developer Head can edit.</p>\n`
  + `      <div class="st-tabbar">${tabs('MS Config sections', [['Theme', 'set-des-t'], ['Colour', 'set-des-c'], ['Geometry', 'set-des-g'], ['Density', 'set-des-d'], ['Motion &amp; Feedback', 'set-des-m'], ['Preview &amp; Audit', 'set-des-p'], ['Festive dates', 'set-des-f']])}</div>\n`
  + pane('set-des-t', card(`        <h3 class="ab-h">Whole look</h3><p class="mt-note">Palette and fonts in one click. Layout and the dark theme are never changed.</p>
        <div class="st-opts">${opt('Udaipur Luxuria', 'Inter headings · Inter body', 1)}${opt('Current look', 'What is live now. It is kept as the base automatically the first time you save a change.')}${opt('Udaipur Luxuria', 'Outfit headings · Kumbh Sans body')}${opt('Moustache brand', 'Cream #FCF8EC ground, black ink, ink-soft #1F0802 body, taupe #D2C7C1 rules, Kumbh Sans body, Outfit headings. Segment colours are on in every look.')}</div>
`) + card(`        <h3 class="ab-h">Palette only · dark</h3><p class="mt-note">Editing the dark theme. A preset replaces this theme's colours only; the other theme, geometry and motion stay as they are. Nothing is live until Save.</p>
        <div class="st-opts">${opt('Dark, deeper', 'The shipped dark theme: navy page, card and raised surface three clear steps apart', 1)}${opt('Midnight Luxuria', 'Saturated navy field, the same hue as shipped dark, twice the saturation')}${opt('High contrast', 'Near-white ink on near-black; every edge and label clears AA')}${opt('Custom', 'Start from the current colours and edit any role.')}</div>
`), 1)
  + pane('set-des-c', card(`        <div class="ab-tools"><span class="mt-note">43 roles in dark · 0 changed</span><button type="button" class="btn-ghost sm">Expand all</button></div>
        <ul class="st-list"><li><span class="chip na nodot">5</span><div><b>Top bar &amp; side panel</b><small>The navy frame around every page: the bar across the top and the module list</small></div></li><li><span class="chip na nodot">6</span><div><b>Surfaces</b><small>Backgrounds, from the page canvas forward to a card inside a card</small></div></li><li><span class="chip na nodot">5</span><div><b>Accent</b><small>The one brand colour: as text, as a fill, and in the nav</small></div></li></ul>
` + table('st-colt', ['Role', 'Value', 'Used for', 'Contrast'], TEXT.map(([r, v, u, c, n, ok]) => `<tr><td><b>${esc(r)}</b></td><td><code>${v}</code></td><td class="wrap">${esc(u)}</td><td>${ok ? chip(c + ' (needs ' + n + ')', 'good') : chip(c + ' (needs ' + n + ', below)', 'act')}</td></tr>`))))
  + pane('set-des-g', LAND + card(`        <div class="st-knobs">${knob('Corner radius', 'Small · medium · large: chips, controls, cards', 'Whole MS · every rounded-* on every page', [['Shipped', 'what renders today', 1], ['Square', '0 / 0 / 0'], ['Subtle', '4 / 6 / 8'], ['Rounded', '6 / 10 / 14'], ['Pill', 'controls round · cards 16']])}${knob('Border weight', 'Width of every card and control edge', 'Primitives only · components/ui and the preview', [['Hairline', '1px', 1], ['Firm', '1.5px']])}${knob('Spacing', 'The step every gap and padding is built from', "Primitives only · reserved for the primitives' spacing, nothing reads it yet", [['Tight', '3px'], ['Default', '4px', 1], ['Airy', '5px']])}${knob('Elevation', 'Card shadow and pop-over shadow, set together', 'Whole MS · every shadow-sm and shadow-xl; other shadows move with the primitives', [['Shipped', 'what renders today', 1], ['None', ''], ['Flat', ''], ['Soft', ''], ['Lifted', '']])}</div>\n`))
  + pane('set-des-d', LAND + card(`        <div class="st-knobs">${knob('Control height', 'Buttons, fields and dropdown triggers', 'Primitives only · components/ui buttons and fields', [['Compact', '28px'], ['Default', '32px', 1], ['Comfortable', '36px']])}${knob('Table row', 'Height of one row in an operational table', 'Primitives only · components/ui tables', [['Dense', '32px'], ['Default', '36px', 1], ['Relaxed', '44px']])}${knob('Page width', 'The widest a page body grows on a large screen', 'Primitives only · not read yet, the shell adopts it in a later step', [['1280 px', ''], ['1440 px', ''], ['Full', 'no limit', 1]])}${knob('Sidebar', 'How the left navigation opens', 'Primitives only · not read yet, the shell adopts it in a later step', [['Expanded', ''], ['Icon-only', ''], ['Remember last', '', 1]])}</div>\n`))
  + pane('set-des-m', LAND + card(`        <div class="st-knobs">${knob('Speed', 'Fast · base · slow', 'Whole MS · every bare transition; explicit duration-* moves with the primitives', [['Shipped', 'what renders today', 1], ['Off', '0 / 0 / 0'], ['Snappy', '80 / 140 / 220'], ['Smooth', '120 / 200 / 320']])}${knob('Easing', 'The curve every transition follows', 'Whole MS · every bare transition', [['Standard', '', 1], ['Decelerate', ''], ['Spring', '']])}${knob('Focus ring width', 'Keyboard focus outline; its colour is set per theme', 'Primitives only · components/ui controls', [['Standard', '2px', 1], ['Bold', '3px']])}${knob('Loading style', 'Skeletons match the final layout, so nothing jumps when data lands', 'Primitives only · the preview; PageSkeleton adopts it with the spinner sweep', [['Skeleton', '', 1], ['Spinner', '']])}</div>\n`))
  + pane('set-des-p', card(`        <p class="mt-note">Every primitive in both themes, from the unsaved draft. Anything that looks right on one side and wrong on the other is using a colour instead of a role.</p>
        <h4 class="it-gh">Light · 165 variables</h4>
        <div class="st-prev"><button type="button" class="btn-solid">Primary</button><button type="button" class="btn-ghost">Secondary</button><button type="button" class="btn-ghost sm">Ghost</button><button type="button" class="btn-ghost" disabled>Disabled</button>${chip('Paid', 'good')}${chip('Failed', 'act')}${chip('Pending', 'watch')}${chip('New', 'blue')}${chip('Draft', 'na')}</div>
        <p class="mt-note">Press Tab to see the focus ring. A card inside a card uses the inset surface.</p>
`))
  + pane('set-des-f', card(`        <h3 class="ab-h">Festive look in the app ${info('Festive dates switch on a festive look and greeting in the app.')}</h3>
        <h4 class="it-gh">From the Indian calendar</h4><p class="mt-note">Loading...</p>
        <h4 class="it-gh">Dates of our own</h4>
` + table('st-fest', ['Name', 'From', 'To', 'Greeting', 'In the app', 'On'], []))) + END;

// ---------- Support: MS Issues and Tracker ----------
const ST = { Discussion: 'blue', Approved: 'good', 'Awaiting approval': 'watch' };
V['set-iss'] = head('set-iss', 'MS Issues', 'Raise and track requests for the MS: bugs, access, reports and new features.', `<button type="button" class="btn-solid" ${SAY}><svg class="i ic-s"><use href="#plus"/></svg>New request</button>`)
  + `      <div class="st-tabbar">${tabs('MS Issues views', [['Requests', 'set-iss-r'], ['Done', 'set-iss-d']])}<a class="btn-ghost" href="#set-trk">Tracker</a></div>\n`
  + pane('set-iss-r', card(tools(seg('Whose requests', [['Assigned to me <b class="num">0</b>', 'data-v="me"'], ['Awaiting approval <b class="num">1</b>', 'data-v="aw"'], ['Raised by me <b class="num">0</b>', 'data-v="mine"'], ['Everyone <b class="num">9</b>', 'data-v=""']], ' data-it-seg="w"') + `<select class="opx-in" aria-label="Status" data-it-f="s"><option value="">All statuses</option><option>Discussion</option><option>Approved</option><option>Awaiting approval</option></select><select class="opx-in" aria-label="Module" data-it-f="m"><option value="">All modules</option>${opts([...new Set(D.issues.map(r => r[2]))].sort())}</select>`, `<span class="mt-note"><b data-it-n>0</b> requests</span>`)
    + table('st-isst', ['ID', 'Request', 'Module', 'Type', 'Raised by', 'Assigned to', 'Status', '>Age'], D.issues.map(r => `<tr data-it-row data-w="${r[6] === 'Awaiting approval' ? 'aw' : ''}" data-s="${esc(r[6])}" data-m="${esc(r[2])}" hidden><td><code>${r[0]}</code></td><td class="wrap"><b>${esc(r[1])}</b></td><td class="wrap">${esc(r[2])}</td><td>${esc(r[3])}</td><td>${esc(r[4])}</td><td>${r[5] ? esc(r[5]) : '<span class="mt-note">Unassigned</span>'}</td><td>${chip(r[6], ST[r[6]])}</td><td class="num r">${r[7]}</td></tr>`)).replace('<tr class="it-none" hidden>', '<tr class="it-none">').replace('Nothing matches the filters.', 'No requests match. Nothing is assigned to you right now.')), 1)
  + pane('set-iss-d', kpis('mt-k2', [['Completed', '146'], ['Not done', '0']]) + card(table('st-donet', ['Date', 'Request', 'Module', 'Type', 'Raised by', 'Developer', '>Took', 'What changed'], D.done.map(r => `<tr><td>${esc(r[0])}</td><td class="wrap"><b>${esc(r[1])}</b></td><td>${esc(r[2])}</td><td>${esc(r[3])}</td><td>${esc(r[4])}</td><td>${esc(r[5])}</td><td class="num r">${r[6]}</td><td class="wrap">${esc(r[7])}</td></tr>`)) + `        <p class="mt-note">Showing the 4 latest of 146 completed requests.</p>\n`)) + END;
const devT = D.devs.reduce((a, r) => a.map((x, i) => x + r[i + 1]), [0, 0, 0, 0]);
V['set-trk'] = head('set-trk', 'MS Issues Tracker', 'Requests per developer for the chosen month: completed, pending, pending approval and closed without being built.')
  + card(tools(`<select class="opx-in" aria-label="Developer"><option>All developers</option>${opts(D.devs.slice(0, 6).map(r => r[0]))}</select><select class="opx-in" aria-label="Month"><option>December 2026</option></select><label class="fld bc-nolbl"><input type="date" aria-label="From"></label><label class="fld bc-nolbl"><input type="date" aria-label="To"></label><select class="opx-in" aria-label="Status"><option>All statuses</option></select>`, `<button type="button" class="btn-ghost" ${EXP}>Download CSV</button><a class="btn-ghost" href="#set-iss">Back to requests</a>`)
  + table('st-devt', ['Developer, December 2026', '>Completed', '>Pending', '>Pending approval', '>Closed, not built', '>Avg days to complete'], [...D.devs.map(r => `<tr><td>${esc(r[0])}</td>${r.slice(1).map(x => `<td class="num r">${x}</td>`).join('')}<td class="num r">-</td></tr>`), `<tr class="st-tot"><td><b>Total</b></td>${devT.map(x => `<td class="num r"><b>${x}</b></td>`).join('')}<td class="num r">-</td></tr>`]))
  + card(`        <h3 class="ab-h">9 requests</h3>\n` + table('st-trkt', ['ID', 'Request', 'Developer', 'Module', 'Type', 'Raised by', 'Raised', 'Completed', '>Took', 'Status', 'PR'], [...D.issues].reverse().map(r => `<tr><td><code>${r[0]}</code></td><td class="wrap"><b>${esc(r[1])}</b></td><td>${r[5] ? esc(r[5]) : '<span class="mt-note">Not assigned yet</span>'}</td><td class="wrap">${esc(r[2])}</td><td>${esc(r[3])}</td><td>${esc(r[4])}</td><td>${r[8]}</td><td>-</td><td class="num r">-</td><td>${r[5] ? chip('Pending', 'watch') : chip('Pending approval', 'na')}</td><td>-</td></tr>`))) + END;

// ---------- dialog: eZee Update ----------
const f = (l, c) => `<label class="fld"><span>${l}</span>${c}</label>`;
const inp = (l, ph) => f(l, `<input type="text"${ph ? ` placeholder="${ph}"` : ''} aria-label="${l}">`);
const two = (a, b) => `          <div class="dre-row two">${a}${b}</div>\n`;
const dialogs = `    <dialog class="hlp-photo dre ab-dlg" id="set-ezee-d" aria-labelledby="set-ezee-d-t">
      <form method="dialog">
        <div class="hp-h"><b id="set-ezee-d-t">eZee settings · <span data-st-name>Property</span></b><button type="button" data-ab-x aria-label="Close"><svg class="i"><use href="#x"/></svg></button></div>
        <div class="dre-body">
${two(inp('Hotel code'), inp('Auth code (leave blank to keep)'))}${two(inp('API base URL'), inp('API key (leave blank to keep), for capacity sync'))}          <p class="mt-note">Generated in eZee admin, Settings, API Partners. Only needed if you want room-type capacity to auto-sync. Bookings sync works without it.</p>
          <label class="it-chk"><input type="checkbox" data-st-optc> Built-in restaurant (Optimus)</label>
          <p class="mt-note">Tick this if the property has a built-in restaurant whose F&amp;B revenue should sync, then enter its three Optimus credentials below.</p>
          <div data-st-optf>
${two(inp('Optimus hotel code'), inp('Optimus username'))}${two(inp('Optimus API key (leave blank to keep)'), inp('Restaurant name (optional)'))}          </div>
          <div class="dre-row two"><label class="it-chk"><input type="checkbox" checked> Sync enabled</label><label class="it-chk"><input type="checkbox"> Pilot</label></div>
        </div>
        <div class="he-foot"><button type="button" class="btn-ghost" data-ab-x>Cancel</button><button class="btn-solid" type="button" ${SAY}>Update</button></div>
      </form>
    </dialog>\n`;

// ---------- sidebar ----------
const GROUPS = [['Master data', 'setmd', [['set-md', 'Master Data'], ['set-items', 'Item List (global)'], ['set-tz', 'Time zone']]],
  ['Integrations', 'setint', [['set-int', 'Integrations'], ['set-ezee', 'Ezee']]],
  ['Support', 'setsup', [['set-iss', 'MS Issues'], ['set-trk', 'Tracker']]]];
const grp = ([n, k, ps]) => `        <a href="#${ps[0][0]}" data-${k}="1" class="has-dd">${n}<svg class="i dd"><use href="#chevd"/></svg></a>
        <div class="sub2" id="${k}-sub" hidden>
${ps.map(([i, t]) => `          <a href="#${i}" data-fv="${i}">${t}</a>`).join('\n')}
        </div>`;
const ids = ['set-ov', 'set-acc', 'set-des', ...GROUPS.flatMap(g => g[2].map(p => p[0]))];
must(ids.length === 10 && ids.every(i => V[i]), 'views ' + ids.filter(i => !V[i]));
rep1(`          <a href="#it-set" data-fv="it-set">IT Settings</a>\n        </div>\n      </div>\n    </nav>`,
`          <a href="#it-set" data-fv="it-set">IT Settings</a>\n        </div>\n      </div>
      <a href="#set-ov" class="parent" data-view="set" aria-expanded="false"><svg class="i"><use href="#cog"/></svg>Settings<svg class="i caret"><use href="#chev"/></svg></a>
      <div class="subnav" id="set-sub" aria-label="Settings sections" hidden>
        <a href="#set-ov" data-fv="set-ov">Overview</a>
${grp(GROUPS[0])}
${grp(GROUPS[1])}
        <a href="#set-acc" data-fv="set-acc">Access</a>
        <a href="#set-des" data-fv="set-des">Design</a>
${grp(GROUPS[2])}
      </div>
    </nav>`, 'nav end');

// ---------- views, routing ----------
const all = ids.map(i => V[i]).join('') + dialogs;
must(!/[—–]/.test(all), 'dash in UI text');
must(!/IHPL\d|@|\b\d{10}\b|Lakshit|Devanshu|Giriraj|Shivam|Shraddha|Amit Kumar|Mohan Lal/.test(all), 'unmasked data');
rep1('    <main class="content view mtv fnv bpv tfv" id="view-tf-proj" hidden>', all + '    <main class="content view mtv fnv bpv tfv" id="view-tf-proj" hidden>', 'view anchor');
rep1('const SECTIONS = [', `const SETVIEWS = {${ids.map(i => `'${i}':'view-${i}'`).join(', ')}};\nconst SECTIONS = [`, 'SECTIONS start');
rep1(`, ['it','it-sub',ITVIEWS]];`, `, ['it','it-sub',ITVIEWS], ['set','set-sub',SETVIEWS]];`, 'SECTIONS end');
rep1('ABVIEWS, ITVIEWS), inSec', 'ABVIEWS, ITVIEWS, SETVIEWS), inSec', 'route list');
rep1('const SUBS = [', `const SUBS = [${GROUPS.map(([, k, ps]) => `['${k}-sub','[data-${k}]',h => ${JSON.stringify(ps.map(p => p[0]))}.includes(h)]`).join(', ')}, `, 'SUBS');
const T = { 'set-ov': 'Settings', 'set-acc': 'Settings Access', 'set-des': 'Settings Design' };
GROUPS.forEach(g => g[2].forEach(([i, t]) => { T[i] = 'Settings ' + t; }));
rep1(`'fn-setup':"MMS Finance Setup", `, `'fn-setup':"MMS Finance Setup", ${ids.map(i => `'${i}':"MMS ${T[i]}"`).join(', ')}, `, 'titles');

// ---------- CSS ----------
const css = `.setv .st-gh{display:flex;align-items:center;gap:8px;margin-bottom:10px}
.setv .st-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:10px}
.setv .st-tile{display:flex;flex-direction:column;gap:4px;padding:12px;border:1px solid var(--border);border-radius:var(--r-12);background:var(--surface-2);text-decoration:none;color:var(--text);min-width:0}
.setv a.st-tile:hover{border-color:var(--accent-ink)}
.setv .st-tile b{font-size:var(--fs-13-5);color:var(--ink)}
.setv .st-tile span{font-size:var(--fs-12);color:var(--muted)}
.setv .st-tile em{margin-top:auto;font-style:normal;font-size:var(--fs-12);color:var(--accent-ink)}
.setv .st-tags{display:flex;flex-wrap:wrap;gap:6px}
.setv .st-tags span{padding:2px 8px;border:1px solid var(--border);border-radius:var(--r-10);font-size:var(--fs-12);color:var(--text);background:var(--surface-2)}
.setv .st-two{align-items:start;margin-bottom:12px}
.setv .st-two>.card{margin:0}
.setv .st-foot,.setv .st-lead{margin:4px 0 12px}
.setv .st-clock{display:flex;align-items:baseline;flex-wrap:wrap;gap:6px 12px;margin:6px 0 10px}
.setv .st-clock b{font-size:var(--fs-24);color:var(--ink)}
.setv .st-clock span{font-size:var(--fs-13);color:var(--muted)}
.setv .st-ul{margin:6px 0 0;padding-left:18px;font-size:var(--fs-13);color:var(--text);display:flex;flex-direction:column;gap:6px}
.setv .st-igrid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
.setv .st-int{display:flex;flex-direction:column;gap:6px;padding:12px;border:1px solid var(--border);border-radius:var(--r-12);min-width:0}
.setv .st-ih{display:flex;justify-content:space-between;gap:8px;align-items:center}
.setv .st-ih b{font-size:var(--fs-14);color:var(--ink)}
.setv .st-int .mt-note{margin:0}
.setv .st-dl{display:grid;grid-template-columns:90px minmax(0,1fr);gap:4px 10px;margin:0;font-size:var(--fs-12)}
.setv .st-dl dt{color:var(--muted)}
.setv .st-dl dd{margin:0;color:var(--text);overflow-wrap:anywhere}
.setv code{font-size:var(--fs-12);overflow-wrap:anywhere}
.setv .st-tabbar{display:flex;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:12px}
.setv .st-pane>.card{margin-bottom:12px}
.setv .st-ul2{margin-top:8px}
.setv .st-log{list-style:none;margin:8px 0 0;padding:0;display:flex;flex-direction:column}
.setv .st-log li{display:grid;grid-template-columns:150px minmax(0,1fr);gap:10px;padding:6px 0;border-top:1px solid var(--border);font-size:var(--fs-12-5);color:var(--text)}
.setv .st-log small{color:var(--muted);font-size:var(--fs-12)}
.setv .st-pair{margin:8px 0}
.setv .st-lnk{text-decoration:underline}
.setv .st-pg{display:inline-flex;align-items:center;gap:6px;font-size:var(--fs-12)}
.setv .st-opts{display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:8px;margin-top:8px}
.setv .st-opt{display:flex;flex-direction:column;gap:4px;padding:10px;border:1px solid var(--border);border-radius:var(--r-10);min-width:0}
.setv .st-opt.on{border-color:var(--accent-ink);background:var(--surface-2)}
.setv .st-opt b{font-size:var(--fs-13);color:var(--ink)}
.setv .st-opt span{font-size:var(--fs-12);color:var(--muted)}
.setv .st-knobs{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}
.setv .st-knob .mt-note{margin:0}
.setv .st-where{margin:4px 0 0;font-size:var(--fs-11-5);color:var(--muted)}
.setv .st-prev{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:8px 0}
.setv .st-tot td{border-top:1px solid var(--border)}
.setv .st-itemt td,.setv .st-itemt th{font-size:var(--fs-12)}
.setv .st-itemt .st-push{height:auto;min-height:0;padding:0;border:0;background:none;font-size:var(--fs-12);color:var(--accent-ink);text-decoration:underline;white-space:normal;text-align:left}
.setv .st-itemt .chip{white-space:normal}
.setv .st-list{list-style:none;margin:8px 0 0;padding:0;display:flex;flex-direction:column;gap:8px}
.setv .st-list li{display:flex;align-items:flex-start;gap:10px;font-size:var(--fs-13);color:var(--text)}
.setv .st-list li>div{display:flex;flex-direction:column;min-width:0}
.setv .st-list b{color:var(--ink)}
.setv .st-list small{font-size:var(--fs-12);color:var(--muted)}
.setv .st-icat{font-size:var(--fs-11-5);color:var(--muted);text-transform:uppercase;letter-spacing:.04em}
.setv .it-f>div{flex-wrap:wrap}
`;
const cols = (cls, w) => { must(Math.abs(w.reduce((a, b) => a + b, 0) - 100) < 0.01, cls + ' widths'); return w.map((x, i) => `.setv .${cls}>thead>tr>th:nth-child(${i + 1}){width:${x}%}\n`).join(''); };
const widths = cols('st-itemt', [8, 7, 10, 5, 5, 3, 5, 9, 8, 4, 6, 8, 5, 5, 7, 5]) + cols('st-rolet', [26, 58, 7, 9]) + cols('st-ezt', [26, 10, 10, 30, 24])
  + cols('st-isst', [7, 36, 12, 10, 10, 10, 10, 5]) + cols('st-donet', [9, 26, 9, 9, 8, 8, 5, 26]) + cols('st-trkt', [7, 24, 9, 10, 8, 8, 9, 7, 4, 11, 3])
  + cols('st-devt', [30, 14, 14, 14, 14, 14]) + cols('st-subt', [22, 78]) + cols('st-colt', [18, 18, 38, 26]) + cols('st-pplt', [30, 55, 15]);
const cssAnchor = '.itv .it-t .num{white-space:nowrap}\n';
rep1(cssAnchor, cssAnchor + css + widths, 'css anchor');

// ---------- JS ----------
rep1('/* ---------- v2-01 + v2-04:', `/* ---------- fix144: Settings: in-page tabs, whose-requests filter, eZee dialog ---------- */
(() => {
  document.addEventListener('click', e => {
    const t = e.target.closest('[data-st-tabs] button');
    if (t) { const g = t.parentElement; g.querySelectorAll('button').forEach(b => { const on = b === t; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); document.getElementById(b.dataset.stP).hidden = !on; }); return; }
    const u = e.target.closest('[data-st-prop]');
    if (u) { const d = document.getElementById('set-ezee-d'), o = u.dataset.stOpt === '1'; d.querySelector('[data-st-name]').textContent = u.dataset.stProp; d.querySelector('[data-st-optc]').checked = o; d.querySelector('[data-st-optf]').hidden = !o; }
  });
  document.addEventListener('change', e => { if (e.target.matches('[data-st-optc]')) e.target.closest('form').querySelector('[data-st-optf]').hidden = !e.target.checked; });
})();

/* ---------- v2-01 + v2-04:`, 'JS anchor');
fs.writeFileSync(F, h);
console.log('fix144 done on ' + F + ': ' + ids.length + ' pages, ' + (all.length / 1024).toFixed(0) + ' KB');
