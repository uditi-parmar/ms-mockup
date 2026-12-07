// fix116: Business Control Team.
// 1. Cashbook > Issues: every card shows "Sent to" (who the question went to) under the question, as on live.
//    Names are placeholders; the same person keeps the same placeholder across cards.
// 2. Cashbook > Summary: the period row becomes one filter card. Period and quick ranges are both segmented
//    controls at the same height as the month field, and the stray "Dec 2026" becomes "Showing December 2026".
const fs = require('fs');
const F = 'mms-home.html';
let h = fs.readFileSync(F, 'utf8');
if (h.includes('class="bc-sent"')) { console.log('fix116 already applied'); process.exit(1); }
const must = (c, m) => { if (!c) { console.error('fix116: ' + m); process.exit(2); } };
const rep1 = (a, b, l) => { must(h.split(a).length === 2, 'expected once: ' + l); h = h.replace(a, b); };

// ---- 1. Sent to, in page order: Open (26), Answer available (7), Closed (9)
const P = l => l.split(',').map(x => 'Person ' + x.trim()).join(', ');
const SENT = [
  // open
  'B', 'E', 'F, G', 'H, I, G', 'J, G', 'K, G', 'K, G', 'K', 'K', 'L', 'F', 'K', 'M', 'H', 'H, I', 'N', 'O', 'L', 'O', 'P', 'P', 'P', 'P', 'Q, R', 'Q, R', 'Q, R',
  // answer available
  'A, B', 'E, R', 'E', 'E, R', 'E, R', 'E, R', 'K, S',
  // closed
  'G, T', 'E, R', 'U', 'U', 'V', 'U', 'U', 'K, S', 'K',
].map(P);
const vs = h.indexOf('id="view-bc-issues"'), ve = h.indexOf('</main>', vs);
must(vs > 0 && ve > vs, 'issues view');
let v = h.slice(vs, ve), i = 0;
v = v.replace(/(<article class="bc-iss"><div class="bc-ih">[\s\S]*?<\/div><p>[\s\S]*?<\/p>)/g, (m) => {
  must(i < SENT.length, 'more cards than Sent to rows');
  return m + `<small class="bc-sent">Sent to ${SENT[i++]}</small>`;
});
must(i === SENT.length, `cards ${i} vs ${SENT.length}`);
h = h.slice(0, vs) + v + h.slice(ve);

// ---- 2. Summary period row
const CAP = 'Only December 2026 was captured from live.';
const oldRow = '      <div class="bc-row bc-left"><div class="pp-seg opx-seg fn-seg bc-seg" role="group" aria-label="Period"><button type="button" class="on" aria-pressed="true">Monthly</button><button type="button" aria-pressed="false" data-say="Only the Monthly view was captured from live.">Quarterly</button><button type="button" aria-pressed="false" data-say="Only the Monthly view was captured from live.">Multiple months</button></div><label class="fld bc-nolbl"><span>Month</span><input type="month" value="2026-12" aria-label="Month"></label><button class="btn-ghost sm" type="button" data-say="Already showing this month.">This month</button><button class="btn-ghost sm" type="button" data-say="' + CAP + '">Last month</button><button class="btn-ghost sm" type="button" data-say="' + CAP + '">This quarter</button><button class="btn-ghost sm" type="button" data-say="' + CAP + '">This FY</button><span class="mt-note">Dec 2026</span></div>\n';
const q = (t, on) => on ? `<button type="button" class="on" aria-pressed="true" data-say="Already showing this month.">${t}</button>` : `<button type="button" aria-pressed="false" data-say="${CAP}">${t}</button>`;
const newRow = '      <section class="card panel bc-flt bc-per"><div class="bc-row">'
  + '<div class="bc-row bc-left">'
  + '<div class="bc-pg"><span class="bc-pl">Period</span><div class="pp-seg opx-seg fn-seg bc-seg" role="group" aria-label="Period"><button type="button" class="on" aria-pressed="true">Monthly</button><button type="button" aria-pressed="false" data-say="Only the Monthly view was captured from live.">Quarterly</button><button type="button" aria-pressed="false" data-say="Only the Monthly view was captured from live.">Multiple months</button></div></div>'
  + '<div class="bc-pg"><span class="bc-pl">Month</span><label class="fld bc-nolbl"><span>Month</span><input type="month" value="2026-12" aria-label="Month"></label></div>'
  + '<div class="bc-pg"><span class="bc-pl">Quick range</span><div class="pp-seg opx-seg fn-seg bc-seg" role="group" aria-label="Quick range">' + q('This month', 1) + q('Last month') + q('This quarter') + q('This FY') + '</div></div>'
  + '</div>'
  + '<span class="mt-note bc-showing">Showing <b>December 2026</b></span>'
  + '</div></section>\n';
rep1(oldRow, newRow, 'summary period row');

// ---- CSS
const css = `.bcv .bc-sent{font-size:var(--fs-12);color:var(--muted)}
.bcv .bc-per .bc-row.bc-left{align-items:flex-end;gap:16px}
.bcv .bc-per>.bc-row{align-items:flex-end}
.bcv .bc-pg{display:flex;flex-direction:column;gap:6px}
.bcv .bc-pl{font-size:var(--fs-11);font-weight:var(--fw-semibold);letter-spacing:.06em;text-transform:uppercase;color:var(--muted)}
.bcv .bc-per .bc-seg{align-self:flex-start;flex-wrap:nowrap}
.bcv .bc-per .bc-pg .fld{gap:0;margin:0}
.bcv .bc-per .bc-pg .fld input{height:var(--seg-h);min-width:170px}
.bcv .bc-showing{line-height:var(--seg-h)}
`;
const anchor = '.bcv .bc-row.bc-left{justify-content:flex-start}\n';
rep1(anchor, anchor + css, 'css anchor');

fs.writeFileSync(F, h);
console.log('fix116 done: ' + i + ' cards');
