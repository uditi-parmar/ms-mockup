// fix89: Revenue section review fixes (4 Dec 2026).
// Overview gap/status spacing, GMV month picker (all 12 months from live), one-line chart popups,
// Complimentary Settings copy icons + square checkboxes, Pricing & inventory down to 4 sub-pages with
// the other Pricing pages as in-page tabs, Unit Sales without the sub-category table, Booking Audit
// table from live, Budget page laid out as live with every month, Property Settings column spacing.
// Usage: node tools/fix89.js mms-home.html   (refuses to run twice)
const fs = require('fs'), path = require('path');
const file = process.argv[2] || 'mms-home.html';
let h = fs.readFileSync(file, 'utf8');
if (h.includes('id="rvpt"')) { console.error('fix89 already applied'); process.exit(1); }

const once = (from, to, label) => {
  const n = typeof from === 'string' ? h.split(from).length - 1 : (h.match(new RegExp(from.source, from.flags.includes('g') ? from.flags : from.flags + 'g')) || []).length;
  if (n !== 1) throw new Error(`${label}: expected 1 match, found ${n}`);
  h = h.replace(from, () => to);
};
const grab = (re, label) => { const m = h.match(re); if (!m) throw new Error(label + ': not found'); return m; };
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const IN = n => { const neg = n < 0; n = Math.abs(n); let [i, d] = String(n).split('.'); let last = i.slice(-3), rest = i.slice(0, -3);
  if (rest) last = rest.replace(/\B(?=(\d{2})+(?!\d))/g, ',') + ',' + last; return (neg ? '-' : '') + last + (d ? '.' + d : ''); };

/* ---------- CSS ---------- */
once('</style>', `/* fix89: Revenue review fixes */
.tip,.tip *{white-space:nowrap}
.rvm-tw input[type=checkbox]{width:18px;height:18px;padding:0;border-radius:var(--r-4)}
#rvo-w th:last-child,#rvo-w td:last-child{padding-left:40px !important}
#view-rv-settings .rvm-tw th:nth-child(2),#view-rv-settings .rvm-tw td:nth-child(2){width:14%;padding-right:48px !important}
#view-rv-settings .rvm-tw th:nth-child(n+3),#view-rv-settings .rvm-tw td:nth-child(n+3){width:18%}
#view-rv-pricing [data-rvpt-ctl][hidden],#view-rv-pricing [data-rvpt-note][hidden]{display:none}
.rvbu-to{display:flex;align-items:center;gap:8px;margin:0;font-size:var(--fs-13);color:var(--muted)}
.rvbu-to b{padding:4px 10px;border:1px solid var(--border);border-radius:var(--r-8);font-weight:var(--fw-semibold);color:var(--ink)}
.rvbu-ft{display:flex;align-items:center;justify-content:space-between;gap:12px}
.rvbu-ft p{margin:0}
.rvbu-sub{margin:4px 0 0;font-size:var(--fs-11-5);font-weight:var(--fw-bold);letter-spacing:.06em;text-transform:uppercase;color:var(--muted)}
.rvbu-t tbody td:first-child{min-width:0;white-space:normal}
.rvbu-pg{display:flex;align-items:center;justify-content:flex-end;gap:8px;font-size:var(--fs-12-5);color:var(--muted)}
.rvba-t td{white-space:normal;vertical-align:top}
.rvba-t td small{display:block;font-size:var(--fs-11-5);font-weight:var(--fw-medium);color:var(--muted)}
.rvba-t td small.rvba-fix{color:var(--accent-ink);font-weight:var(--fw-semibold)}
.rvba-bar{display:flex;align-items:center;justify-content:space-between;gap:10px}
.rvba-more{display:flex;justify-content:center}
</style>`, 'css');

/* ---------- copy icon ---------- */
once('  <symbol id="chart" viewBox', '  <symbol id="copy" viewBox="0 0 24 24"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1"/></symbol>\n  <symbol id="chart" viewBox', 'copy symbol');
once('data-rvm-x="Copy to location">Copy to location</button>', 'data-rvm-x="Copy to location"><svg class="i ic-s"><use href="#copy"/></svg>Copy to location</button>', 'copy btn 1');
once('data-rvm-x="Copy to all locations">Copy to all locations</button>', 'data-rvm-x="Copy to all locations"><svg class="i ic-s"><use href="#copy"/></svg>Copy to all locations</button>', 'copy btn 2');

