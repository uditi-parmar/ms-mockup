// Founder pages (live MS read 3 Dec 2026, view only):
//  1. Overview > Revenue: "Click for FY breakdown" opens the FY budget vs actual table under the card, as on live.
//  2. Overview > Ops: risk chart shows each count on the bar and in a hover / focus tooltip; live counts (841, 11, 1000);
//     the four Ops tables list every property (live data) instead of the top 6.
//  3. Approvals: All approvals first in the group; All approvals has the 111 live items (made-up names and codes),
//     with the live By type / By location / Sort options and counts.
//  4. Goal window: Goal-setting and Scoring "Open for all / Close for all" move into the table header; the reporting
//     tree is re-drawn so each level is indented and the guide lines line up; every team is listed and expanded.
//  5. eZee: From / To get a calendar button that opens the date picker (shared .dp date field).
// Usage: node tools/fix76.js mms-home.html
const fs = require('fs');
const file = process.argv[2]; let s = fs.readFileSync(file, 'utf8');
if (s.includes('id="fy-bd"')) { console.error('already applied'); process.exit(1); }
const rep = (a, b, what) => { const i = s.indexOf(a); if (i < 0) throw new Error('not found: ' + what); if (s.indexOf(a, i + 1) >= 0) throw new Error('not unique: ' + what); s = s.slice(0, i) + b + s.slice(i + a.length); };
const between = (from, to, b, what) => { const i = s.indexOf(from); if (i < 0) throw new Error('start: ' + what); const j = s.indexOf(to, i); if (j < 0) throw new Error('end: ' + what); s = s.slice(0, i) + b + s.slice(j + to.length); };
const css = [], js = [];

/* 1. FY breakdown */
const FY = [['IHPL Revenue', '', '55,17,77,804', '29,21,63,207', 53, 1], ['Franchise Revenue', '', '30,04,15,325', '17,28,86,917', 58, 1], ['IHPL Total Revenue', '', '85,21,93,129', '46,50,50,124', 55, 2],
  ['Luxuria', 'Management', '3,36,01,576', '3,12,16,842', 93, 3], ['', 'Lease', '24,81,80,101', '12,29,06,176', 50], ['', 'Franchise', '3,72,62,960', '2,57,02,124', 69],
  ['Hostel', 'Lease', '4,90,44,478', '1,54,61,791', 32, 3], ['', 'Franchise', '15,27,55,201', '8,98,67,355', 59],
  ['Select', 'Lease', '22,09,51,649', '12,25,78,398', 55, 3], ['', 'Franchise', '11,03,97,165', '5,73,17,437', 52]];
rep('<a class="link" href="#founder">Click for FY breakdown <svg class="i"><use href="#chevd"/></svg></a></div>',
  `<button class="link fy-tg" type="button" aria-expanded="false" aria-controls="fy-bd">Click for FY breakdown <svg class="i"><use href="#chevd"/></svg></button></div>
            <div class="fy-bd" id="fy-bd" hidden>
              <div class="tbl-wrap"><table class="compact fy-t"><thead><tr><th>Ownership</th><th></th><th class="r">Budget</th><th class="r">Actual</th><th class="r">%</th></tr></thead>
                <tbody>${FY.map(r => `<tr class="${r[5] === 2 ? 'fy-tot' : r[5] === 3 ? 'fy-grp' : ''}"><td>${r[0]}</td><td>${r[1]}</td><td class="r num">₹${r[2]}</td><td class="r num">₹${r[3]}</td><td class="r num ${r[4] >= 90 ? 'ok' : 'bad'}">${r[4]}%</td></tr>`).join('')}</tbody></table></div>
              <p class="mt-note">FY 2026-27 to date, budget against actual revenue by ownership and brand.</p>
            </div>`, 'FY link');
css.push('.fy-t .bad{color:var(--act-fg)}', '.fy-t .ok{color:var(--good-fg)}', '.win-h .win-btns button{text-transform:none;letter-spacing:0}');
css.push('.fy-tg{background:none;border:0;padding:0;cursor:pointer}', '.fy-tg[aria-expanded="true"] svg{transform:rotate(180deg)}', '.fy-bd{margin-top:14px}',
  '.fy-t tr.fy-tot td{font-weight:var(--fw-bold);border-bottom:2px solid var(--border)}', '.fy-t tr.fy-grp td{border-top:1px solid var(--border)}', '.fy-t td:first-child{font-weight:var(--fw-semibold)}');
