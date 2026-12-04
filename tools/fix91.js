// fix91: Operations section (4 Dec 2026), read from live ms.moustachehotels.com (look-only).
// Sidebar Operations parent with Overview (Command Center) and 8 groups as sub-groups, one view per live page (46),
// routing (OPVIEWS, SECTIONS, SUBS, titles), CSS and JS. Data that live shows is used as is; people are masked.
// Usage: node tools/fix91.js mms-home.html   (refuses to run twice)
const fs = require('fs'), path = require('path');
const file = process.argv[2] || 'mms-home.html';
let h = fs.readFileSync(file, 'utf8');
if (h.includes('id="view-op-overview"')) { console.error('fix91 already applied'); process.exit(1); }

const once = (from, to, label) => {
  const n = h.split(from).length - 1;
  if (n !== 1) throw new Error(`${label}: expected 1 match, found ${n}`);
  h = h.replace(from, () => to);
};
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const DASH = s => String(s).replace(/—/g, '-');

/* ---------- live data ---------- */
const dcTxt = fs.readFileSync(path.join(__dirname, 'live-ops', 'dc.txt'), 'utf8');
const sec = name => { const m = dcTxt.split('\n## ' + name)[1]; if (!m) throw new Error('dc.txt ' + name);
  return m.split('\n## ')[0].split('\n').slice(1).filter(l => l && !l.startsWith('#')).map(l => l.split('|')); };
const DC_COMP = sec('COMPARE'), DC_OVER = sec('OVERDUE'), DC_RECENT = sec('RECENT'), DC_ALL = sec('LISTALL'), DC_PEND = sec('LISTPENDING');
const DC_OVERDUE_ROWS = DC_ALL.filter(r => r[6] === 'Overdue');

const ITEMS = `NCI-FB-00001|Bar Measures|Bar equipment · Bar Measures (F&B)
NCI-FB-00002|Cocktail Shakers|Bar equipment · Cocktail Shakers (F&B)
NCI-FB-00003|Ice Buckets|Bar equipment · Ice Buckets (F&B)
NCI-FB-00004|Bowls|Crockery · Bowls (F&B)
NCI-FB-00005|Cups|Crockery · Cups (F&B)
NCI-FB-00006|Plates|Crockery · Plates (F&B)
NCI-FB-00007|Saucers|Crockery · Saucers (F&B)
NCI-FB-00008|Forks|Cutlery · Forks (F&B)
NCI-FB-00009|Knives|Cutlery · Knives (F&B)
NCI-FB-00010|Serving Utensils|Cutlery · Serving Utensils (F&B)
NCI-FB-00011|Spoons|Cutlery · Spoons (F&B)
NCI-FB-00012|Centrepieces|Decorative (F&B) · Centrepieces (F&B)
NCI-FB-00013|Menu Holders|Decorative (F&B) · Menu Holders (F&B)
NCI-FB-00014|Bar Ware|Glassware · Bar Ware (F&B)
NCI-FB-00015|Water Glasses|Glassware · Water Glasses (F&B)
NCI-FB-00016|Wine Glasses|Glassware · Wine Glasses (F&B)
NCI-FB-00017|Baking Moulds|Kitchen equipment · Baking Moulds (F&B)
NCI-FB-00018|Pans|Kitchen equipment · Pans (F&B)
NCI-FB-00019|Pots|Kitchen equipment · Pots (F&B)
NCI-FB-00020|Trays|Kitchen equipment · Trays (F&B)
NCI-FB-00021|Cloches|Service items · Cloches (F&B)
NCI-FB-00022|Condiment Sets|Service items · Condiment Sets (F&B)
NCI-FB-00023|Service Trays|Service items · Service Trays (F&B)
NCI-FB-00024|Napkins|Table linen · Napkins (F&B)
NCI-FB-00025|Table Runners|Table linen · Table Runners (F&B)
NCI-FB-00026|Tablecloths|Table linen · Tablecloths (F&B)
NCI-MN-00001|Tap washers|Plumbing & Bathroom Spares · Tap & Faucet Parts (MAINTENANCE)
NCI-MN-00002|O-rings|Plumbing & Bathroom Spares · Tap & Faucet Parts (MAINTENANCE)
NCI-MN-00003|Cartridges|Plumbing & Bathroom Spares · Tap & Faucet Parts (MAINTENANCE)
NCI-MN-00004|Aerators|Plumbing & Bathroom Spares · Tap & Faucet Parts (MAINTENANCE)
NCI-MN-00005|Tap handles|Plumbing & Bathroom Spares · Tap & Faucet Parts (MAINTENANCE)
NCI-MN-00006|Shower heads|Plumbing & Bathroom Spares · Shower Parts (MAINTENANCE)
NCI-MN-00007|Shower hose|Plumbing & Bathroom Spares · Shower Parts (MAINTENANCE)
NCI-MN-00008|Diverter valves|Plumbing & Bathroom Spares · Shower Parts (MAINTENANCE)
NCI-MN-00009|Shower rail brackets|Plumbing & Bathroom Spares · Shower Parts (MAINTENANCE)
NCI-MN-00010|Flush valves|Plumbing & Bathroom Spares · Flush & Cistern Parts (MAINTENANCE)
NCI-MN-00011|Fill valves|Plumbing & Bathroom Spares · Flush & Cistern Parts (MAINTENANCE)
NCI-MN-00012|Cistern siphons|Plumbing & Bathroom Spares · Flush & Cistern Parts (MAINTENANCE)
NCI-MN-00013|Flush handles|Plumbing & Bathroom Spares · Flush & Cistern Parts (MAINTENANCE)
NCI-MN-00014|Float balls|Plumbing & Bathroom Spares · Flush & Cistern Parts (MAINTENANCE)
NCI-MN-00015|PVC couplings|Plumbing & Bathroom Spares · Pipes & Seals (MAINTENANCE)
NCI-MN-00016|Rubber gaskets|Plumbing & Bathroom Spares · Pipes & Seals (MAINTENANCE)
NCI-MN-00017|Plumber's tape|Plumbing & Bathroom Spares · Pipes & Seals (MAINTENANCE)
NCI-MN-00018|Pipe connectors|Plumbing & Bathroom Spares · Pipes & Seals (MAINTENANCE)
NCI-MN-00019|LED bulbs (warm/cool)|Electrical & Lighting Spares · Bulbs & Tubes (MAINTENANCE)
NCI-MN-00020|Tube lights|Electrical & Lighting Spares · Bulbs & Tubes (MAINTENANCE)
NCI-MN-00021|Spotlight bulbs|Electrical & Lighting Spares · Bulbs & Tubes (MAINTENANCE)
NCI-MN-00022|Decorative filament bulbs|Electrical & Lighting Spares · Bulbs & Tubes (MAINTENANCE)
NCI-MN-00023|Switch plates|Electrical & Lighting Spares · Switches & Sockets (MAINTENANCE)
NCI-MN-00024|Socket covers|Electrical & Lighting Spares · Switches & Sockets (MAINTENANCE)`.split('\n').map(l => l.split('|'));

