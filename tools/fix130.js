// fix130: tables on Risk audits > Assessments and Dashboard (user request 7 Dec 2026), built as live's page code
// builds them. Live shows no properties for Head Office, so every table has its headings and a zero or empty body.
// Assessments: "Risk by department (rated cells)" table (Department, High, Medium, Low) for the 12 Risk Template
// departments, all 0; the property list under the cycle becomes a table (Property, Tier, Status, Overall rating).
// Dashboard (Risk Heat-map): live's heat-map table (Property, one column per department, Overall, H, evidence) with
// its "High-risk count" footer row, in place of the plain empty note.
const fs = require('fs');
const F = 'mms-home.html';
let h = fs.readFileSync(F, 'utf8');
if (h.includes('class="compact fn-t au-hm"')) { console.log('fix130 already applied'); process.exit(1); }
const must = (c, m) => { if (!c) { console.error('fix130: ' + m); process.exit(2); } };
const view = id => { const a = h.indexOf(`id="view-${id}"`); return [a, h.indexOf('</main>', a)]; };
const repIn = (id, a, b, l) => { const [s, e] = view(id); const seg = h.slice(s, e); must(seg.split(a).length === 2, 'expected once: ' + l); h = h.slice(0, s) + seg.replace(a, b) + h.slice(e); };

// departments, in Risk Template order
const [rs, re] = view('au-rt');
const depts = [...h.slice(rs, re).matchAll(/data-fn-k="rb\d+"[^>]*>(.*?) <span class="au-n">\d+<\/span>/g)].map(m => m[1]);
must(depts.length === 12, 'departments');

// ---------- Assessments ----------
const ratingCard = `<span class="chip na nodot">Pending: 0</span></div>\n      </section>\n`;
repIn('au-ra', ratingCard, ratingCard + `      <section class="card panel">
        <div class="mod-h"><div><h3>Risk by department</h3><p class="mt-note">Rated cells</p></div></div>
        <div class="tbl-wrap"><table class="compact fn-t au-rbd"><thead><tr><th>Department</th><th class="r">High</th><th class="r">Medium</th><th class="r">Low</th></tr></thead>
          <tbody>${depts.map(d => `<tr><td>${d}</td><td class="r num">0</td><td class="r num">0</td><td class="r num">0</td></tr>`).join('')}</tbody></table></div>
      </section>\n`, 'rating card');
repIn('au-ra', `        <p class="empty-s">The chosen property is not part of the risk assessment.</p>\n`,
  `        <div class="tbl-wrap"><table class="compact fn-t"><thead><tr><th>Property</th><th>Tier</th><th>Status</th><th>Overall rating</th></tr></thead>
          <tbody><tr><td colspan="4" class="empty-s">The chosen property is not part of the risk assessment.</td></tr></tbody></table></div>\n`, 'property list');

// ---------- Dashboard ----------
const ev = '<span title="Evidence attached" aria-label="Evidence attached">&#128206;</span>';
repIn('au-rad', `      <section class="card panel"><p class="empty-s">No properties to show for this assessment.</p></section>\n`,
  `      <section class="card panel">
        <div class="tbl-wrap"><table class="compact fn-t au-hm"><thead><tr><th>Property</th>${depts.map(d => `<th class="fn-c au-hd"><span>${d}</span></th>`).join('')}<th class="fn-c">Overall</th><th class="fn-c" title="High-risk departments">H</th><th class="fn-c">${ev}</th></tr></thead>
          <tbody><tr><td colspan="${depts.length + 4}" class="empty-s">No properties to show for this assessment.</td></tr></tbody>
          <tfoot><tr><td>High-risk count</td>${depts.map(() => '<td class="fn-c num">0</td>').join('')}<td></td><td></td><td></td></tr></tfoot></table></div>
      </section>\n`, 'heat-map note');

// ---------- CSS ----------
const anchor = '.auv .au-col{display:flex;flex-direction:column;gap:16px;min-width:0}\n';
must(h.split(anchor).length === 2, 'css anchor');
h = h.replace(anchor, anchor + `.auv .au-hm{table-layout:fixed;width:100%}
.auv .au-hm th{white-space:normal;vertical-align:bottom;line-height:1.25}
.auv .au-hm thead th.au-hd{height:132px;padding:8px 0}
.auv .au-hm thead th.au-hd span{display:inline-block;writing-mode:vertical-rl;transform:rotate(180deg);white-space:nowrap;text-align:left}
.auv .au-hm th:first-child{width:14%}
.auv .au-hm td.fn-c{text-align:center}
.auv .au-hm tfoot td{background:var(--surface-2);font-weight:var(--fw-semibold);border-top:1px solid var(--border);position:static}
`);
fs.writeFileSync(F, h);
console.log('fix130 done: ' + depts.join(', '));