js.push(`document.addEventListener('click', e => { const b = e.target.closest('.fy-tg'); if(!b) return; e.preventDefault(); const open = b.getAttribute('aria-expanded') !== 'true';
  b.setAttribute('aria-expanded', String(open)); document.getElementById(b.getAttribute('aria-controls')).hidden = !open; });`);

/* 2. Ops chart and tables */
const T = { L: 'Luxuria', S: 'Select', H: 'Hostel' };
const P = x => x.split(';').map(r => { const c = r.split(':'); return [c[0], T[c[1]], ...c.slice(2)]; });
const STOCK = P('Sisodia Bagh:L;Udaipur Verandah:L;Moustache Luxuria Jim Corbett:L;Udaipur Luxuria:L;Udaipur Select Haridasji:S;Koksar Luxuria:L;Mussoorie Select:S;Rishikesh Select:S;Ranthambore:L;Mcleodganj Select:S;Jaipur Hostel:H;Nainital Select:S;Rishikesh Riverside:S;Kings Abode Ranakpur:L;Rishikesh Select Mohanchatti:S;Jawai Luxuria:L;Rishikesh Luxuria:L;Gokarna Luxuria:L;Moustache Hostel Tapovan, Rishikesh:H;Goa Luxuria:L:4830');
const TIX = P('Goa Luxuria:L:295;Mcleodganj Select:S:122;Udaipur Select Haridasji:S:76;Mussoorie Select:S:67;Rishikesh Riverside:S:64;Ranthambore:L:50;Jaipur Hostel:H:37;Udaipur Verandah:L:34;Udaipur Luxuria:L:32;Nainital Select:S:15;Rishikesh Select Mohanchatti:S:15;Rishikesh Select:S:14;Jawai Luxuria:L:8;Koksar Luxuria:L:6;Sisodia Bagh:L:3;Kings Abode Ranakpur:L:1;Rishikesh Luxuria:L:1;Gokarna Luxuria:L:1');
const REN = P('Mussoorie Select:S:8;Rishikesh Select:S:2;Goa Luxuria:L:1');
const CLEAN = P('Jaipur Hostel:H:205;Rishikesh Luxuria:L:152;Goa Luxuria:L:92;Udaipur Select Haridasji:S:67;Rishikesh Select:S:67;Gokarna Luxuria:L:58;Rishikesh Select Mohanchatti:S:55;Kings Abode Ranakpur:L:45;Udaipur Verandah:L:44;Moustache Luxuria Jim Corbett:L:44;Mussoorie Select:S:31;Koksar Luxuria:L:29;Sisodia Bagh:L:28;Mcleodganj Select:S:18;Ranthambore:L:15;Nainital Select:S:15;Rishikesh Riverside:S:14;Jawai Luxuria:L:12;Udaipur Luxuria:L:9');
between("const RISK = [", "$('#ops-clean').innerHTML", `/* fix76: live counts (3 Dec 2026); each bar shows its count, and the count again in a hover / focus tooltip */
const RISK = [['Open tickets',841],['Renewals due',11],['Deep-clean overdue',1000]];
$('#risk').innerHTML = RISK.map(([l,v]) => \`<div class="risk-l">\${l}</div><div class="risk-t" tabindex="0" data-tip="\${l}" data-n="\${v}" aria-label="\${l}: \${v}"><span style="width:\${Math.min(v,1000)/10}%"></span></div><b class="risk-v num">\${v.toLocaleString('en-IN')}</b>\`).join('')
  + \`<div></div><div class="risk-ax">\${[0,250,500,750,1000].map(v=>\`<span>\${v}</span>\`).join('')}</div><div></div><div class="tip risk-tip" id="risk-tip" hidden></div>\`;
(() => { const box = $('#risk'), tip = $('#risk-tip');
  const show = (t, x, y) => { tip.innerHTML = \`<b>\${esc(t.dataset.tip)}</b><span class="risk-tn">Count : \${(+t.dataset.n).toLocaleString('en-IN')}</span>\`; tip.hidden = false;
    const r = box.getBoundingClientRect(); tip.style.left = Math.min(Math.max(x - r.left + 12, 0), r.width - tip.offsetWidth) + 'px'; tip.style.top = (y - r.top + 14) + 'px'; };
  box.addEventListener('mousemove', e => { const t = e.target.closest('.risk-t'); if(t) show(t, e.clientX, e.clientY); else tip.hidden = true; });
  box.addEventListener('mouseleave', () => tip.hidden = true);
  box.addEventListener('focusin', e => { const t = e.target.closest('.risk-t'); if(!t) return; const r = t.getBoundingClientRect(); show(t, r.left + r.width / 2, r.top + r.height / 2); });
  box.addEventListener('focusout', () => tip.hidden = true); })();
const tier = t => \`<span class="tier \${t.toLowerCase()}">\${t}</span>\`;
const prow = (i,n,t) => \`<td class="n">\${i+1}</td><td><span class="nm">\${esc(n)}</span> \${tier(t)}</td>\`;
$('#ops-stock').innerHTML = ${JSON.stringify(STOCK)}
  .map(([n,t,v],i) => \`<tr>\${prow(i,n,t)}<td class="r">\${v ? \`<span class="n">₹\${(+v).toLocaleString('en-IN')}</span>\` : '<span class="chip act nodot">No stock logged</span>'}</td></tr>\`).join('');
$('#ops-tix').innerHTML = ${JSON.stringify(TIX)}
  .map(([n,t,v],i) => \`<tr>\${prow(i,n,t)}<td class="r n">\${v}</td></tr>\`).join('');
$('#ops-ren').innerHTML = ${JSON.stringify(REN)}
  .map(([n,t,v],i) => \`<tr>\${prow(i,n,t)}<td class="r n">\${v}</td></tr>\`).join('');
$('#ops-clean').innerHTML`, 'ops data');
between("$('#ops-clean').innerHTML = [['Jaipur Hostel'", ".join('');", `$('#ops-clean').innerHTML = ${JSON.stringify(CLEAN)}
  .map(([n,t,v],i) => \`<tr>\${prow(i,n,t)}<td class="r n">\${v} / \${v}</td><td class="r n zero">0</td></tr>\`).join('');`, 'ops clean');
