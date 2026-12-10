// fix162 (user request 10 Dec 2026): Travel > Admin > Booking queue: "Open" now opens the request detail page, as on live
// (/travel/<id>): status strip, Trip details, HOD and Founder approval, Booking, Timeline. One page (#view-tv-req), one
// link per request (#tv-req-TR-...). Queue refreshed from live: 30 requests (2 new). Data read on 10 Dec 2026
// (tools/fix162-data.txt, times in UTC, shown in IST); people are Employee N / Founder A, B / Booking desk, emails masked.
const fs = require('fs'), path = require('path');
const F = process.argv[2] || 'mms-home.html';
let h = fs.readFileSync(F, 'utf8');
if (h.includes('id="view-tv-req"')) { console.log('fix162 already applied'); process.exit(1); }
const must = (c, m) => { if (!c) { console.error('fix162: ' + m); process.exit(2); } };
const rep1 = (a, b, l) => { must(h.split(a).length === 2, 'expected once: ' + l); h = h.replace(a, () => b); };

// ---------- data ----------
const ist = s => { const d = new Date(Date.parse(s.replace(' ', 'T') + 'Z') + 330 * 6e4).toISOString(); return `${d.slice(8,10)}/${d.slice(5,7)}/${d.slice(0,4)}, ${d.slice(11,19)}`; };
const R = {};
for (const l of fs.readFileSync(path.join(__dirname, 'fix162-data.txt'), 'utf8').trim().split('\n')) {
  const c = l.split('|'); must(c.length === 11, 'cols ' + c.length + ' ' + l);
  const ap = /^\d+$/.test(c[3]) ? 'Employee ' + c[3] : 'Founder ' + c[3];
  R[c[0]] = [+c[1], +c[2], ap, c[4], ist(c[5]), ist(c[6]), c[7], c[8], c[9], c[10] ? c[10].split(';').map(x => { const i = x.indexOf('~'); return [ist(x.slice(0, i)), x.slice(i + 1)]; }) : []];
}
must(Object.keys(R).length === 30, 'rows');
must(!/[—–]/.test(JSON.stringify(R)), 'dash');

// ---------- queue: 2 new requests, live order ----------
const last = "['Property stay','Udaipur Select Haridasji · 2026-11-23 - 2026-11-30 · meals at property',0,'']]],\n";
rep1(last, last + `    ['Employee 428','Engineering','TR-202612-104','1d','Jaipur','2026-12-07 - 2026-12-08',null,null,null],
    ['Employee 428','Engineering','TR-202612-105','2d','Rishikesh','2026-12-08 - 2026-12-17',null,null,null],\n`, 'queue');
const a = h.indexOf("    ['Employee 60','Sales - B2B','TR-202609-136'"), b = h.indexOf("    ['Employee 61','Sales - B2B','TR-202609-135'"), e = h.indexOf("    ['Employee 48','Business Controller','TR-202610-105'");
must(a > 0 && a < b && b < e, 'order'); h = h.slice(0, a) + h.slice(b, e) + h.slice(a, b) + h.slice(e);
rep1('live /travel/admin, 28 cards', 'live /travel/admin, 30 cards', 'comment');
h = h.split('data-tvq="all">28<').join('data-tvq="all">30<').split('data-tvq="legacy">9<').join('data-tvq="legacy">11<');
rep1('<button class="btn-ghost sm" type="button" data-nd="request detail page">Open<svg class="i ic-s"><use href="#arrow"/></svg></button>', '<a class="btn-ghost sm" href="#tv-req-${q[2]}">Open<svg class="i ic-s"><use href="#arrow"/></svg></a>', 'open');

