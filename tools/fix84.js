// Workforce & Attrition pages as live shows them (read 3 Dec 2026, Location = All properties):
//  - Property detail: live has no data until one property is picked in Location, so the page shows that state.
//  - Hiring & retention: the one live table, Open seats by property (19 rows + total).
//  - Insights: the 9 live tables (Where | Figure) instead of written paragraphs. Manager names are made up.
// Exits & F&F: the "Exits & Resignations" tab is not on live, so it is removed; the group opens on Exit Employee Data.
// Usage: node tools/fix84.js mms-home.html
const fs = require('fs');
const file = process.argv[2]; let s = fs.readFileSync(file, 'utf8');
if (s.includes('/* fix84')) { console.error('already applied'); process.exit(1); }
const rep = (a, b, n = 1) => { const c = s.split(a).length - 1; if (c !== n) throw new Error(`expected ${n}x, got ${c}: ${a.slice(0, 90)}`); s = s.split(a).join(b); };
const I = (id, c = 'ic-s') => `<svg class="i${c ? ' ' + c : ''}"><use href="#${id}"/></svg>`;
const dash = '<span class="na">-</span>';
// replace everything between the page strip and the end of a view
const body = (id, html) => { const v = s.indexOf(`id="view-${id}"`); if (v < 0) throw new Error(id); const a = s.indexOf('</nav>\n', v) + 7; const b = s.indexOf('    </main>', v); if (a < 7 || a > b) throw new Error('strip ' + id); s = s.slice(0, a) + html + s.slice(b); };

/* ---------- Property detail ---------- */
body('hr-wfprop', `      <section class="card panel" aria-labelledby="wfp-h">
        <div class="mod-h"><h3 id="wfp-h">${I('building', '')}Property detail</h3><span class="chip na nodot">Location · All properties</span></div>
        <div class="mt-empty wf-pick"><b>Pick a property in Location</b><span>This view follows the Location in the top bar. It is on All properties now, so there is no single property to detail.</span></div>
      </section>
`);

/* ---------- Hiring & retention ---------- */
const OS = `Rishikesh Select|5|2|0|0|2|78|156
Head Office|18|5|5|2|6|70|148
Kings Abode Ranakpur|11|2|3|0|6|69|107
Jawai Luxuria|11|5|3|0|3|55|184
Udaipur Select Haridasji|8|2|3|0|1|55|156
Rishikesh Select Mohanchatti|4|0|1|0|0|52|52
Ranthambore|1|0|1|0|0|50|50
Moustache Luxuria Jim Corbett|12|4|2|6|0|46|74
Mussoorie Select|4|2|1|0|1|46|118
Udaipur Luxuria|2|0|1|0|0|41|41
Udaipur Verandah|7|2|1|0|0|20|33
Goa Luxuria|11|6|1|0|0|8|36
Jaipur Hostel|7|6|1|0|0|8|51
Mcleodganj Select|4|4|0|0|0|4|14
Rishikesh Riverside|2|1|0|0|0|3|3
Gokarna Luxuria|7|2|0|0|0|1|1
Sisodia Bagh|5|5|0|0|0|1|3
Nainital Select|2|1|0|0|0|1|1
Koksar Luxuria|2|2|0|0|0|0|0`.split('\n').map(l => l.split('|'));
const nc = (v, c = '') => `<td class="r num${v === '0' ? ' muted' : ''}${c ? ' ' + c : ''}">${v}</td>`;
body('hr-wfhire', `      <section class="card panel" aria-labelledby="wfh-h">
        <div class="mod-h"><h3 id="wfh-h">${I('clock', '')}Open seats by property<span class="tip-i" title="Days since each seat was opened (the date it was entered or last went back to Open). Avg days and Oldest are days; the other counts are seats.">${I('info')}</span></h3><span class="chip na nodot">Location · All properties</span></div>
        <div class="tbl-wrap"><table class="compact"><thead><tr><th>Property</th><th class="r">Open</th><th class="r">0–30 d</th><th class="r">31–60 d</th><th class="r">61–90 d</th><th class="r">&gt;90 d</th><th class="r">Avg days</th><th class="r">Oldest</th></tr></thead><tbody>${OS.map(r => `<tr><td>${r[0]}</td>${nc(r[1])}${nc(r[2])}${nc(r[3])}${nc(r[4])}${nc(r[5], r[5] !== '0' ? 'bad' : '')}${nc(r[6])}${nc(r[7])}</tr>`).join('')}</tbody>
          <tfoot><tr><td>All properties</td><td class="r num">123</td><td class="r num">51</td><td class="r num">23</td><td class="r num">8</td><td class="r num bad">19</td><td></td><td></td></tr></tfoot></table></div>
        <p class="mt-note">Days since each seat was opened (the date it was entered or last went back to Open). 22 seats from the older bulk import have no opened date, so they are counted in Open but not aged. Open counts seats whose status is literally Open; it is not the Gap on the Overview, which also counts On Hold, vacant On Notice and unfilled Outsourced seats. All 19 rows as on live.</p>
      </section>
`);

