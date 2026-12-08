// fix148 (user request 8 Dec 2026): TECH & CONTROL > Properties, from a read-only look at live MS (/properties).
// Live tabs: Overview, All properties, Assets, Property handover (a link to the Property Handover module).
// Overview and All properties both show the property list (KPIs, Model / Status filters, Sync all from eZee, the
// spaces table with a Total row, and the "All sections" card). Manage opens the property page as a dialog with the
// live layout (counts, Property record, Spaces catalogue, Asset register) filled from that row. Assets is the
// Asset register list. Reuses the IT/Settings parts (.itv filters, .setv tables, dialog). Runs on the file given.
const fs = require('fs');
const F = process.argv[2] || 'mms-home.html';
let h = fs.readFileSync(F, 'utf8');
if (h.includes('id="view-pr-ov"')) { console.log('fix148 already applied'); process.exit(1); }
const must = (c, m) => { if (!c) { console.error('fix148: ' + m); process.exit(2); } };
const rep1 = (a, b, l) => { must(h.split(a).length === 2, 'expected once: ' + l); h = h.replace(a, b); };
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const SAY = 'data-say="This runs on live, so it is not done in the mockup."';
const num = n => n.toLocaleString('en-IN');

// [name, segment, model, status, city, categories, rooms, facilities, offices, boh, floors, garden, other, total]
const P = `Bir Hostel|H|Franchise|R|Bir|5|30|0|0|0|0|0|0|35
Daman Hostel|H|Franchise|R|Daman|7|32|0|0|0|0|0|0|39
Delhi Hostel|H|Franchise|R|Delhi|10|75|0|0|0|0|0|0|85
Gangtok Hostel|H|Franchise|R|Gangtok|3|44|0|0|0|0|0|0|47
Jaipur Hostel|H|Lease|R|Jaipur|20|162|16|1|18|6|2|0|225
Jaisalmer Hostel|H|Franchise|R|Jaisalmer|11|44|0|0|0|0|0|0|55
Jodhpur Hostel|H|Franchise|R|Jodhpur|6|41|0|0|0|0|0|0|47
Khajuraho Hostel|H|Franchise|R|Khajuraho|7|19|0|0|0|0|0|0|26
Lonavala Hostel|H|Franchise|R|Lonavala|8|37|0|0|0|0|0|0|45
Manali Hostel|H|Franchise|R|Manali|13|43|0|0|0|0|0|0|56
Moustache Hostel Palolem|H|Franchise|M|Goa|5|0|3|1|3|2|2|0|16
Moustache Hostel Tapovan, Rishikesh|H|Lease|M|Rishikesh|5|36|10|0|8|9|1|0|69
Nainital Hostel|H|Franchise|C|Nainital|7|55|0|0|0|0|0|0|62
Pahalgam Hostel|H|Franchise|R|Pahalgam|6|33|0|0|0|0|0|0|39
Pushkar Hostel|H|Franchise|R|Pushkar|8|45|0|0|0|0|0|0|53
Shoja Hostel|H|Franchise|R|Shoja|6|35|0|0|0|0|0|0|41
Srinagar Hostel|H|Franchise|R|Srinagar|4|15|0|0|0|0|0|0|19
Udaipur Hostel|H|Franchise|R|Udaipur|12|75|0|0|0|0|0|0|87
Varanasi Hostel|H|Franchise|R|Varanasi|8|67|0|0|0|0|0|0|75
Bhimtal Select|S|Franchise|R|Bhimtal|6|17|0|0|0|0|0|0|23
Manali Select|S|Franchise|R|Manali|9|58|0|0|0|0|0|0|67
Mcleodganj Select|S|Lease|R|Mcleodganj|12|18|0|0|0|0|0|0|30
Moustache Camps Jaisalmer|S|Franchise|R|Jaisalmer|5|0|3|1|3|2|2|0|16
Mukteshwar Select|S|Franchise|R|Mukteshwar|7|17|0|0|0|0|0|0|24
Mussoorie Select|S|Lease|R|Mussoorie|11|31|18|0|21|10|0|3|94
Nainital Select|S|Lease|R|Nainital|10|25|7|0|9|0|4|1|56
Naukuchiatal Select|S|Franchise|R|Naukuchiatal|6|12|0|0|0|0|0|0|18
Rishikesh Riverside|S|Lease|R|Rishikesh|2|14|1|0|0|0|0|0|17
Rishikesh Select|S|Lease|R|Rishikesh|4|33|4|1|18|7|4|0|71
Rishikesh Select Mohanchatti|S|Lease|R|Rishikesh|6|23|9|1|14|3|5|0|61
Srinagar Houseboat Select|S|Franchise|R|Srinagar|3|4|0|0|0|0|0|0|7
Udaipur Select Haridasji|S|Lease|R|Udaipur|7|30|8|1|18|8|2|0|74
Goa Luxuria|L|Lease|R|Goa|12|75|4|2|5|4|2|0|104
Gokarna Luxuria|L|Lease|R|Gokarna|6|22|12|1|17|0|6|0|64
Jawai Luxuria|L|Management|R|Jawai|4|12|0|0|0|0|0|0|16
Kings Abode Ranakpur|L|Lease|R|Ranakpur|11|97|12|1|20|3|10|0|154
Koksar Luxuria|L|Management|R|Koksar|6|29|0|0|0|0|0|0|35
Moustache Luxuria Jim Corbett|L|Lease|R|Nainital|5|43|6|0|12|3|3|0|72
Ranthambore|L|Lease|R|Ranthambore|5|8|4|0|1|0|1|1|20
Rishikesh Luxuria|L|Lease|C|Rishikesh|16|148|1|1|0|2|0|0|168
Sisodia Bagh|L|Lease|R|Jaipur|6|20|8|1|16|2|5|0|58
Udaipur Luxuria|L|Lease|R|Udaipur|5|8|7|1|7|0|1|0|29
Udaipur Verandah|L|Lease|R|Udaipur|6|19|5|0|14|4|2|0|50
Varanasi Luxuria|L|Franchise|R|Varanasi|10|20|0|0|0|0|0|0|30`.split('\n').map(l => l.split('|'));
must(P.length === 44, 'rows ' + P.length);
const SEG = { H: ['hostel', 'Hostel'], S: ['select', 'Select'], L: ['luxuria', 'Luxuria'] };
const ST = { R: ['Running', '<span class="chip good nodot">✓ Running</span>'], M: ['Missing', '<span class="mt-note">Missing</span>'], C: ['Closed', '<span class="chip na nodot">· Closed</span>'] };
const tot = i => P.reduce((a, r) => a + +r[i], 0);
must(tot(6) === 1671 && tot(13) === 2479, 'totals');
const cnt = (i, v) => P.filter(r => r[i] === v).length;