const MASTER = `Kingfisher Ultra Max Pint|किंगफिशर अल्ट्रा मैक्स पिंट|Bottle|
Kingfisher Premium Lager Pint|किंगफिशर प्रीमियम लेगर पिंट|Bottle|
Hoegaarden Pint|होगार्डन पिंट|Bottle|
Budweiser Global King Pint|बडवाइज़र ग्लोबल किंग पिंट|Bottle|
Tuborg Premium Pint|टुबोर्ग प्रीमियम पिंट|Bottle|+
Carlsberg Smooth Super Premium Pint|कार्ल्सबर्ग स्मूद सुपर प्रीमियम पिंट|Bottle|+
Kingfisher Ultra Premium Pint|किंगफिशर अल्ट्रा प्रीमियम पिंट|Bottle|
Corona Extra Super Premium Pint|कोरोना एक्स्ट्रा सुपर प्रीमियम पिंट|Bottle|
Breezer Jamaican Pint|ब्रीज़र जमैकन पिंट|Bottle|
Breezer Cranberry Pint|ब्रीज़र क्रैनबेरी पिंट|Bottle|
Breezer Blackberry Pint|ब्रीज़र ब्लैकबेरी पिंट|Bottle|
Breezer Blueberry Pint|ब्रीज़र ब्लूबेरी पिंट|Bottle|
Breezer Watermelon Pint|ब्रीज़र वाटरमेलन पिंट|Bottle|
Kingfisher Ultra Max Can|किंगफिशर अल्ट्रा मैक्स कैन|Can|
Corona Can|कोरोना कैन|Can|
Kingfisher Premium Strong Pint|किंगफिशर प्रीमियम स्ट्रांग पिंट|Bottle|+
Heineken Beer Pint|हेनेकेन बीयर पिंट|Bottle|
Johnnie Walker Double Black|जॉनी वॉकर डबल ब्लैक|Ml|
Johnnie Walker Red Label Scotch Whisky|जॉनी वॉकर रेड लेबल स्कॉच व्हिस्की|Ml|
Johnnie Walker Gold Label|जॉनी वॉकर गोल्ड लेबल|Ml|
Johnnie Walker Black Label|जॉनी वॉकर ब्लैक लेबल|Ml|
Jim Beam Whiskey|जिम बीम व्हिस्की|Ml|
Ballantine Blended Scotch Whisky|बैलेंटाइन ब्लेंडेड स्कॉच व्हिस्की|Ml|
Dewars Bourbon Casks 12 Yrs|ड्यूअर्स बॉर्बन कास्क 12 साल|Ml|
Dewars White Label|ड्यूअर्स व्हाइट लेबल|Ml|
All Season Whisky|ऑल सीज़न व्हिस्की|Ml|+
Indri Single Malt Whisky|इंद्री सिंगल माल्ट व्हिस्की|Ml|+
Jack Daniels No. 7|जैक डेनियल्स नं. 7|Ml|
Teacher's 50|टीचर्स 50|Ml|
Jameson Irish Whiskey|जेमसन आइरिश व्हिस्की|Ml|
Black Dog Black Reserve Scotch Whisky|ब्लैक डॉग ब्लैक रिज़र्व स्कॉच व्हिस्की|Ml|
Black Dog Gold Reserve Scotch Whisky|ब्लैक डॉग गोल्ड रिज़र्व स्कॉच व्हिस्की|Ml|
Absolut Vodka|एब्सोल्यूट वोदका|Ml|
Magic Moments Superior Grain Vodka|मैजिक मोमेंट्स सुपीरियर ग्रेन वोदका|Ml|+
Smirnoff Vodka|स्मिरनॉफ वोदका|Ml|+
Bombay Sapphire Gin|बॉम्बे सैफ़ायर जिन|Ml|
Greater Than Gin|ग्रेटर दैन जिन|Ml|+
Blue Riband Premium Gin|ब्लू रिबैंड प्रीमियम जिन|Ml|+
Jose Cuervo Tequila|जोस क्वेर्वो टकीला|Ml|+
Tequila Camino Real|टकीला कैमिनो रियल|Ml|+
Jacob's Creek Shiraz 750 Ml|जैकब्स क्रीक शिराज़ 750 मिली|Bottle|
Jacob's Creek Chardonnay 750 ML|जैकब्स क्रीक शारडोने 750 मिली|Bottle|
Sula Shiraz Cabernet 750 ML|सुला शिराज़ कैबरनेट 750 मिली|Bottle|+
Jagermeister Liqueur|येगरमाइस्टर लिकर|Ml|
Bacardi White Rum|बकार्डी व्हाइट रम|Ml|+
Bacardi Black Rum|बकार्डी ब्लैक रम|Ml|
Bacardi Lemon|बकार्डी लेमन|Ml|+
Old Monk Amber|ओल्ड मंक एम्बर|Ml|
Old Monk Rum|ओल्ड मंक रम|Ml|
Morpheus Blue Brandy|मॉर्फियस ब्लू ब्रांडी|Ml|+`.split('\n').map(l => l.split('|'));

/* ---------- markup helpers ---------- */
const ico = n => `<svg class="i"><use href="#${n}"/></svg>`;
const icoS = n => `<svg class="i ic-s"><use href="#${n}"/></svg>`;
const sel = (label, opts, attr = '') => `<label class="fld"><span>${esc(label)}</span><select aria-label="${esc(label)}"${attr}>${opts.map(o => `<option>${esc(o)}</option>`).join('')}</select></label>`;
const selN = (label, opts, attr = '') => `<label class="fld"><select aria-label="${esc(label)}"${attr}>${opts.map(o => `<option>${esc(o)}</option>`).join('')}</select></label>`;
const date = (label, v = '') => `<label class="fld"><span>${esc(label)}</span><span class="dp"><input type="date" value="${v}" aria-label="${esc(label)}"><button class="dp-btn" type="button" aria-label="Open calendar for ${esc(label)}"><svg class="i"><use href="#cal"/></svg></button></span></label>`;
const inp = (label, ph = '', type = 'text', v = '') => `<label class="fld"><span>${esc(label)}</span><input type="${type}" placeholder="${esc(ph)}"${v !== '' ? ` value="${esc(v)}"` : ''} aria-label="${esc(label)}"></label>`;
const srch = ph => `<input class="crm-srch" type="search" placeholder="${esc(ph)}" aria-label="${esc(ph)}">`;
const ghost = (t, x, i) => `<button class="btn-ghost" type="button" data-rvm-x="${esc(x || t)}">${i ? icoS(i) : ''}${esc(t)}</button>`;
const solid = (t, x) => `<button class="btn-solid" type="button" data-rvm-x="${esc(x || t)}">${esc(t)}</button>`;
const head = (crumbs, title, note, ctl = '') => `      <section class="f-head">
        <div><div class="crumb">${crumbs.map(esc).join(' <span>/</span> ')}</div><h1>${esc(title)}</h1>${note ? `<p class="mt-note">${esc(note)}</p>` : ''}</div>${ctl ? `
        <div class="hlp-ctl">${ctl}</div>` : ''}
      </section>`;
const kpis = (arr, cls = '') => `      <div class="hlp-kpis opx-k card ${cls}" style="--opx-n:${arr.length}">
${arr.map(([k, v, c]) => `        <div><small>${esc(k)}</small><b class="num${c ? ' ' + c : ''}">${esc(v)}</b></div>`).join('\n')}
      </div>`;
let pid = 0;
const panel = (title, icon, inner, extra = '', sub = '') => { const id = 'opx-h' + (++pid);
  return `      <section class="card panel" aria-labelledby="${id}">
        <div class="mod-h"><div><h3 id="${id}">${ico(icon)}${esc(title)}</h3>${sub ? `<p>${esc(sub)}</p>` : ''}</div>${extra}</div>
${inner}
      </section>`; };
const table = (cols, rows, foot = '') => `        <div class="tbl-wrap opx-tw"><table class="compact"><thead><tr>${cols.map(c => { const r = c.startsWith('>'); return `<th${r ? ' class="r"' : ''}>${esc(r ? c.slice(1) : c)}</th>`; }).join('')}</tr></thead><tbody>
${rows.join('\n')}
        </tbody>${foot}</table></div>`;
const emptyRow = (n, t) => `          <tr><td colspan="${n}" class="opx-none">${esc(t)}</td></tr>`;
const empty = (t, s, extra = '') => `        <div class="mt-empty pp-big">${ico('info')}<b>${esc(t)}</b>${s ? `<span>${esc(s)}</span>` : ''}${extra}</div>`;
const view = (id, body) => `    <main class="content view mtv opv" id="view-${id}" hidden>
${body}
    </main>
`;
const CHIPST = {Overdue: 'act', Pending: 'watch', Completed: 'good', Compliant: 'good', 'Non-Compliant': 'act'};
const chip = s => `<span class="chip ${CHIPST[s] || 'na'}">${esc(s)}</span>`;

