// fix118: NC & Discount gets its live tabs: Summary, Property Entries, Queries, Import (backup), Settings.
// Copied from live MS (look-only capture 7 Dec 2026). Summary is the existing bc-nc page.
// Property Entries and Queries use the same filter card as Summary (fix117).
// eZee hotel codes are masked. Names in the comment-correction list are placeholders.
const fs = require('fs');
const F = 'mms-home.html';
let h = fs.readFileSync(F, 'utf8');
if (h.includes('id="view-bc-nset"')) { console.log('fix118 already applied'); process.exit(1); }
const must = (c, m) => { if (!c) { console.error('fix118: ' + m); process.exit(2); } };
const rep1 = (a, b, l) => { must(h.split(a).length === 2, 'expected once: ' + l); h = h.replace(a, b); };

const esc = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const S = ' <span>/</span> ';
const head = (title) => `      <section class="f-head">\n        <div><div class="crumb">Business Control Team${S}NC &amp; Discount</div><h1>${title}</h1></div>\n      </section>\n`;
const view = (id, inner) => `    <main class="content view mtv fnv bpv bcv" id="view-${id}" hidden>\n${inner}    </main>\n`;
const card = (title, note, inner, cls) => `      <section class="card panel${cls ? ' ' + cls : ''}">\n        <div class="mod-h"><div><h3>${title}</h3>${note ? `<p class="mt-note">${note}</p>` : ''}</div></div>\n${inner}      </section>\n`;
const rvm = (t, x, cls, extra) => `<button class="${cls || 'btn-ghost sm'}" type="button" data-rvm-x="${x || t}"${extra || ''}>${t}</button>`;
const opts = a => a.map(o => `<option>${o}</option>`).join('');
const selF = (label, o) => `<label class="fld bc-nolbl"><span>${label}</span><select aria-label="${label}">${opts(o)}</select></label>`;
const empty = t => `      <section class="card panel"><div class="mt-empty pp-big">${t}</div></section>\n`;

const PROPS = ['Goa Luxuria', 'Gokarna Luxuria', 'Jaipur Hostel', 'Jawai Luxuria', 'Kings Abode Ranakpur', 'Koksar Luxuria', 'Mcleodganj Select', 'Moustache Luxuria Jim Corbett', 'Mussoorie Select', 'Nainital Select', 'Ranthambore', 'Rishikesh Luxuria', 'Rishikesh Riverside', 'Rishikesh Select', 'Rishikesh Select Mohanchatti', 'Sisodia Bagh', 'Udaipur Luxuria', 'Udaipur Select Haridasji', 'Udaipur Verandah'];
must(PROPS.length === 19, 'props');

// ---- shared filter card, taken from the Summary page; its eZee line has the one disabled refresh button
const fs0 = h.indexOf('      <section class="card panel bc-flt bc-per bc-ncf">');
must(fs0 > 0, 'summary filter card');
let flt = h.slice(fs0, h.indexOf('</section>\n', fs0) + '</section>\n'.length);
const ctl = flt.match(/(<div class="bc-row bc-ncez"><span class="mt-note">[\s\S]*?<\/span>)<div class="hlp-ctl">[\s\S]*?<\/div><\/div><\/section>\n$/);
must(ctl, 'eZee line');
flt = flt.replace(/<div class="bc-row bc-ncez">[\s\S]*$/, ctl[1] + '<div class="hlp-ctl"><button class="btn-ghost sm" type="button" disabled>&#8635; Refresh from eZee</button></div></div></section>\n');

// ---- 1. Property Entries
const vEnt = view('bc-nent', head('Property Entries') + flt + empty('Choose one property in the left menu to fill in its entries.'));

// ---- 2. Queries
const QK = [['Raised', 'total queries'], ['Pending', 'Open, replied or re-submitted'], ['To answer', 'waiting for a reply'], ['Answered', 'reply is in, review and close'], ['Cleared', 'accepted and closed', 'good']];
const qPane = (k, on) => `      <div class="fn-pane" data-fn-p="${k}"${on ? '' : ' hidden'}>\n      <div class="hlp-kpis card bc-k5">${QK.map(([a, b, c]) => `<div><small>${a}</small><b class="num${c ? ' ' + c : ''}">0</b><em>${b}</em></div>`).join('')}</div>\n${empty('No queries here.')}      </div>\n`;
const vQ = view('bc-nq', head('Queries') + flt
  + `      <div class="pp-seg opx-seg fn-seg bc-seg" role="group" aria-label="Queries" data-fn-sw>${[['all', 'All queries'], ['to', 'Sent to me'], ['by', 'Raised by me']].map(([k, t], i) => `<button type="button" data-fn-k="${k}"${i ? '' : ' class="on"'} aria-pressed="${!i}">${t}</button>`).join('')}</div>\n`
  + qPane('all', 1) + qPane('to') + qPane('by'));

