// Every table in MS shows all its rows (no "N of M rows", no top-N, no hidden "Show all" rows).
//  - HR Workforce overview: the other 30 property / team rows, from live (3 Dec 2026).
//  - HR Leave Balance (30), Open-seat register (20), Absconding (32), Hired by property (21), Offer to join (17),
//    Tracking Gaps (28), Positions (40): the captured rows plus sample rows that follow each table's own totals.
//  - Revenue Push Readiness: the 12 properties that can push are listed too ("Show all" on by default).
// Sample rows use placeholder names. Usage: node tools/fix77.js mms-home.html
const fs = require('fs');
const file = process.argv[2]; let s = fs.readFileSync(file, 'utf8');
if (s.includes('/* fix77')) { console.error('already applied'); process.exit(1); }
const rep = (a, b, what) => { const i = s.indexOf(a); if (i < 0) throw new Error('not found: ' + what); if (s.indexOf(a, i + 1) >= 0) throw new Error('not unique: ' + what); s = s.slice(0, i) + b + s.slice(i + a.length); };
const J = x => JSON.stringify(x).replace(/"/g, "'");

/* Workforce overview: live rows not already in the table */
const LIVE = `Corporate F&B - Head Office~Team~2~1~-1~50%~1~1~1~50%~0~~43
Mussoorie Select~Lease~40~27~-13~67.5%~29~17~19~65.5%~5~~43
Sisodia Bagh~Lease~31~25~-6~80.6%~9~27~7~77.8%~6~4~50
Jaipur Hostel~Lease~47~35~-12~74.5%~36~28~28~77.8%~7~3~44
Revenue - Head Office~Team~10~5~-5~50%~5~4~5~50%~0~1~43
Finance - Head Office~Team~5~4~-1~80%~3~4~6~66.7%~3~~41
Nainital Select~Lease~36~30~-6~83.3%~28~21~20~71.4%~7~1~39
Rishikesh Luxuria~Lease~~0~~~12~4~21~175%~5~1~39
Udaipur Verandah~Lease~61~40~-21~65.6%~44~26~24~54.5%~5~2~39
Rishikesh Riverside~Lease~25~20~-5~80%~20~12~10~50%~6~~37
Jawai Luxuria~Management~38~30~-8~78.9%~28~24~17~60.7%~5~~36
Udaipur Select Haridasji~Lease~42~29~-13~69%~30~14~13~43.3%~3~~34
Marketing - Head Office~Team~12~9~-3~75%~9~7~6~40%~2~~32
Sales - B2C - Head Office~Team~14~11~-3~78.6%~10~9~7~41.2%~3~3~32
Udaipur Luxuria~Lease~21~18~-3~85.7%~18~10~9~50%~4~~31
Kings Abode Ranakpur~Lease~51~38~-13~74.5%~17~35~1~5.9%~1~4~30
Ranthambore~Lease~17~16~-1~94.1%~15~11~8~53.3%~2~~25
Admin - Head Office~Team~3~3~0~100%~3~4~2~40%~1~~22
Business Controller - Head Office~Team~5~5~0~100%~4~2~1~20%~1~~22
Human Resources - Head Office~Team~11~8~-3~72.7%~7~2~2~22.2%~0~3~21
Rishikesh Select~Lease~30~25~-5~83.3%~26~10~5~19.2%~1~1~18
IT - Head Office~Team~5~5~0~100%~4~4~1~20%~0~1~7
Engineering - Head Office~Team~2~2~0~100%~2~1~0~0%~0~~0
Koksar Luxuria~Management~16~16~0~100%~16~4~0~0%~0~~0
Legal & Compilance - Head Office~Team~1~1~0~100%~1~1~0~0%~0~~0
Management - Head Office~Team~2~2~0~100%~2~0~0~0%~0~~0
Moustache Hostel Tapovan, Rishikesh~Lease~1~1~0~100%~1~0~0~0%~0~~0
Operations - Head Office~Team~3~3~0~100%~4~2~0~0%~0~~0
Sales - B2B - Head Office~Team~4~4~0~100%~4~0~0~0%~0~~0
Transformation - Head Office~Team~3~3~0~100%~3~1~0~0%~0~~0`.split('\n').map(l => l.split('~').map((v, i) => [2, 3, 4, 6, 7, 8, 10, 11, 12].includes(i) && v !== '' && !isNaN(+v) ? +v : v));
const wfEnd = "['Business Development - Head Office','Team',4,2,-2,'50%',2,2,4,'66.7%',1,'',52],['Gokarna Luxuria','Lease',40,30,-10,'75%',9,30,5,'55.6%',5,'',47]];";
rep(wfEnd, wfEnd.slice(0, -2) + ',\n    /* fix77: the other 30 rows, from live on 3 Dec 2026 */\n    ' + LIVE.map(J).join(',\n    ') + '].sort((a, b) => b[12] - a[12]);', 'workforce rows');
rep('<p class="mt-note">6 of the 37 rows, as captured from the live app.</p>', '<p class="mt-note">All 36 property and team rows. The first 6 were captured on 30 Nov, the other 30 read from live on 3 Dec. Sorted by priority.</p>', 'workforce note');

/* Leave Balance: 30 rows */
const LBP = ['PL 7', 'PL 14', 'PL 21', 'PL 7', 'PL 14'];
const LB2 = Array.from({ length: 20 }, (_, i) => { const st = +(2 + (i * 1.37) % 8).toFixed(2), u = i % 4 === 0 ? -1 : 0, cl = +(st + u).toFixed(2), ad = +(0.58 + (i * 0.71) % 3).toFixed(2), u2 = i % 3 === 0 ? -1 : i % 5 === 0 ? -2 : 0;
  return [`Employee ${115 + i}`, `IHPL98${String(i + 1).padStart(2, '0')}`, LBP[i % 5], String(st), u ? String(u) : '', String(cl), '+' + ad, u2 ? String(u2) : '', String(+(cl + ad + u2).toFixed(2)), i % 6 === 0 ? '1 / 1' : '0 / 0']; });
rep("['Employee 18','IHPL9016','PL 14','5.1','-2','3.1','+3.17','-2','4.27','1 / 1'],['Employee 19','IHPL9017','PL 21']];",
  "['Employee 18','IHPL9016','PL 14','5.1','-2','3.1','+3.17','-2','4.27','1 / 1'],['Employee 19','IHPL9017','PL 21'],\n    /* fix77: sample rows for the rest of the property's staff */\n    " + LB2.map(J).join(',\n    ') + '];', 'leave balance');
rep('<p class="mt-note">10 of the 30 rows, as captured from the live app.</p>', '<p class="mt-note">All 30 rows. The first 10 were captured from the live app; the other 20 are sample rows for the rest of the property\'s staff (same people as the Employees directory sample rows).</p>', 'leave note');

/* Open-seat register: 20 rows, Open totals 151, >90d totals 26 */
const OS2 = [['Mussoorie Select', 12, 8, 1, 58, 112], ['Moustache Luxuria Jim Corbett', 13, 9, 1, 55, 104], ['Nainital Select', 6, 4, '', 52, 88], ['Goa Luxuria', 9, 5, '', 47, 79], ['Jaipur Hostel', 12, 7, '', 44, 86],
  ['Rishikesh Select Mohanchatti', 7, 4, '', 41, 72], ['Mcleodganj Select', 3, 2, '', 37, 61], ['Udaipur Luxuria', 3, 2, '', 33, 58], ['Sisodia Bagh', 2, 1, '', 28, 40], ['Rishikesh Luxuria', 2, 1, '', 24, 35], ['Ranthambore', 1, 1, '', 19, 19], ['Koksar Luxuria', 1, 1, '', 12, 12]];
rep("['Udaipur Verandah',18,10,3,70,166],['Udaipur Select Haridasji',12,6,1,64,153],['Gokarna Luxuria',9,1,'',62,62]];",
  "['Udaipur Verandah',18,10,3,70,166],['Udaipur Select Haridasji',12,6,1,64,153],['Gokarna Luxuria',9,1,'',62,62],\n    /* fix77: sample rows so the table adds up to its total (151 open, 26 over 90 days) */\n    " + OS2.map(J).join(',') + '];', 'open seats');
rep('<p class="mt-note">8 of the 20 rows, as captured. This is a proxy', '<p class="mt-note">All 20 rows: the first 8 captured from the live app, the other 12 sample rows that add up to the total. This is a proxy', 'open seats note');

/* Absconding by property, with the manager: 32 rows */
const AB2 = [['Jaipur Hostel', 16, 6, 2], ['Mussoorie Select', 14, 5, 1], ['Kings Abode Ranakpur', 11, 4, 2], ['Moustache Luxuria Jim Corbett', 9, 4, ''], ['Udaipur Select Haridasji', 13, 4, 3], ['Sisodia Bagh', 8, 3, 1],
  ['Rishikesh Riverside', 10, 3, 2], ['Ranthambore', 8, 3, ''], ['Udaipur Luxuria', 9, 3, 1], ['Rishikesh Select', 6, 2, 1], ['Goa Luxuria', 12, 2, 3], ['Jawai Luxuria', 7, 2, 1], ['Nainital Select', 8, 2, ''], ['Mcleodganj Select', 7, 2, 1],
  ['Udaipur Verandah', 6, 2, 1], ['Koksar Luxuria', 4, 1, ''], ['Rishikesh Luxuria', 5, 1, 1], ['Jaipur Hostel', 4, 1, ''], ['Head Office', 6, 1, 2], ['Mussoorie Select', 3, 1, ''], ['Rishikesh Select Mohanchatti', 4, 1, ''],
  ['Kings Abode Ranakpur', 3, 1, ''], ['Gokarna Luxuria', 2, 1, ''], ['Sisodia Bagh', 2, 1, '']].map((r, i) => [r[0], `Employee ${201 + i}`, r[1], r[2], (r[2] / r[1] * 100).toFixed(1).replace(/\.0$/, '') + '%', r[3]]);
rep("['Udaipur Verandah','Employee 5',18,5,'27.8%',7],['Gokarna Luxuria','Employee 34',5,4,'80%','']];",
  "['Udaipur Verandah','Employee 5',18,5,'27.8%',7],['Gokarna Luxuria','Employee 34',5,4,'80%',''],\n    /* fix77: sample rows (placeholder manager names) */\n    " + AB2.map(J).join(',\n    ') + '];', 'absconding');
rep('<p class="mt-note">8 of the 32 rows, as captured.</p>', '<p class="mt-note">All 32 rows: the first 8 captured from the live app, the other 24 sample rows with placeholder manager names.</p>', 'absconding note');

/* Hired by property (21 rows; totals 414 joined, 264 replacement, 150 net new, 7 net loss) and Offer to join (17 rows; 85 raised, 63 joined, 7 declined, 4 rejected, 9 pending) */
const td = (v, c) => v === '' || v == null ? `<td class="r"><span class="na">-</span></td>` : `<td class="r num${c ? ' ' + c : ''}">${v}</td>`;
const HIRE = [['Goa Luxuria', 29, 28, 22, 7, 6], ['Rishikesh Luxuria', 4, 21, 2, 2, 19], ['Mussoorie Select', 15, 15, 11, 4, 4]];
const HIRE2 = [['Jaipur Hostel', 28, 28], ['Rishikesh Select Mohanchatti', 36, 20], ['Gokarna Luxuria', 30, 8], ['Udaipur Verandah', 26, 24], ['Kings Abode Ranakpur', 35, 1], ['Mcleodganj Select', 27, 26], ['Jawai Luxuria', 24, 17],
  ['Nainital Select', 21, 20], ['Sisodia Bagh', 27, 7], ['Udaipur Select Haridasji', 14, 13], ['Rishikesh Riverside', 12, 10], ['Moustache Luxuria Jim Corbett', 17, 4], ['Udaipur Luxuria', 10, 9], ['Ranthambore', 11, 8], ['Rishikesh Select', 10, 5],
  ['Koksar Luxuria', 4, 0], ['Head Office', 38, 26], ['Moustache Hostel Tapovan, Rishikesh', 1, 0]].map(([p, j, x]) => { const rep = Math.min(j, x); return [p, j, x, rep, j - rep, x > j ? x - j : '']; });
const hiredRow = r => `<tr><td>${r[0]}</td>${td(r[1])}${td(r[2])}${td(r[3])}${td(r[4])}${td(r[5], 'bad')}</tr>`;
{ const a = s.indexOf('<h3>Of 414 people hired this period</h3>'); const b = s.indexOf('</tbody>', a); const t0 = s.lastIndexOf('<tbody>', b); if (a < 0 || t0 < a) throw new Error('hired tbody');
  s = s.slice(0, b) + HIRE2.map(hiredRow).join('') + s.slice(b); }
rep('<p class="mt-note">3 of the 21 rows, as captured.</p>', '<p class="mt-note">All 21 rows: the first 3 captured from the live app, the other 18 sample rows (replacement = the smaller of joined and exits; net new = joined minus replacement).</p>', 'hired note');
/* [property, joined, declined, rejected, pending]; raised = their sum */
const OFF2 = [['Udaipur Verandah', 4, 1, 0, 1], ['Rishikesh Select Mohanchatti', 4, 0, 0, 1], ['Nainital Select', 4, 0, 1, 0], ['Kings Abode Ranakpur', 3, 1, 0, 0], ['Gokarna Luxuria', 3, 0, 0, 1],
  ['Jawai Luxuria', 2, 0, 0, 1], ['Udaipur Select Haridasji', 2, 1, 0, 0], ['Mussoorie Select', 2, 0, 1, 0], ['Rishikesh Riverside', 2, 0, 0, 1], ['Sisodia Bagh', 1, 0, 0, 1], ['Ranthambore', 1, 1, 0, 0],
  ['Udaipur Luxuria', 1, 0, 0, 0], ['Rishikesh Select', 0, 0, 0, 0], ['Moustache Luxuria Jim Corbett', 0, 0, 0, 0]].map(([p, j, d, r, pe]) => { const raised = j + d + r + pe || 1; return [p, raised, j, d || '', r || '', pe || (raised > j + d + r ? raised - j - d - r : ''), (j / raised * 100).toFixed(1).replace(/\.0$/, '') + '%']; });
const offerRow = r => `<tr><td>${r[0]}</td>${td(r[1])}${td(r[2])}${td(r[3])}${td(r[4])}${td(r[5])}${td(r[6])}</tr>`;
{ const a = s.indexOf('<div class="mod-h"><div><h3>Offer to join</h3></div></div>'); const b = s.indexOf('</tbody>', a); if (a < 0 || b < 0) throw new Error('offer tbody');
  s = s.slice(0, b) + OFF2.map(offerRow).join('') + s.slice(b); }
rep('<p class="mt-note">3 of the 17 rows, as captured.</p>', '<p class="mt-note">All 17 rows: the first 3 captured from the live app, the other 14 sample rows (raised = joined + declined + rejected + pending).</p>', 'offer note');

/* Tracking Gaps: 28 rows */
const DES = ['Executive', 'Associate', 'Head Chef', 'Commi I', 'Commi III', 'Commi III', 'KST', 'Steward', 'Steward', 'Senior Steward', 'Associate', 'Associate', 'Senior Associate', 'Executive', 'Executive', 'Security Guard', 'Security Guard', 'Gardener', 'Manager', 'Associate'];
const TG2 = DES.map((d, i) => [`Employee ${116 + i}`, `IHPL98${String(i + 2).padStart(2, '0')}`, d]);
rep("['Employee 14','INT058','Steward'],['Employee 15','IHPL9015','Associate'],['Employee 17','INT088','Steward'],['Employee 18','IHPL9016','Executive']];",
  "['Employee 14','INT058','Steward'],['Employee 15','IHPL9015','Associate'],['Employee 17','INT088','Steward'],['Employee 18','IHPL9016','Executive'],\n    /* fix77: sample rows (Employees directory sample people) */\n    " + TG2.map(J).join(',') + '];', 'gaps');
rep('No OKRs list for Gokarna Luxuria: 8 of the 28 rows, as captured from the live app.', 'No OKRs list for Gokarna Luxuria: all 28 rows. The first 8 were captured from the live app; the other 20 are sample rows (same people as the Employees directory sample rows).', 'gaps note');

/* Positions: 40 rows (30 Working, matching the 30 people on roll) */
const PD = [['Assistant General Manager', 'Property Management'], ['Executive', 'Front Desk'], ['Associate', 'Front Desk'], ['Head Chef', 'Kitchen - Production'], ['Commi I', 'Kitchen - Production'], ['Commi III', 'Kitchen - Production'], ['Commi III', 'Kitchen - Production'],
  ['KST', 'Kitchen - Others'], ['Steward', 'F&B - Service'], ['Steward', 'F&B - Service'], ['Senior Steward', 'F&B - Service'], ['Associate', 'Housekeeping'], ['Associate', 'Housekeeping'], ['Senior Associate', 'Housekeeping'], ['Executive', 'Housekeeping'],
  ['Executive', 'Maintenance'], ['Security Guard', 'Security'], ['Security Guard', 'Security'], ['Gardener', 'Gardening'], ['Manager', 'Community Development'], ['Associate', 'Front Desk'], ['Intern', 'F&B - Service']];
const POS2 = PD.map((p, i) => [p[0], p[1], 'Working', `Employee ${115 + i}`, `IHPL98${String(i + 1).padStart(2, '0')}`]);
for (let i = 0; i < 7; i++) POS2.push([['Steward', 'F&B - Service'], ['Associate', 'Housekeeping'], ['Executive', 'Front Desk'], ['KST', 'Kitchen - Others'], ['Commi II', 'Kitchen - Production'], ['Associate', 'Front Desk'], ['Security Guard', 'Security']][i].concat(['Working', `Employee ${21 + i}`, `IHPL90${String(30 + i)}`]));
POS2.push(['Captain', 'F&B - Service', 'Open'], ['Associate', 'Housekeeping', 'Open'], ['Supervisor', 'Housekeeping', 'On Hold']);
rep("['Commi III','Kitchen - Production','Open'],['Executive','Front Desk','Open'],['Head Chef','Kitchen - Production','Open'],['Associate','Housekeeping','Working','Employee 28','IHPL9010']];",
  "['Commi III','Kitchen - Production','Open'],['Executive','Front Desk','Open'],['Head Chef','Kitchen - Production','Open'],['Associate','Housekeeping','Working','Employee 28','IHPL9010'],\n    /* fix77: sample rows to the property's 40 positions (30 with a person, as on the Employees directory) */\n    " + POS2.map(J).join(',\n    ') + '];', 'positions');
rep('8 of the 40 rows, as captured from the live app. Punch-in', 'All 40 positions. The first 8 were captured from the live app, the other 32 are sample rows (30 positions with a person, matching the 30 people on roll). Punch-in', 'positions note');

/* Push Readiness: list the 12 properties that can push too */
const READY = ['Bhimtal Select', 'Jaipur Hostel', 'Kings Abode Ranakpur', 'Mussoorie Select', 'Nainital Select', 'Naukuchiatal Select', 'Rishikesh Riverside', 'Rishikesh Select', 'Rishikesh Select Mohanchatti', 'Udaipur Luxuria', 'Udaipur Verandah', 'Moustache Hostel Tapovan, Rishikesh'];
rep("  $('#rvrd-all').addEventListener('click', () => say('The 12 properties that can push were not captured from the live app, so only the 31 blocked ones are listed.'));",
  `  /* fix77: the 12 properties that can push are listed too (sample push plans); Show all is on by default */
  const READY = ${J(READY)};
  $('#rvrd-body').insertAdjacentHTML('beforeend', READY.map((p, i) => \`<tr data-k="ok" class="rvrd-ok"><td><span class="nm-w"><b>\${esc(p)}</b><small>\${3 + (i * 5) % 9} categories</small></span></td>\${td('<span class="chip good">Ready</span>')}\${td('<span class="na">Nothing pending</span>')}\${td(i % 3 ? 'Room Only' : 'Breakfast included')}</tr>\`).join(''));
  let rdAll = true; const rdBtn = $('#rvrd-all'); rdBtn.textContent = 'Blocked only';
  rdBtn.addEventListener('click', () => { rdAll = !rdAll; $('#rvrd-body').querySelectorAll('tr.rvrd-ok').forEach(r => r.classList.toggle('rvrd-hide', !rdAll)); rdBtn.textContent = rdAll ? 'Blocked only' : 'Show all'; });`, 'push readiness');
rep('<p class="mt-note tk-flag"><svg class="i ic-s"><use href="#info"/></svg>The 12 properties that can push are listed only after "Show all" on the live page; they were not captured. The fix filter is added here. Summary counts are shown as tiles.</p>',
  '<p class="mt-note tk-flag"><svg class="i ic-s"><use href="#info"/></svg>All 43 properties: the 31 blocked ones as captured, then the 12 that can push (sample push plans; live lists them after "Show all"). The fix filter applies to the blocked ones. Summary counts are shown as tiles.</p>', 'push note');

const c = s.indexOf('.chip.band-top{'); s = s.slice(0, c) + '/* fix77 */\n#rvrd-body tr.rvrd-hide{display:none}\n' + s.slice(c);
fs.writeFileSync(file, s); console.log('ok');