/* ---------- page list (group, id, label) ---------- */
const G = [
  ['SOP & checklists', 'opsop', [['op-sop', 'SOP Compliance'], ['op-tracker', 'Daily tasklist'], ['op-checklist', 'Total tasklist'], ['op-cdash', 'Compliance dashboard'], ['op-delays', 'Delay report']]],
  ['SOP setup', 'opset', [['op-tpl', 'Task library'], ['op-roles', 'Role groups'], ['op-users', 'User access'], ['op-import', 'Import']]],
  ['Deep cleaning', 'opdc', [['op-dc', 'Deep Cleaning Hub'], ['op-dclist', 'Task List'], ['op-dcpend', 'Pending Tasks'], ['op-dcover', 'Overdue Tasks'], ['op-dcan', 'Analytics'], ['op-dcrep', 'Reports']]],
  ['Housekeeping', 'ophk', [['op-hkroom', 'Room cleaning'], ['op-hkdeep', 'Room deep cleaning'], ['op-hkrest', 'Restaurant cleaning'], ['op-hkcom', 'Common area cleaning'], ['op-hkguest', 'Guest request']]],
  ['Registers', 'oprg', [['op-rgcon', 'Consumable register'], ['op-rgnon', 'Non Consumable register'], ['op-rgfix', 'Fixed Asset Register'], ['op-rgapp', 'Approval Queue'], ['op-inv', 'Inventory'], ['op-invit', 'Items'], ['op-invin', 'Stock In'], ['op-invtk', 'Stock Takes'], ['op-invbr', 'Breakages'], ['op-invrep', 'Reports']]],
  ['Consumables', 'opcn', [['op-cnpr', 'Purchase Request'], ['op-cntk', 'Stock Take'], ['op-cnrep', 'Reports'], ['op-cnset', 'Configuration']]],
  ['Non-Consumables', 'opnc', [['op-ncpr', 'Purchase Request'], ['op-nctk', 'Stock Take'], ['op-ncis', 'Issuance'], ['op-ncrep', 'Reports'], ['op-ncset', 'Configuration']]],
  ['Fixed Assets', 'opfa', [['op-fapr', 'Purchase Request'], ['op-faho', 'Property handover'], ['op-faas', 'Fixed Assets As On'], ['op-favr', 'Physical Verification'], ['op-farep', 'Reports'], ['op-faset', 'Configuration']]],
];
const LABEL = {'op-overview': 'Overview'}; const GROUP = {};
G.forEach(([g, , pages]) => pages.forEach(([id, l]) => { LABEL[id] = l; GROUP[id] = g; }));
const crumbs = id => ['Operations', GROUP[id], LABEL[id]];

/* ---------- 1. sidebar ---------- */
const nav = `      <a href="#op-overview" class="parent" data-view="ops" aria-expanded="false"><svg class="i"><use href="#ops"/></svg>Operations<svg class="i caret"><use href="#chev"/></svg></a>
      <div class="subnav" id="op-sub" aria-label="Operations sections" hidden>
        <a href="#op-overview" data-fv="op-overview">Overview</a>
${G.map(([g, k, pages]) => `        <a href="#${pages[0][0]}" data-${k}="1" class="has-dd">${esc(g)}<svg class="i dd"><use href="#chevd"/></svg></a>
        <div class="sub2" id="${k}-sub" hidden>
${pages.map(([id, l]) => `          <a href="#${id}" data-fv="${id}">${esc(l)}</a>`).join('\n')}
        </div>`).join('\n')}
      </div>
`;
once(`      <a href="#"><svg class="i"><use href="#ops"/></svg>Operations</a>\n`, nav, 'Operations link');

/* ---------- 2. views ---------- */
const V = [];
const PROP_HO = sel('Property', ['Head Office']);

// Overview: Command Center
const CC = [
  ['Front desk', 'bell', null],
  ['Laundry', 'drop', [['Laundry hub'], ['Daily Tracker'], ['Monthly Summary'], ['Analytics'], ['Consumption'], ['Items'], ['Report'], ['Standard Consumption']]],
  ['Room inventory', 'building', [['Room inventory hub'], ['Room inventory tracker'], ['Inventory Budgets'], ['Items'], ['Periods'], ['Standards'], ['Variance']]],
  ['Maintenance', 'wrench', [['Maintenance Hub', 'mt-overview'], ['HLP Readings', 'mt-hlp-read'], ['Requests', 'mt-requests'], ['Approvals', 'mt-approvals'], ['AMCs', 'mt-amcs']]],
  ['SOP & checklists', 'check', [['SOP Compliance', 'op-sop'], ['Daily tasklist', 'op-tracker'], ['Total tasklist', 'op-checklist'], ['Compliance dashboard', 'op-cdash'], ['Delay report', 'op-delays']]],
  ['SOP setup', 'cog', [['Task library', 'op-tpl'], ['Role groups', 'op-roles'], ['User access', 'op-users'], ['Import', 'op-import']]],
  ['Inventory & registers', 'cart', [['Global Item List'], ['Non-Consumable Inventory Management', 'op-inv'], ['Non Consumable register', 'op-rgnon'], ['Fixed Asset Register', 'op-rgfix'], ['Consumable register', 'op-rgcon'], ['Approval Queue', 'op-rgapp'], ['Consumables', 'op-cnpr'], ['Non-Consumables', 'op-ncpr'], ['Fixed Assets', 'op-fapr']]],
  ['Rooms Ops', 'broom', [['Rooms Ops command center'], ['Rooms Ops overview'], ['Guest Profiling'], ['Inventory List']]],
  ['Deep cleaning', 'broom', [['Deep Cleaning Hub', 'op-dc'], ['Task List', 'op-dclist'], ['Pending Tasks', 'op-dcpend'], ['Overdue Tasks', 'op-dcover'], ['Analytics', 'op-dcan'], ['Reports', 'op-dcrep']]],
  ['Property handover', 'handover', null],
];
const ccTile = ([t, to], icon, grp) => to
  ? `<a class="opx-tile" href="#${to}">${ico(icon)}<b>${esc(t)}</b></a>`
  : `<button class="opx-tile" type="button" data-rvm-x="${esc(grp + ': ' + t)} (outside Operations)">${ico(icon)}<b>${esc(t)}</b></button>`;
V.push(view('op-overview', `${head(['Operations', 'Overview'], 'Operations · Command Center', 'Pick an area to see its pages')}
      <section class="card panel" aria-label="Command Center">
        <div class="opx-cc" role="tablist" aria-label="Operations areas" id="opx-cc">
${CC.map(([t, i, tiles], n) => tiles
  ? `          <button type="button" role="tab" data-cc="${n}" aria-selected="${n === 1}"${n === 1 ? ' class="on"' : ''}><small>${n + 1}</small>${esc(t)}</button>`
  : `          <button type="button" role="tab" data-rvm-x="${esc(t)} (opens its own page, outside Operations)"><small>${n + 1}</small>${esc(t)}${icoS('ext')}</button>`).join('\n')}
        </div>
${CC.map(([t, i, tiles], n) => tiles ? `        <div class="opx-tiles" data-ccp="${n}"${n === 1 ? '' : ' hidden'}>${tiles.map(x => ccTile(x, i, t)).join('')}</div>` : '').filter(Boolean).join('\n')}
      </section>`));

