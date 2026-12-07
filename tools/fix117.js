// fix117: NC & Discount filter section.
// The loose filter row and the eZee line become one filter card in the style of Cashbook Summary (fix116):
// Period switch (Monthly / Quarterly / Multiple months), Financial year, then the field for the chosen period
// (Month, Quarter, or a From / To range for Multiple months), and Quick range as a segmented control.
// "Showing December 2026" leads the eZee line. The eZee status and its buttons sit below a divider in the same card.
// Live has no Period switch on this page; the user asked for it. Figures stay on December 2026.
const fs = require('fs');
const F = 'mms-home.html';
let h = fs.readFileSync(F, 'utf8');
if (h.includes('data-bc-per')) { console.log('fix117 already applied'); process.exit(1); }
const must = (c, m) => { if (!c) { console.error('fix117: ' + m); process.exit(2); } };
const rep1 = (a, b, l) => { must(h.split(a).length === 2, 'expected once: ' + l); h = h.replace(a, b); };

const CAP = 'Only December 2026 was captured from live.';
const MONTHS = ['Dec 2026', 'Nov 2026', 'Oct 2026', 'Sept 2026', 'Aug 2026', 'Jul 2026', 'Jun 2026', 'May 2026', 'Apr 2026'];
const oldRow = '      <div class="bc-row bc-left"><label class="fld bc-nolbl"><span>Financial year</span><select aria-label="Financial year"><option>FY 2026-27</option></select></label><label class="fld bc-nolbl"><span>Month</span><select aria-label="Month">' + MONTHS.map(m => `<option>${m}</option>`).join('') + '</select></label><label class="fld bc-nolbl"><span>From</span><input type="date" aria-label="From"></label><span class="mt-note">to</span><label class="fld bc-nolbl"><span>To</span><input type="date" aria-label="To"></label><button class="btn-ghost sm" type="button" data-say="Already showing this month.">This month</button><button class="btn-ghost sm" type="button" data-say="' + CAP + '">Last month</button><button class="btn-ghost sm" type="button" data-say="' + CAP + '">This FY</button></div>\n';
const ezee = '      <div class="bc-row"><span class="mt-note">eZee updated 03 Dec 2026, 04:41 pm · 1 month(s) not fetched</span><div class="hlp-ctl"><button class="btn-solid" type="button" data-rvm-x="Refresh all properties from eZee">&#8635; Refresh all properties from eZee</button><button class="btn-ghost sm" type="button" data-rvm-x="Download Excel">&#8595; Download Excel</button><button class="btn-ghost sm" type="button" data-rvm-x="Print / PDF">Print / PDF</button></div></div>\n';

const grp = (label, inner, key, hide) => `<div class="bc-pg"${key ? ` data-bc-pf="${key}"` : ''}${hide ? ' hidden' : ''}><span class="bc-pl">${label}</span>${inner}</div>`;
const selF = (label, opts) => `<label class="fld bc-nolbl"><span>${label}</span><select aria-label="${label}">${opts.map(o => `<option>${o}</option>`).join('')}</select></label>`;
const per = (t, k, on) => `<button type="button"${on ? ' class="on"' : ''} aria-pressed="${on ? 'true' : 'false'}" data-k="${k}">${t}</button>`;
const quick = (t, on) => on ? `<button type="button" class="on" aria-pressed="true" data-say="Already showing this month.">${t}</button>` : `<button type="button" aria-pressed="false" data-say="${CAP}">${t}</button>`;
const newCard = '      <section class="card panel bc-flt bc-per bc-ncf">'
  + '<div class="bc-row"><div class="bc-row bc-left">'
  + grp('Period', '<div class="pp-seg opx-seg fn-seg bc-seg" role="group" aria-label="Period" data-bc-per>' + per('Monthly', 'm', 1) + per('Quarterly', 'q') + per('Multiple months', 'r') + '</div>')
  + grp('Financial year', selF('Financial year', ['FY 2026-27']))
  + grp('Month', selF('Month', MONTHS), 'm')
  + grp('Quarter', selF('Quarter', ['Q3 · Oct-Dec', 'Q2 · Jul-Sep', 'Q1 · Apr-Jun', 'Q4 · Jan-Mar']), 'q', 1)
  + grp('Date range', '<div class="bc-rng"><label class="fld bc-nolbl"><span>From</span><input type="date" aria-label="From"></label><span class="mt-note">to</span><label class="fld bc-nolbl"><span>To</span><input type="date" aria-label="To"></label></div>', 'r', 1)
  + grp('Quick range', '<div class="pp-seg opx-seg fn-seg bc-seg" role="group" aria-label="Quick range">' + quick('This month', 1) + quick('Last month') + quick('This FY') + '</div>')
  + '</div></div>'
  + '<div class="bc-row bc-ncez">' + ezee.trim().replace(/^<div class="bc-row">/, '').replace(/<\/div>$/, '').replace('<span class="mt-note">eZee', '<span class="mt-note">Showing <b>December 2026</b> · eZee') + '</div>'
  + '</section>\n';
rep1(oldRow + ezee, newCard, 'NC filter row and eZee line');

// Period switch: show the matching field. Figures stay on December 2026.
const js = "  document.addEventListener('click', e => { const b = e.target.closest('[data-bc-per] > button'); if(!b) return; const seg = b.parentElement, card = seg.closest('.bc-per'); seg.querySelectorAll('button').forEach(x => { const on = x === b; x.classList.toggle('on', on); x.setAttribute('aria-pressed', on); }); card.querySelectorAll('[data-bc-pf]').forEach(g => g.hidden = g.dataset.bcPf !== b.dataset.k); if(b.dataset.k !== 'm') say('Figures stay on December 2026: only that month was captured from live.'); });\n";
const hook = "  document.addEventListener('click', e => { const b = e.target.closest('[data-say]'); if(b){ e.preventDefault(); say(b.dataset.say); } });\n";
rep1(hook, hook + js, 'data-say hook');

const css = `.bcv .bc-pg[hidden]{display:none}
.bcv .bc-ncf{gap:12px}
.bcv .bc-ncf .bc-pg select{height:var(--seg-h);min-width:130px}
.bcv .bc-ncf .bc-pg input[type=date]{height:var(--seg-h);min-width:0;width:140px}\n.bcv .bc-rng{display:flex;align-items:center;gap:8px}\n.bcv .bc-rng .mt-note{margin:0}
.bcv .bc-ncez{padding-top:12px;border-top:1px solid var(--border)}
`;
const anchor = '.bcv .bc-showing{line-height:var(--seg-h)}\n';
rep1(anchor, anchor + css, 'css anchor');

fs.writeFileSync(F, h);
console.log('fix117 done');
