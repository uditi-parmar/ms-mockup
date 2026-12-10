// fix164 (user request 10 Dec 2026): Travel works end to end and stays clean with bulk data. One data store (30 live requests +
// 570 sample ones), and search, filters, sorting and paging on every list, so only one page of rows is ever drawn.
// Page script: tools/fix164-travel.js. New shared component: pager `.pgr`.
const fs = require('fs'), path = require('path');
const F = process.argv[2] || 'mms-home.html';
let h = fs.readFileSync(F, 'utf8');
if (h.includes('id="tva-l"')) { console.log('fix164 already applied'); process.exit(1); }
const must = (c, m) => { if (!c) { console.error('fix164: ' + m); process.exit(2); } };
const rep1 = (a, b, l) => { must(h.split(a).length === 2, 'expected once: ' + l); h = h.replace(a, () => b); };
const view = (id, fn) => { const s = h.indexOf(`id="${id}"`), e = h.indexOf('</main>', s); must(s > 0 && e > s, id); let v = h.slice(s, e);
  const x = { rep: (a, b) => { must(a instanceof RegExp ? a.test(v) : v.includes(a), id + ': ' + a); v = v.replace(a, () => b); } }; fn(x); h = h.slice(0, s) + v + h.slice(e); };

// ---------- markup ----------
const stat = (label, k, c) => `<div><small>${label}</small><b class="num${c ? ' ' + c : ''}" data-tvk="${k}">0</b></div>`;
const kpis = (...l) => `<div class="hlp-kpis card mt-k4">\n        ${l.join('\n        ')}\n      </div>`, K = /<div class="hlp-kpis card mt-k4">[\s\S]*?\n      <\/div>/;
view('view-tv-overview', x => {
  x.rep('All travel requests at a glance, from the Booking queue · 10 Dec 2026', 'All travel requests at a glance · sample data until the real data is connected');
  x.rep(/<div class="hlp-kpis card">[\s\S]*?\n      <\/div>/, `<div class="hlp-kpis card">\n        ${[stat('Total requests', 'all'), stat('Travelling now', 'trav'), stat('Still to arrange', 'open', 'hr-w'), stat('All arranged', 'done', 'ok'), stat('Estimated budget', 'spend')].join('\n        ')}\n      </div>`);
  x.rep('Newest departures first', 'Next departures first');
  x.rep('<a class="link" href="#tv-admin">See all <span data-tvq="open">18</span>', '<a class="link" id="tvo-all" href="#tv-admin">See all <span data-tvk="open">0</span>');
  x.rep('<table class="compact"><thead>', '<table class="compact trv-t"><colgroup><col style="width:25%"><col style="width:22%"><col style="width:22%"><col style="width:18%"><col style="width:13%"></colgroup><thead>');
  x.rep('<tbody id="tvo-open"></tbody></table></div>', '<tbody id="tvo-open"></tbody></table></div>\n          <div class="mt-empty" id="tvo-none" hidden>Everything is arranged.</div>');
  x.rep('<small>Your current and upcoming trips</small></span><b class="num tvo-n">0</b>', '<small>Your current and upcoming trips</small></span><b class="num tvo-n" data-tvk="now">0</b>');
  x.rep('<small>Your past trips</small></span><b class="num tvo-n">0</b>', '<small>Your past trips</small></span><b class="num tvo-n" data-tvk="year">0</b>');
  x.rep('<p>2026</p>', '<p>Last 6 months</p>');
});
view('view-tv-my', x => {
  x.rep(K, kpis(stat('Active requests', 'active'), stat('Awaiting approval', 'await'), stat('With booking desk', 'desk'), stat('Trips this year', 'year')));
  x.rep(/<div class="tbl-wrap" id="tvm-tw"[\s\S]*?<div class="mt-empty" id="tvm-empty">[\s\S]*?<\/div>\n/, '<div id="tvm-l"></div>\n');
});
view('view-tv-on', x => {
  x.rep(K, kpis(stat('On travel now', 'now'), stat('Departing soon', 'soon'), stat('Returned this week', 'ret'), stat('Awaiting approval', 'await')));
  x.rep('<span class="chip na nodot">0</span></h3></div><div class="mt-empty">Nobody is travelling right now.</div>', '<span class="chip na nodot" data-tvk="now">0</span></h3></div><div id="tvt-now"></div>');
  x.rep('<span class="chip na nodot">0</span></h3></div><div class="mt-empty">No upcoming trips.</div>', '<span class="chip na nodot" data-tvk="up">0</span></h3></div><div id="tvt-up"></div>');
  x.rep('<div class="mt-empty">No one returned in the last 7 days.</div>', '<div id="tvt-ret"></div>');
});
view('view-tv-hist', x => {
  x.rep(/<form class="hlp-ctl" id="tvh-f"[\s\S]*?(<button class="btn-ghost"[\s\S]*?<\/button>)\s*<\/form>/, '<div class="hlp-ctl"><button class="btn-ghost" type="button" id="tvh-x">Export Excel</button></div>');
  x.rep(K, kpis('<div><small id="tvh-tl">Trips · last 6 months</small><b class="num" data-tvk="h-n">0</b></div>', stat('Travel spend (est.)', 'h-s'), stat('People travelled', 'h-p'), '<div><small>Most visited</small><b class="num trv-el" data-tvk="h-v">-</b></div>'));
  x.rep('<span class="chip na nodot">0 shown</span>', '<span class="chip na nodot" id="tvh-c">0 shown</span>');
  x.rep('<div class="mt-empty" id="tvh-empty">No trips in this period.</div>', '<div id="tvh-l"></div>');
});
view('view-tv-admin', x => {
  x.rep(/<p class="mt-note">Summary tiles[\s\S]*?<\/p>/, '');
  x.rep(/<div class="tbl-wrap trv-q">[\s\S]*?<\/table><\/div>/, '<div id="tva-l"></div>');
});
view('view-tv-req', x => x.rep('<a class="btn-ghost" href="#tv-admin">', '<a class="btn-ghost" id="tvr-back" href="#tv-admin">'));