let k = 0; s = s.replace(/<div class="foot"><span>Showing top 6( of 19)?<\/span><\/div>/g, () => ['<div class="foot"><span>All 20 properties</span></div>', '<div class="foot"><span>All 18 properties with open tickets</span></div>', '<div class="foot"><span>All 19 properties</span></div>'][k++]);
if (k !== 3) throw new Error('ops foots ' + k);
css.push('.risk{grid-template-columns:150px minmax(0,1fr) 56px;position:relative}', '.risk-v{font-size:var(--fs-13);font-weight:var(--fw-bold);color:var(--ink)}',
  '.risk-t{cursor:pointer}', '.risk-t:hover span,.risk-t:focus-visible span{opacity:1}', '.risk-tip{position:absolute;min-width:150px}', '.risk-tip b{font-weight:var(--fw-semibold);color:var(--ink)}', '.risk-tn{color:var(--act-fg);font-weight:var(--fw-semibold)}');

/* 3. Approvals */
rep(`          <a href="#ap-salary" data-fv="ap-salary">Salary approval</a>
          <a href="#ap-incentive" data-fv="ap-incentive">Incentive approval</a>
          <a href="#ap-expense" data-fv="ap-expense">Expense approval</a>
          <a href="#ap-all" data-fv="ap-all">All approvals</a>`, `          <a href="#ap-all" data-fv="ap-all">All approvals</a>
          <a href="#ap-salary" data-fv="ap-salary">Salary approval</a>
          <a href="#ap-incentive" data-fv="ap-incentive">Incentive approval</a>
          <a href="#ap-expense" data-fv="ap-expense">Expense approval</a>`, 'approvals order');
