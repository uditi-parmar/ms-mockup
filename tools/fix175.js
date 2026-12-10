// fix175 (user request 10 Dec 2026): (1) the sidebar collapses to an icon rail and expands again, remembered between visits;
// (2) Travel > New: several modes of transport can be picked ("Flight + Train" button goes, pick both instead);
// (3) Travel > New: Purpose is a fixed box limited to 100 words, with a counter.
const fs = require('fs');
const F = process.argv[2] || 'mms-home.html';
let h = fs.readFileSync(F, 'utf8');
if (h.includes('id="side-tg"')) { console.log('fix175 already applied'); process.exit(1); }
const must = (c, m) => { if (!c) { console.error('fix175: ' + m); process.exit(2); } };
const rep1 = (a, b) => { must(h.split(a).length === 2, a.slice(0, 80) + ' x' + (h.split(a).length - 1)); h = h.replace(a, () => b); };
/* ---- sidebar ---- */
rep1('  <symbol id="chev" ', '  <symbol id="panel" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M9.5 4v16"/></symbol>\n  <symbol id="chev" ');
rep1('<div class="brand"><img class="brand-logo"', '<div class="brand"><button type="button" class="side-tg" id="side-tg" aria-expanded="true" aria-label="Collapse sidebar" title="Collapse sidebar"><svg class="i"><use href="#panel"/></svg></button><img class="brand-logo"');
const css = `/* ---------- fix175: sidebar collapses to an icon rail ---------- */
.app{transition:grid-template-columns .2s ease}
.side .brand{position:relative}
.side-tg{position:absolute;top:6px;right:0;display:grid;place-items:center;width:32px;height:32px;border-radius:var(--r-8);color:var(--side-text)}
.side-tg:hover{background:var(--side-2);color:var(--on-accent)}
.side-tg .i{width:18px;height:18px}
.side{overflow-x:hidden}
@media (min-width:1101px){
.app.rail{grid-template-columns:68px minmax(0,1fr)}
.rail .brand{align-items:center;padding:8px 0 10px;gap:10px}
.rail .brand small,.rail .sp-t,.rail .sp-caret,.rail .side-prop .sp-menu,.rail .subnav,.rail .nav .caret,.rail .nav a.recent > svg,.rail .upgrade > div,.rail .upgrade > svg{display:none !important}
.rail .brand-logo{width:40px}
.rail .side-tg{position:static;order:2}
.rail .side-prop .sp-btn{justify-content:center;padding:6px 0}
.rail .nav a{justify-content:center;gap:0;padding:0 !important;font-size:0;height:36px !important;min-height:0 !important}
.rail .nav a.recent span{gap:0}
.rail .nav .lbl{height:1px;margin:8px 10px;padding:0;background:var(--side-line);overflow:hidden;font-size:0}
.rail .upgrade{justify-content:center;padding-left:0;padding-right:0}
}
`;
/* ---- transport and purpose ---- */
rep1('<span>Mode of transport</span>', '<span>Mode of transport <em class="trv-op">Pick one or more</em></span>');
rep1('<button type="button">Flight + Train</button>', '');
rep1('<div class="pp-seg trv-seg" id="tvn-mode">', '<div class="pp-seg trv-seg" id="tvn-mode" role="group" aria-label="Mode of transport">');
rep1("mode.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); sync(); });", "if(b.classList.contains('on') && mode.querySelectorAll('.on').length === 1) return say('Pick at least one mode of transport.'); b.classList.toggle('on'); sync(); });");
rep1("$('#tvs-mode').textContent = mode.querySelector('.on').textContent;", "$('#tvs-mode').textContent = modes(); mode.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.classList.contains('on'))); words();");
rep1("mode:mode.querySelector('.on').textContent,", 'mode:modes(),');
rep1("  const val = id => $('#' + id).value.trim();\n  const setDD", `  const val = id => $('#' + id).value.trim();
  const modes = () => [...mode.querySelectorAll('.on')].map(b => b.textContent).join(' + ');
  const MAXW = 100, words = () => { const t = $('#tvn-purp'), over = t.value.match(/^\\s*(?:\\S+\\s+){99}\\S+(?=\\s)/); if(over && t.value.trim().length > over[0].trim().length) t.value = over[0] + ' ';
    const n = (t.value.match(/\\S+/g) || []).length, c = $('#tvn-purp-n'); c.textContent = n + ' of ' + MAXW + ' words'; c.classList.toggle('max', n >= MAXW); };
  const setDD`);
rep1("['tvn-purp', 500]", "['tvn-purp', 1200]");
rep1('your HOD reads this first."></textarea>', 'your HOD reads this first." aria-describedby="tvn-purp-n"></textarea><small id="tvn-purp-n">0 of 100 words</small>');
const at = h.indexOf('</style>'); h = h.slice(0, at) + css + `.trv-new #tvn-purp{resize:none;height:64px;min-height:0;overflow-y:auto}\n#tvn-purp-n.max{color:var(--act-fg)}\n#tvn-mode{gap:4px}\n` + h.slice(at);
const js = `/* ---------- fix175: sidebar collapse and expand ---------- */
(() => {
  const app = document.querySelector('.app'), side = app.querySelector('.side'), tg = document.getElementById('side-tg'), KEY = 'ms-side-rail';
  const set = (on, save) => { app.classList.toggle('rail', on); const t = on ? 'Expand sidebar' : 'Collapse sidebar'; tg.setAttribute('aria-expanded', String(!on)); tg.setAttribute('aria-label', t); tg.title = t;
    side.querySelectorAll('.nav > a, .nav-end > a, .sp-btn, .upgrade').forEach(a => { if(on){ a.title = a.classList.contains('sp-btn') ? 'Properties' : a.classList.contains('upgrade') ? 'Download the app' : a.textContent.trim(); } else a.removeAttribute('title'); });
    if(save) try { localStorage.setItem(KEY, on ? '1' : ''); } catch(e) {}
    setTimeout(() => dispatchEvent(new Event('resize')), 230); };
  tg.addEventListener('click', () => set(!app.classList.contains('rail'), true));
  /* on the rail, a group or the property picker opens the sidebar first */
  side.addEventListener('click', e => { if(!app.classList.contains('rail')) return; const a = e.target.closest('a.parent,.sp-btn,a.recent'); if(!a) return;
    set(false, true); if(a.getAttribute('aria-expanded') === 'true'){ e.preventDefault(); e.stopPropagation(); } }, true);
  let was = false; try { was = !!localStorage.getItem(KEY); } catch(e) {} if(was) set(true);
})();

`;
const k = '/* ---------- fix173: one shared calendar'; rep1(k, js + k);
fs.writeFileSync(F, h); console.log('fix175 ok', F);