const head = (id, title, tip) => `    <main class="content view mtv fnv bpv bcv abv itv setv prv" id="view-${id}" hidden>
      <section class="f-head">
        <div><div class="crumb">Properties</div><h1>${title} <span class="ab-i" title="${tip}" aria-label="${tip}" tabindex="0"><svg class="i"><use href="#info"/></svg></span></h1></div>
      </section>\n`;
const kpis = `      <div class="hlp-kpis mt-k5 card it-k">${[['Properties', 44], ['Running', cnt(3, 'R')], ['Upcoming', 0], ['Closed', cnt(3, 'C')], ['Guest rooms', num(tot(6))]].map(([l, v]) => `<div><small>${l}</small><b class="num">${v}</b></div>`).join('')}</div>\n`;
const HD = ['Property', 'Segment', 'Model', 'Status', 'City', 'Room categories', 'Guest rooms', 'Guest facilities', 'Offices', 'Back of house', 'Floors', 'Garden / outdoor', 'Other', 'Total spaces', ''];
const row = r => `<tr data-it-row data-m="${r[2]}" data-s="${ST[r[3]][0]}"><td class="wrap"><b>${esc(r[0])}</b></td><td><span class="tier ${SEG[r[1]][0]} pr-tier">${SEG[r[1]][1]}</span></td><td>${r[2]}</td><td>${ST[r[3]][1]}</td><td>${r[4]}</td>${r.slice(5, 13).map(x => `<td class="num">${x}</td>`).join('')}<td class="num"><b>${r[13]}</b></td><td><button type="button" class="btn-ghost sm" data-pr-open="${esc(JSON.stringify([r[0], SEG[r[1]][1], r[2], ST[r[3]][0], r[4], ...r.slice(5)]))}">Manage</button></td></tr>`;
const list = `      <section class="card panel">
        <div class="ab-tools it-f"><div><select class="opx-in" aria-label="Model" data-it-f="m"><option value="">Model: All (44)</option>${['Franchise', 'Lease', 'Management'].map(m => `<option value="${m}">${m} (${cnt(2, m)})</option>`).join('')}</select><select class="opx-in" aria-label="Status" data-it-f="s"><option value="">Status: All (44)</option>${[['Running', 'R'], ['Missing', 'M'], ['Closed', 'C']].map(([t, k]) => `<option value="${t}">${t} (${cnt(3, k)})</option>`).join('')}</select></div><div><button type="button" class="btn-ghost" ${SAY}><svg class="i ic-s"><use href="#refresh"/></svg>Sync all from eZee</button></div></div>
        <div class="tbl-wrap"><table class="compact fn-t it-t pr-t"><thead><tr>${HD.map((x, i) => `<th${i >= 5 && i < 14 ? ' class="num"' : ''}>${x}</th>`).join('')}</tr></thead>
          <tbody>${P.map(row).join('')}<tr class="it-none" hidden><td colspan="15" class="empty-s">Nothing matches the filters.</td></tr></tbody>
          <tfoot><tr><td><b>Total</b></td><td></td><td></td><td></td><td></td>${[5, 6, 7, 8, 9, 10, 11, 12, 13].map(i => `<td class="num"><b>${num(tot(i))}</b></td>`).join('')}<td></td></tr></tfoot></table></div>
      </section>\n`;