// SOP & checklists
V.push(view('op-sop', `${head(crumbs('op-sop'), 'SOP Compliance', 'Per-property SOP compliance by role group: today\'s daily tasks, this week\'s weekly and this month\'s', PROP_HO)}
${panel('SOP Compliance · Head Office', 'check', `        <div class="pp-seg opx-seg" role="group" aria-label="Area"><a href="#op-sop" class="on">Daily Operations</a><a href="#op-cdash">Compliance Reports</a><a href="#op-tpl">SOP Setup</a><a href="#op-users">User Access</a></div>
        <div class="opx-tiles opx-t2"><a class="opx-tile" href="#op-tracker">${ico('check')}<b>Today's Checklist</b></a><a class="opx-tile" href="#op-checklist">${ico('check')}<b>Tracker</b></a></div>
${empty('No role groups configured for Head Office yet.', 'Create role groups, then add tasks under Task library.')}`)}`));
V.push(view('op-tracker', `${head(crumbs('op-tracker'), 'Daily tasklist', 'Today\'s SOP tasks for a role at a property: mark each done with a photo, pending, or not applicable', sel('Property', ['Head Office']) + sel('Role', ['Select…']) + sel('Show', ['Pending only (0)', 'All']) + date('Date', '2026-12-04'))}
${panel('Tasks due today', 'tasklist', empty('No tasks due today for this role.', ''))}`));
V.push(view('op-checklist', `${head(crumbs('op-checklist'), 'Total tasklist', 'Read-only month-to-date progress on every SOP task, to see if each role is keeping up', sel('Property', ['Head Office']) + sel('Role', ['Select…']))}
${panel('Month-to-date progress', 'tasklist', empty('No tasks configured for this role yet.', ''))}`));
V.push(view('op-cdash', `${head(crumbs('op-cdash'), 'Compliance dashboard', 'Daily SOP ticks against tasks set up over the last two weeks, by property, by day and by role group', PROP_HO)}
${panel('Compliance by role', 'chart', table(['Role / Department', '30-day compliance', '>Done', '>Pending', '>Not applicable', '>Expected'], [emptyRow(6, 'No data yet.')]))}`));
V.push(view('op-delays', `${head(crumbs('op-delays'), 'Delay report', 'How late SOP tasks were completed against their due time, by role, with the worst delays listed', PROP_HO + sel('Window', ['Last 7 days', 'Last 30 days', 'Last 90 days']))}
${kpis([['Overall avg delay', '-'], ['Worst single delay', '-'], ['On-time completion', '-']])}
${panel('Delay by role / department', 'clock', table(['Role', '>Completed', '>On time', '>Avg delay', '>Median', '>Max'], [emptyRow(6, 'No measurable completions in this window.')]))}`));

// SOP setup
V.push(view('op-tpl', `${head(crumbs('op-tpl'), 'Task library', 'The SOP task list for a property, grouped by role, with frequency, shift, location and photo rule', PROP_HO + sel('Role', ['All roles']) + sel('Frequency', ['All frequencies', 'Daily', 'Weekly', 'Monthly']))}
${panel('Tasks · Head Office', 'tasklist', table(['#', 'Task', 'Freq', 'When', 'Time', 'Location', 'Role', 'KPI', 'Photo?', ''], [
  `          <tr class="opx-new"><td>new</td><td><input class="opx-in" placeholder="Title" aria-label="Title"><input class="opx-in" placeholder="Description (optional)" aria-label="Description"></td><td><select class="tbl-sel" aria-label="Frequency"><option>Daily</option><option>Weekly</option><option>Monthly</option></select></td><td><input class="opx-in" placeholder="-" aria-label="When"></td><td><input class="opx-in" type="time" aria-label="Time"></td><td><input class="opx-in" placeholder="Lobby" aria-label="Location"></td><td><select class="tbl-sel" aria-label="Role"><option>Select…</option></select></td><td><input class="opx-in" placeholder="Standard / KPI" aria-label="KPI"></td><td><input type="checkbox" class="opx-ck" checked aria-label="Photo required"></td><td>${ghost('+ Add', 'Add task')}</td></tr>`]))}`));
V.push(view('op-roles', `${head(crumbs('op-roles'), 'Role groups', 'Role groups for a property, such as GM or housekeeping supervisor, that SOP tasks are attached to', PROP_HO)}
${panel('Role groups · Head Office', 'users', table(['Role / Department', 'Reports to', '>Order', 'Active', ''], [
  `          <tr class="opx-new"><td><input class="opx-in" placeholder="e.g. HK Supervisor" aria-label="Role / Department"></td><td><input class="opx-in" placeholder="e.g. GM" aria-label="Reports to"></td><td class="r"><input class="opx-in opx-num" type="number" value="100" aria-label="Order"></td><td></td><td>${ghost('+ Add', 'Add role group')}</td></tr>`]))}`));
V.push(view('op-users', `${head(crumbs('op-users'), 'SOP Role Groups', 'Assign employees to a property\'s role groups so they see and tick off that group\'s SOP tasks', PROP_HO + `<button class="btn-solid" type="button" data-rvm-x="Assign Employee">+ Assign Employee</button>`)}
${panel('User access · Head Office', 'users', empty('No role groups configured for Head Office yet.', 'Create role groups first, then come back to assign users.'))}`));
V.push(view('op-import', `${head(crumbs('op-import'), 'Bulk import from Excel', 'Upload an operations manual workbook, preview its roles and tasks, then load them for a property', ghost('Download blank template', '', 'down') + ghost('Download existing tasks', '', 'down'))}
${panel('Import an operations manual', 'file', `        <div class="opx-form">
          ${sel('Property', ['Delhi Cowork'])}
          <label class="fld"><span>Excel file</span><input type="file" accept=".xlsx" aria-label="Excel file"></label>
          ${sel('For roles that already exist at this property', ['Skip, leave them alone (only add brand-new roles)'])}
        </div>
        <p class="mt-note">Safe default. New roles in the file are still created. Existing roles get nothing: no tasks inserted into them.</p>
        <div class="opx-act">${solid('Preview')}</div>`)}`));

// Deep cleaning
const dcSeg = on => `<div class="pp-seg opx-seg" role="group" aria-label="Deep cleaning">${[['op-dc', 'Dashboard'], ['op-dclist', 'Task List'], ['op-dcan', 'Analytics'], ['op-dcrep', 'Reports']].map(([id, t]) => `<a href="#${id}"${id === on ? ' class="on"' : ''}>${t}</a>`).join('')}</div>`;
const pct = s => parseInt(s, 10);
V.push(view('op-dc', `${head(crumbs('op-dc'), 'Deep Cleaning Hub', 'Deep cleaning overview for your property, or every property side by side for head office', sel('Property', ['All properties']) + ghost('CSV', 'CSV export', 'down'))}
      <div class="opx-bar">${dcSeg('op-dc')}</div>
${kpis([['Total rooms', '853'], ['Total areas', '455'], ['Cleaned this month', '4'], ['Pending', '192', 'warn'], ['Overdue', '1062', 'bad'], ['Compliance %', '19%']])}
      <div class="opx-2">
${panel('Most overdue areas', 'clock', `        <ul class="opx-list">${DC_OVER.map(([a, p, d]) => `<li><span><b>${esc(a)}</b><small>${esc(p)}</small></span><span class="chip act">${d}d overdue</span></li>`).join('')}</ul>`)}
${panel('Recent completions', 'check', `        <ul class="opx-list">${DC_RECENT.map(([a, p, by, dt, dd]) => `<li><span><b>${esc(a)} · ${esc(p)}</b><small>by ${esc(by)} · ${esc(dt)} · ${esc(dd)}</small></span>${ghost('View', 'View completion photo')}</li>`).join('')}</ul>`)}
      </div>
${panel('Property comparison', 'table', table(['Property', '>Total', '>Completed', '>Pending', '>Overdue', '>Compliance', 'Band'],
  DC_COMP.map(r => `          <tr><td>${esc(r[0])}</td><td class="r num">${r[1]}</td><td class="r num">${r[2]}</td><td class="r num">${r[3]}</td><td class="r num">${r[4]}</td><td class="r num">${r[5]}</td><td>${chip(r[6])}</td></tr>`)))}`));