// ---- 3. Import (backup)
const vImp = view('bc-nimp', head('Import from eZee Optimus')
  + card('Upload eZee Optimus reports', 'Export <b>No Charge Sales Detail</b> and/or <b>Discount Detail</b> from eZee Optimus as Excel and drop the files here. Any date range works.',
    '        <label class="rvm-drop bc-drop"><input type="file" accept=".xlsx,.xls" multiple hidden><b>Click to choose files, or drag them here</b></label>\n')
  + card('eZee API connection test', "Fetches straight from eZee Optimus with the property's connection saved in the MS. Choose All properties to test every connection in one go. Nothing is saved from this test.",
    `        <div class="bc-row bc-left">${selF('Property', [...PROPS, 'All properties'])}${selF('Report', ['NC bills (sales with vs without NC)'])}<div class="bc-rng"><label class="fld bc-nolbl"><span>From</span><input type="date" value="2026-12-01" aria-label="From"></label><span class="mt-note">to</span><label class="fld bc-nolbl"><span>To</span><input type="date" value="2026-12-07" aria-label="To"></label></div>${rvm('Fetch from eZee')}</div>\n`));

// ---- 4. Settings
const NCC = [['Local Authorities'], ['Service Recovery', 2500], ['Corporate Team'], ['Marketing / Influencer', 10000], ['Food Trial'], ['GM Discretionary', 5000], ['Property Owner'], ['Vibe Check Team'], ['Baby Food'], ['Guide/Driver']];
const DISC = ['Local Authorities', 'Service Recovery', 'Moustache Employees', 'Marketing (Influencer/Shoot)', 'Owner Discount', 'Guest Promotional', 'F&amp;B OTA', 'Reelo'];
const cap = v => `<input class="opx-in bc-cap" type="text" inputmode="numeric" placeholder="No cap" value="${v || ''}" aria-label="Monthly cap">`;
const txt = (v, l) => `<input class="opx-in" type="text" value="${v}" aria-label="${l}">`;
const appl = `<select class="opx-in" aria-label="Applies to"><option>All properties</option>${opts(PROPS)}</select>`;
const del = rvm('&#215;', 'Remove', 'btn-ghost sm bc-x', ' aria-label="Remove"');
const capsFor = p => p === 'Rishikesh Luxuria' ? [] : p === 'Jaipur Hostel' ? [, 2500, , 10000, , 5000] : [, 5000, , 5000, , 5000];
const REELO = ['Jaipur Hostel', 'Udaipur Verandah'];
const ta = (label, lines, ph) => `<label class="fld bc-ta"><span>${label}</span><textarea rows="${Math.max(3, lines.length + 1)}"${ph ? ` placeholder="${esc(ph)}"` : ''}>${lines.join('\n')}</textarea></label>`;
const vSet = view('bc-nset', head('NC &amp; Discount Settings')
  + card('NC categories &amp; default monthly caps', 'The cap every property gets unless it has its own cap below.',
    `        <div class="tbl-wrap"><table class="compact fn-t fn-dense bc-set"><thead><tr><th class="r">#</th><th>Category</th><th>Default monthly cap (₹)</th><th>Applies to</th><th class="r"></th></tr></thead>\n          <tbody>${NCC.map(([c, v], i) => `<tr><td class="r num">${i + 1}</td><td>${txt(c, 'Category')}</td><td>${cap(v)}</td><td>${appl}</td><td class="r">${del}</td></tr>`).join('\n          ')}</tbody></table></div>\n        <div class="bc-row bc-left">${rvm('+ Add NC category')}</div>\n`)
  + card('Monthly cap by property', 'A property cap replaces the default cap for that property. Empty means no cap.',
    `        <div class="tbl-wrap"><table class="compact fn-t fn-dense bc-capt"><colgroup><col class="bc-cp">${NCC.map(() => '<col>').join('')}</colgroup><thead><tr><th>Property</th>${NCC.map(([c]) => `<th>${c}</th>`).join('')}</tr></thead>\n          <tbody>${PROPS.map(p => { const c = capsFor(p); return `<tr><td>${p}</td>${NCC.map((x, i) => `<td>${cap(c[i])}</td>`).join('')}</tr>`; }).join('\n          ')}</tbody></table></div>\n`
    + `        <div class="bc-sub"><h4>Fetch caps from sheet</h4><div class="bc-row bc-left"><span class="mt-note">Apply to</span>${selF('Apply to', ['Default caps (all properties)', ...PROPS])}</div>${ta('Pasted rows', [], '1. Local Authorities   ₹1,259 NA\n2. Service Recovery   ₹2,500').replace('<label class="fld bc-ta"><span>Pasted rows</span>', '<label class="fld bc-ta bc-nolbl"><span>Pasted rows</span>')}<div class="bc-row bc-left">${rvm('Apply caps from pasted rows')}</div></div>\n`)
  + '      <div class="bc-two">\n'
  + card('Discount categories', 'Discount types properties pick from.',
    `        <div class="tbl-wrap"><table class="compact fn-t fn-dense bc-set bc-dset"><thead><tr><th class="r">#</th><th>Category</th><th>Applies to</th><th class="r"></th></tr></thead>\n          <tbody>${DISC.map((c, i) => `<tr><td class="r num">${i + 1}</td><td>${txt(c, 'Category')}</td><td>${appl}</td><td class="r">${del}</td></tr>`).join('\n          ')}</tbody></table></div>\n        <div class="bc-row bc-left">${rvm('+ Add discount category')}</div>\n`)
  + card('Other lists', 'One item per line.',
    `        <div class="bc-tas">${ta('NC categories excluded from the summary (still selectable by properties)', ['Staff Food', 'CP / MAP / AP Plan'])}${ta('NC · Approval required from', ['GM/AGM/TOM', 'RM/GM/AGM/TOM', 'Management', 'Corporate Marketing'])}${ta('NC · Approval status', ['Approved', 'Pending', 'Rejected'])}${ta('Discount · Approval', ['RM/GM/AGM/TOM', 'GM/AGM/TOM', 'Management', 'VP/Cluster GM'])}</div>\n`)
  + '      </div>\n'
  + card('Properties', 'eZee hotel codes are hidden here.',
    `        <div class="tbl-wrap"><table class="compact fn-t fn-dense"><thead><tr><th>Property</th><th>eZee hotel code</th><th>eZee connection</th><th class="c">Reelo</th></tr></thead>\n          <tbody>${PROPS.map(p => `<tr><td>${p}</td><td class="num mt-note">•••••</td><td><span class="chip good nodot">&#10003; Set up</span></td><td class="c"><input type="checkbox" aria-label="Reelo for ${p}"${REELO.includes(p) ? ' checked' : ''}></td></tr>`).join('\n          ')}</tbody></table></div>\n`)
  + '      <div class="bc-two">\n'
  + card('Comment name corrections', 'Fixes how names are spelt in property comments. One "wrong ⇒ right" per line.',
    `        ${ta('Corrections', ['person a mam ⇒ Person A Mam', 'persn a mam ⇒ Person A Mam']).replace('<label class="fld bc-ta"><span>Corrections</span>', '<label class="fld bc-ta bc-nolbl"><span>Corrections</span>')}\n`)
  + card('People &amp; editors', '',
    `        <p class="mt-note">Give or take away access in Access Control: the key <b>NC &amp; Discount: View Summary and Raise Query</b> makes an Editor, <b>Configure Settings</b> opens this page, <b>Import and Backup</b> opens Import, and the <b>Property GM</b> role carries Property Entries and Answer Assigned Queries for the GM's own property.</p>\n        <a class="link" href="#op-users">Open Access Control &#8594;</a>\n`)
  + '      </div>\n'
  + `      <section class="card panel bc-save"><div class="bc-row bc-left">${rvm('Save settings for everyone', 'Save settings for everyone', 'btn-solid')}<span class="mt-note">Nothing changes for others until you click Save.</span></div></section>\n`);

const ALL = vEnt + vQ + vImp + vSet;
must(!/[—–]/.test(ALL), 'dash in UI text');
const nc0 = h.indexOf('id="view-bc-nc"'); const ncEnd = h.indexOf('    </main>\n', nc0) + '    </main>\n'.length;
must(nc0 > 0, 'nc view');
h = h.slice(0, ncEnd) + ALL + h.slice(ncEnd);

// ---- sidebar: NC & Discount becomes a group of tabs
rep1('        <a href="#bc-nc" data-fv="bc-nc">NC &amp; Discount</a>\n', `        <a href="#bc-nc" data-bcnc="1" class="has-dd">NC &amp; Discount<svg class="i dd"><use href="#chevd"/></svg></a>
        <div class="sub2" id="bcnc-sub" hidden>
          <a href="#bc-nc" data-fv="bc-nc">Summary</a>
          <a href="#bc-nent" data-fv="bc-nent">Property Entries</a>
          <a href="#bc-nq" data-fv="bc-nq">Queries</a>
          <a href="#bc-nimp" data-fv="bc-nimp">Import (backup)</a>
          <a href="#bc-nset" data-fv="bc-nset">Settings</a>
        </div>
`, 'sidebar link');

// ---- routing and titles
const NEW = ['bc-nent', 'bc-nq', 'bc-nimp', 'bc-nset'];
rep1("'bc-nc':'view-bc-nc'", "'bc-nc':'view-bc-nc', " + NEW.map(i => `'${i}':'view-${i}'`).join(', '), 'views');
rep1("const SUBS = [['bccash-sub'", `const SUBS = [['bcnc-sub','[data-bcnc]',h => ["bc-nc","${NEW.join('","')}"].includes(h)], ['bccash-sub'`, 'subs');
rep1(`'bc-nc':"MMS NC and Discount",`, `'bc-nc':"MMS NC and Discount Summary", 'bc-nent':"MMS NC and Discount Property Entries", 'bc-nq':"MMS NC and Discount Queries", 'bc-nimp':"MMS NC and Discount Import", 'bc-nset':"MMS NC and Discount Settings",`, 'titles');

// ---- CSS
const css = `.bcv .bc-k5{grid-template-columns:repeat(5,minmax(0,1fr))}
.bcv .bc-set .opx-in,.bcv .bc-capt .opx-in{width:100%;box-sizing:border-box}
.bcv .bc-set td:last-child{width:1%}
.bcv .bc-x{min-width:0;padding:0 10px}
.bcv table.bc-capt{table-layout:fixed;width:100%}
.bcv table.bc-capt col.bc-cp{width:17%}
.bcv table.bc-capt th{white-space:normal;line-height:1.25}
.bcv table.bc-capt td{white-space:normal}
.bcv table.bc-capt td,.bcv table.bc-capt th{padding-left:4px;padding-right:4px}
.bcv table.bc-capt .opx-in{padding:0 6px;min-width:0}
.bcv .bc-sub{display:flex;flex-direction:column;gap:10px;padding-top:12px;border-top:1px solid var(--border)}
.bcv .bc-sub h4{margin:0;font-size:var(--fs-13-5);font-weight:var(--fw-semibold);color:var(--ink)}
.bcv .bc-tas{display:flex;flex-direction:column;gap:12px}
.bcv .bc-ta>span{font-size:var(--fs-12);font-weight:var(--fw-semibold);color:var(--text)}
.bcv .bc-two>.card{min-width:0}
.bcv .bc-drop{padding:28px}
.bcv .bc-ta textarea{width:100%;box-sizing:border-box;padding:8px 10px;border:1px solid var(--border);border-radius:var(--r-8);background:var(--surface);font:var(--fw-medium) var(--fs-13) var(--font);line-height:1.5;color:var(--ink);resize:vertical}
.bcv .bc-ta textarea::placeholder{color:var(--faint);font-weight:var(--fw-regular)}
.bcv .bc-dset td:nth-child(2){width:58%}
.bcv .btn-ghost:disabled{opacity:.45;cursor:not-allowed}
.bcv .bc-save{position:sticky;bottom:12px;z-index:2}
`;
const anchor = '.bcv .bc-ncez{';
must(h.split(anchor).length === 2, 'css anchor');
h = h.replace(anchor, css + anchor);

fs.writeFileSync(F, h);
console.log('fix118 done: 4 pages');
