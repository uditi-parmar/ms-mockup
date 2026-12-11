// fix191 (user request 11 Dec 2026): mms-tasks.html, the Tasks & Projects module in a file of its own. Uses the page shell of mms-travel.html (sidebar, search, calendar, phone and tablet styles) and the form markup of mms-home.html; writes to neither.
// Run once (--force rebuilds): later edits go straight into mms-tasks.html.
const fs = require('fs'), OUT = 'mms-tasks.html';
if (fs.existsSync(OUT) && process.argv[2] !== '--force') { console.log(OUT + ' already exists'); process.exit(1); }
const die = m => { console.error('fix191: ' + m); process.exit(2); };
let h = fs.readFileSync('mms-travel.html', 'utf8'); const home = fs.readFileSync('mms-home.html', 'utf8');
const rep = (a, b) => { const n = h.split(a).length - 1; if (n !== 1) die(n + ' of: ' + a.slice(0, 100)); h = h.replace(a, () => b); };
const between = (s, a, b) => { const i = s.indexOf(a), j = s.indexOf(b, i + a.length); if (i < 0 || j < 0) die('between ' + a); return s.slice(i, j); };
rep('<title>MMS Travel</title>', '<title>MMS Tasks &amp; Projects</title>');
/* sidebar */
const tsub = between(h, '      <a href="#tv-overview" class="parent"', '      <a data-off class="parent"><svg class="i"><use href="#task"/>');
rep(tsub, '      <a data-off class="parent"><svg class="i"><use href="#plane"/></svg>Travel<svg class="i caret"><use href="#chev"/></svg></a>\n');
rep('      <a data-off class="parent"><svg class="i"><use href="#task"/></svg>Tasks &amp; Projects<svg class="i caret"><use href="#chev"/></svg></a>\n', between(home, '      <a href="#tk-overview" class="parent"', '      <a href="#ok-overview" class="parent"'));
/* pages */
const icon = n => `<svg class="i"><use href="#${n}"/></svg>`, sm = n => `<svg class="i ic-s"><use href="#${n}"/></svg>`;
const ctl = `<div class="hlp-ctl"><a class="btn-ghost" href="#tk-proj">${sm('brief')}Projects</a><a class="btn-ghost" href="#tk-its">${sm('zap')}IT Support</a><a class="btn-solid" href="#tk-new">${sm('plus')}New ticket</a></div>`;
const page = (k, head, body) => `    <main class="content view mtv" id="view-tk-${k}" hidden>\n      <section class="f-head">${head}</section>\n${body}\n    </main>\n\n`;
const H = (t, p, c = '') => `<div><h1>${t}</h1><p class="mt-note">${p}</p></div>${c}`;
const strip = s => s.replace(/<p class="mt-note tk-flag">[\s\S]*?<\/p>/g, '').replace(/<div class="crumb">[\s\S]*?<\/div>/g, '');
const old = k => strip(between(home, `    <main class="content view mtv" id="view-tk-${k}" hidden>`, '</main>'));
const lists = [['my', 'My tickets', 'Assigned to you, or shared with you'], ['raised', 'Raised by me', 'Tickets you have raised'], ['itq', 'IT', 'Every ticket for your department'], ['prop', 'My property', 'Every ticket for Head Office'], ['all', 'All tickets', 'Every ticket, at every property']];
let v = page('overview', H('Tasks &amp; Projects', 'Tickets for every department, IT support and projects', ctl), between(old('overview'), '      <div class="hlp-kpis', '      <p class="hr-ban">').replace('</div>\n      <div class="mt-g21 tk-ov">', '</div>\n      <p class="mt-note">Open and active tickets in each view</p>\n      <div class="mt-g21 tk-ov">').replace('Open tickets in each view, as the live tiles show them', 'Click a number to see those tickets').replace('<table class="compact">', '<table class="compact tk-sum">').replace('The earlier tickets page: your tickets and those assigned to you, by stage', 'Your tickets and those assigned to you').replace("My projects: only projects I'm part of", "Only projects you are part of"));
lists.forEach(([k, t, p]) => v += page(k, H(t, p, ctl), `      <div class="hlp-kpis card mt-k4 tk-k"><button type="button"></button><button type="button"></button><button type="button"></button><button type="button"></button></div>
      <section class="card panel" aria-labelledby="tk${k}-h"><div class="mod-h"><h3 id="tk${k}-h">${icon('tasklist')}Tickets <span class="chip na nodot" data-tkn>0</span></h3></div><div data-tkl></div></section>`));
