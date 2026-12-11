// fix183 (user request 11 Dec 2026): mms-travel.html, the Travel module in a file of its own, with the approved changes.
// Reads mms-home.html and never writes to it.  Run once:  node tools/fix183-travel.js   (--force rebuilds)
const fs = require('fs'), OUT = 'mms-travel.html';
if (fs.existsSync(OUT) && process.argv[2] !== '--force') { console.log(OUT + ' already exists'); process.exit(1); }
const src = fs.readFileSync('mms-home.html', 'utf8');
const die = m => { console.error('fix183: ' + m); process.exit(2); };
const cut = (a, b, from = 0) => { const i = src.indexOf(a, from); if (i < 0) die('start ' + a); const j = src.indexOf(b, i); if (j < 0) die('end ' + b); return src.slice(i, j); };

/* ---- 1. Take only what Travel needs ---- */
const head = src.slice(0, src.indexOf('    <nav class="nav">')).replace('<title>MMS Home Redesign</title>', '<title>MMS Travel</title>');
const nav = '    <nav class="nav">\n' + cut('      <a href="#tv-overview" class="parent"', '      <a href="#tk-overview" class="parent"') + '    </nav>\n  </aside>\n\n';
const top = cut('  <div class="main">\n    <header class="top">', '    <main class="content view" id="view-home">');
const views = cut('    <main class="content view mtv" id="view-tv-overview"', '    <main class="content view mtv" id="view-tk-overview"');
const helpers = cut("window.MS = {", 'const RANK = ');
const JS = src.indexOf('window.MS = {'), sec = (a, b) => cut('/* ---------- ' + a, '/* ---------- ' + b, JS);
const trv = sec('Travel module pages', 'Tasks & Projects pages'), prop = sec('fix152 + fix153', 'fix153: top bar'), search = sec('fix153: top bar', 'v2-01'),
  tabs = sec('v2-01 + v2-04', 'fix76'), rail = sec('fix175: sidebar', 'fix173: one shared'), cal = sec('fix173: one shared', 'fix80'), theme = cut('/* ---------- Theme toggle', 'renderPulse(); renderPortals(); route();', JS);
const router = `/* ---------- Page routing ---------- */
const VIEWS = ['tv-overview', 'tv-my', 'tv-on', 'tv-hist', 'tv-new', 'tv-admin', 'tv-req'];
const pageOf = () => location.hash.slice(1).replace(/^tv-req-.+/, 'tv-req');
if(!VIEWS.includes(pageOf())) history.replaceState(null, '', '#tv-overview');
function route(){
  const h = pageOf(); if(!VIEWS.includes(h)){ location.replace('#tv-overview'); return; }
  VIEWS.forEach(v => document.getElementById('view-' + v).hidden = v !== h);
  const l = $('.nav a[data-view="travel"]'); $('#travel-sub').hidden = false; l.setAttribute('aria-expanded', 'true'); l.querySelector('.caret use').setAttribute('href', '#chevd');
  const req = ['tv-my', 'tv-on', 'tv-hist', 'tv-new'].includes(h); $('#trvreq-sub').hidden = !req; $('[data-trvreq]').classList.toggle('pg-open', req);
  document.querySelectorAll('[data-fv]').forEach(a => { const on = a.dataset.fv === (h === 'tv-req' ? 'tv-admin' : h); a.classList.toggle('on', on); on ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'); });
  window.scrollTo(0, 0);
}
window.addEventListener('hashchange', route);

`;
let h = head + nav + top + views + '  </div>\n</div>\n\n<script>\n' + helpers + '\n' + router + trv + prop + search + tabs + rail + cal + theme + 'route();\n</script>\n';

/* ---- 2. The changes ---- */
const rep = (a, b) => { const n = h.split(a).length - 1; if (n !== 1) die(n + ' of: ' + a.slice(0, 110)); h = h.replace(a, () => b); };

/* People. Sample names: the real ones come from the employee's account. */
rep("const TODAY = '2026-12-10', LIMIT = 5000;\n  const DAY = 864e5,", `const LIMIT = 5000;
  /* Sample names until the login is connected: read these from the employee's account instead. */
  const ACC = {dept:'IT', mgr:'Rohan Mehta', head:'Priya Nair', desk:'Arjun Singh'};
  const NOW = new Date(), TODAY = [NOW.getFullYear(), NOW.getMonth() + 1, NOW.getDate()].map(n => String(n).padStart(2, '0')).join('-');
  const LASTDAY = new Date(Date.UTC(NOW.getFullYear() + 1, NOW.getMonth(), NOW.getDate())).toISOString().slice(0, 10);   /* dates can be picked up to one year ahead */
  const DAY = 864e5,`);