/* ---------- Moustache GMV: month picker over the full FY grid ---------- */
const GM = ['Apr 2026', 'May 2026', 'Jun 2026', 'Jul 2026', 'Aug 2026', 'Sep 2026', 'Oct 2026', 'Nov 2026', 'Dec 2026', 'Jan 2027', 'Feb 2027', 'Mar 2027'];
once('<button type="button" aria-pressed="false" data-s="tot">State totals</button></div></div></div>',
  `<button type="button" aria-pressed="false" data-s="tot">State totals</button></div><label class="fld"><select id="rvg-m" aria-label="Month">${GM.map((m, i) => `<option value="${i}"${i === 7 ? ' selected' : ''}>${m}</option>`).join('')}</select></label></div></div>`, 'gmv picker');
once('<th colspan="4">Nov 2026</th><th colspan="4">Total FY 2026-27</th>', '<th colspan="4" id="rvg-mh">Nov 2026</th><th colspan="4">Total FY 2026-27</th>', 'gmv head');
once(/Shortened: the live grid shows last year, budget, actual and % for every month April 2026 to March 2027; only the Nov 2026 and Total columns were captured, so the other eleven months are left out\. The live "View" menu was not opened\./,
  'The live grid shows all twelve months side by side; here pick a month with the month selector to see it next to the FY total. Figures read from the live grid on 4 Dec 2026. The live "View" menu was not opened.', 'gmv note');