const sections = `      <section class="card panel">
        <h3 class="ab-h">All sections</h3>
        <p class="mt-note">Every area in this module, added automatically so nothing is missed.</p>
        <div class="pr-secs"><a class="btn-ghost" href="#pr-assets">Asset register</a><a class="btn-ghost" href="#ph-list">Property signing handover</a></div>
      </section>\n`;
const TIP = 'Every property with its segment, operating model, status and catalogued spaces.';
const vOv = head('pr-ov', 'All properties', TIP) + kpis + list + sections + '    </main>\n';
const vAll = head('pr-all', 'All properties', TIP) + kpis + list + sections + '    </main>\n';
// Assets: [property, fixed, movable, overdue audit]
const A = ['Bhimtal Select', 'Bir Hostel', 'Daman Hostel', 'Delhi Cowork', 'Delhi Hostel', 'Gangtok Hostel', 'Goa Luxuria', 'Gokarna Luxuria', 'Head Office', ['Jaipur Hostel', 31, 0, 31], 'Jaisalmer Hostel', 'Jawai Luxuria', 'Jodhpur Hostel', 'Khajuraho Hostel', 'Kings Abode Ranakpur', 'Koksar Luxuria', 'Lonavala Hostel', 'Manali Hostel', 'Manali Select', 'Mcleodganj Select', 'Moustache Camps Jaisalmer', 'Moustache Hostel Palolem', 'Moustache Hostel Tapovan, Rishikesh', 'Moustache Luxuria Jim Corbett', 'Mukteshwar Select', 'Mussoorie Select', 'Nainital Hostel', 'Nainital Select', 'Naukuchiatal Select', 'Pahalgam Hostel', 'Pushkar Hostel', 'Ranthambore', 'Rishikesh Luxuria', 'Rishikesh Riverside', 'Rishikesh Select', ['Rishikesh Select Mohanchatti', 576, 393, 969], 'Sales B2C', 'Shoja Hostel', 'Sisodia Bagh', 'Srinagar Hostel', 'Srinagar Houseboat Select', 'Udaipur Hostel', 'Udaipur Luxuria', 'Udaipur Select Haridasji', 'Udaipur Verandah', 'Varanasi Hostel', 'Varanasi Luxuria'].map(x => Array.isArray(x) ? x : [x, 0, 0, 0]);
must(A.length === 47, 'assets ' + A.length);
const vAs = head('pr-assets', 'Asset register', 'Fixed and movable assets at each property, with audit tracking.') + `      <section class="card panel">
        <div class="tbl-wrap"><table class="compact fn-t it-t pr-at"><thead><tr><th>Property</th><th class="num">Fixed</th><th class="num">Movable</th><th class="num">Flagged</th><th class="num">Overdue audit</th><th></th></tr></thead>
          <tbody>${A.map(([p, f, m, o]) => `<tr><td><b>${esc(p)}</b></td><td class="num">${f}</td><td class="num">${m}</td><td class="num">-</td><td class="num">${o ? `<b class="pr-od">${o}</b>` : '-'}</td><td class="r"><button type="button" class="btn-ghost sm" data-say="Opens this property's asset register on live.">Manage →</button></td></tr>`).join('')}</tbody></table></div>
      </section>
    </main>\n`;