rep("const mgr = 'Employee ' + int(43, 60), head = pick(['Founder A','Founder B']),", "const mgr = (x => mine ? ACC.mgr : x)('Employee ' + int(43, 60)), head = (x => mine ? ACC.head : x)(pick(['Founder A','Founder B'])),");
rep("const ev = [[t1, 'Create', emp, budget > LIMIT", "const ev = [[t1, 'Create', emp, mine ? 'Sent to ' + mgr : budget > LIMIT");
rep("{ const d = [...document.querySelectorAll('#view-mp-profile dt')].find(x => x.textContent.trim() === 'Department'); $('#tvn-dept').defaultValue = d ? d.nextElementSibling.textContent.trim() : ''; }", "$('#tvn-dept').defaultValue = ACC.dept;");
rep("l1:['Pending', 'Reporting manager', ''], l2:['Waiting for L1', 'Department head', '']", "l1:['Pending', ACC.mgr, ''], l2:['Waiting for L1', ACC.head, '']");
rep("'Sent to your reporting manager']]};", "'Sent to ' + ACC.mgr]]};");
rep("' sent to your reporting manager (mock only, nothing is saved).'", "' sent to ' + ACC.mgr + ' (mock only, nothing is saved).'");
rep('<ol><li class="on">Your reporting manager</li><li>Department head</li><li id="tvs-last">Done - nothing to book</li></ol>', '<ol><li class="on"><span><b id="tvs-mgr"></b><small>Reporting manager</small></span></li><li><span><b id="tvs-head"></b><small>Department head</small></span></li><li><span id="tvs-last"></span></li></ol>');
rep("$('#tvs-last').textContent = t.length ? 'Booking desk' : 'Done - nothing to book';", "$('#tvs-mgr').textContent = ACC.mgr; $('#tvs-head').textContent = ACC.head; $('#tvs-last').innerHTML = t.length ? '<b>' + esc(ACC.desk) + '</b><small>Booking desk</small>' : 'Done - nothing to book';");
rep("<td>${el(waits(r))}</td><td>${open2(r) ? prog(r) : '-'}</td>", "<td>${who(r)}</td><td>${open2(r) ? prog(r) : '-'}</td>");
rep("  const open2 = r =>", "  const who = r => { const w = waits(r), n = {'Reporting manager': r.l1[1], 'Department head': r.l2[1], 'Booking desk': ACC.desk}[w]; return n ? el(n, 'nm') + el(w, 'muted') : w; };\n  const open2 = r =>");
rep("const appr = (n, t, l, note) => `<section class=\"card panel\"><div class=\"mod-h\"><div><small class=\"trv-bh\">${n}</small><h3>${t}</h3><p>${esc(l[1])} · ••••@moustachescapes.com${l[2] ? ' · decided ' + l[2] : ''}</p></div>${chip(l[0])}</div>${note ? `<p class=\"trv-rnote\"><b>To requester:</b> ${long(note)}</p>` : ''}</section>`;",
  "const appr = (n, l, note) => `<section class=\"card panel\"><div class=\"mod-h\"><div><small class=\"trv-bh\">${n}</small><h3>${esc(l[1])}</h3><p>${n === 'L1' ? 'Reporting manager' : /^Founder/.test(l[1]) ? 'Founder' : 'Department head'}${l[2] ? ' · decided ' + l[2] : ''}</p></div>${chip(l[0])}</div>${note ? `<p class=\"trv-rnote\"><b>${l[0] === 'Rejected' ? 'Reason' : 'To requester'}:</b> ${long(note)}</p>` : ''}${r.status === 'Pending' && l[0] === 'Pending' ? DECIDE : ''}</section>`;\n    const why = (r.ev.find(x => / reject$/.test(x[1])) || [])[3];");
rep("${appr('L1', 'HOD approval', r.l1)}${appr('L2', 'Founder approval', r.l2, r.toReq)}", "${appr('L1', r.l1, r.l1[0] === 'Rejected' ? why : '')}${appr('L2', r.l2, r.l2[0] === 'Rejected' ? why : r.toReq)}");
rep("<div><h3>Booking</h3><p>Booking status (read-only).</p></div>", "<div><small class=\"trv-bh\">Booking</small><h3>${esc(ACC.desk)}</h3><p>Booking desk</p></div>");

