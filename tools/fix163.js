// fix163 (user request 10 Dec 2026): Travel > Overview. On live MS, Overview and My requests open the same page, so there
// is no real overview. This builds one: all-request totals, what is still to be arranged, who is travelling, my travel,
// and requests by month, department and destination. Every number is worked out from the live Booking queue (read 10 Dec).
const fs = require('fs');
const F = process.argv[2] || 'mms-home.html';
let h = fs.readFileSync(F, 'utf8');
if (h.includes('id="tvo-open"')) { console.log('fix163 already applied'); process.exit(1); }
const must = (c, m) => { if (!c) { console.error('fix163: ' + m); process.exit(2); } };
const rep1 = (a, b, l) => { must(h.split(a).length === 2, 'expected once: ' + l); h = h.replace(a, () => b); };

const vs = h.indexOf('    <main class="content view mtv" id="view-tv-overview"'), ve = h.indexOf('</main>', vs); must(vs > 0 && ve > vs, 'view');
const go = (href, b, s, k) => `<a href="${href}"><span><b>${b}</b><small>${s}</small></span><b class="num tvo-n"${k}</b></a>`;
h = h.slice(0, vs) + `    <main class="content view mtv" id="view-tv-overview" hidden>
      <section class="f-head">
        <div><div class="crumb">Travel <span>/</span> Overview</div><h1>Travel overview</h1><p class="mt-note">All travel requests at a glance, from the Booking queue · 10 Dec 2026</p></div>
        <div class="hlp-ctl"><a class="btn-solid" href="#tv-new"><svg class="i ic-s"><use href="#plus"/></svg>New travel request</a></div>
      </section>
      <div class="hlp-kpis card">
        <div><small>Total requests</small><b class="num" data-tvq="all">30</b></div>
        <div><small>Travelling now</small><b class="num" id="tvo-kn">0</b></div>
        <div><small>Still to arrange</small><b class="num hr-w" data-tvq="open">18</b></div>
        <div><small>All arranged</small><b class="num ok" data-tvq="done">12</b></div>
        <div><small>Estimated budget</small><b class="num" id="tvo-kb">-</b></div>
      </div>
      <div class="mt-g21">
        <section class="card panel" aria-labelledby="tvo-o-h">
          <div class="mod-h"><div><h3 id="tvo-o-h"><svg class="i"><use href="#clock"/></svg>Still to arrange</h3><p>Newest departures first</p></div><a class="link" href="#tv-admin">See all <span data-tvq="open">18</span><svg class="i ic-s"><use href="#chev"/></svg></a></div>
          <div class="tbl-wrap"><table class="compact"><thead><tr><th>Employee</th><th>Trip</th><th>Dates</th><th>Bookings</th><th></th></tr></thead><tbody id="tvo-open"></tbody></table></div>
        </section>
        <div class="tvo-col">
          <section class="card panel" aria-labelledby="tvo-n-h"><div class="mod-h"><h3 id="tvo-n-h"><svg class="i"><use href="#plane"/></svg>Travelling now</h3></div><div id="tvo-now"></div></section>
          <section class="card panel" aria-labelledby="tvo-m-h">
            <div class="mod-h"><h3 id="tvo-m-h"><svg class="i"><use href="#user"/></svg>My travel</h3><a class="link" href="#tv-my">My requests<svg class="i ic-s"><use href="#chev"/></svg></a></div>
            <div class="tm-pg">
              ${go('#tv-my', 'Active requests', 'Raised by you and not closed yet', ' data-tvk="active">0')}
              ${go('#tv-my', 'Awaiting approval', 'With your manager or department head', ' data-tvk="await">0')}
              ${go('#tv-on', 'On travel now', 'Your current and upcoming trips', '>0')}
              ${go('#tv-hist', 'Trips this year', 'Your past trips', '>0')}
            </div>
          </section>
        </div>
      </div>
      <div class="mt-g3 tvo-g">
        <section class="card panel" aria-labelledby="tvo-c1"><div class="mod-h"><div><h3 id="tvo-c1"><svg class="i"><use href="#trend"/></svg>Requests by month</h3><p>2026</p></div></div><div class="tvo-cols" id="tvo-mon"></div></section>
        <section class="card panel" aria-labelledby="tvo-c2"><div class="mod-h"><div><h3 id="tvo-c2"><svg class="i"><use href="#users"/></svg>Requests by department</h3><p>Top 5</p></div></div><div class="tvo-hb" id="tvo-dep"></div></section>
        <section class="card panel" aria-labelledby="tvo-c3"><div class="mod-h"><div><h3 id="tvo-c3"><svg class="i"><use href="#pin"/></svg>Most visited places</h3><p>Top 5 · a two-city trip counts for both</p></div></div><div class="tvo-hb" id="tvo-dst"></div></section>
      </div>
    ` + h.slice(ve);
// icons that exist
const ok = id => h.includes(`<symbol id="${id}"`);
for (const [w, alts] of [['user', ['me', 'users']], ['pin', ['map', 'building', 'plane']]]) if (!ok(w)) { const alt = alts.find(ok); must(alt, 'icon ' + w);
  const s = h.indexOf('id="view-tv-overview"'), e = h.indexOf('</main>', s); h = h.slice(0, s) + h.slice(s, e).split(`href="#${w}"`).join(`href="#${alt}"`) + h.slice(e); }