const TY = ['Exit Request', 'Attendance Regularization', 'Leave Request · awaiting manager', 'Attendance Punch', 'Onboarding Request', 'Location Position Request', 'Leave Request · awaiting manager · escalated to you (L2)', 'BD Approval · HR', 'BD Approval · Revenue', 'Optional Holiday · awaiting manager'];
const LO = ['Nainital Select', 'Head Office', 'Kings Abode Ranakpur', 'Udaipur Select Haridasji', 'Mussoorie Select', 'Rishikesh Select', 'Goa Luxuria', 'Moustache Luxuria Jim Corbett', '', 'Udaipur Verandah', 'Sisodia Bagh', 'Rishikesh Riverside', 'Jaipur Hostel', 'Gokarna Luxuria', 'Plaz Inn'];
const CODES = ('00031136a 11031124a 02031021a 02031018a 21031010a 21031008a 13030957a 24030955a 31030935a 11030927a 15030849a 16030848a 17030820a 10030730a 27030721a 36030640a 31031214a 10021113p 15021007p 15020951p 31020933p 31020830p 48020641p 48020639p 29020605p 19020433p 11020326p 16020311p 24020254p 24020249p 19020104p 11021224p 21021130a 11021114a 31021113a 31021044a 2a021013a 2a021013a 11020902a 1b020843a 21020810a 31010656p 11010500p 2b010413p 23010117p 2b011121a 2b011119a 31010942a 2c010724a 11010630a 2c300804p 31300609p 11300958a 31300929a 11290714p 2c290544p 2c290544p 21280249p 21280203p 21280201p '
  + '24280102p 2d260841a 11240641p 07200533p 58201230p 61191158p 31191108a 7e160305p 8e160305p 11090714p 11060139p 61060801a 61050138p 11040930a 31210912a 31150731p 31150903a 31130753p 31130910a 31120622p 31120858a 16110103p 58110101p 31100656p 31100906a 31090757p 31090905a 31080628p 31080900a 31070641p 31070900a 31060917a 31050809p 91050303p 31050856a 31030651p 31030947a 31021040p 31020905a 31010648p 31010908a 31300649p 31300907a 31290627p 31290907a 31280653p 31280859a 31260644p 31260907a 31250606p 31250907a').split(' ');
const MONTHS = '121212121212121212121212121212121212121212121212121212121212121212121212121212121212121212121212121211111111111111111111111111111111111111111111111110101010101010101010101010101010101010101010101010101009090909090909090909'.match(/../g);
if (CODES.length !== 111 || MONTHS.length !== 111) throw new Error('approvals data ' + CODES.length + ' ' + MONTHS.length);
// exact live details for the first 16 items; the rest follow the live examples for their type
const EXACT = [['Last working day · 2026-11-26', 'Absconded'], ['27 Nov · OUT 06:15', 'Forgot to punch out at end of shift.'], ['Last working day · 2026-11-15', 'Performance'], ['Last working day · 2026-11-05', 'Performance'],
  ['Unpaid · 2026-12-07 → 2026-12-09', '-'], ['Unpaid · 2026-12-03', 'I need a half-day leave as I have to attend a wedding'], ['1 Dec · OUT 05:09', 'Forgot'], ['Comp Weekoff · 2026-12-09 → 2026-12-12', 'Brother\'s marriage in my hometown'],
  ['03 Dec 2026, 09:35 am', 'Off-site punch (250m from nearest allowed site Head Office). Off-site permission is set on this employee.'], ['2 Dec · OUT 18:55', 'I have punched out but somehow it\'s not showing'], ['2 Dec · OUT 21:00', 'Missing punch'],
  ['30 Nov - 1 Dec · OUT 08:48', 'Night shift'], ['2 Dec · OUT 18:01', 'Network problem'], ['2 Dec · OUT 20:30', 'Forget to time out'], ['Comp Weekoff · 2026-12-03', 'Leg injury'], ['03 Dec 2026, 06:40 am', 'Location unverified - GPS accuracy was ±215m, too coarse to confirm the site.']];