/* Approve and Reject */
rep("  const rqOpen = () => {", `  const DECIDE = \`<div class="trv-dec"><div class="hlp-ctl" data-decb><button class="btn-solid" type="button" data-ok>Approve</button><button class="btn-ghost" type="button" data-no>Reject</button></div>
    <form class="pp-form" data-nof hidden novalidate><label class="fld"><span>Reason for rejecting </span><textarea rows="2" maxlength="300" placeholder="The employee will see this"></textarea></label><div class="hlp-ctl"><button class="btn-solid" type="submit">Reject request</button><button class="btn-ghost" type="button" data-nox>Cancel</button></div></form></div>\`;
  /* L1 (reporting manager), then L2 (department head), then the booking desk */
  const decide = (ok, why) => { const r = byId.get(decodeURIComponent(location.hash.slice(8))); if(!r || r.status !== 'Pending') return;
    const first = r.l1[0] === 'Pending', l = first ? r.l1 : r.l2, n = new Date(), p = x => String(x).padStart(2, '0'), at = dmy(TODAY) + ', ' + p(n.getHours()) + ':' + p(n.getMinutes()) + ':' + p(n.getSeconds());
    l[0] = ok ? 'Approved' : 'Rejected'; l[2] = at; r.ev.push([at, (first ? 'L1' : 'L2') + (ok ? ' approve' : ' reject'), l[1], why || '']);
    if(!ok){ r.status = 'Rejected'; if(first) r.l2[0] = 'Not needed'; } else if(first) r.l2[0] = 'Pending'; else r.status = 'Approved';
    counts(); overview(); myPages(); qL.load(); rqOpen();
    say(!ok ? r.id + ' rejected.' : first ? r.id + ' approved. Now with ' + r.l2[1] + '.' : r.id + ' approved.' + (queue(r) ? ' Sent to the booking desk.' : '')); };
  const rqOpen = () => {`);
rep("  $('#tvr-b').addEventListener('click', e => { const b = e.target.closest('button'); if(!b) return;\n", `  $('#tvr-b').addEventListener('submit', e => { e.preventDefault(); const t = $('textarea', e.target), v = t.value.trim(); if(!v){ say('Enter a reason for rejecting.'); t.focus(); return; } decide(false, v); });
  $('#tvr-b').addEventListener('click', e => { const b = e.target.closest('button'); if(!b) return;
    if('ok' in b.dataset) return decide(true);
    if('no' in b.dataset || 'nox' in b.dataset){ const d = b.closest('.trv-dec'), on = 'no' in b.dataset; $('[data-decb]', d).hidden = on; $('[data-nof]', d).hidden = !on; $(on ? 'textarea' : '[data-no]', d).focus(); return; }
`);

/* Overview: Awaiting approval opens only the pending requests, the other links open the full list */
rep("  $('#tvo-all').addEventListener('click',", "  $('#view-tv-overview').addEventListener('click', e => { const a = e.target.closest('a[href=\"#tv-my\"]'); if(!a) return; myL.reset(); if($('[data-tvk=\"await\"]', a)) myL.filter('st', 'Pending'); });\n  $('#tvo-all').addEventListener('click',");

/* Still to arrange: trips that are over are left out */
rep("todo = qs.filter(r => !done(r)).sort(byNext)", "todo = qs.filter(r => !done(r) && cur(r)).sort(byNext)");
rep("set('done', qs.length - todo.length);", "set('done', qs.filter(done).length);");
rep("v === 'done' ? done(r) : !done(r)}", "v === 'done' ? done(r) : !done(r) && cur(r)}");

/* Flight, Hotel and Cab badges follow what the booking desk has ticked */
rep("b = r.bk || {}, T = 6", "all = k => { const l = r.items.filter(i => k.test(i.k)); return l.length > 0 && l.every(i => i.done); },\n      b = r.items ? {...r.bk, f: all(/Ticket/), h: all(/stay|hotel/i), c: all(/Cab/)} : r.bk || {}, T = 6");
rep("${bk('Flight', b.f)}", "${bk(!r.mode || /Flight/.test(r.mode) ? 'Flight' : 'Ticket', b.f)}");

/* Dates */
rep(" f.querySelectorAll('input[type=date]').forEach(i => i.max = '2099-12-31');", "");
rep("    const rt = $('#tvn-ret'); if(rt.min !== val('tvn-dep')) rt.min = val('tvn-dep');   /* only on a change: setting it again clears a half-typed date */", `    const lim = (i, a, b) => { if(i.min !== a) i.min = a; if(i.max !== b) i.max = b; }, [lo, hi] = rowDates();   /* only on a change: setting it again clears a half-typed date */
    lim($('#tvn-dep'), TODAY, LASTDAY); lim($('#tvn-ret'), val('tvn-dep') || TODAY, LASTDAY);
    f.querySelectorAll('.trv-row').forEach(r => { const [a, b] = r.querySelectorAll('input[type=date]'); if(a) lim(a, lo, hi); if(b) lim(b, a.value > lo ? a.value : lo, hi); });`);