const gmvData = fs.readFileSync(path.join(__dirname, 'live-revenue', 'gmv-fy-b36.txt'), 'utf8').trim();
once(/  \/\* ---------- Moustache GMV \(Nov 2026 and FY total\) ---------- \*\/[\s\S]*?  segs\('rvg-seg'[^\n]*\n/,
  `  /* ---------- Moustache GMV: every month Apr 2026 to Mar 2027 + FY total, read 4 Dec 2026 (values base 36: last year, budget, actual) ---------- */
  const GMV = lines(\`${gmvData}\`).map(c => [c[0], c[1], c.slice(2).map(g => g.split(',').map(x => parseInt(x, 36)))]);
  const GMN = ${JSON.stringify(GM)};
  const gP = (b, a) => { if(!b) return '-'; const v = Math.round(a / b * 100); return \`<span class="\${v >= 100 ? 'pos' : v < 60 ? 'neg' : ''}">\${v}%</span>\`; };
  const gC = v => tn(IN(v[0]), ' rvm-bl') + tn(IN(v[1])) + tn(IN(v[2])) + tn(gP(v[1], v[2]));
  const gmv = m => { fill('rvg-body', GMV.map((c,i) => { const tot = /^Total /.test(c[0]) || i >= GMV.length - 4;
    return \`<tr class="\${tot ? 'sub' : ''}" data-t="\${tot ? 1 : 0}">\${td(esc(c[0]))}\${td(esc(c[1]) || '')}\${gC(c[2][m])}\${gC(c[2][12])}</tr>\`; }).join(''));
    const st = $('#rvg-seg .on'); if(st && st.dataset.s === 'tot') $('#rvg-body').querySelectorAll('tr').forEach(r => r.hidden = r.dataset.t !== '1'); };
  gmv(7);
  $('#rvg-m').addEventListener('change', e => { const m = +e.target.value; $('#rvg-mh').textContent = GMN[m]; gmv(m); });
  segs('rvg-seg', s => $('#rvg-body').querySelectorAll('tr').forEach(r => r.hidden = s === 'tot' && r.dataset.t !== '1'));
`, 'gmv js');

/* ---------- Pricing & inventory: Pricing gets in-page tabs ---------- */
const view = id => grab(new RegExp(`\\n    <main class="content view mtv" id="view-${id}" hidden>[\\s\\S]*?\\n    </main>\\n`), id)[0];
const parts = id => { const v = view(id); const fh = v.match(/<section class="f-head">[\s\S]*?<\/section>/)[0];
  const note = (fh.match(/<p class="mt-note"([^>]*)>([\s\S]*?)<\/p>/) || []);
  const ctl = (fh.match(/<div class="hlp-ctl rvm-ctl">([\s\S]*?)<\/div>/) || [])[1] || '';
  const body = v.slice(v.indexOf(fh) + fh.length).replace(/\n    <\/main>\n$/, '');
  return { v, noteAttr: note[1] || '', note: note[2] || '', ctl, body }; };
const P = { m: parts('rv-pr-month'), c: parts('rv-pr-comp'), r: parts('rv-pr-ready'), l: parts('rv-pr-log') };
for (const k of Object.keys(P)) once(P[k].v, '', 'remove view ' + k);
// worker log moves from Rate Shopper page back to the Pricing page's Rate Shopper tab (where live shows it)
const wl = grab(/\n      <section class="card panel" aria-labelledby="rvsh-l-h">[\s\S]*?\n      <\/section>/, 'worker log')[0];
once(wl, '', 'remove worker log');
const wlTab = wl.replace(/Moved: this log is the Rate Shopper tab of the live Pricing page \(36 rows; 15 captured\)\. Its note reads: No Run-now requests for this property yet\. The worker's 6 AM and 6 PM runs price every property on its own\./,
  '36 rows on the live page; 15 captured. No Run-now requests for this property yet. The worker\'s 6 AM and 6 PM runs price every property on its own.');
if (wlTab === wl) throw new Error('worker log note');

const pv = view('rv-pricing');
const pfh = pv.match(/<section class="f-head">[\s\S]*?<\/section>/)[0];
const pbody = pv.slice(pv.indexOf(pfh) + pfh.length).replace(/\n    <\/main>\n$/, '');
const pnote = pfh.match(/<p class="mt-note">([\s\S]*?)<\/p>/);
const pctl = pfh.match(/<div class="hlp-ctl rvm-ctl">([\s\S]*?)<\/div>\n/);
const TABS = [['p', 'Property Pricing'], ['m', 'Month View'], ['c', 'Competitors'], ['s', 'Rate Shopper'], ['r', 'Push Readiness'], ['l', 'Push log']];
const notes = { p: ['', pnote[1]], m: [P.m.noteAttr, P.m.note], c: [P.c.noteAttr, P.c.note], s: ['', 'Rate shopper <span class="chip good">Running</span> · Last check-in 2:24 pm IST · rate shopper mode'], r: [P.r.noteAttr, P.r.note], l: [P.l.noteAttr, P.l.note] };
const ctls = { p: pctl[1], m: P.m.ctl, c: P.c.ctl, s: '<label class="fld"><select aria-label="Nights"><option>Next 15 nights</option></select></label><button class="btn-solid" type="button" data-rvm-x="Run now">Run now</button>', r: P.r.ctl, l: P.l.ctl };
let nfh = pfh.replace(pnote[0], TABS.map(([k]) => `<p class="mt-note"${notes[k][0]} data-rvpt-note="${k}"${k === 'p' ? '' : ' hidden'}>${notes[k][1]}</p>`).join(''));
nfh = nfh.replace(pctl[0], TABS.filter(([k]) => ctls[k]).map(([k]) => `<div class="hlp-ctl rvm-ctl" data-rvpt-ctl="${k}"${k === 'p' ? '' : ' hidden'}>${ctls[k]}</div>`).join('') + '\n');
const fixedPBody = pbody.replace(/Restructured: the live Pricing page has in-page tabs \(Property Pricing, Month View, Competitors, Rate Shopper, Push Readiness, Push log\); here they are sidebar items, and the Rate Shopper tab's worker log is shown on the Rate Shopper page\. /, '');
if (fixedPBody === pbody) throw new Error('pricing note');
const ind = s => s.replace(/\n      /g, '\n        ');
const tabs = `
      <div class="crm-tabs" data-cps id="rvpt">
        <div class="pp-seg crm-seg rvm-seg" role="tablist" aria-label="Pricing">${TABS.map(([k, t], i) => `<button type="button" role="tab" data-cp="${k}"${i ? ' aria-selected="false"' : ' class="on" aria-selected="true"'}>${t}</button>`).join('')}</div>
        <div data-cpp="p" id="rvpt-p">${ind(fixedPBody)}
        </div>
        <div data-cpp="m" id="rvpt-m" hidden>${ind(P.m.body)}
        </div>
        <div data-cpp="c" id="rvpt-c" hidden>${ind(P.c.body)}
        </div>
        <div data-cpp="s" id="rvpt-s" hidden>${ind(wlTab)}
        </div>
        <div data-cpp="r" id="rvpt-r" hidden>${ind(P.r.body)}
        </div>
        <div data-cpp="l" id="rvpt-l" hidden>${ind(P.l.body)}
        </div>
      </div>`;
once(pv, pv.replace(pfh, () => nfh).replace(pbody, () => tabs), 'pricing view');
once('<a href="#rv-pr-month">Fix</a>', '<a href="#rv-pricing" data-rvpt-go="m">Fix</a>', 'fix link');
once('<a class="btn-ghost" href="#rv-pr-log">Push log</a>', '<a class="btn-ghost" href="#rv-pricing" data-rvpt-go="l">Push log</a>', 'push log link');
h = h.replace(/#view-rv-pr-month /g, '#rvpt-m ');
// sidebar, router lists, titles
for (const [id, t] of [['rv-pr-month', 'Month View'], ['rv-pr-comp', 'Competitors'], ['rv-pr-ready', 'Push Readiness'], ['rv-pr-log', 'Push log']]) {
  once(`\n          <a href="#${id}" data-fv="${id}">${t}</a>`, '', 'nav ' + id);
  once(`, '${id}':'view-${id}'`, '', 'RVVIEWS ' + id);
  once(new RegExp(`, '${id}':'MMS Revenue [^']*'`), '', 'title ' + id);
}
once("['rv-unsold','rv-pricing','rv-pr-month','rv-pr-comp','rv-pr-ready','rv-pr-log','rv-fpricing','rv-shopper']", "['rv-unsold','rv-pricing','rv-fpricing','rv-shopper']", 'subs');

/* ---------- Unit Sales: drop "Units by sub-category" ---------- */
const un = grab(/\n      <div class="mt-g21">\n        <section class="card panel" aria-labelledby="rvun-i-h">[\s\S]*?\n        <\/section>\n        <section class="card panel" aria-labelledby="rvun-s-h">[\s\S]*?\n        <\/section>\n      <\/div>/, 'units grid')[0];
const unItems = un.match(/\n        <section class="card panel" aria-labelledby="rvun-i-h">[\s\S]*?\n        <\/section>/)[0];
once(un, unItems.replace(/\n        /g, '\n      '), 'units html');
once(/  fill\('rvun-subs',[\s\S]*?querySelectorAll\(`tr\[data-in="\$\{b\.dataset\.ug\}"\]`\)\.forEach\(r => r\.hidden = !open\); \}\);\n/, '', 'units js');

/* ---------- Booking Audit: table from live (4 Dec 2026, first 20 pending rows; guest names masked) ---------- */
const BA = `Jawai Luxuria|Luxuria|1408 (2 rooms)|dep 4 Oct|B2B Old|Departed|Cash, IHPL Bank|collected 30 Sep, 3 Oct, 5 Oct|1,41,000.00|p|Transaction Detail Report
Jawai Luxuria|Luxuria|1404 (2 rooms)|dep 4 Oct|B2B Old|Departed|IHPL Bank, Cash|collected 18 Sep, 3 Oct|1,22,800.00|p|Transaction Detail Report
Jawai Luxuria|Luxuria|1388 (2 rooms)|dep 4 Oct|B2B Old|Departed|IHPL Bank, Credit Card|collected 16 Sep, 3 Oct, 4 Oct|1,00,000.00|p|Transaction Detail Report
Jawai Luxuria|Luxuria|1466 (2 rooms)|dep 4 Oct|B2B Old|Departed|IHPL Bank, Cash|collected 3 Oct, 4 Oct, 5 Oct|94,300.00|p|Transaction Detail Report
Jawai Luxuria|Luxuria|1494 (2 rooms)|dep 29 Oct|B2B Old|No Show|IHPL Bank|collected 9 Oct|85,400.00|p|Transaction Detail Report
Varanasi Luxuria|Luxuria|2595|dep 31 Oct|Booking.com|Cancelled|CREDIT|collected 6 Sep|84,961.70|c|eZee booking 2595
Naukuchiatal Select|Select|2024 (7 rooms)|dep 18 Oct|B2C|Departed|Credit Card, IHPL Bank|collected 12 Sep, 13 Oct, 18 Oct|68,515.00|p|Transaction Detail Report
Varanasi Luxuria|Luxuria|2205|dep 5 Sep|Booking.com|Cancelled|CREDIT|collected 31 Jul|68,140.83|c|eZee booking 2205
Jawai Luxuria|Luxuria|1493 (2 rooms)|dep 25 Oct|B2C|Departed|IHPL Bank, Cash, Credit Card|collected 9 Oct, 23 Oct, 25 Oct|65,000.00|p|Transaction Detail Report
Jawai Luxuria|Luxuria|1341|dep 18 Oct|makemytrip|Cancelled|CREDIT|collected 5 Sep|60,909.40|c|eZee booking 1341
Varanasi Luxuria|Luxuria|3025|dep 26 Oct|Expedia|Cancelled|CREDIT|collected 14 Oct|59,252.50|c|eZee booking 3025
Varanasi Luxuria|Luxuria|2299 (4 rooms)|dep 28 Sep|Booking.com|Cancelled|CREDIT|collected 8 Aug|59,146.61|c|eZee booking 2299
Jawai Luxuria|Luxuria|1489|dep 19 Oct|B2B Old|Departed|IHPL Bank, Paytm - UPI|collected 9 Oct, 17 Oct, 19 Oct|58,500.00|p|Transaction Detail Report
Varanasi Luxuria|Luxuria|2445|dep 13 Sep|EaseMyTrip|Cancelled|CREDIT|collected 21 Aug|56,082.85|c|eZee booking 2445
Jawai Luxuria|Luxuria|1413|dep 4 Oct|makemytrip|Cancelled|CREDIT|collected 18 Sep|55,257.74|c|eZee booking 1413
Bhimtal Select|Select|7857 (2 rooms)|dep 4 Oct|makemytrip|Cancelled|CREDIT|collected 30 Jul|53,435.56|c|eZee booking 7857
Delhi Hostel|Hostel|41616 (19 rooms)|dep 6 Oct|B2B|Departed|Pay-TM, Cash, IHPL Bank|collected 27 Aug, 5 Oct|51,415.00|p|Transaction Detail Report
Mukteshwar Select|Select|2434 (2 rooms)|dep 4 Oct|makemytrip|Cancelled|CREDIT|collected 21 Sep|50,399.08|c|eZee booking 2434
Naukuchiatal Select|Select|1978 (2 rooms)|dep 4 Oct|makemytrip|Cancelled|CREDIT|collected 26 Aug|46,928.36|c|eZee booking 1978
Jawai Luxuria|Luxuria|1528 (2 rooms)|dep 18 Oct|B2B Old|Departed|Airpay, Paytm - UPI|collected 17 Oct, 18 Oct|46,600.00|p|Transaction Detail Report`;
const baRows = BA.split('\n').map((l, i) => { const c = l.split('|');
  const aud = c[9] === 'p' ? '! Paid, not in invoice' : '✕ Cancellation revenue not marked';
  return `<tr data-q="${esc((c[0] + ' ' + c[2] + ' guest ' + (i + 1) + ' ' + c[4]).toLowerCase())}"><td>${esc(c[0])}<small>${c[1]}</small></td><td class="num">${esc(c[2])}<small>${c[3]}</small></td><td>Guest ${i + 1}<small>${esc(c[4])}</small></td><td>${c[5]}</td><td>${esc(c[6])}<small>${c[7]}</small></td><td class="r num neg">₹${c[8]}</td><td><b class="neg">${aud}</b><small class="rvba-fix">Fix → ${c[10]}</small></td><td><span class="chip watch">Pending</span></td><td><button class="btn-ghost" type="button" data-rvm-x="Mark solved">Mark solved</button></td></tr>`; }).join('\n            ');
once(/\n    <main class="content view mtv" id="view-rv-bkaudit" hidden>[\s\S]*?\n    <\/main>\n/, `
    <main class="content view mtv" id="view-rv-bkaudit" hidden>
      <section class="f-head">
        <div><div class="crumb">Revenue <span>/</span> Booking Audit</div><h1>Booking Audit</h1><p class="mt-note">All franchise properties</p></div>
        <div class="hlp-ctl rvm-ctl"><label class="fld"><select aria-label="Month"><option>Every month</option></select></label><label class="fld"><select aria-label="Audit result"><option>Every audit result</option></select></label><button class="btn-ghost" type="button" data-rvm-x="Excel export"><svg class="i ic-s"><use href="#down"/></svg>Excel</button><button class="btn-ghost" type="button" data-rvm-x="PDF export"><svg class="i ic-s"><use href="#down"/></svg>PDF</button><button class="btn-ghost" type="button" data-rvm-x="CSV export"><svg class="i ic-s"><use href="#down"/></svg>CSV</button></div>
      </section>
      <div class="hlp-kpis rvm-kp card">
        <div><small>Entries</small><b class="num">1606</b></div>
        <div><small>Pending</small><b class="num bad">1606</b></div>
        <div><small>Solved</small><b class="num">0</b></div>
        <div><small>Pending amount</small><b class="num bad">₹69,01,980.78</b></div>
        <div><small>Properties</small><b class="num">22</b></div>
      </div>
      <section class="card panel" aria-labelledby="rvba-h">
        <div class="mod-h"><h3 id="rvba-h"><svg class="i"><use href="#audit"/></svg>Booking Audit - all franchise properties</h3>
          <div class="rvba-bar"><div class="pp-seg rvm-seg" id="rvba-seg" role="group" aria-label="State"><button type="button" class="on" aria-pressed="true" data-s="p">Pending (1606)</button><button type="button" aria-pressed="false" data-s="s">Solved (0)</button><button type="button" aria-pressed="false" data-s="a">All (1606)</button></div><input class="crm-srch" type="search" id="rvba-q" placeholder="Search booking, guest or property" aria-label="Search booking, guest or property"></div></div>
        <div class="tbl-wrap rvm-tw rvba-t"><table class="compact"><thead><tr><th>Property</th><th>Booking</th><th>Guest</th><th>Status</th><th>Paid via</th><th class="r">Gap</th><th>Audit</th><th>State</th><th></th></tr></thead><tbody id="rvba-body">
            ${baRows}
          </tbody>
          <tfoot><tr><td colspan="5">Total - 1606 pending entries</td><td class="r num">₹69,01,980.78*</td><td colspan="3" class="mut">* some gaps are Missing - not in the total</td></tr></tfoot></table></div>
        <div class="mt-empty" id="rvba-empty" hidden>No solved entries for this choice.</div>
        <div class="rvba-more"><button class="btn-ghost" type="button" id="rvba-more">Show more</button></div>
        <p class="mt-note">Showing the first 20 of 1,606 pending entries, read from the live page on 4 Dec 2026. Guest names are hidden.</p>
      </section>
    </main>
`, 'bkaudit html');
once(/  segs\('rvba-seg', s => \$\('#rvba-empty'\)\.textContent = [^\n]*\n/, `  const baF = () => { const s = $('#rvba-seg .on').dataset.s, q = $('#rvba-q').value.trim().toLowerCase(); let n = 0;
    $('#rvba-body').querySelectorAll('tr').forEach(r => { const on = s !== 's' && (!q || r.dataset.q.includes(q)); r.hidden = !on; n += on; });
    $('#rvba-empty').hidden = !!n; $('#rvba-empty').textContent = s === 's' ? 'No solved entries for this choice.' : 'No entries match this search.'; };
  segs('rvba-seg', baF); $('#rvba-q').addEventListener('input', baF);
  $('#rvba-more').addEventListener('click', () => say('Only the first 20 entries were captured from the live page.'));
`, 'bkaudit js');

/* ---------- Budget: live layout, every month, Revenue / Room nights / ADR ---------- */
const BM = ['Apr 26', 'May 26', 'Jun 26', 'Jul 26', 'Aug 26', 'Sept 26', 'Oct 26', 'Nov 26', 'Dec 26', 'Jan 27', 'Feb 27', 'Mar 27'];
const bTbl = (first, id) => `<div class="tbl-wrap rvm-tw rvbu-t"><table class="compact"><thead><tr><th>${first}</th>${BM.map(m => `<th class="r">${m}</th>`).join('')}<th class="r">Total</th></tr></thead><tbody id="${id}"></tbody></table></div>`;
once(/\n    <main class="content view mtv" id="view-rv-budget" hidden>[\s\S]*?\n    <\/main>\n/, `
    <main class="content view mtv" id="view-rv-budget" hidden>
      <section class="f-head">
        <div><div class="crumb">Revenue <span>/</span> Data &amp; setup <span>/</span> Budget</div><h1>Budget</h1><p class="mt-note">Upload each property's room-type and channel budget and see which months it already covers</p></div>
      </section>
      <section class="card panel" aria-labelledby="rvbu-u-h">
        <div class="mod-h"><h3 id="rvbu-u-h"><svg class="i"><use href="#file"/></svg>Upload Revenue 2026 budget workbook</h3></div>
        <p class="rvbu-to">Uploading to <b>Goa Luxuria</b> change from the location selector at the top</p>
        <label class="rvm-drop" id="rvbu-drop"><input type="file" accept=".xlsx" hidden id="rvbu-file"><b>Drop the Revenue 2026 .xlsx here, or click to browse</b><small>.xlsx only</small></label>
        <div class="rvbu-ft"><p class="mt-note">Reads the "Revenue 2026" sheet - room-type Budget RN (col F) + ADR (col H) per monthly block.</p><button class="btn-solid" type="button" id="rvbu-up" disabled>Upload Budget</button></div>
      </section>
      <section class="card panel" aria-labelledby="rvbu-s-h" id="rvbu-card">
        <div class="mod-h"><div><h3 id="rvbu-s-h"><svg class="i"><use href="#wallet"/></svg>Uploaded budget - Goa Luxuria · FY26-27</h3><p>Room budget ₹4,15,65,189 · 19,841.3 room nights · 12 room types · last saved 7 Jul 2026. Pick another property with "View" in the tables below.</p></div>
          <div class="pp-seg rvm-seg" id="rvbu-seg" role="group" aria-label="Show"><button type="button" class="on" aria-pressed="true" data-s="rev">Revenue</button><button type="button" aria-pressed="false" data-s="rn">Room nights</button><button type="button" aria-pressed="false" data-s="adr">ADR</button></div></div>
        <h4 class="rvbu-sub">By room type</h4>
        ${bTbl('Room type', 'rvbu-rt')}
        <h4 class="rvbu-sub">By channel</h4>
        ${bTbl('Channel', 'rvbu-ch')}
      </section>
      <section class="card panel" aria-labelledby="rvbu-h-h">
        <div class="mod-h"><h3 id="rvbu-h-h"><svg class="i"><use href="#clock"/></svg>Recent uploads</h3><span class="chip na nodot">158 total</span></div>
        <div class="tbl-wrap rvm-tw"><table class="compact"><thead><tr><th>When</th><th>User</th><th>Property</th><th>File</th><th class="r">Rows (ins / upd / fail)</th><th>Status</th><th>Budget</th></tr></thead><tbody id="rvbu-hist"></tbody></table></div>
        <div class="rvbu-pg"><span>1-20 of 158</span><button class="btn-ghost sm" type="button" disabled>Prev</button><button class="btn-ghost sm" type="button" id="rvbu-next">Next</button></div>
      </section>
      <section class="card panel" aria-labelledby="rvbu-c-h">
        <div class="mod-h"><h3 id="rvbu-c-h"><svg class="i"><use href="#building"/></svg>Coverage</h3></div>
        <div class="tbl-wrap rvm-tw"><table class="compact"><thead><tr><th>Property</th><th class="r">Room-type budget rows</th><th class="r">Channel budget rows</th><th>Budget</th></tr></thead><tbody id="rvbu-cov"></tbody></table></div>
        <p class="mt-note">User emails are hidden. Only Goa Luxuria's uploaded budget was read from the live page (4 Dec 2026).</p>
      </section>
    </main>
`, 'budget html');
const bud = fs.readFileSync(path.join(__dirname, 'live-revenue', 'budget-goa-fy.txt'), 'utf8').split('## ').slice(1).reduce((o, s) => { const [k, ...r] = s.trim().split('\n'); o[k.trim()] = r.join('\n'); return o; }, {});
once(/  const two = \(id, s\) => [^\n]*\n  two\('rvbu-rt', `[\s\S]*?`\);\n  two\('rvbu-ch', `[\s\S]*?`\);\n/, `  /* Budget: Goa Luxuria FY26-27, every month (live, 4 Dec 2026) */
  const BUD = {rev:[\`${bud['REV room']}\`, \`${bud['REV channel']}\`], rn:[\`${bud['RN room']}\`, \`${bud['RN channel']}\`], adr:[\`${bud['ADR room']}\`, \`${bud['ADR channel']}\`]};
  const bF = (k, v) => k === 'rn' ? (+v).toLocaleString('en-IN', {maximumFractionDigits: 1}) : '₹' + IN(+v);
  const bud = k => ['rvbu-rt', 'rvbu-ch'].forEach((id, j) => fill(id, lines(BUD[k][j]).map(c => \`<tr class="\${c[0] === 'Total' ? 'tot' : ''}">\${td(esc(c[0]))}\${c.slice(1).map(v => tn(bF(k, v))).join('')}</tr>\`).join('')));
  bud('rev'); segs('rvbu-seg', bud);
`, 'budget tables js');
once("  fill('rvbu-hist', lines(`23/11/2026, 10:27:43 am|", "  fill('rvbu-hist', lines(`3/12/2026, 1:14:44 pm|Jaipur Hostel|Moustache Jaipur Hostel Detailed Working Sheet 2026-2027.xlsx|216 / 0 / 0\n2/12/2026, 1:43:43 pm|Moustache Hostel Tapovan, Rishikesh|Moustache Rishikesh Hostel Tapovan Detailed Working Sheet 2026-2027 (1).xlsx|72 / 0 / 0\n2/12/2026, 1:40:00 pm|Moustache Hostel Tapovan, Rishikesh|Moustache Rishikesh Hostel Tapovan Detailed Working Sheet 2026-2027 (1).xlsx|72 / 0 / 0\n23/11/2026, 10:27:43 am|", 'hist new rows');
once("\n27/10/2026, 2:42:08 pm|Nainital Hostel|Moustache Nainital Hostel Detailed Working 2026-2027.xlsx|84 / 0 / 0\n21/10/2026, 12:20:38 pm|Jaipur Hostel|Moustache Jaipur Hostel Detailed Working Sheet 2026-2027-1.xlsx|216 / 0 / 0`)", "`)", 'hist drop rows');
once("${td('<span class=\"chip good\">ok</span>')}</tr>`).join(''));\n  const ALLP", "${td('<span class=\"chip good\">ok</span>')}${td(`<a href=\"#rv-budget\" data-rvbu-v=\"${esc(c[1])}\">View</a>`)}</tr>`).join(''));\n  const ALLP", 'hist view col');
once("fill('rvbu-cov', ALLP.map((p,i) => `<tr>${td(esc(p))}${tn(COVR[i], COVR[i] === '0' ? ' mut' : '')}${tn(COVC[i], COVC[i] === '0' ? ' mut' : '')}</tr>`).join(''));",
  "fill('rvbu-cov', ALLP.map((p,i) => `<tr>${td(esc(p))}${tn(COVR[i], COVR[i] === '0' ? ' mut' : '')}${tn(COVC[i], COVC[i] === '0' ? ' mut' : '')}${td(COVR[i] === '0' ? '-' : `<a href=\"#rv-budget\" data-rvbu-v=\"${esc(p)}\">View</a>`, COVR[i] === '0' ? 'mut' : '')}</tr>`).join(''));\n  document.querySelector('#view-rv-budget').addEventListener('click', e => { const a = e.target.closest('[data-rvbu-v]'); if(!a) return; e.preventDefault();\n    if(a.dataset.rvbuV === 'Goa Luxuria') $('#rvbu-card').scrollIntoView({behavior:'smooth', block:'start'}); else say('Only the Goa Luxuria budget was read from the live page, so ' + a.dataset.rvbuV + ' is not shown here.'); });\n  $('#rvbu-next').addEventListener('click', () => say('Only the first 20 uploads were read from the live page.'));", 'cov view col');

/* ---------- Pricing tabs: behaviour ---------- */
once("  fill('rvps-body', ALLP.map", `  /* Pricing in-page tabs (fix89) */
  const rvpt = $('#rvpt');
  const ptGo = k => { rvpt.querySelectorAll(':scope > .crm-seg button').forEach(b => { const on = b.dataset.cp === k; b.classList.toggle('on', on); b.setAttribute('aria-selected', on); });
    rvpt.querySelectorAll(':scope > [data-cpp]').forEach(p => p.hidden = p.dataset.cpp !== k);
    document.querySelectorAll('#view-rv-pricing [data-rvpt-ctl]').forEach(x => x.hidden = x.dataset.rvptCtl !== k);
    document.querySelectorAll('#view-rv-pricing [data-rvpt-note]').forEach(x => x.hidden = x.dataset.rvptNote !== k); };
  rvpt.querySelector(':scope > .crm-seg').addEventListener('click', e => { const b = e.target.closest('button[data-cp]'); if(b) ptGo(b.dataset.cp); });
  document.querySelectorAll('[data-rvpt-go]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); ptGo(a.dataset.rvptGo); window.scrollTo(0, 0); }));
  fill('rvps-body', ALLP.map`, 'pricing js');

fs.writeFileSync(file, h);
console.log('fix89 ok', file, h.length);