const FN = ['Aarav', 'Bhavesh', 'Chetna', 'Dev', 'Esha', 'Farhan', 'Gaurav', 'Hema', 'Ishan', 'Jyoti', 'Kunal', 'Lata', 'Mohit', 'Nisha', 'Om', 'Pankaj', 'Rekha', 'Sahil', 'Tara', 'Uday', 'Vimal', 'Yamini'];
const LN = ['Rawat', 'Sharma', 'Negi', 'Bisht', 'Meena', 'Saini', 'Naik', 'Shetty', 'Joshi', 'Thakur', 'Rana', 'Pandey', 'Verma', 'Gupta', 'Kumar', 'Singh'];
const MON = { '12': 'Dec', '11': 'Nov', '10': 'Oct', '09': 'Sep' };
const REG = ['Forgot to punch out', 'Missing punch', 'Network problem', 'Night shift', 'Phone not working at shift end', 'Punch not recorded', 'Forgot'], LV = ['Personal work', 'Family function', 'Medical emergency', 'Going home', 'Fever'], LT = ['Comp Weekoff', 'Paid', 'Unpaid'];
const AP = CODES.map((c, i) => { const t = parseInt(c[0], 36), l = parseInt(c[1], 36), dd = c.slice(2, 4), hh = c.slice(4, 6), mm = c.slice(6, 8), ap = c[8] === 'p' ? 'pm' : 'am', mo = MONTHS[i];
  const type = TY[t]; let loc = LO[l]; if (!loc) loc = 'Head Office';
  const same = type === 'Attendance Punch' && loc === 'Head Office' && i >= 60;
  const h = (i * 7 + t * 3) % 997, name = same ? 'Kunal Verma' : `${FN[h % FN.length]} ${LN[(h * 5 + l) % LN.length]}`, code = same ? 'IHPL9480' : 'IHPL94' + String(i).padStart(2, '0');
  let det, why; if (i < EXACT.length) [det, why] = EXACT[i];
  else if (type === 'Attendance Punch') { det = `${dd} ${MON[mo]} 2026, ${hh}:${mm} ${ap}`; why = h % 3 ? `Off-site punch (${(h * 131) % 9000 + 160}m from nearest allowed site ${loc}). Off-site permission is set on this employee.` : 'Location unverified - GPS accuracy was too coarse to confirm the site.'; }
  else if (type === 'Attendance Regularization') { det = `${Math.max(1, +dd - 1)} ${MON[mo]} · OUT ${String(17 + h % 5).padStart(2, '0')}:${String(h % 60).padStart(2, '0')}`; why = REG[h % REG.length]; }
  else if (type.startsWith('Leave Request')) { det = `${LT[h % 3]} · 2026-${mo}-${String(Math.min(28, +dd + 2)).padStart(2, '0')}`; why = LV[h % LV.length]; }
  else if (type === 'Exit Request') { det = `Last working day · 2026-11-${String(10 + h % 18).padStart(2, '0')}`; why = ['Absconded', 'Performance', 'Better opportunity'][h % 3]; }
  else if (type === 'Onboarding Request') { det = h % 2 ? 'KST · Operations' : 'House Keeping Supervisor · Operations'; why = 'Requested by the property manager'; }
  else if (type === 'Location Position Request') { det = h % 2 ? 'Front Desk Associate · Operations' : 'KST · Corporate F&B'; why = '-'; }
  else if (type.startsWith('BD Approval')) { det = 'LEAD-2610-194 - Plaz Inn'; why = 'Department: ' + type.split(' · ')[1]; }
  else { det = 'Ganesh Chaturthi · 2026-09-14'; why = 'Optional statutory holiday, counts as a paid day once approved'; }
  return { type, date: `${dd}/${mo}/2026, ${hh}:${mm} ${ap}`, emp: name, code, loc, det, why, order: i }; });
// the 4 items with no location on the page are counted under Goa Luxuria, Jaipur Hostel, Nainital Select and Gokarna Luxuria so the counts match the live dropdown
let fixLoc = ['Goa Luxuria', 'Jaipur Hostel', 'Nainital Select', 'Gokarna Luxuria'], fi = 0; CODES.forEach((c, i) => { if (LO[parseInt(c[1], 36)] === '') AP[i].loc = fixLoc[fi++]; });
const cnt = (k) => AP.reduce((m, r) => (m[r[k]] = (m[r[k]] || 0) + 1, m), {});
const tc = cnt('type'), lc = cnt('loc'), WANT_T = { 'Attendance Punch': 46, 'Attendance Regularization': 27, 'Leave Request · awaiting manager': 24, 'Exit Request': 4, 'Leave Request · awaiting manager · escalated to you (L2)': 3, 'Onboarding Request': 2, 'Location Position Request': 2, 'BD Approval · HR': 1, 'BD Approval · Revenue': 1, 'Optional Holiday · awaiting manager': 1 };
const WANT_L = { 'Head Office': 70, 'Goa Luxuria': 5, 'Jaipur Hostel': 5, 'Nainital Select': 4, 'Mussoorie Select': 4, 'Rishikesh Riverside': 4, 'Rishikesh Select': 3, 'Moustache Luxuria Jim Corbett': 3, 'Udaipur Verandah': 3, 'Kings Abode Ranakpur': 2, 'Udaipur Select Haridasji': 2, 'Gokarna Luxuria': 2, 'Sisodia Bagh': 2, 'Plaz Inn': 2 };
const bad = [...Object.keys(WANT_T).filter(t => tc[t] !== WANT_T[t]).map(t => `${t} ${tc[t]}`), ...Object.keys(WANT_L).filter(t => lc[t] !== WANT_L[t]).map(t => `${t} ${lc[t]}`)];
if (bad.length) console.log('count check (types/locations not matching live):', bad.join('; '));
between('  /* Rows as shown in the current page. Reasons cut off in the screenshot end with "…". */', "].map((r,i) => ({...r, id:'ap'+i, order:i}));",
  `  /* fix76: the 111 items live showed on 3 Dec 2026, in live order: type, date, location as on live; names and codes made up;
     details and reasons exact for the first 16, the rest follow the live examples for their type. */
  const AP = ${JSON.stringify(AP)}.map((r,i) => ({...r, id:'ap'+i}));`, 'approvals rows');
