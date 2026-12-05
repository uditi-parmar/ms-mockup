// fix94: Operations Overview redesigned to the user's layout (ops-overview-mockup.html, 5 Dec 2026).
// Replaces the Command Center content of #view-op-overview with: period switch + property, a 6-tile strip,
// and six cards (Checklists, Maintenance, Laundry, Room stock, Deep cleaning, Property handover), each with a total row.
// Numbers are the sample numbers from the user's file.
// Usage: node tools/fix94.js mms-home.html   (refuses to run twice)
const fs = require('fs');
const file = process.argv[2] || 'mms-home.html';
let h = fs.readFileSync(file, 'utf8');
if (h.includes('class="opx-ov"')) { console.error('fix94 already applied'); process.exit(1); }

const once = (from, to, label) => {
  const n = h.split(from).length - 1;
  if (n !== 1) throw new Error(`${label}: expected 1 match, found ${n}`);
  h = h.replace(from, () => to);
};

const open = (href, name) => href
  ? `<a class="btn-ghost sm" href="${href}">Open</a>`
  : `<button class="btn-ghost sm" type="button" data-opx-na="${name}">Open</button>`;
const card = (title, icon, href, na, head, rows, foot) => `        <section class="card panel">
          <div class="mod-h"><h3><svg class="i"><use href="#${icon}"/></svg>${title}</h3>${open(href, na)}</div>
          <div class="tbl-wrap"><table class="compact opx-ovt"><thead><tr>${head.map((x, i) => `<th${i ? ' class="r"' : ''}>${x}</th>`).join('')}</tr></thead>
            <tbody>${rows.map(r => `<tr>${r.map((x, i) => `<td${i ? ' class="r num' + (/^!/.test(x) ? ' bad' : /^\?/.test(x) ? ' miss' : '') + '"' : ''}>${x.replace(/^[!?]/, '')}</td>`).join('')}</tr>`).join('')}</tbody>
            <tfoot><tr>${foot.map((x, i) => `<td${i ? ' class="r num"' : ''}>${x}</td>`).join('')}</tr></tfoot></table></div>
        </section>`;

const view = `<main class="content view mtv opv" id="view-op-overview" hidden>
      <section class="f-head">
        <div><div class="crumb">Operations <span>/</span> Overview</div><h1>Operations · Overview</h1></div>
        <div class="hlp-ctl"><div class="pp-seg opx-seg" role="group" aria-label="Period" data-opx-seg><button type="button" aria-pressed="false">Today</button><button type="button" class="on" aria-pressed="true">This week</button><button type="button" aria-pressed="false">This month</button></div><label class="fld"><span>Property</span><select><option>Goa Luxuria</option></select></label></div>
      </section>
      <div class="opx-ov">
        <div class="hlp-kpis card hr-k6">
          <div><small>Checklists done</small><b class="num">86%</b><em>112 of 130 tasks</em></div>
          <div><small>Open repairs</small><b class="num">9</b><em class="bad">3 urgent</em></div>
          <div><small>Laundry sent vs back</small><b class="num">412 / 396</b><em class="bad">16 not back</em></div>
          <div><small>Room stock counted</small><b class="miss">Missing</b><em class="miss">No count this month</em></div>
          <div><small>Deep-clean rooms due</small><b class="num">7</b><em>2 overdue</em></div>
          <div><small>Handovers in progress</small><b class="num">2</b><em>1 past target date</em></div>
        </div>
        <div class="opx-2">
${card('Checklists (SOP) by team', 'tasklist', '#op-sop', '', ['Team', 'Tasks', 'Done', 'Missed', 'Done %'],
  [['Housekeeping', '58', '52', '6', '90%'], ['Front desk', '30', '27', '3', '90%'], ['Kitchen', '42', '33', '!9', '!79%']],
  ['Total', '130', '112', '18', '86%'])}
${card('Maintenance: open repairs', 'wrench', '#mt-requests', '', ['Status', 'Count', 'Oldest', 'Est. cost'],
  [['Waiting for engineer', '3', '05-Dec-2026', '₹18,000'], ['Waiting for approval', '2', '01-Dec-2026', '₹42,500'], ['In progress', '4', '!22-Nov-2026', '₹9,200']],
  ['Total', '9', '-', '₹69,700'])}
${card('Laundry: last 7 days', 'drop', '', 'Laundry', ['Day', 'Sent', 'Received', 'Gap'],
  [['04-Dec-2026', '64', '60', '!4'], ['03-Dec-2026', '58', '58', '0'], ['02-Dec-2026', '61', '57', '!4']],
  ['Total', '183', '175', '8'])}
${card('Room stock &amp; breakages', 'cart', '#op-inv', '', ['Item', 'Book', 'Counted', 'Gap'],
  [['Bath towel', '240', '228', '!-12'], ['Bed sheet (king)', '180', '180', '0'], ['Kettle', '30', '?Missing', '?Missing']],
  ['Total', '450*', '408*', '-12*'])}
${card('Deep cleaning: due list', 'broom', '#op-dcpend', '', ['Room', 'Last done', 'Due on', 'Days late'],
  [['Room 104', '02-Sep-2026', '02-Dec-2026', '!3'], ['Room 201', '10-Sep-2026', '10-Dec-2026', '0']],
  ['Total', '-', '-', '3'])}
${card('Property handover', 'handover', '', 'Property handover', ['Property', 'Target date', 'Gates passed', 'Status'],
  [['Property A', '10-Dec-2026', '5 of 8', 'In handover'], ['Property B', '!28-Nov-2026', '3 of 8', '!Late']],
  ['Total', '-', '8 of 16', '2'])}
        </div>
        <p class="mt-note">* Incomplete: an item is Missing.</p>
      </div>
    </main>`;

const a = h.indexOf('<main class="content view mtv opv" id="view-op-overview" hidden>');
if (a < 0) throw new Error('view not found');
const b = h.indexOf('</main>', a) + '</main>'.length;
h = h.slice(0, a) + view + h.slice(b);

once('</style>', `/* fix94: Operations Overview (strip + six summary cards) */
.opx-ov{display:flex;flex-direction:column;gap:16px}
.opx-ov .opx-2 .card.panel{margin:0}
.opx-ov .hlp-kpis em.bad,.opx-ovt td.bad{color:var(--act-fg)}
.opx-ov .hlp-kpis .miss,.opx-ovt td.miss{color:var(--faint)}
.opx-ovt tfoot td{font-weight:var(--fw-semibold);color:var(--ink);border-top:1px solid var(--border)}
.opx-ovt td{white-space:nowrap}
</style>`, 'style end');

once('/* ---------- Founder area tabs ---------- */', `/* ---------- Operations overview (fix94) ---------- */
document.querySelectorAll('[data-opx-na]').forEach(b => b.addEventListener('click', () => MS.toast('The ' + b.dataset.opxNa + ' pages have not been designed yet.')));
/* ---------- Founder area tabs ---------- */`, 'js anchor');

fs.writeFileSync(file, h);
console.log('fix94 ok');