// ---------- page ----------
const vs = h.indexOf('id="view-tv-admin"'), ve = h.indexOf('</main>\n', vs) + 8; must(vs > 0 && ve > vs, 'view');
h = h.slice(0, ve) + `
    <main class="content view mtv" id="view-tv-req" hidden>
      <section class="f-head">
        <div><div class="crumb">Travel <span>/</span> Admin <span>/</span> Request</div><h1 id="tvr-t"></h1></div>
        <div class="hlp-ctl"><a class="btn-ghost" href="#tv-admin">Back to Booking queue</a></div>
      </section>
      <div class="trv-new" id="tvr-b"></div>
    </main>
` + h.slice(ve);

// ---------- JS ----------
rep1("  /* Buttons for pages that do not exist in this mockup */\n  document.querySelectorAll('[id^=\"view-tv-\"]')", `  /* Request detail (live /travel/<id>, read 10 Dec 2026). Row: hotel required, days notice, approver, route, created, decided, purpose, notes, note to requester, [[time, what (* = booking update)]] */
  const RQ = ${JSON.stringify(R)};
  const rqOpen = () => {
    const id = (location.hash.match(/^#tv-req-(.+)$/) || [])[1]; if(!id) return;
    const q = Q.find(x => x[2] === id), r = RQ[id]; if(!q || !r){ location.hash = 'tv-admin'; return; }
    const [hotel, days, ap, rt, t1, t2, purp, notes, toReq, ev] = r, [dep, ret] = q[5].split(' - ');
    const route = {F:'Requester is a department head reporting to the Founder → routed to Founder', H:'Requester heads their department/property → routed to ' + ap,
      D:'Within department limit → routed to department head ' + ap, S:'Reporting manager is the department head → single approval',
      L:'Above department limit (' + inr(q[7]) + ' > ₹5,000) → routed to ' + ap}[rt];
    const upd = ev.filter(x => x[1][0] === '*').pop(), ic = n => '<svg class="i ic-s"><use href="#' + n + '"/></svg>';
    const tl = [[t1, 'Create', q[0], route], [t2, 'L2 approve', ap, toReq], ...ev.map(x => x[1][0] === '*' ? [x[0], 'Book update', 'Booking desk', x[1].slice(1)] : [x[0], 'Arrangement done', 'Booking desk', x[1]])];
    const kv = (k, v, w) => '<div' + (w ? ' class="w"' : '') + '><dt>' + k + '</dt><dd>' + (v === null || v === undefined || v === '' ? '-' : esc(v)) + '</dd></div>';
    const appr = (n, t, st, at, note) => '<section class="card panel"><div class="mod-h"><div><small class="trv-bh">' + n + '</small><h3>' + t + '</h3><p>' + esc(ap) + ' · ••••@moustachescapes.com · decided ' + at + '</p></div><span class="chip ' + (st === 'Approved' ? 'good' : 'na nodot') + '">' + st + '</span></div>'
      + (note ? '<p class="trv-rnote"><b>To requester:</b> ' + esc(note) + '</p>' : '') + '</section>';
    const bk = (n, on) => '<span class="chip ' + (on ? 'good' : 'na') + ' nodot">' + (on ? ic('check') : '') + n + '</span>';
    $('#tvr-t').textContent = id + ' · ' + q[4];
    $('#tvr-b').innerHTML = '<section class="card panel trv-rst"><span class="chip good">Approved</span>' + (q[3] ? '<span class="chip act">Late (' + q[3] + ' notice)</span>' : '')
      + '<span class="muted">' + esc(q[0]) + ' · ' + esc(q[1]) + ' · submitted ' + t1.slice(6, 10) + '-' + t1.slice(3, 5) + '-' + t1.slice(0, 2) + '</span></section>'
      + '<div class="trv-main"><section class="card panel"><div class="mod-h"><h3>Trip details</h3></div><dl class="trv-kv">' + kv('Departure', dep) + kv('Return', ret) + kv('Transport', q[6]) + kv('Hotel', hotel ? 'Required' : '')
      + kv('Estimated budget', q[7] === null ? '' : inr(q[7])) + kv('Days notice', days + 'd') + kv('Purpose', purp, 1) + (notes ? kv('Notes', notes, 1) : '') + '</dl></section>'
      + appr('L1', 'HOD approval', 'Skipped', t1) + appr('L2', 'Founder approval', 'Approved', t2, toReq)
      + '<section class="card panel"><div class="mod-h"><div><h3>Booking</h3><p>Booking status (read-only).</p></div></div><div class="trv-st">' + bk('Flight', upd) + bk('Hotel', upd) + bk('Cab', 0) + '</div><dl class="trv-kv">' + kv('Booking references', upd ? upd[1].slice(1) : '', 1) + '</dl>'
      + (upd ? '<p class="mt-note">Last updated by Booking desk · ' + upd[0] + '</p>' : '') + '</section></div>'
      + '<section class="card panel"><div class="mod-h"><h3>Timeline</h3></div><ol class="trv-tl">' + tl.map(x => '<li><b>' + x[1] + '</b><span>' + esc(x[2]) + ' · <span class="num">' + x[0] + '</span></span>' + (x[3] ? '<q>' + esc(x[3]) + '</q>' : '') + '</li>').join('') + '</ol></section>';
  };
  addEventListener('hashchange', rqOpen); rqOpen();

  /* Buttons for pages that do not exist in this mockup */
  document.querySelectorAll('[id^="view-tv-"]')`, 'js');

