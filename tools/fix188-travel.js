// fix188 (user request 11 Dec 2026): mms-travel.html works on phones and tablets. Up to 1100px the sidebar is a menu; up to 900px tables become cards; up to 720px everything is one column.
const fs = require('fs'), F = 'mms-travel.html';
let h = fs.readFileSync(F, 'utf8');
if (h.includes('/* ---------- fix188')) { console.log('fix188 already applied'); process.exit(1); }
const rep = (a, b) => { if (h.split(a).length !== 2) { console.error('fix188: ' + a); process.exit(2); } h = h.replace(a, () => b); };
rep('<title>MMS Travel</title>\n', '<title>MMS Travel</title>\n<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n');
rep('</style>\n\n<svg', `/* ---------- fix188: Travel on phones and tablets ---------- */
.nav-tg,.nav-bg,.trv-sortl{display:none}
/* phone and tablet: the sidebar is a menu that slides in */
@media (max-width:1100px){
.nav-tg{display:grid;place-items:center;flex:none;width:40px;height:40px;margin-left:-8px;border-radius:var(--r-10);color:var(--ink)}
.nav-tg .i{width:22px;height:22px}
.side{display:flex;position:fixed;inset:0 auto 0 0;z-index:50;width:min(280px,84vw);box-sizing:border-box;visibility:hidden;transform:translateX(-100%);transition:transform .2s ease,visibility .2s;overscroll-behavior:contain;padding-bottom:calc(16px + env(safe-area-inset-bottom,0px))}
.nav-open .side{visibility:visible;transform:none}
.nav-open .nav-bg{display:block;position:fixed;inset:0;z-index:49;background:color-mix(in srgb,var(--side) 60%,transparent)}
body:has(.nav-open){overflow:hidden}
.side .nav a{min-height:40px}
}
@media (prefers-reduced-motion:reduce){.side{transition:none}}
/* small tablet and phone: one main column, lists as cards, bigger things to tap */
@media (max-width:900px){
html{zoom:1}
.side{height:100vh;height:100dvh}
.mt-g21,.trv-new{grid-template-columns:minmax(0,1fr)}
.mt-g3{grid-template-columns:repeat(2,minmax(0,1fr))}
.mt-g3>:last-child{grid-column:1/-1}
.trv-sum{position:static}
[id^="view-tv-"] .btn-ghost.sm,.btn-solid,.btn-ghost,.pg-back{min-height:40px}
.fld select,.fld input,.trv-row input,.trv-row .fld select{height:44px}
.pgr nav button{min-width:40px;height:40px}
.pgr-size select{height:40px}
.tm-pg a{min-height:44px;box-sizing:border-box}
.mtv .tbl-wrap:has(>.trv-t){border:0;border-radius:0;overflow:visible;max-height:none}
.mtv .tbl-wrap[hidden]{display:none}
.trv-t{display:block;min-width:0}
.trv-t colgroup{display:none}
.trv-t thead{display:block;margin-bottom:10px}
.trv-t thead tr{display:flex;flex-wrap:wrap;align-items:center;gap:6px}
.trv-t thead th{position:static;width:auto;padding:0 !important;border:0;background:none}
.trv-t thead th:not(:has(button)){display:none}
:is(#view-tv-overview,#view-tv-my,#view-tv-hist,#view-tv-admin) .trv-t thead tr th{padding:0 !important}
.trv-t thead th button{margin:0;min-height:36px;padding:0 12px;border:1px solid var(--border);border-radius:var(--r-pill);background:var(--surface)}
.trv-t thead th[aria-sort] button{background:var(--pale);border-color:var(--icon-blue);color:var(--accent-ink)}
.trv-t tbody{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
.trv-t tbody tr{display:flex;flex-direction:column;gap:8px;padding:14px;border:1px solid var(--border);border-radius:var(--r-12);background:var(--surface);min-width:0}
.mtv .trv-t tbody tr td,.mtv .trv-l .trv-t tbody tr td{display:block;position:relative;width:auto;min-width:0;min-height:18px;padding:0 0 0 104px !important;border:0;background:none;text-align:left;white-space:normal}
.mtv .trv-t tbody td[data-l]::before{content:attr(data-l);position:absolute;left:0;top:1px;width:96px;font-size:var(--fs-12);font-weight:var(--fw-medium);color:var(--muted)}
.mtv .trv-t tbody tr td:first-child{padding:0 0 8px !important;border-bottom:1px solid var(--line)}
.mtv .trv-t tbody tr td:first-child::before{display:none}
.mtv .trv-t tbody tr td:last-child{margin-top:auto}
:is(#view-tv-overview,#view-tv-my,#view-tv-hist,#view-tv-admin) .tbl-wrap table.trv-t tbody tr td:last-child:last-child{padding:4px 0 0 !important}
.trv-t tbody tr td:last-child .btn-ghost{display:flex;justify-content:center;width:100%;box-sizing:border-box}
.trv-t .trv-el{white-space:normal;overflow-wrap:anywhere}
.trv-t .trv-el.muted{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}
.mtv .trv-tools{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));align-items:end}
.mtv .trv-tools .fld.grow{grid-column:1/-1;min-width:0}
.mtv .trv-tools .fld,.mtv .trv-tools .fld select{min-width:0;width:100%;box-sizing:border-box}
.top{gap:16px}
.tools{flex:none}
.btn-pms,.who{white-space:nowrap}
.who .av{flex:none}
.who > span:not(.av){display:none}
.mtv .trv-t tbody tr td.wrap{padding:0 !important}
.mtv .trv-t tbody td.wrap::before{position:static;display:block;margin-bottom:4px}
.trv-it.pp-chk{padding:6px 0}
}
/* phone */
@media (max-width:720px){
.top{gap:10px}
.tools{gap:14px}
.search{flex:1;min-width:0;width:auto;padding:0 12px}
.top .search input{min-width:0;text-overflow:ellipsis}
.top .search input::placeholder{font-size:var(--fs-13)}
.who span.av{display:grid}
.content{gap:14px}
.mtv .panel{padding:14px}
.mt-g3,.trv-opts,.trv-t tbody,.pp-form,.pp-form.two,.trv-kv{grid-template-columns:minmax(0,1fr)}
.trv-opts{grid-template-columns:repeat(2,minmax(0,1fr))}
.hlp-kpis,.hlp-kpis.mt-k4{grid-template-columns:repeat(2,minmax(0,1fr))}
.hlp-kpis div+div{border-left:0}
.hlp-kpis div:nth-child(even){border-left:1px solid var(--border)}
.hlp-kpis div:nth-child(n+3){border-top:1px solid var(--border)}
.hlp-kpis div:last-child:nth-child(odd){grid-column:1/-1}
.f-head .hlp-ctl,.f-head .hlp-ctl>*{width:100%;justify-content:center;box-sizing:border-box}
.mtv .trv-tools{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));align-items:end}
.mtv .trv-tools .fld.grow{grid-column:1/-1;min-width:0}
.mtv .trv-tools .fld,.mtv .trv-tools .fld select,.mtv .trv-tools input[type=search]{min-width:0;width:100%;box-sizing:border-box}
.mtv .trv-tools>.btn-ghost{justify-content:center;min-height:44px}
/* 16px text stops iPhones zooming in when a field is tapped */
.search input,.fld input,.fld select,.pp-form textarea,.trv-row input,.trv-row .fld select,.trv-any textarea,.pgr-size select{font-size:var(--fs-16)}
.pp-form .fld,.trv-seg{min-width:0}
.trv-seg{height:46px}
.trv-new #tvn-purp{flex:none;height:auto;min-height:80px}
.trv-row{grid-template-columns:repeat(2,minmax(0,1fr)) !important}
.trv-row>*{grid-column:1/-1}
.trv-row.r5>input[type=text]:not([placeholder^="Pref"]){grid-column:auto}
.trv-row>.hr2-ico{grid-column:1/-1;justify-self:end;width:40px;height:40px}
.trv-row input{width:100%;box-sizing:border-box}
.tvo-hb>div{grid-template-columns:112px minmax(0,1fr) minmax(20px,max-content)}
.tvo-cols{gap:8px}
.pgr{gap:10px}
.trv-dec .hlp-ctl{width:100%}
.trv-dec .hlp-ctl .btn-solid,.trv-dec .hlp-ctl .btn-ghost{flex:1;justify-content:center;min-height:44px}
.trv-sum .btn-solid,.trv-sum .btn-ghost{height:44px}
.toast{width:max-content;max-width:calc(100vw - 32px);box-sizing:border-box}
}
</style>

<svg`);
rep('<header class="top">\n', '<header class="top">\n      <button type="button" class="nav-tg" id="nav-tg" aria-label="Open menu" aria-expanded="false" aria-controls="app-side"><svg class="i" viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16"/></svg></button>\n');
rep('<aside class="side"', '<aside id="app-side" class="side"');
rep('/* ---------- fix175: sidebar collapse and expand ---------- */\n', `/* ---------- fix188: phone and tablet menu, and the labels the list cards show ---------- */
(() => {
  const app = document.querySelector('.app'), side = app.querySelector('.side'), main = app.querySelector('.main'), tg = document.getElementById('nav-tg'), small = matchMedia('(max-width:1100px)');
  const bg = document.createElement('div'); bg.className = 'nav-bg'; app.append(bg);
  const set = (on, focus) => { app.classList.toggle('nav-open', on); main.inert = on; tg.setAttribute('aria-expanded', String(on)); if(focus) (on ? document.getElementById('side-tg') : tg).focus(); };
  tg.addEventListener('click', () => set(true, true)); bg.addEventListener('click', () => set(false, true));
  document.addEventListener('keydown', e => { if(e.key === 'Escape' && app.classList.contains('nav-open')) set(false, true); });
  side.addEventListener('click', e => { if(!small.matches) return;
    if(e.target.closest('#side-tg')){ e.stopPropagation(); e.preventDefault(); set(false, true); } else if(e.target.closest('a[href^="#"]:not(.parent)')) setTimeout(() => set(false), 0); }, true);
  const lab = () => { const b = document.getElementById('side-tg'); if(small.matches){ b.setAttribute('aria-label', 'Close menu'); b.title = 'Close menu'; } else { const t = app.classList.contains('rail') ? 'Expand sidebar' : 'Collapse sidebar'; b.setAttribute('aria-label', t); b.title = t; } };
  small.addEventListener('change', () => { set(false); lab(); }); setTimeout(lab, 0);
  document.querySelectorAll('.trv-t').forEach(t => { const body = t.tBodies[0], run = () => { const hs = [...t.tHead.rows[0].cells].map(c => (c.querySelector('button') ? c.querySelector('button').firstChild.textContent : c.textContent).trim());
      [...body.rows].forEach(r => [...r.cells].forEach((c, i) => { if(hs[i]) c.dataset.l = hs[i]; })); };
    run(); new MutationObserver(run).observe(body, {childList: true, subtree: true}); });
})();

/* ---------- fix175: sidebar collapse and expand ---------- */
`);
h = h.replace('.nav-tg,.nav-bg,.trv-sortl{', '.nav-tg,.nav-bg{');
fs.writeFileSync(F, h); console.log('fix188 ok');
