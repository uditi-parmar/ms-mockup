// fix127: Audit Overview becomes a guide to the whole Audit section (user request 7 Dec 2026).
// Removed: the Action points / Risk audits shortcut card and the Recent audits table (the list stays on All audits).
// Added: one card per sidebar group (Audits, Action points, Risk audits, Question bank), numbered as on live, each
// listing its pages with the description live gives them on its group page, and a link to every page.
// The now unused shortcut-link rule (.au-lnks) is removed.
const fs = require('fs');
const F = 'mms-home.html';
let h = fs.readFileSync(F, 'utf8');
if (h.includes('class="bc-ov au-ov"')) { console.log('fix127 already applied'); process.exit(1); }
const must = (c, m) => { if (!c) { console.error('fix127: ' + m); process.exit(2); } };

const G = [
  ['2 · Audits', 'Audits', '#au-all', [
    ['All audits', '#au-all', 'Every internal audit by date and property, with a button to start a new one.'],
    ['Start New Audit', '#au-new', 'Pick a property and the departments to check, then begin a fresh audit against the master checklist.']]],
  ['3 · Action points', 'Action points', '#au-ap', [
    ['Action Points', '#au-ap', 'Every follow-up point from audits, by status, with filters for department, assignee and priority, plus overdue days.'],
    ['Dashboard', '#au-apd', 'Charts of audit action points: what is overdue, who holds them, how many close each week, worst critical ones.']]],
  ['4 · Risk audits', 'Risk audits', '#au-ra', [
    ['Assessments', '#au-ra', 'Risk assessment cycles: start a new one and see each property\'s progress, rating spread and department risk.'],
    ['Dashboard', '#au-rad', 'Heat map of the current risk assessment: each property\'s High, Medium or Low risk for every department.'],
    ['Trends', '#au-rat', 'Compare risk assessment cycles over time: overall risk spread, coverage, flags and high-risk departments.'],
    ['Risk Template', '#au-rt', 'The question bank for risk assessments: add, edit and arrange the risk points rated at each property.']]],
  ['5 · Question bank', 'Question bank', '#au-qb', [
    ['Audit Template', '#au-qb', 'The audit checklist questions by department and area: add, edit, reorder or retire questions.'],
    ['History', '#au-qb', 'Log of every change to audit departments, areas and questions: who changed what, and when.'],
    ['Structure', '#au-qb', 'Set up the departments and areas that audit questions are grouped under, and their order.'],
    ['Trash', '#au-qb', 'Audit questions that were deleted, with the date removed, so they can be checked or brought back.']]],
];
const card = ([lbl, t, href, pages]) => `<section class="card panel bc-ovc"><small class="bc-lbl">${lbl}</small><h3>${t}</h3><ul class="au-ovl">${pages.map(([n, l, d]) => `<li><a class="link" href="${l}">${n} &#8594;</a><span class="mt-note">${d}</span></li>`).join('')}</ul><a class="link" href="${href}">Open ${t} &#8594;</a></section>`;
const body = `      <div class="bc-ov au-ov">${G.map(card).join('')}</div>\n`;
must(!/[—–]/.test(body), 'dash in UI text');

const v0 = h.indexOf('id="view-au-ov"');
const s0 = h.indexOf('      <section class="card panel bc-flt">', v0);
const s1 = h.indexOf('    </main>', v0);
must(v0 > 0 && s0 > v0 && s1 > s0 && h.slice(s0, s1).includes('Audit shortcuts') && h.slice(s0, s1).includes('Recent audits'), 'overview body');
h = h.slice(0, s0) + body + h.slice(s1);

const css = `.auv .au-ovl{display:flex;flex-direction:column;gap:10px;margin:4px 0 0;padding:0;list-style:none}
.auv .au-ovl li{display:flex;flex-direction:column;gap:2px;padding-top:10px;border-top:1px solid var(--border)}
.auv .au-ovl .link{align-self:flex-start;margin:0;font-size:var(--fs-13-5);font-weight:var(--fw-semibold)}
.auv .au-ovl .mt-note{margin:0}
`;
const old = '.auv .au-lnks{display:flex;flex-wrap:wrap;gap:8px}\n';
must(h.split(old).length === 2, 'old shortcut css');
h = h.replace(old, css);
fs.writeFileSync(F, h);
console.log('fix127 done');