// ---------- routing ----------
rep1("'tv-admin':'view-tv-admin'}", "'tv-admin':'view-tv-admin', 'tv-req':'view-tv-req'}", 'views');
rep1("'tv-admin':'MMS Travel Booking queue'", "'tv-admin':'MMS Travel Booking queue', 'tv-req':'MMS Travel Request'", 'title');
rep1("function route(){\n  const h = location.hash.slice(1);", "function route(){\n  const h = location.hash.slice(1).replace(/^tv-req-.+/, 'tv-req');", 'route');
rep1("const on = a.dataset.fv === h; a.classList", "const on = a.dataset.fv === (h === 'tv-req' ? 'tv-admin' : h); a.classList", 'nav');

// ---------- CSS ----------
rep1('/* Tasks & Projects module pages (reuse', `/* Travel request detail (fix162) */
.trv-rst{grid-column:1/-1;flex-direction:row;flex-wrap:wrap;align-items:center;gap:8px}
#view-tv-req .trv-bh{display:block}
#view-tv-req .chip .i{color:inherit}
.trv-kv{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px 16px;margin:0}
.trv-kv .w{grid-column:1/-1}
.trv-kv dt{font-size:var(--fs-12);font-weight:var(--fw-medium);color:var(--muted)}
.trv-kv dd{margin:2px 0 0;font-size:var(--fs-13);font-weight:var(--fw-medium);color:var(--ink);overflow-wrap:anywhere}
.trv-rnote{margin:0;padding:8px 12px;border-radius:var(--r-10);background:var(--surface-2);font-size:var(--fs-12-5);color:var(--text)}
.trv-tl{list-style:none;margin:0;padding:0;display:flex;flex-direction:column}
.trv-tl li{position:relative;display:flex;flex-direction:column;gap:2px;padding:0 0 14px 18px;font-size:var(--fs-12);color:var(--muted)}
.trv-tl li::before{content:"";position:absolute;left:0;top:5px;width:8px;height:8px;border-radius:var(--r-round);background:var(--icon-blue)}
.trv-tl li:not(:last-child)::after{content:"";position:absolute;left:3px;top:16px;bottom:-3px;width:2px;background:var(--border)}
.trv-tl li:last-child{padding-bottom:0}
.trv-tl b{font-size:var(--fs-13);font-weight:var(--fw-semibold);color:var(--ink)}
.trv-tl q{color:var(--text);overflow-wrap:anywhere}
/* Tasks & Projects module pages (reuse`, 'css');
fs.writeFileSync(F, h); console.log('fix162 ok', F);