rep1("    document.querySelectorAll('[data-tvq]').forEach(b => b.textContent = c[b.dataset.tvq]); };", "    c.open = c.legacy + c.prog; document.querySelectorAll('[data-tvq]').forEach(b => b.textContent = c[b.dataset.tvq]); overview(); };", 'counts');
rep1("  const counts = () => { const c = {all: Q.length, legacy: 0, prog: 0, done: 0};", `  /* Overview: everything is worked out from the Booking queue rows (as of the day they were read) */
  const overview = () => {
    const TODAY = '2026-12-10', dates = q => { const [a, b] = q[5].split(' - '); return [a, b || a]; };
    const show = q => { const f = s => new Date(s + 'T00:00').toLocaleDateString('en-GB', {day:'2-digit', month:'short'}), [a, b] = dates(q); return a === b ? f(a) : f(a) + ' to ' + f(b); };
    const tally = list => { const m = new Map(); list.forEach(x => m.set(x, (m.get(x) || 0) + 1)); return [...m].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])); };
    const now = Q.filter(q => dates(q)[0] <= TODAY && dates(q)[1] >= TODAY), open = Q.filter(q => !q[8] || !q[8].every(i => i[2])).sort((a, b) => dates(b)[0].localeCompare(dates(a)[0]));
    $('#tvo-kn').textContent = now.length; $('#tvo-kb').textContent = inr(Q.reduce((s, q) => s + (q[7] || 0), 0));
    $('#tvo-open').innerHTML = open.slice(0, 7).map(q => \`<tr><td><span class="nm">\${esc(q[0])}</span><br><span class="muted">\${esc(q[1])}</span></td><td><span class="nm">\${esc(q[4])}</span><br><span class="muted">\${q[2]}</span></td><td class="num">\${show(q)}</td><td>\${q[8] ? prog(q[8]) : '<span class="chip na nodot">Legacy request</span>'}</td><td class="r"><a class="btn-ghost sm" href="#tv-req-\${q[2]}">Open</a></td></tr>\`).join('') || '<tr><td colspan="5"><div class="mt-empty">Everything is arranged.</div></td></tr>';
    $('#tvo-now').innerHTML = now.length ? '<div class="tm-pg">' + now.map(q => \`<a href="#tv-req-\${q[2]}"><span><b>\${esc(q[0])} · \${esc(q[4])}</b><small>\${esc(q[1])} · \${show(q)}</small></span><svg class="i"><use href="#chev"/></svg></a>\`).join('') + '</div>' : '<div class="mt-empty">Nobody is travelling right now.</div>';
    const bars = l => { const top = l.slice(0, 5); return top.map(([n, c]) => \`<div><span>\${esc(n)}</span><div class="hbar"><span style="width:\${c / top[0][1] * 100}%"></span></div><b class="num">\${c}</b></div>\`).join(''); };
    $('#tvo-dep').innerHTML = bars(tally(Q.map(q => q[1])));
    $('#tvo-dst').innerHTML = bars(tally(Q.flatMap(q => q[4].split(/ [/&] /).map(s => s.replace(/\\(.*\\)| -$/g, '').trim().toLowerCase().replace(/^./, c => c.toUpperCase())))));
    const months = [['07','Jul'],['08','Aug'],['09','Sep'],['10','Oct'],['11','Nov'],['12','Dec']].map(([k, n]) => [n, Q.filter(q => q[2].slice(7, 9) === k).length]), max = Math.max(...months.map(m => m[1]));
    $('#tvo-mon').innerHTML = months.map(([n, c]) => \`<div><b class="num">\${c}</b><i style="height:\${c / max * 110}px"></i><small>\${n}</small></div>\`).join('');
  };
  const counts = () => { const c = {all: Q.length, legacy: 0, prog: 0, done: 0};`, 'overview js');

rep1('/* Travel request detail (fix162) */', `/* Travel overview (fix163) */
.tvo-col{display:flex;flex-direction:column;gap:10px;min-width:0}
.tvo-col>:last-child{flex:1}
.tvo-col>:last-child .tm-pg{flex:1;justify-content:space-between}
#view-tv-overview .tbl-wrap table td:last-child:has(.btn-ghost){padding-right:12px !important}
.tvo-g{align-items:stretch}
.tm-pg a .tvo-n{margin-left:auto;font-size:var(--fs-16)}
.tvo-hb{display:flex;flex-direction:column;gap:12px}
.tvo-hb>div{display:grid;grid-template-columns:152px minmax(0,1fr) 20px;align-items:center;gap:10px;font-size:var(--fs-12-5);color:var(--text)}
.tvo-hb b{text-align:right;font-weight:var(--fw-semibold);color:var(--ink)}
.tvo-hb .hbar span{background:var(--chart-1)}
.tvo-cols{flex:1;display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:12px;align-items:end;min-height:160px}
.tvo-cols>div{display:flex;flex-direction:column;align-items:center;gap:4px}
.tvo-cols i{width:100%;max-width:36px;min-height:2px;border-radius:var(--r-4) var(--r-4) 0 0;background:var(--chart-1)}
.tvo-cols b{font-size:var(--fs-12);font-weight:var(--fw-semibold);color:var(--ink)}
.tvo-cols small{font-size:var(--fs-12);color:var(--muted)}
/* Travel request detail (fix162) */`, 'css');
fs.writeFileSync(F, h); console.log('fix163 ok', F);