rep('  let total = 182, live = [...AP], undo = null;', '  let total = AP.length, live = [...AP], undo = null;', 'total');
rep("  const uniq = k => [...new Set(AP.map(r => r[k]))].sort();\n  $('#ap-type').innerHTML = `<option value=\"\">All types (${total})</option>` + uniq('type').map(t => `<option>${esc(t)}</option>`).join('');\n  $('#ap-loc').innerHTML = `<option value=\"\">All locations (${total})</option>` + uniq('loc').map(t => `<option>${esc(t)}</option>`).join('');",
  `  /* By type / By location list every value with its count, most first (as on live); counts follow approvals and undos */
  const opts = (k, all) => { const c = {}; live.forEach(r => c[r[k]] = (c[r[k]] || 0) + 1); const sel = $(k === 'type' ? '#ap-type' : '#ap-loc'), v = sel.value;
    sel.innerHTML = \`<option value="">\${all} (\${live.length})</option>\` + Object.entries(c).sort((a, b) => b[1] - a[1]).map(([t, n]) => \`<option value="\${esc(t)}">\${esc(t)} (\${n})</option>\`).join('');
    sel.value = v && c[v] ? v : ''; };`, 'dropdown options');
rep("    const ty = $('#ap-type').value, lc = $('#ap-loc').value, old = $('#ap-sort').value === 'old';\n    const rows = live.filter(r => (!ty || r.type===ty) && (!lc || r.loc===lc)).sort((a,b) => old ? b.order - a.order : a.order - b.order);",
  "    opts('type', 'All types'); opts('loc', 'All locations');\n    const ty = $('#ap-type').value, lc = $('#ap-loc').value, so = $('#ap-sort').value;\n    const rows = live.filter(r => (!ty || r.type===ty) && (!lc || r.loc===lc)).sort((a,b) => so === 'type' ? a.type.localeCompare(b.type) || a.order - b.order : so === 'loc' ? a.loc.localeCompare(b.loc) || a.order - b.order : a.order - b.order);", 'filter');
rep("      <td><div class=\"nm\">${esc(r.type)}</div><div class=\"loc\">28/11/2026, ${r.at}</div>${r.wait?'<span class=\"chip watch nodot sm\">Awaiting manager</span>':''}</td>",
  "      <td><div class=\"nm\">${esc(r.type.split(' · ')[0].replace(/^BD Approval$/, r.type))}</div><div class=\"loc\">${esc(r.date)}</div>${/awaiting manager/.test(r.type)?'<span class=\"chip watch nodot sm\">Awaiting manager</span>':''}${/\\(L2\\)/.test(r.type)?' <span class=\"chip act nodot sm\">Escalated to you (L2)</span>':''}</td>", 'type cell');
rep("    $('#ap-count').textContent = `Showing ${rows.length} of ${total} pending · ${old ? 'Oldest first' : 'Most recent first'}`;",
  "    $('#ap-count').textContent = `Showing ${rows.length} of ${total} pending · sorted by ${({new:'most recent', type:'category (type)', loc:'location'})[so]}`;", 'count');
rep('<select id="ap-sort"><option value="new">Most recent</option><option value="old">Oldest first</option></select>', '<select id="ap-sort"><option value="new">Most recent</option><option value="type">Category (type)</option><option value="loc">Location</option></select>', 'sort options');
rep('<span class="chip act nodot big-chip"><b id="ap-total">182</b>&nbsp;pending</span>', '<span class="chip act nodot big-chip"><b id="ap-total">111</b>&nbsp;pending</span>', 'total chip');
rep("      <div><dt>Requested</dt><dd>28/11/2026, ${r.at}</dd></div>\n      <div><dt>Status</dt><dd>${r.wait ? 'Awaiting manager' : 'Pending'}</dd></div>",
  "      <div><dt>Requested</dt><dd>${esc(r.date)}</dd></div>\n      <div><dt>Status</dt><dd>${/awaiting manager/.test(r.type) ? 'Awaiting manager' : 'Pending'}</dd></div>", 'drawer');