// ---------- script ----------
const s = h.indexOf('/* ---------- Travel module pages (read from the live app'), e = h.indexOf('/* ---------- Tasks & Projects pages (read from the live app'); must(s > 0 && e > s, 'script');
const old = h.slice(s, e), qe = old.indexOf('\n  ];\n') + 6, rq = old.match(/\n  const RQ = .*;\n/); must(qe > 6 && rq, 'data');
h = h.slice(0, s) + old.slice(0, qe) + rq[0] + '\n' + fs.readFileSync(path.join(__dirname, 'fix164-travel.js'), 'utf8') + h.slice(e);

// ---------- CSS ----------
rep1('.trv-row.r4{grid-template-columns:1fr 1fr 160px 2fr}\n.trv-row.r3{grid-template-columns:1fr 160px 3fr}\n.trv-row.r1{grid-template-columns:1fr}', '.trv-row.r4{grid-template-columns:1fr 1fr 160px 2fr 28px}\n.trv-row.r3{grid-template-columns:1fr 160px 3fr 28px}\n.trv-row.r1{grid-template-columns:1fr 28px}\n.trv-row .hr2-ico{align-self:center}\n.trv-row .hr2-ico[hidden]{display:none}\n.trv-row:has([data-tvdel][hidden]).r4{grid-template-columns:1fr 1fr 160px 2fr}\n.trv-row:has([data-tvdel][hidden]).r3{grid-template-columns:1fr 160px 3fr}\n.trv-row:has([data-tvdel][hidden]).r1{grid-template-columns:1fr}', 'rows');
rep1('/* Travel overview (fix163) */', `/* Pager (fix164): shared, for any list that can grow */
.pgr{display:flex;align-items:center;gap:16px;flex-wrap:wrap;font-size:var(--fs-12);font-weight:var(--fw-medium);color:var(--muted)}
.pgr[hidden],.pgr:empty{display:none}
.pgr nav{display:flex;align-items:center;gap:4px;margin-left:auto}
.pgr nav button{min-width:30px;height:30px;padding:0 8px;border:1px solid transparent;border-radius:var(--r-8);background:none;font:var(--fw-semibold) var(--fs-12) var(--font);color:var(--text);cursor:pointer;display:inline-grid;place-items:center}
.pgr nav button:hover:not(:disabled){background:var(--surface-2);color:var(--ink)}
.pgr nav button.on{background:var(--pale);color:var(--accent-ink)}
.pgr nav button:disabled{opacity:.35;cursor:default}
.pgr nav button .i{width:14px;height:14px}
.pgr nav button:first-child .i{transform:rotate(180deg)}
.pgr nav i{font-style:normal;color:var(--faint)}
.pgr-size{display:flex;align-items:center;gap:6px}
.pgr-size select{height:30px;padding:0 6px;border:1px solid var(--border);border-radius:var(--r-8);background:var(--surface);font:var(--fw-medium) var(--fs-12) var(--font);color:var(--ink)}
/* Travel lists (fix164) */
.trv-l{display:flex;flex-direction:column;gap:14px;min-width:0;scroll-margin-top:70px}
.trv-l .tbl-wrap{max-height:none}
.trv-l .tbl-wrap[hidden],.trv-l .mt-empty[hidden],.trv-l .btn-ghost[hidden]{display:none}
.trv-t{table-layout:fixed}
.mtv .trv-t td.r:last-child{padding-right:12px !important}
.trv-t td{overflow-wrap:anywhere}
.trv-t .trv-st{flex-wrap:wrap}
#tva-l td{vertical-align:top}
.trv-l .trv-t td.r.num,.trv-l .trv-t th.r:not(:last-child){padding-right:24px}
.trv-l .trv-it i{margin-left:4px}
.trv-bl{list-style:none;margin:0;padding:0;border-top:1px solid var(--line)}
.trv-bl li{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:8px 0;border-bottom:1px solid var(--line);font-size:var(--fs-12-5);color:var(--text)}
.trv-bl .chip{flex:none}
.trv-el{display:block;min-width:0;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.trv-el.b{font-size:var(--fs-13);font-weight:var(--fw-semibold);color:var(--ink)}
.trv-it.pp-chk span{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;min-width:0}
#tvo-now .tm-pg a>span,#view-tv-on .tm-pg a>span{flex:1;min-width:0}
.trv-all{grid-column:1/-1}
#view-tv-req h1{overflow-wrap:anywhere}
/* Travel overview (fix163) */`, 'css');
must(h.includes('grid-template-columns:152px minmax(0,1fr) 20px'), 'hb'); h = h.replace('grid-template-columns:152px minmax(0,1fr) 20px', 'grid-template-columns:152px minmax(0,1fr) minmax(20px,max-content)');
fs.writeFileSync(F, h); console.log('fix164 ok', F);