/* New */
let nw = between(old('new') + '</form>', '      <form class="tk-new"', '</form>') + '</form>';
const R = (s, a, b) => { if (s.split(a).length !== 2) die('form: ' + a.slice(0, 80)); return s.replace(a, () => b); };
nw = nw.replace(/<select id="tkn-dept">[\s\S]*?<\/select>/, '<select id="tkn-dept"></select>').replace(/<select id="tkn-sub">[\s\S]*?<\/select>/, '<select id="tkn-sub"></select>').replace(' data-tkprops="Delhi Cowork"', '');
nw = R(nw, '<small>Head Office - you can route this to any property.</small>', '<small>You can send this to any property.</small>');
nw = R(nw, '<input id="tkn-due" type="date">', '<span class="dp"><input id="tkn-due" type="date"></span>');
nw = R(nw, '<input id="tkn-asg" type="text" placeholder="Code, name, email or city">', '<input id="tkn-asg" type="text" data-person list="tk-people" autocomplete="off" placeholder="Start typing a name"><small>Leave empty to send it to the department queue.</small>');
nw = nw.replace(/<label class="fld"><select id="tkn-sown"[\s\S]*?<\/label>/, '<input id="tkn-sown" type="text" data-person list="tk-people" autocomplete="off" placeholder="Owner (you)" aria-label="Stage owner">');
nw = R(nw, '<input id="tkn-person" type="text" placeholder="Search person by name or email...">', '<input id="tkn-person" type="text" data-person list="tk-people" autocomplete="off" placeholder="Start typing a name" aria-label="Person">');
nw = nw.replace(/<div class="hlp-ctl"><button class="btn-ghost" type="button" data-tknd="Camera">[\s\S]*?<\/div>\s*<p class="mt-note">Photos upload[\s\S]*?<\/p>/, `<div class="hlp-ctl"><label class="btn-ghost tk-file">${sm('image')}Add photos<input type="file" id="tkn-file" accept="image/*" multiple></label></div><ul class="tk-items" id="tkn-pics"></ul><p class="mt-note">Up to 10 photos, 15 MB each.</p>`);
nw = R(nw, '<button class="btn-solid" type="submit">Create task<svg class="i ic-s"><use href="#arrow"/></svg></button>', '<button class="btn-solid" type="submit" id="tkn-go">Create ticket</button>');
nw = nw.replace('id="tkn-title" type="text"', 'id="tkn-title" type="text" maxlength="160"').replace('id="tkn-obj" rows="2"', 'id="tkn-obj" rows="2" maxlength="2000"').replace('id="tkn-desc" rows="2"', 'id="tkn-desc" rows="2" maxlength="5000"').replace('id="tkn-cat" type="text"', 'id="tkn-cat" type="text" maxlength="60"').replace('id="tkn-crit" type="text"', 'id="tkn-crit" type="text" maxlength="200" aria-label="Completion criterion"').replace('id="tkn-stage" type="text"', 'id="tkn-stage" type="text" maxlength="120" aria-label="Stage name"').replace('optional - can be added later', 'optional, can be added later').replace("required - that's what makes closure meaningful", "required. That's what makes closure meaningful");
v += page('new', `<div><a class="pg-back" id="tkn-back" href="#tk-my">Back to My tickets</a><h1 id="tkn-h">New ticket</h1><p class="mt-note">For a department, with an assignee, property, priority and due date</p></div>`, nw);
/* IT Support */
let it = between(old('its') + '</form>', '      <form class="tk-its"', '</form>') + '</form>';
it = it.replace(/<label class="fld"><span>Employee name \*[\s\S]*?<\/label>/, '<label class="fld"><span>Employee name</span><input id="tki-name" type="text" value="Uditi Parmar" readonly></label>').replace(/<label class="fld"><span>Email address \*[\s\S]*?<\/label>/, '').replace(/<label class="fld"><span>Department \*[\s\S]*?<\/label>/, '<label class="fld"><span>Department</span><input id="tki-dept" type="text" value="IT" readonly></label>').replace(' data-tkprops="Bhimtal Select"', '');
it = R(it, '<span class="muted">* required</span>', '<span class="muted">Your name and department come from your account</span>');
it = R(it, '<input id="tki-date" type="date">', '<span class="dp"><input id="tki-date" type="date"></span>');
it = R(it, 'id="tki-mob" type="tel"', 'id="tki-mob" type="tel" maxlength="10"'); it = R(it, 'id="tki-desc" rows="3"', 'id="tki-desc" rows="3" maxlength="5000"');
it = it.replace(/<button class="btn-ghost" type="button" id="tki-att">[\s\S]*?<\/button>/, `<label class="btn-ghost tk-file">${sm('clip')}Add screenshots or documents<input type="file" id="tki-file" multiple accept="image/*,.pdf,.doc,.docx,.xls,.xlsx,.csv,.txt"></label>`);
it = R(it, '</span></div>\n            <label class="fld"><span>Additional remarks', '</span></div><ul class="tk-items" id="tki-files"></ul>\n            <label class="fld"><span>Additional remarks');
it = it.replace('Describe the problem clearly...', 'Describe the problem clearly');
v += page('its', `<div><a class="pg-back" href="#tk-my">Back to My tickets</a><h1>IT Support Complaint Form</h1><p class="mt-note">Choose the kind of issue and describe the problem</p></div>`, it);
v += page('proj', H('Projects', "Only projects you are part of", `<div class="hlp-ctl"><a class="btn-solid" href="#tk-new-project">${sm('plus')}New project</a></div>`), `      <div class="tk-pj">
        <section class="card panel tk-pside" aria-labelledby="tkp-h"><div class="mod-h"><h3 id="tkp-h">${icon('brief')}My projects <span class="chip na nodot" id="tkp-n">0</span></h3></div>
          <label class="fld"><input type="search" id="tkp-q" maxlength="80" placeholder="Search projects" aria-label="Search projects"></label>
          <div class="tk-pills" id="tkp-st" role="group" aria-label="Project status">${['All', 'Open', 'In Progress', 'Pending sign-off', 'Blocked', 'Done', 'Archived'].map(s => `<button type="button">${s}</button>`).join('')}</div><div id="tkp-l"></div></section>
        <section class="card panel tk-pnone" id="tkp-none"><div class="mt-empty pp-big">${icon('brief')}<b>Nothing selected</b><span>Pick a project from the list.</span></div></section>
        <div class="tk-pd" id="tkp-d" hidden><a class="pg-back" href="#tk-proj">Back to Projects</a><h2 id="tkp-t"></h2><div class="trv-new" id="tkp-b"></div></div>
      </div>`);