// property page as a dialog
const CAT = [['Room Categories', 'Room types: Deluxe, Standard, Suite. Used as the sub-category dropdown for Guest Rooms and to set par levels per type.'], ['Guest Rooms', 'Each guest room: number, name, capacity.'], ['Guest Facilities', 'Pool, gym, reception, lobby, common bathrooms: anything guests use.'], ['Office Facilities', 'GM Room, MD Room, AGM Room, accounts office, etc.'], ['Back of House', 'Staff room, linen store, kitchen stores, housekeeping pantry.'], ['Building Floors', 'Floors of the property, useful as parent containers for rooms.'], ['Garden / Outdoor', 'Garden areas, lawns, outdoor seating, parking lots.'], ['Other', "Anything that doesn't fit the above categories."]];
const dlg = `    <dialog class="hlp-photo dre ab-dlg pr-dlg" id="pr-d" aria-labelledby="pr-d-t">
      <div class="hp-h"><b id="pr-d-t" data-pr="0">Property</b><button type="button" data-ab-x aria-label="Close"><svg class="i"><use href="#x"/></svg></button></div>
      <div class="dre-body">
        <div class="hlp-kpis card it-k pr-k"><div><small>Room categories</small><b class="num" data-pr="5"></b></div><div><small>Guest rooms</small><b class="num" data-pr="6"></b></div><div><small>Active spaces</small><b class="num" data-pr="13"></b></div></div>
        <section class="card panel"><div class="ab-tools"><div><h3 class="ab-h">Property record</h3><span class="mt-note">Code, type, city, location and geofence</span></div><button type="button" class="btn-ghost sm" data-say="This saves on live, so it is not done in the mockup.">Edit</button></div>
          <dl class="pr-dl"><div><dt>Type</dt><dd data-pr="1"></dd></div><div><dt>Operating model</dt><dd data-pr="2"></dd></div><div><dt>Status</dt><dd data-pr="3"></dd></div><div><dt>City</dt><dd data-pr="4"></dd></div></dl></section>
        <section class="card panel"><div class="ab-tools"><div><h3 class="ab-h">Spaces catalogue</h3><span class="mt-note">Catalogue every operational space at <b data-pr="0"></b>. Rooms, facilities, floors and back-of-house areas stay grouped by section.</span></div><div><button type="button" class="btn-ghost sm" ${SAY}>Set up the building</button><button type="button" class="btn-ghost sm" ${SAY}>Sync rooms from eZee</button></div></div>
          <div class="tbl-wrap"><table class="compact fn-t it-t pr-ct"><thead><tr><th>Section</th><th>What goes here</th><th class="num">Active</th></tr></thead><tbody>${CAT.map(([t, d], i) => `<tr><td><b>${t}</b></td><td class="wrap">${d}</td><td class="num"><b data-pr="${5 + i}"></b></td></tr>`).join('')}</tbody></table></div></section>
        <section class="card panel"><div class="ab-tools"><div><h3 class="ab-h">Asset register</h3><span class="mt-note">Fixed and movable assets at this property, grouped by location with audit tracking.</span></div><a class="btn-ghost sm" href="#pr-assets" data-ab-x>Open</a></div></section>
      </div>
    </dialog>\n`;
const all = vOv + vAll + vAs + dlg;
must(!/[—–]/.test(all), 'dash');