/* ---------- Insights ---------- */
const INS = [
  ['Hire here first', 'Bad', [['Moustache Luxuria Jim Corbett', '55.6% of 27 seats filled', '12 empty'], ['Goa Luxuria', '71.4% of 42 seats filled', '12 empty'], ['Jaipur Hostel', '74.5% of 47 seats filled', '12 empty']]],
  ['These teams are shrinking', 'Bad', [['Business Development - Head Office', '2 joined · 5 left', '−3'], ['Mussoorie Select', '16 joined · 19 left', '−3'], ['Goa Luxuria', '29 joined · 31 left', '−2'], ['Finance - Head Office', '4 joined · 6 left', '−2']]],
  ['New people are leaving too fast', 'Watch', [['Moustache Luxuria Jim Corbett', 'left within 3 months', '5 of 5'], ['Gokarna Luxuria', 'left within 3 months', '8 of 8'], ['Sisodia Bagh', 'left within 3 months', '6 of 7'], ['Rishikesh Riverside', 'left within 3 months', '6 of 10'], ['Rishikesh Select Mohanchatti', 'left within 3 months', '11 of 20'], ['Finance - Head Office', 'left within 3 months', '3 of 6']]],
  ['We cannot measure these places', 'Note', [['Rishikesh Luxuria', '12 working · no approved seats', '21 left']]],
  ['These places are doing well', 'Good', [['Business Controller - Head Office', '1 left in the range', '100%'], ['IT - Head Office', '1 left in the range', '100%'], ['Engineering - Head Office', '0 left in the range', '100%'], ['Legal &amp; Compilance - Head Office', '0 left in the range', '100%'], ['Management - Head Office', '0 left in the range', '100%']]],
  ['Hiring needed just to stand still', 'Note', [['Hires a year to stay the same size', '90 in every 100 on roll', '426'], ['Empty seats right now', 'budget − on board', '134']]],
  ['Managers losing the most people', 'Bad', [['Manager 1', 'Nainital Select · 12 of 12 left', '100%'], ['Manager 2', 'No property · 6 of 6 left', '100%'], ['Manager 3', 'Jaipur Hostel · 5 of 5 left', '100%'], ['Manager 4', 'Mussoorie Select · 4 of 4 left', '100%'], ['Manager 5', 'Head Office · 4 of 4 left', '100%'], ['Manager 6', 'Udaipur Select Haridasji · 4 of 4 left', '100%']]],
  ['People walking out, not resigning', 'Bad', [['Jawai Luxuria', '14 of 20'], ['Goa Luxuria', '13 of 33'], ['Mcleodganj Select', '11 of 24'], ['Jaipur Hostel', '10 of 26'], ['Rishikesh Select Mohanchatti', '10 of 25'], ['Head Office', '7 of 17'], ['Udaipur Verandah', '6 of 20'], ['Udaipur Verandah', '6 of 15'], ['Sisodia Bagh', '6 of 11'], ['Goa Luxuria', '6 of 8'], ['Nainital Select', '5 of 12'], ['Head Office', '4 of 18'], ['Head Office', '4 of 5'], ['Rishikesh Riverside', '3 of 10'], ['Udaipur Luxuria', '3 of 7'], ['Kings Abode Ranakpur', '3 of 7'], ['Nainital Select', '3 of 6'], ['Mussoorie Select', '3 of 4']].map((r, i) => [`Manager ${7 + i}`, r[0], r[1]])],
  ['Managers holding their team together', 'Good', [['Manager 25', 'Head Office · 8 in team', '1 left'], ['Manager 26', 'Head Office · 14 in team', '1 left']]]];
const badge = { Bad: 'act', Watch: 'watch', Note: 'na', Good: 'good' };
body('hr-wfins', `      <div class="wfi-g">
${INS.map((c, i) => `        <section class="card panel" aria-labelledby="wfi-${i}">
          <div class="mod-h"><h3 id="wfi-${i}">${c[0]}</h3><span class="chip ${badge[c[1]]} nodot">${c[1]}</span></div>
          <div class="tbl-wrap"><table class="compact"><thead><tr><th>Where</th><th class="r">Figure</th></tr></thead><tbody>${c[2].map(r => `<tr><td><span class="nm">${r[0]}</span><small class="hr-s">${r[1]}</small></td><td class="r num${c[1] === 'Bad' ? ' bad' : c[1] === 'Good' ? ' ok' : ''}">${r[2]}</td></tr>`).join('')}</tbody></table></div>
        </section>`).join('\n')}
      </div>
      <p class="mt-note">The 9 Insights tables as on live for Apr '26 to Nov '26, All properties. Manager names are made up.</p>
`);

/* ---------- Exits & Resignations tab removed ---------- */
rep('        <a href="#hr-exits" data-hrexi="1" class="has-dd">', '        <a href="#hr-exitemp" data-hrexi="1" class="has-dd">');
rep('          <a href="#hr-exits" data-fv="hr-exits">Exits &amp; Resignations</a>\n', '');
const v0 = s.indexOf('    <main class="content view mtv hr2v" id="view-hr-exits" hidden>'), v1 = s.indexOf('</main>', v0) + 7;
if (v0 < 0) throw new Error('exits view'); s = s.slice(0, v0) + s.slice(v1).replace(/^\n+/, '\n');
rep("'hr-exits':'view-hr-exits', ", '');
rep("'hr-exits':'MMS HR Exits & Resignations', ", '');
rep("['hr-exits','hr-exitemp',", "['hr-exitemp',");
rep('<a href="#hr-exits"><span>Exit Requests</span>', '<a href="#hr-exitemp"><span>Exit Requests</span>');
if (/hr-exits['"]/.test(s)) throw new Error('hr-exits leftovers');

/* ---------- CSS ---------- */
rep('.chip.band-top{', `/* fix84: Workforce Insights as a grid of small tables; Property detail waiting for a property */
.wfi-g{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;align-items:start}
.wf-pick{display:flex;flex-direction:column;gap:4px;align-items:center}
.wf-pick b{color:var(--ink)}
@media (max-width:1400px){.wfi-g{grid-template-columns:repeat(2,minmax(0,1fr))}}
.chip.band-top{`);
fs.writeFileSync(file, s); console.log('ok');