v += page('t', `<div><a class="pg-back" id="tkt-back" href="#tk-all">Back to All</a><h1 id="tkt-t"></h1></div>`, '      <div class="trv-new" id="tkt-b"></div>');
if (/[—–]/.test(v)) die('dash in pages');
rep(between(h, '    <main class="content view mtv" id="view-tv-overview"', '  </div>\n</div>\n\n<script>'), v);
/* router */
rep(between(h, "const VIEWS = ['tv-overview'", "window.addEventListener('hashchange', route);"), `const VIEWS = ['tk-overview', 'tk-my', 'tk-raised', 'tk-itq', 'tk-prop', 'tk-all', 'tk-new', 'tk-its', 'tk-proj', 'tk-t'], TICKETS = ['tk-my', 'tk-raised', 'tk-itq', 'tk-prop', 'tk-all', 'tk-new', 'tk-its'];
const pageOf = () => { const h = location.hash.slice(1).replace(/^tk-t-.+/, 'tk-t').replace(/^tk-p-.+/, 'tk-proj').replace(/^tk-new-project$/, 'tk-new'); return VIEWS.includes(h) ? h : ''; };
if(!pageOf()) location.hash = 'tk-overview';
let lastPage = '';
function route(){
  const h = pageOf() || 'tk-overview', fv = location.hash === '#tk-new-project' ? 'tk-proj' : h === 'tk-t' ? (TICKETS.includes(lastPage) ? lastPage : 'tk-all') : h;
  VIEWS.forEach(v => document.getElementById('view-' + v).hidden = v !== h); if(h !== 'tk-t') lastPage = h;
  const l = $('.nav a[data-view="tasks"]'); $('#tasks-sub').hidden = false; l.setAttribute('aria-expanded', 'true'); l.querySelector('.caret use').setAttribute('href', '#chevd');
  const t = TICKETS.includes(fv); $('#tktk-sub').hidden = !t; $('[data-tktk]').classList.toggle('pg-open', t);
  document.querySelectorAll('[data-fv]').forEach(a => { const on = a.dataset.fv === fv; a.classList.toggle('on', on); on ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'); });
  if(!/^#tk-p-/.test(location.hash)) window.scrollTo(0, 0);
}
`);
/* code and styles */
const app = fs.readFileSync('tools/tasks-file/app.js', 'utf8');
rep(between(h, '/* ---------- Travel module pages', '/* ---------- fix152 + fix153'), app);
h = h.split('#view-tv-overview,#view-tv-my,#view-tv-hist,#view-tv-admin').join('#view-tk-overview,#view-tk-my,#view-tk-raised,#view-tk-itq,#view-tk-prop,#view-tk-all').split('[id^="view-tv-"]').join('[id^="view-tk-"]');
rep('</style>\n\n<svg', fs.readFileSync('tools/tasks-file/style.css', 'utf8') + '</style>\n\n<svg');
fs.writeFileSync(OUT, h); console.log('fix191 ok', Math.round(h.length / 1024) + ' KB', (h.match(/tv-(overview|my|on|hist|new|admin|req)/g) || []).length + ' travel leftovers');