const dcList = (id, title, on, rows, total, pages, note) => view(id, `${head(crumbs(id), title, on === 'p' ? 'The deep cleaning list filtered to areas and rooms still waiting to be cleaned' : on === 'o' ? 'The deep cleaning list filtered to areas and rooms whose deep clean is past its due date' : 'Every area and room due a deep clean, with its status, due date and a way to mark it done')}
      <div class="opx-bar">${dcSeg('op-dclist')}</div>
${panel(`${total} tasks`, 'tasklist', `        <div class="opx-filt">
          <div class="pp-seg opx-seg" role="group" aria-label="Status"><a href="#op-dclist"${on === 'a' ? ' class="on"' : ''}>All 1308</a><a href="#op-dcpend"${on === 'p' ? ' class="on"' : ''}>Pending 192</a><button type="button" data-rvm-x="Completed filter (its rows were not read from live)">Completed 54</button><a href="#op-dcover"${on === 'o' ? ' class="on"' : ''}>Overdue 1062</a></div>
          ${sel('Property', ['All properties'])}${sel('Area type', ['All types', 'Back of House', 'Building Floor', 'Guest Facility', 'Garden / Outdoor', 'Office Facility', 'Other'])}${inp('Search', 'Room / area name…', 'search')}${date('Due from')}${date('Due to')}
        </div>
${table(['Property', 'Area / Room', 'Floor', 'Last cleaned', 'Next due', 'Status', 'Assigned', ''],
  rows.map(r => `          <tr><td>${esc(r[0])}</td><td>${esc(r[1])}<small>${esc(r[2])}</small></td><td class="num">${esc(r[3])}</td><td class="num">${esc(DASH(r[4]))}</td><td class="num">${esc(r[5])}</td><td>${chip(r[6])}</td><td>${esc(DASH(r[7]))}</td><td>${ghost('View', 'View task')}</td></tr>`))}
        <div class="opx-pg"><button class="btn-ghost" type="button" disabled>Prev</button><span>Page 1 of ${pages}</span><button class="btn-ghost" type="button" data-rvm-x="Next page (only page 1 was read from live)">Next</button></div>
        <p class="mt-note">${esc(note)}</p>`)}`);
V.push(dcList('op-dclist', 'Task List', 'a', DC_ALL, 1308, 27, 'Page 1 of 27 (50 rows) read from the live page on 4 Dec 2026.'));
V.push(dcList('op-dcpend', 'Pending Tasks', 'p', DC_PEND, 192, 4, 'Page 1 of 4 (50 rows) read from the live page on 4 Dec 2026. The assignee is hidden.'));
V.push(dcList('op-dcover', 'Overdue Tasks', 'o', DC_OVERDUE_ROWS, 1062, 22, `The first ${DC_OVERDUE_ROWS.length} overdue tasks in live's order, read on 4 Dec 2026.`));

const bars = (rows, max) => `        <div class="opx-bars">${rows.map(([l, v, s]) => `<div><span>${esc(l)}</span><div class="hbar"><span style="width:${Math.max(0, Math.min(100, v / max * 100)).toFixed(1)}%"></span></div><b class="num">${esc(s ?? v)}</b></div>`).join('')}</div>`;
const byOver = [...DC_COMP].sort((a, b) => b[4] - a[4]);
V.push(view('op-dcan', `${head(crumbs('op-dcan'), 'Analytics', 'Open deep cleaning tasks by how overdue they are, by property and space, and monthly completions', sel('Property', ['All properties']) + `<label class="fld"><span>Month</span><input type="month" value="2026-12" aria-label="Month"></label>` + sel('Area type', ['All types']))}
      <div class="opx-bar">${dcSeg('op-dcan')}</div>
${kpis([['Completed (month)', '4'], ['Avg days to complete', '0.3']])}
      <div class="opx-2">
${panel('Compliance % by property', 'chart', bars(DC_COMP.map(r => [r[0], pct(r[5]), r[5]]), 100))}
${panel('Overdue tasks', 'clock', bars(byOver.map(r => [r[0], +r[4]]), 220))}
      </div>
      <div class="opx-2">
${panel('Pending vs Completed', 'chart', bars([['Completed', 54], ['Pending and overdue', 1254]], 1308))}
${panel('Rooms vs Areas completed (month)', 'chart', `        <p class="opx-big num">4</p><p class="mt-note">Completed this month. The room and area split was not read from live.</p>`)}
      </div>
${panel('Monthly completion trend (12 mo)', 'trend', `        <p class="mt-note">Jan 26 to Dec 26. The monthly figures were not read from the live chart, so they are not shown.</p>`)}
      <div class="opx-2">
${panel('Top 5, highest compliance', 'trend', `        <ol class="opx-rank">${DC_COMP.slice(0, 5).map(r => `<li><span>${esc(r[0])}</span><b class="num">${r[5]}</b></li>`).join('')}</ol>`)}
${panel('Bottom 5, lowest compliance', 'trend', `        <ol class="opx-rank">${[...DC_COMP].reverse().slice(0, 5).map(r => `<li><span>${esc(r[0])}</span><b class="num">${r[5]}</b></li>`).join('')}</ol>`)}
      </div>`));
const alpha = [...DC_COMP].sort((a, b) => a[0].localeCompare(b[0]));
V.push(view('op-dcrep', `${head(crumbs('op-dcrep'), 'Reports', 'Property-wise, monthly, pending, completed and overdue deep cleaning reports to view or export', sel('Property', ['All properties']) + ghost('Excel', 'Excel export', 'down') + ghost('PDF', 'PDF export', 'down'))}
      <div class="opx-bar">${dcSeg('op-dcrep')}</div>
      <div class="opx-tiles opx-rep" id="opx-dcrep">${[['Property-wise Report', 'Totals & compliance per property.'], ['Monthly Report', 'Completed / pending / overdue for a month.'], ['Pending Areas Report', 'Every pending task with due date.'], ['Completed Areas Report', 'Completions in a month, with days taken.'], ['Overdue Areas Report', 'Overdue tasks by days overdue.']].map(([t, d], n) => `<button type="button" class="opx-tile${n === 0 ? ' on' : ''}"${n ? ` data-rvm-x="${esc(t)} (only the Property-wise report was read from live)"` : ''}><b>${esc(t)}</b><small>${esc(d)}</small></button>`).join('')}</div>
${panel('Property-wise Report', 'table', table(['Property', '>Total', '>Completed', '>Pending', '>Overdue', '>Compliance'],
  alpha.map(r => `          <tr><td>${esc(r[0])}</td><td class="r num">${r[1]}</td><td class="r num">${r[2]}</td><td class="r num">${r[3]}</td><td class="r num">${r[4]}</td><td class="r num">${r[5]}</td></tr>`)) + '\n        <p class="mt-note">All properties · 20 rows</p>')}`));

// Housekeeping
const PICK = (what) => empty('Pick one property in the left panel', what);
V.push(view('op-hkroom', `${head(crumbs('op-hkroom'), 'Room cleaning', 'Each room\'s housekeeping for the day against its standard: linen changed, consumables added, items present')}
${panel('Room cleaning', 'broom', PICK('Room cleaning belongs to one property.'))}`));
V.push(view('op-hkdeep', `${head(crumbs('op-hkdeep'), 'Room deep cleaning', 'Place for room deep cleaning logs beside room cleaning; not set up yet, links to the Deep Cleaning hub')}
${panel('Room deep cleaning', 'broom', empty('Room deep cleaning is not set up yet', 'It will sit here beside Room cleaning. Nothing is recorded for it today.', `<a class="btn-ghost" href="#op-dc">Open the existing Deep Cleaning hub →</a>`))}`));
V.push(view('op-hkrest', `${head(crumbs('op-hkrest'), 'Restaurant cleaning', 'Place for restaurant cleaning logs beside room cleaning; not set up yet, so nothing is recorded here')}
${panel('Restaurant cleaning', 'broom', empty('Restaurant cleaning is not set up yet', 'It will sit here beside Room cleaning. Nothing is recorded for it today.'))}`));
V.push(view('op-hkcom', `${head(crumbs('op-hkcom'), 'Common area cleaning', 'Place for common area cleaning logs beside room cleaning; not set up yet, so nothing is recorded here')}
${panel('Common area cleaning', 'broom', empty('Common area cleaning is not set up yet', 'It will sit here beside Room cleaning. Nothing is recorded for it today.'))}`));
V.push(view('op-hkguest', `${head(crumbs('op-hkguest'), 'Guest request', 'Record items a guest asked for in their room; consumables come out of stock, linen is logged as given')}
${panel('Guest request', 'bell', PICK('Room cleaning belongs to one property.'))}`));

