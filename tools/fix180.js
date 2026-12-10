// fix180 (user request 10 Dec 2026): every form and detail page that opens from a list has a back button above its title.
// One shared style (.pg-back); the three pages that already had one in the header use the same style and place.
const fs = require('fs');
const F = process.argv[2] || 'mms-home.html';
let h = fs.readFileSync(F, 'utf8');
if (h.includes('class="pg-back"')) { console.log('fix180 already applied'); process.exit(1); }
const must = (c, m) => { if (!c) { console.error('fix180: ' + m); process.exit(2); } };
const P = { 'mt-new': ['mt-requests', 'Requests'], 'hr-cnew': ['hr-cand', 'Candidate Pipeline'], 'hr-onew': ['hr-offers', 'Offers Register'], 'hr-uissue': ['hr-umeas', 'Measure &amp; order'],
  'tm-addemp': ['tm-hire', 'Hiring'], 'tv-new': ['tv-my', 'My requests'], 'tk-new': ['tk-my', 'My tickets'], 'tk-its': ['tk-my', 'My tickets'],
  'fn-ponew': ['fn-po', 'Purchase Orders'], 'fn-billnew': ['fn-bills', 'Bills'], 'fn-expnew': ['fn-exp', 'Expenses'],
  'fn-rmmtn': ['fn-rmmt', 'MakeMyTrip'], 'fn-ragdn': ['fn-ragd', 'Agoda'], 'fn-rexpn': ['fn-rexp', 'Expedia'], 'fn-rapset': ['fn-rap', 'Airpay'], 'fn-rptset': ['fn-rpt', 'Paytm'], 'fn-rptapi': ['fn-rpt', 'Paytm'],
  'au-new': ['au-all', 'All audits'], 'bk-new': ['bk-leads', 'My leads'], 'bd-newlead': ['bd-pipeline', 'Pipeline Kanban'], 'bd-travelnew': ['bd-travel', 'Travel &amp; Visits'],
  'rv-compset': ['rv-comp', 'Complimentary'], 'db-feedbuilder': ['db-feeds', 'Feeds'], 'ph-ka': ['ph-list', 'Handovers'], 'ph-in': ['ph-list', 'Handovers'], 'tv-req': ['tv-admin', 'Booking queue'] };
// the old header buttons go first
for (const re of [/ *<div class="hlp-ctl"><a class="btn-ghost sm" href="#ph-list">&#8592; All handovers<\/a><\/div>\n/g, / *<div class="hlp-ctl"><a class="btn-ghost" id="tvr-back" href="#tv-admin">Back to Booking queue<\/a><\/div>\n/g]) { must(re.test(h), re); h = h.replace(re, ''); }
for (const [id, [to, name]] of Object.entries(P)) {
  must(h.includes('id="view-' + to + '"'), 'target ' + to);
  const at = h.indexOf('id="view-' + id + '"'); must(at > 0, 'page ' + id);
  const s = h.indexOf('<h1', at); must(s > 0 && s - at < 600 && !h.slice(at, s).includes('<main'), 'title ' + id);
  h = h.slice(0, s) + `<a class="pg-back"${id === 'tv-req' ? ' id="tvr-back"' : ''} href="#${to}">Back to ${name}</a>` + h.slice(s);
}
const at = h.indexOf('</style>');
h = h.slice(0, at) + `/* ---------- fix180: back button above the title of a form or detail page ---------- */
.pg-back{display:flex;align-items:center;gap:6px;width:max-content;height:28px;margin-bottom:8px;padding:0 12px 0 10px;border:1px solid var(--border);border-radius:var(--r-pill);background:var(--surface);color:var(--accent-ink);font-size:var(--fs-12);font-weight:var(--fw-semibold);text-decoration:none}
.pg-back::before{content:"";width:6px;height:6px;margin-left:3px;border:solid currentColor;border-width:0 0 1.8px 1.8px;transform:rotate(45deg)}
.pg-back:hover{background:var(--pale);border-color:var(--icon-blue)}
` + h.slice(at);
fs.writeFileSync(F, h); console.log('fix180 ok', F, Object.keys(P).length);