/* 4. Goal window */
between('      <div class="f-grid2">\n        <section class="card win-card">', '        </section>\n      </div>\n', '', 'window cards');
const winTh = (key, title, sub) => `<th class="win-th"><div class="win-h"><b>${title}</b><small>${sub}</small><span class="win-btns"><button class="btn-solid xs" type="button" data-all="${key}" data-val="open">Open for all</button><button class="btn-ghost xs" type="button" data-all="${key}" data-val="closed">Close for all</button></span></div></th>`;
rep('<th style="width:250px">Goal-setting · Nov 26</th><th style="width:250px">Scoring · Nov 26</th>',
  winTh('goal', 'Goal-setting · Nov 26', 'Add / edit Objectives, KRs &amp; monthly goals') + winTh('score', 'Scoring · Nov 26', "Rate the month's goals"), 'window header');
const NEW_ORG = `const ORG = {n:'Arvind Kulkarni', e:'user01@example.com', reports:8, kids:[
  {n:'Rohan Bajaj', e:'user02@example.com', reports:3, kids:[
    {n:'Neha Joshi'},
    {n:'Imran Qureshi', e:'user03@example.com', reports:8, kids:[{n:'Pooja Rawat'},{n:'Aman Verma'},{n:'Sneha Kapoor'},{n:'Rahul Nair'},{n:'Deepika Rao'},{n:'Varun Malhotra'},{n:'Kriti Saxena'},{n:'Nikhil Bhatt'}]},
    {n:'Tanya Mehra', e:'user04@example.com', reports:3, kids:[{n:'Ankit Sharma'},{n:'Megha Jain'},{n:'Saurabh Gupta'}]}]},
  {n:'Vikas Yadav', e:'user05@example.com', reports:1, kids:[{n:'Suresh Meena'}]},
  {n:'Karan Shah', e:'user06@example.com'},
  {n:'Ritu Agarwal'},
  {n:'Gurpreet Kaur'},
  {n:'Manish Sethi', e:'user07@example.com', reports:1, kids:[{n:'Divya Chauhan'}]}]};`;
between("const ORG = {n:'Abhishek Khandelwal'", "kids:null}]};", NEW_ORG, 'org');
between('function rows(){\n  const q = $(\'#emp-q\').value.trim().toLowerCase(), out = [];', "  $('#emp-body').innerHTML = out.join('');",
  `function rows(){
  /* fix76: each level indents 28px; a rail cell per level draws the guide line under the parent's toggle, so lines never cross the avatars */
  const q = $('#emp-q').value.trim().toLowerCase(), out = [];
  const match = n => !q || n.n.toLowerCase().includes(q) || (n.e||'').includes(q) || (n.kids||[]).some(match);
  (function walk(n, depth, cont){
    if(!match(n)) return;
    const kids = (n.kids||[]).filter(match), hasKids = !!(n.kids && n.kids.length), open = q ? true : n.open;
    const sibs = n.parent ? n.parent.kids.filter(match) : [], isLast = !n.parent || sibs[sibs.length-1] === n;
    let rail = ''; for(let d = 0; d < depth-1; d++) rail += \`<i class="tr\${cont[d] ? ' pipe' : ''}"></i>\`; if(depth > 0) rail += \`<i class="tr \${isLast ? 'elbow' : 'tee'}"></i>\`;
    out.push(\`<tr class="lvl\${Math.min(depth,2)}" data-id="\${n.id}">
      <td><input type="checkbox" data-sel="\${n.id}" \${selected.has(n.id)?'checked':''} aria-label="Select \${esc(n.n)}"></td>
      <td class="tree-c"><div class="node\${hasKids && open && kids.length ? ' stem' : ''}\${hasKids ? '' : ' leaf'}" style="--d:\${depth}">\${rail}
        \${hasKids ? \`<button class="tg \${open?'open':''}" data-tog="\${n.id}" aria-expanded="\${open}" aria-label="\${open?'Collapse':'Expand'} \${esc(n.n)}'s team"><svg class="i"><use href="#chev"/></svg></button>\` : \`<span class="tg-sp"></span>\`}
        <span class="av-s \${hasKids?'mgr':''}">\${initials(n.n)}</span>
        <div class="nm-w"><div><b>\${esc(n.n)}</b>\${hasKids?\`<span class="rep">\${n.reports} report\${n.reports>1?'s':''}</span>\`:''}</div>\${n.e?\`<small>\${esc(n.e)}</small>\`:''}</div></div></td>
      <td>\${seg(n,'goal')}</td><td>\${seg(n,'score')}</td></tr>\`);
    if(hasKids && open) kids.forEach(k => walk(k, depth+1, depth > 0 ? [...cont, !isLast] : []));
  })(ORG, 0, []);
  $('#emp-body').innerHTML = out.join('');`, 'tree render');