// ---------- sidebar (after Settings), views, routing ----------
const navEnd = h.indexOf('    </nav>', h.indexOf('id="set-sub"')); must(navEnd > 0, 'nav end');
h = h.slice(0, navEnd) + `      <a href="#pr-ov" class="parent" data-view="pr" aria-expanded="false"><svg class="i"><use href="#building"/></svg>Properties<svg class="i caret"><use href="#chev"/></svg></a>
      <div class="subnav" id="pr-sub" aria-label="Properties sections" hidden>
        <a href="#pr-ov" data-fv="pr-ov">Overview</a>
        <a href="#pr-all" data-fv="pr-all">All properties</a>
        <a href="#pr-assets" data-fv="pr-assets">Assets</a>
        <a href="#ph-list">Property handover ↗</a>
      </div>
` + h.slice(navEnd);
rep1('    <main class="content view mtv fnv bpv tfv" id="view-tf-proj" hidden>', all + '    <main class="content view mtv fnv bpv tfv" id="view-tf-proj" hidden>', 'view anchor');
const ids = ['pr-ov', 'pr-all', 'pr-assets'];
rep1('const SECTIONS = [', `const PRVIEWS = {${ids.map(i => `'${i}':'view-${i}'`).join(', ')}};\nconst SECTIONS = [`, 'SECTIONS start');
rep1(`, ['set','set-sub',SETVIEWS]];`, `, ['set','set-sub',SETVIEWS], ['pr','pr-sub',PRVIEWS]];`, 'SECTIONS end');
rep1('ABVIEWS, ITVIEWS, SETVIEWS), inSec', 'ABVIEWS, ITVIEWS, SETVIEWS, PRVIEWS), inSec', 'route list');
rep1(`'fn-setup':"MMS Finance Setup", `, `'fn-setup':"MMS Finance Setup", 'pr-ov':"MMS Properties", 'pr-all':"MMS All properties", 'pr-assets':"MMS Asset register", `, 'titles');

// ---------- CSS ----------
const cols = (cls, w) => w.map((x, i) => `.prv .${cls}>thead>tr>th:nth-child(${i + 1}){width:${x}%}\n`).join('');
const css = `.prv .pr-tier{margin-left:0}
.prv .pr-t th,.prv .pr-t th.num{white-space:normal;vertical-align:bottom}
.prv .pr-t tfoot td{background:var(--surface-2);border-top:1px solid var(--border)}
.prv .pr-secs{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}
.prv .pr-od{color:var(--act-fg)}
.pr-dlg{width:min(860px,94vw)}
.pr-dlg .card{margin:0 0 12px}
.pr-dlg .pr-k{grid-template-columns:repeat(3,minmax(0,1fr))}
.pr-dlg .ab-tools{display:flex;align-items:flex-start;flex-wrap:nowrap;justify-content:space-between;gap:12px;margin:0 0 8px}
.pr-dlg .ab-tools>div:first-child{flex:1 1 auto;min-width:0}
.pr-dlg .ab-tools>div:last-child:not(:first-child),.pr-dlg .ab-tools>.btn-ghost{flex:none}
.pr-dlg .ab-tools>div{display:flex;flex-wrap:wrap;gap:6px;align-items:baseline}
.pr-dl{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin:0}
.pr-dl>div{border:1px solid var(--border);border-radius:var(--r-8);padding:8px 10px}
.pr-dl dt{font-size:var(--fs-11);text-transform:uppercase;letter-spacing:.04em;color:var(--muted)}
.pr-dl dd{margin:2px 0 0;font-weight:var(--fw-semibold);color:var(--ink)}
`;
const anchor = '.setv .it-f>div{flex-wrap:wrap}\n';
rep1(anchor, anchor + css + cols('pr-t', [13, 6.8, 8, 7.8, 8.2, 6.5, 4.8, 6, 5, 5.8, 4.8, 6, 4.5, 5.6, 7.2]) + cols('pr-at', [44, 12, 12, 10, 12, 10]) + cols('pr-ct', [24, 62, 14]));
// ---------- JS: Manage fills and opens the property dialog ----------
rep1('/* ---------- v2-01 + v2-04:', `/* ---------- fix148: Properties: Manage opens the property page ---------- */
document.addEventListener('click', e => {
  const b = e.target.closest('[data-pr-open]'); if (!b) return;
  const d = document.getElementById('pr-d'), v = JSON.parse(b.dataset.prOpen);
  d.querySelectorAll('[data-pr]').forEach(x => { x.textContent = v[+x.dataset.pr]; });
  d.showModal();
});

/* ---------- v2-01 + v2-04:`, 'JS anchor');
fs.writeFileSync(F, h);
console.log('fix148 done on ' + F);