// Registers
const reg = (id, title, note) => view(id, `${head(crumbs(id), title, note, sel('Property', ['Delhi Cowork']))}
${panel(title + ' · Delhi Cowork', 'clip', `        <div class="opx-filt"><span class="mt-note">Items are defined in the Global Item List.</span>${ghost('+ Add items to this property', 'Add items to this property')}${srch('Search item or SKU…')}<span class="mt-note">No items</span><span class="opx-pgs"><button class="btn-ghost" type="button" disabled aria-label="Previous page">‹</button><span>1 / 1</span><button class="btn-ghost" type="button" disabled aria-label="Next page">›</button></span></div>
${table(['Category', 'Item Name', 'New SKU', 'Dept.', 'UoM', '>Cost Price', '>Stock Take', '>PPM', '>On hand', ''], [emptyRow(10, 'This property holds none of these yet. Use "Add items to this property" to pick from the Global Item List. Nothing is created: you are saying what this property holds.')])}`)}`);
V.push(reg('op-rgcon', 'Consumable register', 'What this property holds of each consumable, with stock-in, breakage and counts recorded on each row'));
V.push(reg('op-rgnon', 'Non Consumable register', 'Crockery, linen and equipment held at this property, with stock-in, breakage and counts per row'));
V.push(reg('op-rgfix', 'Fixed Asset Register', 'Furniture, equipment and fixtures at company-run properties, with stock-in, breakage and counts per row'));
V.push(view('op-rgapp', `${head(crumbs('op-rgapp'), 'Approval Queue', 'Breakage reports from the asset registers, with photo and location, to approve so stock moves or reject with a reason')}
${panel('0 item(s)', 'check', `        <div class="pp-seg opx-seg" role="group" aria-label="State" data-opx-seg><button type="button" class="on" aria-pressed="true">Pending</button><button type="button" aria-pressed="false">Approved</button><button type="button" aria-pressed="false">Rejected</button><button type="button" aria-pressed="false">All</button></div>
${empty('Nothing is waiting for approval.', 'Breakages recorded on a register row land here.')}`)}`));
const invCards = [['cart', 'Item Master', 'Catalogue of every non-consumable item: categories, par levels, standard cost, bulk import.', 'op-invit'], ['down', 'Stock-In & Verification', 'Record received deliveries with GM verification; accepted quantity adds to stock.', 'op-invin'], ['calcheck', 'Stock Take', 'Monthly blind count, variance bands, GM sign-off that adjusts stock.', 'op-invtk'], ['x', 'Breakage & Loss', 'Record damage/loss with photo; Dept → GM approval deducts stock instantly.', 'op-invbr'], ['chart', 'Reports & Analytics', 'Valuation, breakage, stock-take, discrepancy: on-screen or PDF/Excel; consolidated view.', 'op-invrep']];
V.push(view('op-inv', `${head(crumbs('op-inv'), 'Inventory', 'Starting point for non-consumable stock: item master, deliveries, stock takes, breakages and reports')}
${panel('Available now', 'cart', `        <div class="opx-tiles opx-t3">${invCards.map(([i, t, d, to]) => `<a class="opx-tile" href="#${to}">${ico(i)}<span><b>${esc(t)} →</b><small>${esc(d)}</small></span></a>`).join('')}</div>`)}
${panel('Coming in later phases', 'clock', `        <div class="opx-tiles opx-t3"><div class="opx-tile opx-off">${ico('refresh')}<span><b>ZOHO Books Integration</b><small>Phase 4</small></span></div></div>`)}`));
V.push(view('op-invit', `${head(crumbs('op-invit'), 'Items', 'Catalogue of every non-consumable item with category, unit, standard cost and par level, plus bulk import', ghost('Edit', '', 'pen') + ghost('Delete', '', 'x') + ghost('Manage UoMs', '', 'cog') + ghost('Template', '', 'down') + ghost('Bulk import', '', 'down') + `<button class="btn-solid" type="button" data-rvm-x="New item">+ New item</button>`)}
${panel('241 items', 'cart', `        <div class="opx-filt">${selN('Kind', ['All'])}${selN('Status', ['All'])}${srch('Search code / name…')}</div>
${table(['Code', 'Name', 'Category', 'UoM', 'Status'], ITEMS.map(r => `          <tr><td class="num">${r[0]}</td><td>${esc(r[1])}</td><td>${esc(r[2])}</td><td>piece</td><td>${'<span class="chip good">Active</span>'}</td></tr>`))}
        <p class="mt-note">Showing the first 50 of 241 items, read from the live page on 4 Dec 2026.</p>`)}`));
V.push(view('op-invin', `${head(crumbs('op-invin'), 'Stock In', 'Record deliveries received at a property; the quantity the GM accepts is added to stock')}
${panel('Record a delivery', 'down', `        <div class="opx-form">
          ${sel('Property', ['Delhi Cowork'])}${sel('Kind', ['- select -'])}${sel('Category', ['Pick a kind first'], ' disabled')}${sel('Sub-category', ['Pick a category first'], ' disabled')}${sel('Item', ['Complete the steps above'], ' disabled')}
          ${inp('PO number (optional)')}${inp('Qty received *', '', 'number')}${inp('Qty accepted (blank = all)', '', 'number', '0')}
        </div>
        <div class="opx-act">${solid('Record stock-in →', 'Record stock-in')}</div>`)}
${panel('Recent stock-in', 'clock', empty('No records yet.', ''))}`));
const TAKES = [['Gokarna Luxuria', '2026-10', 'Counting', '12 Oct'], ['Jaipur Hostel', '2026-07', 'Reconciling', '15 Jul'], ['Rishikesh Riverside', '2026-07', 'Counting', '8 Jul'], ['Rishikesh Select', '2026-06', 'Counting', '30 Jun'], ['Delhi Cowork', '2026-06', 'Counting', '30 Jun'], ['Goa Luxuria', '2026-06', 'Counting', '23 Jun'], ['Udaipur Luxuria', '2026-06', 'Counting', '23 Jun']];
V.push(view('op-invtk', `${head(crumbs('op-invtk'), 'Stock Takes', 'Start and run monthly blind stock counts, review the variance and sign off to adjust stock')}
${panel('Open stock takes', 'calcheck', table(['Property', 'Period', 'Status', 'Frozen', ''], TAKES.map(r => `          <tr><td>${r[0]}</td><td class="num">${r[1]}</td><td><span class="chip watch">${r[2]}</span></td><td class="num">${r[3]}</td><td>${ghost('Open', 'Open stock take')}</td></tr>`)))}`));
V.push(view('op-invbr', `${head(crumbs('op-invbr'), 'Breakages', 'Report damaged or lost items with a photo; once the department and GM approve, stock is reduced', `<button class="btn-solid" type="button" data-rvm-x="Raise breakage">+ Raise breakage</button>`)}
${panel('Breakages', 'x', empty('No breakages recorded.', ''))}`));
V.push(view('op-invrep', `${head(crumbs('op-invrep'), 'Reports', 'Open stock takes and how much of each is counted, and the item catalogue by department', sel('Report', ['Inventory Valuation']) + sel('Property', ['All (consolidated)']) + sel('Kind', ['All kinds']) + ghost('PDF', 'PDF export', 'file') + ghost('Excel', 'Excel export', 'down'))}
${panel('Inventory Valuation', 'chart', table(['Code', 'Item', 'Category', '>On hand', '>Std cost', '>Value (₹)'], [`          <tr><td class="num">NCI-FB-00017</td><td>Baking Moulds</td><td>Kitchen equipment</td><td class="r num">1</td><td class="r num">0</td><td class="r num">0</td></tr>`], `<tfoot><tr><td colspan="5">Total</td><td class="r num">0</td></tr></tfoot>`), '', 'All properties (consolidated) · as of 2026-12-04')}`));

