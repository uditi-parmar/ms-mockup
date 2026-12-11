// fix192 (user request 11 Dec 2026): mms-hr.html, the HR module in a file of its own. Uses the page shell of mms-tasks.html and the HR pages of mms-home.html; writes to neither.
// Run once (--force rebuilds): later edits go straight into mms-hr.html.
const fs = require('fs'), OUT = 'mms-hr.html';
if (fs.existsSync(OUT) && process.argv[2] !== '--force') { console.log(OUT + ' already exists'); process.exit(1); }
const die = m => { console.error('fix192: ' + m); process.exit(2); };
let h = fs.readFileSync('mms-tasks.html', 'utf8'); const home = fs.readFileSync('mms-home.html', 'utf8'), src = f => fs.readFileSync('tools/hr-file/' + f, 'utf8');
const R = (s, a, b) => { const n = s.split(a).length - 1; if (n !== 1) die(n + ' of: ' + a.slice(0, 100)); return s.replace(a, () => b); }, rep = (a, b) => { h = R(h, a, b); };
const between = (s, a, b) => { const i = s.indexOf(a), j = s.indexOf(b, i + a.length); if (i < 0 || j < 0) die('between ' + a); return s.slice(i, j); };
rep('<title>MMS Tasks &amp; Projects</title>', '<title>MMS HR</title>');
/* sidebar */
rep(between(h, '      <a href="#tk-overview" class="parent"', '      <a data-off class="parent"><svg class="i"><use href="#play"/>'), '      <a data-off class="parent"><svg class="i"><use href="#task"/></svg>Tasks &amp; Projects<svg class="i caret"><use href="#chev"/></svg></a>\n');
let nav = between(home, '      <a href="#hr-overview" class="parent" data-view="hr"', '      <a href="#tm-overview" class="parent" data-view="team"');
const link = (k, t) => `\n          <a href="#${k}" data-fv="${k}">${t}</a>`, after = (k, t, more) => { const a = `<a href="#${k}" data-fv="${k}">${t}</a>`; nav = R(nav, a, a + more.map(x => link(...x)).join('')); };
after('hr-emp', 'Employees', [['hr-pend', 'Pending employee data'], ['hr-police', 'Police verification'], ['hr-help', 'Helpdesk'], ['hr-pos', 'Positions']]);
after('hr-resig', 'Resignation Requests', [['hr-exitreq', 'Exit Requests']]);
rep('      <a data-off class="parent"><svg class="i"><use href="#users"/></svg>HR<svg class="i caret"><use href="#chev"/></svg></a>\n', nav);
/* pages: those listed in pages.js are drawn there, the rest come from the main mockup */
const pages = src('pages.js') + src('rest.js'), mine = new Set([...pages.matchAll(/(?:page|opn|at|po|mk)\('(hr-\w+)'/g)].map(m => m[1]));
let v = between(home, '    <main class="content view mtv hr2v" id="view-hr-overview"', '      <section class="f-head">\n        <div><div class="crumb">Team'); v = v.slice(0, v.lastIndexOf('    <main'));
const blocks = [...home.matchAll(/    <main class="content view[^"]*" id="view-((?:hr-[\w-]+)|tm-addemp)"[\s\S]*?<\/main>\n/g)].map(m => [m[1], m[0]]).filter(([k]) => !mine.has(k));
v = blocks.map(b => b[1].replace(/<div class="crumb">[\s\S]*?<\/div>/g, '').replace('href="#tm-hire">Back to Hiring', 'href="#hr-onb">Back to Onboarding Request')).join('\n');
/* notes about how the mockup was made do not belong on the page */
[' Design addition: this list is not on live MS yet, so the rows are sample data.', ' The first 6 were captured on 30 Nov, the other 30 read from live on 3 Dec.', ' Names and codes are made up.', ' Manager names are made up.', ', as on live', ' as on live', ', the sub-department read from live', 'Sample rows. Live shows 335 former staff, 556 current staff and 600 in all.'].forEach(t => { v = v.split(t).join(''); });
v = v.replace(/<p class="mt-note">(Same page on live|The live page also has)[^<]*<\/p>/g, '').replace(/<span class="mt-note">This account lacks[\s\S]*?<\/span>/g, '').replace(/(\d)–(\d)/g, '$1 to $2').replace(/<p class="mt-note"><\/p>/g, '');
rep(between(h, '    <main class="content view mtv" id="view-tk-overview"', '  </div>\n</div>\n\n<script>'), v + '\n' + src('extra.html'));
/* router */
const map = (home.match(/^const HVIEWS = \{.*\};$/m) || die('HVIEWS'))[0];
const extra = [...mine].filter(k => !['hr-e', 'hr-c'].includes(k) && !map.includes(`'${k}':`));
rep(between(h, "const VIEWS = ['tk-overview'", "window.addEventListener('hashchange', route);"), map + `
Object.assign(HVIEWS, {${[...extra, 'hr-e', 'hr-c'].map(k => `'${k}':'view-${k}'`).join(', ')}});
const pageOf = () => { const h = location.hash.slice(1).replace(/^hr-e-.+/, 'hr-e').replace(/^hr-c-.+/, 'hr-c'); return Object.hasOwn(HVIEWS, h) ? h : ''; };
if(!pageOf()) location.hash = 'hr-overview';
let lastHash = '';
function route(){
  const h = pageOf() || 'hr-overview', fv = h === 'hr-e' ? 'hr-emp' : h === 'hr-c' ? 'hr-cand' : /^hr-[ld]-/.test(h) && !document.querySelector('[data-fv="' + h + '"]') ? 'hr-letters' : h;
  document.querySelectorAll('.main > main').forEach(m => { m.hidden = m.id !== HVIEWS[h]; });
  const l = $('.nav a[data-view="hr"]'); $('#hr-sub').hidden = false; l.setAttribute('aria-expanded', 'true'); l.querySelector('.caret use').setAttribute('href', '#chevd');
  document.querySelectorAll('[data-fv]').forEach(a => { const on = a.dataset.fv === fv; a.classList.toggle('on', on); on ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'); });
  document.querySelectorAll('#hr-sub .sub2').forEach(s => { const on = !!s.querySelector('[data-fv="' + fv + '"]'); s.hidden = !on; if(s.previousElementSibling) s.previousElementSibling.classList.toggle('pg-open', on); });
  HR.show(); if(lastHash !== location.hash){ lastHash = location.hash; window.scrollTo(0, 0); }
}
`);
/* code: the HR code of the main mockup, then the lists */
const code = [between(home, '/* ---------- Combo chart (bars + line', '/* Revenue: Jun 26 from'), between(home, '/* ---------- HR module pages, one view per live page', '/* ---------- fix50:'), between(home, '/* ---------- fix63: HR / Hiring', '/* ---------- fix124: Audit, Start'), between(home, '/* ---------- fix80: Edit employee popup', '/* ---------- fix86: B2C CRM')].join('\n');
const lit = n => { const m = home.slice(home.indexOf('Settings: holidays, leave formations')).match(new RegExp('const ' + n + ' = (\\[\\[[\\s\\S]*?\\]\\]);')); return m ? m[1] : die(n); };
const sc = home.match(/fill\('#hrv-earn', (\[\[.*?\]\])\.map/)[1].slice(0, -1) + ',' + home.match(/fill\('#hrv-ded', (\[\[.*?\]\])\.map/)[1].slice(1);
const P = src('pages.js').replace('/*HOL*/[]', () => lit('HOL')).replace('/*LF*/[]', () => lit('LF')).replace('/*SC*/[]', () => sc);
/* Incomplete profiles: names come from the employee list and open that person's record */
let codeX = R(code, "  const drawIP = () => {", "  const drawIP = () => {\n    IP.forEach(r => { const p = HR.get('people', r[0]); if(p) r.splice(1, 5, p.name, p.des, p.prop, p.sub || p.dept, p.doj ? HR.fd(p.doj) : '-'); });");
codeX = R(codeX, 'const rows = IP.filter(r => !ipF ||', "const rows = IP.filter(r => { const p = HR.get('people', r[0]); return p && p.st !== 'Exited' && HR.mine(p); }).filter(r => !ipF ||");
codeX = R(codeX, '<tr data-go="hr-emp">${td(`<a class="hr2-a" href="#hr-emp">${r[1]}', '<tr data-go="hr-e-${r[0]}">${td(`<a class="hr2-a" href="#hr-e-${r[0]}">${r[1]}');
codeX = R(codeX, "if($('#hro-ip')) drawIP();", 'MS.hrProfiles = drawIP;');
rep(between(h, '/* ---------- Tasks & Projects ---------- */', '/* ---------- fix152 + fix153'), codeX + '\n' + src('engine.js') + P + src('rest.js') + '\nroute();\n\n');
h = h.split(':is(#view-tk-overview,#view-tk-my,#view-tk-raised,#view-tk-itq,#view-tk-prop,#view-tk-all)').join(':is(.hrx,#hrx-none)').split('[id^="view-tk-"]').join('[id^="view-hr-"]');
h = h.split('\n').filter(l => !/^\s*(@media[^{]*\{)?main#view-hr-onb /.test(l)).join('\n');
rep('</style>\n\n<svg', src('style.css') + '</style>\n\n<svg');
fs.writeFileSync(OUT, h); console.log('fix192 ok', Math.round(h.length / 1024) + ' KB;', blocks.length, 'carried:', blocks.map(b => b[0]).join(' '));