rep("  const sync = () => {\n    byOpts();", `  /* Bookings: from the day before departure (an overnight train) to the return date, or to one year ahead when there is no return */
  const rowDates = () => { const d = val('tvn-dep'), lo = d ? addD(d, -1) : TODAY; return [lo < TODAY ? TODAY : lo, val('tvn-ret') || LASTDAY]; };
  const sync = () => {
    byOpts();`);
rep("    if(val('tvn-bud') && !(+val('tvn-bud') >= 0", `    const full = s => { const [y, m, d] = s.split('-'); return d + '/' + m + '/' + y; };
    if(val('tvn-dep') < TODAY) return bad('tvn-dep', 'Departure cannot be in the past.');
    if(val('tvn-dep') > LASTDAY) return bad('tvn-dep', 'Departure can be up to one year ahead, ' + full(LASTDAY) + '.');
    if(val('tvn-ret') > LASTDAY) return bad('tvn-ret', 'Return can be up to one year ahead, ' + full(LASTDAY) + '.');
    if(val('tvn-bud') && !(+val('tvn-bud') >= 0`);
rep("    const items = booked();\n", `    const [lo, hi] = rowDates();
    for(const o of f.querySelectorAll('[data-tvo]:checked')) for(const row of f.querySelectorAll(\`[data-tvb="\${o.dataset.tvo}"] .trv-row\`)){ const [a, b] = row.querySelectorAll('input[type=date]'), out = i => i && i.value && (i.value < lo || i.value > hi);
      const i = out(a) ? a : out(b) ? b : b && a.value && b.value && b.value < a.value ? b : null; if(!i) continue;
      say(out(i) ? {tick:'Ticket', stay:'Stay', cab:'Cab'}[o.dataset.tvo] + ' date must be between ' + full(lo) + ' and ' + full(hi) + '.' : 'Check-out cannot be before check-in.'); i.focus({preventScroll: true}); i.scrollIntoView({block: 'center'}); return; }
    const items = booked();
`);
/* Calendar: no stepping past the allowed dates, and only the allowed years are listed */
rep("nav = (n, c) => `<button type=\"button\" class=\"cal-nv ${c}\" data-cal=\"${n}\"", "edge = n => { const b = n === 'prev', d = mode === 'day' ? new Date(y, m + (b ? 0 : 1), b ? 0 : 1) : mode === 'month' ? new Date(b ? y - 1 : y + 1, b ? 11 : 0, b ? 31 : 1) : new Date(b ? y0 - 1 : y0 + 12, b ? 11 : 0, b ? 31 : 1); return off(isMonth() ? iso(d).slice(0, 7) : iso(d)); },\n      nav = (n, c) => `<button type=\"button\" class=\"cal-nv ${c}\"${edge(n) ? ' disabled' : ''} data-cal=\"${n}\"");
rep("else body = '<div class=\"cal-g wide\">' + Array.from({length: 12}, (_, i) => {", "else body = '<div class=\"cal-g wide\">' + Array.from({length: 12}, (_, i) => { if(lo() && hi() && off(String(y0 + i).padStart(4, '0'))) return '';");
rep("y0 + ' to ' + (y0 + 11);", "lo() && hi() ? Math.max(y0, +lo().slice(0, 4)) + ' to ' + Math.min(y0 + 11, +hi().slice(0, 4)) : y0 + ' to ' + (y0 + 11);");
rep("pop.querySelector(`[data-cal=${a}]`).focus(); }", "const n = pop.querySelector(`[data-cal=${a}]`); (n.disabled ? pop.querySelector('.cal-c[tabindex=\"0\"]') : n).focus(); }");

/* Styles */
rep('</style>', `/* ---------- fix183: Travel file ---------- */
.trv-dec{margin-top:4px;padding-top:12px;border-top:1px solid var(--border)}
.trv-dec form{display:flex;flex-direction:column;align-items:stretch;gap:12px}
.trv-dec form[hidden],.trv-dec .hlp-ctl[hidden]{display:none}
.trv-chain li{align-items:flex-start}
.trv-chain li::before{margin-top:6px;flex:none}
.trv-chain li b,.trv-chain li small{display:block}
.trv-chain li b{font-weight:var(--fw-semibold)}
.cal-nv:disabled{opacity:.35;cursor:default}
.side > .nav{flex:1}
</style>`);
fs.writeFileSync(OUT, h); console.log('fix183 ok', OUT, (h.length / 1024).toFixed(0) + ' KB');