// Purchase-request pages (Consumables, Non-Consumables, Fixed Assets)
const pr = (id, title, note, all, fa) => view(id, `${head(crumbs(id), title, note, (fa ? '' : `<button class="btn-solid" type="button" data-rvm-x="Raise requirement">+ Raise requirement</button>`) + ghost('Install app', '', 'down'))}
${kpis([['To approve', '0'], ['My requests', '0'], ['All properties', String(all)]])}
${panel('Requests', 'cart', `${fa ? `        <div class="opx-filt">${ghost('+ Raise purchase request', 'Raise purchase request')}<span class="mt-note">You can follow the requests below. Raising one needs the Fixed Assets purchase request access.</span></div>\n` : ''}        <div class="opx-filt">${sel('Stage', ['All stages'])}${sel('Category', ['All categories'])}${sel('Property', ['All properties'])}${sel('Sort', ['Newest first', 'Oldest first'])}${inp('Search', 'Search code, item or person', 'search')}${date('From')}${date('To')}</div>
${empty('You have not raised anything yet', 'Tap "Raise requirement" to send your first one.')}`)}`);
const pick = (id, title, note, what, icon) => view(id, `${head(crumbs(id), title, note)}
${panel(title, icon, PICK(what))}`);
V.push(pr('op-cnpr', 'Purchase Request', 'Raise a consumables purchase request and follow it through approval, purchase order and receipt', 10));
V.push(pick('op-cntk', 'Stock Take', 'Count the consumables in a store item by item for the property chosen in the left menu', 'A stock take belongs to one property. Choose a single property.', 'calcheck'));
V.push(pick('op-cnrep', 'Reports', 'Consumables used item-wise and room-wise, stock take results, stock movement and monthly consumption', 'A report belongs to one property. Choose a single property.', 'chart'));
const subSeg = (names) => `        <div class="pp-seg opx-seg opx-wrap" role="group" aria-label="Settings">${names.map((n, i) => `<button type="button"${i === 0 ? ' class="on" aria-pressed="true"' : ` aria-pressed="false" data-rvm-x="${esc(n)} (not read from live)"`}>${esc(n)}</button>`).join('')}</div>`;
V.push(view('op-cnset', `${head(crumbs('op-cnset'), 'Configuration', 'All consumables settings: master list, stores, rooms, pricing, approvals, department access and rules')}
${panel('Global list · 564 items', 'cog', `${subSeg(['Master list', 'Inventory List', 'Stores', 'Rooms', 'Pricing', 'Approvals', 'Department access', 'Rules'])}
        <div class="opx-filt">${srch('Search this list')}${ghost('Import items')}${ghost('New category')}<button class="btn-solid" type="button" data-rvm-x="Add item">Add item</button><span class="opx-pgs"><span>Page 1 of 6 · rows 1-100 of 564</span></span></div>
${table(['Category', 'Item name', 'Name (Hindi)', 'UoM', 'Photo', 'Edit / remove'], MASTER.map(r => `          <tr><td>Bar</td><td>${esc(r[0])}</td><td lang="hi">${esc(r[1])}</td><td>${r[2]}</td><td>${r[3] ? ghost('+ Add photo', 'Add photo') : ''}</td><td class="opx-ed">${ghost('Edit', 'Edit item')}${ghost('Remove', 'Remove item')}</td></tr>`))}
        <p class="mt-note">Showing the first 50 of 564 items, read from the live page on 4 Dec 2026.</p>`)}`));
V.push(pr('op-ncpr', 'Purchase Request', 'Raise a non-consumables purchase request and follow it through approval, purchase order and receipt', 14));
V.push(pick('op-nctk', 'Stock Take', 'Count non-consumables in each room, area and store of the property, item by item', 'A stock take belongs to one property. Choose a single property.', 'calcheck'));
V.push(pick('op-ncis', 'Issuance', 'Issue rooms the non-consumable items set for them, taken out of the main store', 'Issuance belongs to one property. Choose a single property.', 'clip'));
V.push(pick('op-ncrep', 'Reports', 'Non-consumable counts by item and by room or area, and every stock take with its adjustments', 'A report belongs to one property. Choose a single property.', 'chart'));
V.push(view('op-ncset', `${head(crumbs('op-ncset'), 'Configuration', 'All non-consumables settings: master list, inventory list, room standards, other areas, pricing and approvals')}
${panel('Pricing', 'cog', `${subSeg(['Pricing', 'Room Standard Configuration', 'Approvals', 'Who can raise', 'Inventory', 'Master list', 'Other Areas'])}
${PICK('Pricing belongs to one property. Choose a single property.')}`)}`));
V.push(pr('op-fapr', 'Purchase Request', 'Raise a fixed asset purchase from the master list, follow it to receipt, and issue the assets to rooms', 22, true));
V.push(pick('op-faho', 'Property handover', 'List the fixed assets in every room and space of a property, mark each done, then complete the handover', 'Property handover belongs to one property. Choose a single property.', 'handover'));
V.push(pick('op-faas', 'Fixed Assets As On', 'What each room and space holds now, after handover, issues and removals, plus removal requests to approve', 'Fixed Assets As On belongs to one property. Choose a single property.', 'building'));
V.push(pick('op-favr', 'Physical Verification', 'Check each room\'s assets against the handover, with a photo, quantity found and remark, then close the audit', 'Physical Verification belongs to one property. Choose a single property.', 'eye'));
V.push(pick('op-farep', 'Reports', 'Fixed asset purchases item by item and every stock event: received, issued and counted', 'A report belongs to one property. Choose a single property.', 'chart'));
const tree = ['GM', 'Founder approval · Founders', 'Transformation quote · Founder picks who quotes', 'Founder approval of quote · Founders'];
V.push(view('op-faset', `${head(crumbs('op-faset'), 'Configuration', 'All fixed asset settings: master list, rooms and areas, pricing, approvals, department access and allocation', sel('Property', ['All properties']) + sel('Show', ['Every category']))}
${panel('Approval Trees', 'cog', `        <div class="pp-seg opx-seg" role="group" aria-label="Settings"><button type="button" class="on" aria-pressed="true">Approvals</button><button type="button" aria-pressed="false" data-rvm-x="Fixed Assets Master List (not read from live)">Fixed Assets Master List</button></div>
        <p class="mt-note">View only. You can see this and cannot change it.</p>
        <p class="mt-note">The property follows the property selector at the top of the left panel. It is on "All", so these trees apply wherever a property has none of its own. Solid chips are the category's own tree. Dashed chips mean it follows a fallback: the category's all-properties tree if there is one, else the standard tree (GM, then Founder).</p>
${table(['Department', 'Category', 'Approval tree · level 0 → top'], [`          <tr><td>Fixed Assets<small>1 category</small></td><td>Purchase Request</td><td><span class="opx-tree">${tree.map((t, i) => `<span class="chip blue nodot"><b class="num">${i}</b> ${esc(t)}</span>`).join('<span class="opx-arr">→</span>')}<span class="opx-arr">→</span><span class="chip na nodot">PO</span></span></td></tr>`])}`, '', 'One tree per category: who must approve a requirement, level by level, before the purchase order is created. Changes apply to requirements raised after you save.')}`));

const ids = ['op-overview', ...G.flatMap(g => g[2].map(p => p[0]))];
if (V.length !== ids.length) throw new Error(`views ${V.length} vs ids ${ids.length}`);
ids.forEach(id => { if (!V.some(v => v.includes(`id="view-${id}"`))) throw new Error('missing view ' + id); });
const mA = h.indexOf('    <main class="content view mtv crmv b2bv" id="view-b2b-more" hidden>'); if (mA < 0) throw new Error('b2b-more view');
const mB = h.indexOf('    </main>\n', mA) + '    </main>\n'.length;
h = h.slice(0, mB) + '\n' + V.join('\n') + h.slice(mB);