css.push('#view-goals .emp-tbl th.win-th{vertical-align:bottom;text-transform:none;letter-spacing:0;width:270px}', '.win-h{display:flex;flex-direction:column;gap:2px}',
  '.win-h b{font-size:var(--fs-12);font-weight:var(--fw-semibold);color:var(--ink);text-transform:uppercase;letter-spacing:.04em}', '.win-h small{font-size:var(--fs-11);font-weight:var(--fw-medium);color:var(--muted)}',
  '.win-h .win-btns{display:flex;gap:6px;margin-top:6px}', '.btn-solid.xs,.btn-ghost.xs{height:26px;padding:0 10px;font-size:var(--fs-11)}',
  '#emp-body td.tree-c{padding-top:0!important;padding-bottom:0!important;padding-left:12px!important;height:56px}',
  '#emp-body .node{display:flex;align-items:center;gap:0;min-height:56px;position:relative}', '#emp-body .tg,#emp-body .tg-sp{margin-right:10px}', '#emp-body .av-s{margin-right:10px}',
  '.tr{position:relative;flex:none;width:28px;align-self:stretch}', '.tr.pipe::before,.tr.tee::before{content:"";position:absolute;left:11px;top:0;bottom:0;border-left:1.5px solid var(--border-strong)}',
  '.tr.elbow::before{content:"";position:absolute;left:11px;top:0;height:50%;border-left:1.5px solid var(--border-strong);border-bottom-left-radius:6px}',
  '.tr.tee::after,.tr.elbow::after{content:"";position:absolute;left:11px;right:0;top:50%;border-top:1.5px solid var(--border-strong)}',
  '#emp-body .node.leaf .tr + .tg-sp{position:relative}', '#emp-body .node.leaf .tr + .tg-sp::before{content:"";position:absolute;left:0;width:18px;top:50%;border-top:1.5px solid var(--border-strong)}',
  '#emp-body .node.stem::after{content:"";position:absolute;left:calc(var(--d) * 28px + 11px);top:calc(50% + 12px);bottom:0;border-left:1.5px solid var(--border-strong)}',
  '#emp-body .vg,#emp-body .el{display:none}');

/* 5. eZee date fields: shared .dp component */
rep('<label class="fld"><span>From</span><input type="date" id="ez-from" value="2026-10-28"></label>', '<label class="fld"><span>From</span><span class="dp"><input type="date" id="ez-from" value="2026-10-28"><button class="dp-btn" type="button" aria-label="Open calendar for From"><svg class="i"><use href="#cal"/></svg></button></span></label>', 'ez from');
rep('<label class="fld"><span>To</span><input type="date" id="ez-to" value="2026-11-27"></label>', '<label class="fld"><span>To</span><span class="dp"><input type="date" id="ez-to" value="2026-11-27"><button class="dp-btn" type="button" aria-label="Open calendar for To"><svg class="i"><use href="#cal"/></svg></button></span></label>', 'ez to');
css.push('.dp{position:relative;display:flex}', '.dp input{width:100%;padding-right:calc(var(--control-pad-x) + 26px)}', '.dp input::-webkit-calendar-picker-indicator{display:none}',
  '.dp-btn{position:absolute;right:6px;top:50%;transform:translateY(-50%);width:28px;height:28px;display:grid;place-items:center;border-radius:var(--r-8);color:var(--icon-blue);cursor:pointer}',
  '.dp-btn:hover{background:var(--pale)}', '.dp-btn .i{width:16px;height:16px}');
js.push(`document.addEventListener('click', e => { const b = e.target.closest('.dp-btn'); if(!b) return; e.preventDefault(); const i = b.parentElement.querySelector('input');
  try { i.showPicker(); } catch(err) { i.focus(); } });`);

/* write */
const c = s.indexOf('.chip.band-top{'); if (c < 0) throw new Error('css anchor');
s = s.slice(0, c) + '/* fix76 */\n' + css.join('\n') + '\n' + s.slice(c);
const j = s.indexOf('/* ---------- Founder area tabs ---------- */'); if (j < 0) throw new Error('js anchor');
s = s.slice(0, j) + '/* ---------- fix76: FY breakdown toggle, shared date field ---------- */\n' + js.join('\n') + '\n\n' + s.slice(j);
fs.writeFileSync(file, s); console.log('ok');