/* ---------- 3. routing ---------- */
const opv = 'const OPVIEWS = {' + ids.map(id => `'${id}':'view-${id}'`).join(', ') + '};';
once('const SECTIONS = [', opv + '\nconst SECTIONS = [', 'SECTIONS');
once(`['b2b','b2b-sub',B2BVIEWS]];`, `['b2b','b2b-sub',B2BVIEWS], ['ops','op-sub',OPVIEWS]];`, 'SECTIONS list');
once('const SUBS = [', 'const SUBS = [' + G.map(([, k, pages]) => `['${k}-sub','[data-${k}]',h => ${JSON.stringify(pages.map(p => p[0]))}.includes(h)]`).join(', ') + ', ', 'SUBS');
once('OKVIEWS, RVVIEWS, BDVIEWS, CRMVIEWS, B2BVIEWS), inSec', 'OKVIEWS, RVVIEWS, BDVIEWS, CRMVIEWS, B2BVIEWS, OPVIEWS), inSec', 'route all');
once(`'b2b-more':'MMS B2B All modules'})[h]`, `'b2b-more':'MMS B2B All modules', ${ids.map(id => `'${id}':${JSON.stringify('MMS Operations ' + (id === 'op-overview' ? 'Command Center' : LABEL[id]))}`).join(', ')}})[h]`, 'titles');

/* ---------- 4. CSS ---------- */
once('</style>', `/* fix91: Operations section */
.opv .opx-k{grid-template-columns:repeat(var(--opx-n),minmax(0,1fr))}
.opv .hlp-kpis b.warn{color:var(--watch-fg)}
.opv .hlp-kpis b.bad{color:var(--act-fg)}
.opx-cc{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px;padding:6px;border:1px solid var(--border);border-radius:var(--r-12);background:var(--surface-2)}
.opx-cc button{display:flex;align-items:center;gap:8px;min-width:0;height:38px;padding:0 12px;border-radius:var(--r-8);font-size:var(--fs-13);font-weight:var(--fw-semibold);color:var(--muted);text-align:left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.opx-cc button:hover{color:var(--ink);background:var(--surface)}
.opx-cc button.on{background:var(--accent);color:var(--on-accent)}
.opx-cc small{display:inline-grid;place-items:center;flex:none;width:20px;height:20px;border-radius:var(--r-round);background:var(--surface);color:var(--muted);font-size:var(--fs-11);font-weight:var(--fw-semibold)}
.opx-cc button.on small{color:var(--accent-ink)}
.opx-cc .ic-s{margin-left:auto;flex:none}
.opx-tiles{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin-top:12px}
.opx-tiles.opx-t2{grid-template-columns:repeat(2,minmax(0,1fr))}
.opx-tiles.opx-t3{grid-template-columns:repeat(3,minmax(0,1fr))}
.opx-tiles.opx-rep{grid-template-columns:repeat(5,minmax(0,1fr));margin:0}
.opx-tile{display:flex;align-items:flex-start;gap:10px;min-width:0;padding:12px 14px;border:1px solid var(--border);border-radius:var(--r-10);background:var(--surface);color:var(--ink);text-align:left;text-decoration:none}
.opx-tile:hover{border-color:var(--icon-blue)}
.opx-tile.on{border-color:var(--accent);background:var(--pale)}
.opx-tile .i{flex:none;color:var(--icon-blue)}
.opx-tile b{display:block;font-size:var(--fs-14);font-weight:var(--fw-semibold)}
.opx-tile small{display:block;margin-top:2px;font-size:var(--fs-12);font-weight:var(--fw-medium);color:var(--muted)}
.opx-tile.opx-off{background:var(--surface-2);color:var(--muted)}
.opx-bar{display:flex;align-items:center;gap:12px}
.opx-seg{height:36px;width:fit-content;max-width:100%}
.opx-tiles[hidden]{display:none}
.opx-seg button,.opx-seg a{white-space:nowrap}
.opx-new .btn-ghost{white-space:nowrap}
.opx-filt input[type=search]{min-width:220px}
.opx-seg.opx-wrap{display:flex;flex-wrap:wrap;height:auto;gap:2px}
.opx-seg.opx-wrap button{flex:none;height:30px}
.opx-filt{display:flex;flex-wrap:wrap;align-items:flex-end;gap:8px;margin-bottom:12px}
.opx-filt .opx-pgs{margin-left:auto}
.opx-pgs{display:inline-flex;align-items:center;gap:8px;font-size:var(--fs-13);color:var(--muted)}
.opx-pg{display:flex;align-items:center;justify-content:center;gap:12px;margin-top:12px;font-size:var(--fs-13);color:var(--muted)}
.opx-2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}
.opx-2>.card{margin:0}
.opx-list{list-style:none;margin:0;padding:0}
.opx-list li{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:9px 0;border-bottom:1px solid var(--line)}
.opx-list li:last-child{border-bottom:0}
.opx-list b{display:block;font-size:var(--fs-13);font-weight:var(--fw-semibold);color:var(--ink)}
.opx-list small{display:block;font-size:var(--fs-12);color:var(--muted)}
.opx-bars{display:flex;flex-direction:column;gap:8px}
.opx-bars>div{display:grid;grid-template-columns:minmax(0,220px) minmax(0,1fr) 48px;align-items:center;gap:10px;font-size:var(--fs-13);color:var(--ink)}
.opx-bars>div>span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.opx-bars b{text-align:right;font-weight:var(--fw-semibold)}
.opx-rank{margin:0;padding-left:20px}
.opx-rank li{padding:6px 0;font-size:var(--fs-13);color:var(--ink)}
.opx-rank li span{display:inline-block;min-width:70%}
.opx-big{margin:0;font-size:var(--fs-24);font-weight:var(--fw-semibold);color:var(--ink)}
.opx-tw td small{display:block;font-size:var(--fs-12);color:var(--muted)}
.opx-none{padding:24px 8px;text-align:center;color:var(--muted)}
.opx-in{width:100%;height:32px;padding:0 8px;border:1px solid var(--control-line);border-radius:var(--r-8);background:var(--control-bg);font:var(--fw-medium) var(--fs-13) var(--font);color:var(--ink)}
.opx-in+.opx-in{margin-top:4px}
.opx-in.opx-num{width:80px;text-align:right}
.opx-ck{width:18px;height:18px}
.opx-ed{white-space:nowrap}
.opx-ed .btn-ghost+.btn-ghost{margin-left:6px}
.opx-form{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:12px}
.opx-act{display:flex;justify-content:flex-end;margin-top:12px}
.opx-tree{display:flex;flex-wrap:wrap;align-items:center;gap:6px}
.opx-arr{color:var(--faint)}
.mt-empty.pp-big .btn-ghost{margin-top:8px}
@media (max-width:1440px){.opx-tiles{grid-template-columns:repeat(3,minmax(0,1fr))}.opx-tiles.opx-rep{grid-template-columns:repeat(3,minmax(0,1fr))}}
</style>`, 'style end');

/* ---------- 5. JS ---------- */
once('/* ---------- Founder area tabs ---------- */', `/* ---------- Operations (fix91) ---------- */
(() => {
  const cc = document.getElementById('opx-cc');
  if (cc) cc.addEventListener('click', e => { const b = e.target.closest('button[data-cc]'); if (!b) return;
    cc.querySelectorAll('button[data-cc]').forEach(x => { const on = x === b; x.classList.toggle('on', on); x.setAttribute('aria-selected', on); });
    document.querySelectorAll('[data-ccp]').forEach(p => { p.hidden = p.dataset.ccp !== b.dataset.cc; }); });
  document.querySelectorAll('[data-opx-seg]').forEach(g => g.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return;
    g.querySelectorAll('button').forEach(x => { const on = x === b; x.classList.toggle('on', on); x.setAttribute('aria-pressed', on); }); }));
})();
/* ---------- Founder area tabs ---------- */`, 'js anchor');

fs.writeFileSync(file, h);
console.log('fix91 ok: views', V.length);
