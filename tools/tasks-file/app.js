/* ---------- Tasks & Projects ---------- */
(() => {
  const say = MS.toast, DAY = 864e5, ic = n => `<svg class="i ic-s"><use href="#${n}"/></svg>`, num = n => Number(n).toLocaleString('en-IN'), p2 = n => String(n).padStart(2, '0');
  const ME = 'You', MYDEPT = 'IT', MYPROP = 'Head Office', ITDESK = 'Employee 62', QUEUE = 'Queue';   /* until the login is connected */
  const NOW = new Date(), localIso = d => d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate()), TODAY = localIso(NOW);
  const addD = (s, n) => new Date(Date.parse(s + 'T00:00Z') + n * DAY).toISOString().slice(0, 10);
  const LAST = localIso(new Date(NOW.getFullYear() + 1, NOW.getMonth(), NOW.getDate()));
  const stamp = () => { const d = new Date(); return localIso(d) + 'T' + p2(d.getHours()) + ':' + p2(d.getMinutes()); };
  const MON = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  const fd = s => s ? s.slice(8, 10) + ' ' + MON[+s.slice(5, 7) - 1] + (s.slice(0, 4) === TODAY.slice(0, 4) ? '' : ' ' + s.slice(0, 4)) : '-';
  const ft = s => s ? fd(s) + (s.length > 10 ? ', ' + s.slice(11, 16) : '') : '-';
  const STS = ['Open','In Progress','In Review','Done','Cancelled'], PRI = {Urgent:['act', 0], High:['watch', 1], Normal:['blue', 2], Low:['na', 3]}, REP = {Weekly:7, Monthly:30, Quarterly:91};
  const PROPS = ['Bhimtal Select','Bir Hostel','Daman Hostel','Delhi Cowork','Delhi Hostel','Gangtok Hostel','Goa Luxuria','Gokarna Luxuria','Head Office','Jaipur Hostel','Jaisalmer Hostel','Jodhpur Hostel','Khajuraho Hostel','Koksar Luxuria','Lonavala Hostel','Manali Hostel','Manali Select','Mcleodganj Select','Moustache Camps Jaisalmer','Moustache Hostel Palolem','Moustache Hostel Tapovan, Rishikesh','Moustache Luxuria Jim Corbett','Mukteshwar Select','Mussoorie Select','Nainital Hostel','Naukuchiatal Select','Pahalgam Hostel','Pushkar Hostel','Ranthambore','Rishikesh Luxuria','Rishikesh Riverside','Rishikesh Select','Rishikesh Select Mohanchatti','Sales B2C','Shoja Hostel','Sisodia Bagh','Srinagar Hostel','Srinagar Houseboat Select','Udaipur Hostel','Udaipur Luxuria','Udaipur Select Haridasji','Udaipur Verandah','Varanasi Hostel','Varanasi Luxuria'];
  const DEPTS = ['Admin','Business Controller','Business Development','Corporate F&B','Engineering','F&B Production','F&B Service','Finance','Front Office','Housekeeping','HR','Internal Audit','IT','Management','Marketing','Operations','Revenue','Sales - B2B','Sales - B2C','Transformation'];
  const opts = (a, sel) => a.map(x => `<option${x === sel ? ' selected' : ''}>${esc(x)}</option>`).join('');
  const go = h => { location.hash = h; };

  /* ---- 1. Data. Anything missing or odd in a record is made safe here, so one bad row cannot break a page. ---- */
  const str = (v, d = '') => (v === null || v === undefined ? '' : String(v).trim()) || d, arr = v => Array.isArray(v) ? v.filter(x => x !== null && x !== undefined) : [];
  const date = v => { v = str(v); return /^\d{4}-\d\d-\d\d/.test(v) && !isNaN(Date.parse(v.slice(0, 10))) ? v.slice(0, 10) : ''; }, when = v => { const d = date(v); return d && d + (/^.{10}[T ]\d\d:\d\d/.test(v) ? 'T' + String(v).slice(11, 16) : ''); };
  let seq = 0;
  const norm = x => ({id: str(x.id, 'TKT-' + (++seq)), title: str(x.title, '(no title)'), pri: PRI[x.pri] ? x.pri : 'Normal', cat: str(x.cat), prop: str(x.prop, '-'), dept: str(x.dept, '-'), by: str(x.by, '-'), to: arr(x.to).map(String), due: date(x.due), time: str(x.time), st: STS.includes(x.st) ? x.st : 'Open',
    at: when(x.at), started: when(x.started), closed: when(x.closed), desc: str(x.desc), photos: +x.photos || 0, rep: REP[x.rep] ? x.rep : '', proj: !!x.proj, obj: str(x.obj), archived: !!x.archived, director: str(x.director), asset: str(x.asset), mob: str(x.mob),
    review: x.review && typeof x.review === 'object' ? {at: when(x.review.at), by: str(x.review.by), note: str(x.review.note)} : null, people: arr(x.people).map(p => [str(p[0], '-'), str(p[1], 'Observer')]),
    crit: arr(x.crit).map(c => ({t: str(c.t, '-'), d: !!c.d})), stages: arr(x.stages).map(s => ({t: str(s.t, '-'), own: str(s.own, '-'), from: date(s.from), to: date(s.to), d: !!s.d, note: str(s.note)})),
    subs: arr(x.subs).map(s => ({t: str(s.t, '-'), own: str(s.own, '-'), stage: str(s.stage), due: date(s.due), d: !!s.d})), blocks: arr(x.blocks).map(b => ({t: str(b.t, '-'), own: str(b.own, '-'), eta: date(b.eta), d: !!b.d})),
    cm: arr(x.cm).map(c => [when(c[0]), str(c[1], '-'), str(c[2])]), ev: arr(x.ev).map(e => [when(e[0]), str(e[1], '-'), str(e[2], '-'), str(e[3])])});
  let T = [], byId = new Map(), PEOPLE = [], ver = 0;
  const KEY = 'ms-tasks-2', saved = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch(e) { return {}; } };
  const store = t => { try { const s = saved(); s[t.id] = {...t, _s: undefined}; localStorage.setItem(KEY, JSON.stringify(s)); } catch(e) {} };   /* what you change stays after a refresh, in this browser */
  const text = t => t._s || (t._s = [t.title, t.id, t.desc, t.prop, t.dept, t.by, t.to.join(' '), t.cat].join(' ').toLowerCase());
  /* Real data goes in here:  MS.tasks.load([{id, title, pri, cat, prop, dept, by, to:[], due, st, at, desc, ...}]) */
  const load = (rows, keep) => {
    const m = new Map(); arr(rows).forEach(x => { if(x && typeof x === 'object'){ const t = norm(x); m.set(t.id, t); } });
    if(keep) Object.values(saved()).forEach(x => { if(x && x.id) m.set(x.id, norm(x)); });
    byId = m; T = [...m.values()]; const ps = new Set([ITDESK]); T.forEach(t => { t.to.forEach(p => ps.add(p)); t.people.forEach(p => ps.add(p[0])); }); ps.delete(ME); ps.delete(QUEUE); PEOPLE = [...ps].sort(new Intl.Collator('en', {numeric: true}).compare);
    ver++; show();
  };
  const changed = t => { t._s = ''; store(t); ver++; };
  const add = x => { const t = norm(x); T.push(t); byId.set(t.id, t); t.to.forEach(p => { if(p !== ME && p !== QUEUE && !PEOPLE.includes(p)) PEOPLE.push(p); }); changed(t); return t; };
  const newId = () => { const pre = 'TKT-' + TODAY.slice(0, 7).replace('-', '') + '-'; let n = 100; T.forEach(t => { if(t.id.startsWith(pre)) n = Math.max(n, +t.id.slice(pre.length) || 0); }); return pre + (n + 1); };
  const log = (t, what, note) => t.ev.unshift([stamp(), what, ME, note || '']);

  /* Dummy data: about as many tickets as the live app holds */
  const dummy = () => {
    let s = 20261211; const rnd = () => (s = (s * 1103515245 + 12345) % 2147483648) / 2147483648, int = (a, b) => a + Math.floor(rnd() * (b - a + 1)), pick = a => a[Math.floor(rnd() * a.length)], emp = () => 'Employee ' + int(43, 440);
    const out = [], n = {}, areas = ['Equipment','Chemical Management','Electrical Systems','Documentation & Compliance','Health & Safety','Digital & QR Branding','Staff Accommodation & Welfare','Guest Experience'], its = ['Network / Internet / Wi-Fi','Hardware (Desktop / Laptop)','Printer/Scanner Issue','Email Issue','PMS Issue','Password Reset','CCTV / Surveillance'];
    const gen = ['Gas leakage testing and reporting SOP','Undertaking form at front desk','Update the fire extinguisher register','Vendor rate comparison for linen','Replace lobby signage','Monthly stock count','Paytm API','Trade licence renewal'];
    const make = (kind, o = {}) => {
      const age = int(0, 170), at = addD(TODAY, -age), ym = at.slice(0, 7).replace('-', ''); n[ym] = (n[ym] || 100) + 1; const prop = o.prop || pick(PROPS), hm = 'T' + p2(int(9, 18)) + ':' + p2(int(0, 59));
      const t = {id: 'TKT-' + ym + '-' + n[ym], prop, at: at + hm, pri: 'Normal', to: [emp()], by: emp(), st: 'Open', desc: '', ev: [], cm: []};
      const due = () => { const r = rnd(); t.due = r < .55 ? addD(TODAY, -int(1, Math.max(1, age))) : r < .59 ? TODAY : addD(TODAY, int(1, 45)); if(t.due < at) t.due = addD(at, 1); };
      if(kind === 'hlp') Object.assign(t, {title: 'Missing HLP reading - ' + prop + ' · ' + fd(at), cat: 'HLP Nudge', dept: 'Engineering', by: 'Maintenance Portal', to: [], desc: 'Yesterday\'s heat, light and power reading has not been entered for this property.'});
      else if(kind === 'audit'){ const d = pick(['Housekeeping','Engineering','F&B Service','F&B Production','Front Office','Marketing','HR']), a = pick(areas); Object.assign(t, {title: '[Audit] ' + d + ' - ' + a, cat: 'Audit', dept: d, pri: pick(['Urgent','High','Normal','Normal','Normal']), st: pick(['Open','Open','Open','In Progress','In Review']), photos: rnd() < .3 ? int(1, 5) : 0,
        desc: 'Is the ' + a.toLowerCase() + ' check complete and recorded for this month?\n\nIssue: there is no set process, and the monthly sheet is not being kept up to date.\n\nImpact: harder to track, plan replacements and hold departments to account.\n\nSolution: set up a monthly check with a standard sheet, owned by the department head.'}); if(rnd() < .5) t.to.push(emp()); due(); }
      else if(kind === 'bd'){ Object.assign(t, {title: 'BD · Wrap up Prospecting for Property ' + int(1, 90), cat: 'BD Stage Due', dept: 'Business Development', by: 'BD Pipeline', desc: 'This lead has reached the end of its stage. Move it forward or close it.'}); due(); }
      else if(kind === 'punch') Object.assign(t, {title: 'Still punched in - punch out for ' + at, cat: 'Missing Punch-Out', dept: pick(DEPTS), by: 'System (punch-out reminder)', pri: pick(['Normal','High']), due: addD(at, 1), desc: 'You are still punched in for this day. Please regularize your attendance.'});
      else if(kind === 'hire') Object.assign(t, {title: 'Onboarding approval (HR Ops) - ' + emp(), cat: 'Hiring - Onboarding', dept: 'HR', desc: 'A new joiner is waiting for HR approval.'});
      else if(kind === 'alert') Object.assign(t, {title: 'HLP cumulative excess crossed 10% - ' + prop, cat: 'HLP Alert', dept: 'Engineering', pri: 'High', by: 'Maintenance Portal', to: [], desc: 'Heat, light and power use for the month is more than 10% above plan.'});
      else if(kind === 'it'){ const c = pick(its); Object.assign(t, {title: '[IT] ' + c + ' - ' + t.by, cat: c, dept: 'IT', prop: o.prop || MYPROP, to: [ITDESK], pri: pick(['Urgent','High','Normal','Normal']), st: pick(['Open','In Progress','In Review']), desc: 'Please check, this is stopping my work.'}); if(rnd() < .5) due(); }
      else { Object.assign(t, {title: pick(gen), cat: rnd() < .5 ? 'SOP' : '', dept: pick(DEPTS), pri: pick(['Low','Normal','Normal','High']), st: pick(['Open','Open','In Progress','In Review']), desc: 'Please take this up and share an update here.'}); if(rnd() < .8) due(); }
      Object.assign(t, o);
      if(t.st !== 'Open') t.started = addD(at, Math.min(1, age)) + 'T11:20';
      if(t.st === 'In Review') t.review = {at: TODAY + 'T09:10', by: t.to[0] || 'Employee 62', note: 'Work is complete and checked. Please review and close.'};
      t.ev = [[t.at, 'Created', t.by, '']]; if(t.started) t.ev.unshift([t.started, 'Started', t.to[0] || '-', '']); if(t.review) t.ev.unshift([t.review.at, 'Submitted for review', t.review.by, t.review.note]);
      if(rnd() < .12) t.cm = [[at + hm, t.by, 'Any update on this?'], [TODAY + 'T09:30', t.to[0] || '-', 'Waiting on the vendor, will share a date soon.']].slice(0, int(1, 2));
      if(['Done','Cancelled'].includes(t.st)){ t.review = null; t.closed = addD(at, Math.min(age, int(1, 20))) + 'T17:00'; t.ev = [[t.closed, t.st === 'Done' ? 'Approved (Done)' : 'Cancelled', t.by, ''], ...t.ev.filter(e => e[1] !== 'Submitted for review')]; }
      out.push(t); return t;
    };
    const mix = [['hlp', 1400], ['audit', 600], ['bd', 260], ['punch', 200], ['hire', 160], ['alert', 66], ['it', 30], ['gen', 100]];
    mix.forEach(([k, c]) => { for(let i = 0; i < c; i++) make(k); });
    for(let i = 0; i < 300; i++) make(pick(['hlp','audit','punch','it','gen']), {st: rnd() < .88 ? 'Done' : 'Cancelled'});
    for(let i = 0; i < 140; i++) make(pick(['punch','gen','gen']), {prop: MYPROP});
    /* Assigned to me, Raised by me and My projects are empty on live MS, so no dummy rows go in them */
    const pn = ['Goa Luxuria soft opening','Wi-Fi upgrade at all hostels','Licence renewal tracker','New PMS training','Pushkar Hostel repaint','Front desk SOP rollout','Solar water heaters','Guest feedback tablets','Laundry vendor change','Varanasi rooftop cafe','Fire safety audit fixes','Staff housing refresh'];
    for(let i = 0; i < 36; i++){ const own = emp(), a = emp(), b = emp(), st = ['Open','In Progress','In Progress','In Review','Done'][i % 5], k = st === 'Done' || st === 'In Review' ? 1 : i % 2;
      const t = make('gen', {title: pn[i % 12] + (i > 11 ? ' - phase ' + (Math.floor(i / 12) + 1) : ''), proj: true, st, by: own, to: [a], dept: pick(['Operations','IT','Engineering','Marketing']), due: addD(TODAY, i % 4 === 1 && st !== 'Done' ? -int(2, 30) : int(5, 80)), cat: '', pri: pick(['Urgent','High','Normal']), archived: i % 10 === 9,
        rep: i % 12 === 2 ? 'Weekly' : ''});
      Object.assign(t, {obj: 'Finish ' + t.title.toLowerCase() + ' on time and within budget.', people: [[own, 'Owner'], [a, 'Actioner'], [b, 'Observer']],
        crit: [{t: 'Every item on the checklist is complete', d: !!k}, {t: 'Photos shared with the property head', d: st === 'Done' || st === 'In Review'}], stages: [{t: 'Plan', own, from: t.at, to: addD(t.at.slice(0, 10), 7), d: true, note: 'Plan agreed'}, {t: 'Execute', own: a, from: addD(t.at.slice(0, 10), 8), to: t.due, d: st === 'Done'}],
        subs: [{t: 'Collect three quotes', own: a, stage: 'Plan', d: true}, {t: 'Order material', own: b, stage: 'Execute', due: t.due, d: st === 'Done'}], blocks: i % 7 === 3 && st !== 'Done' ? [{t: 'Waiting for vendor payment', own: b, eta: addD(TODAY, 4)}] : []}); }
    return out;
  };

  /* ---- 2. Shared pieces ---- */
  const live = t => t.st !== 'Done' && t.st !== 'Cancelled', late = t => live(t) && t.due && t.due < TODAY, grp = t => late(t) ? 0 : t.due === TODAY ? 1 : 2;
  const days = t => Math.round((Date.parse(TODAY) - Date.parse(t.due)) / DAY), part = t => t.people.some(p => p[0] === ME), full = t => t.proj || !!t.obj;
  const SCOPE = {my: t => t.to.includes(ME) || (t.people.length > 0 && part(t) && t.by !== ME), raised: t => t.by === ME, itq: t => t.dept === MYDEPT, prop: t => t.prop === MYPROP, all: () => true};
  const NAMES = {my:'Assigned to me', raised:'Raised by me', itq:'IT', prop:'My property', all:'All'};
  const blocked = t => live(t) && t.blocks.some(b => !b.d), pst = t => t.archived ? 'Archived' : blocked(t) ? 'Blocked' : t.st === 'In Review' ? 'Pending sign-off' : t.st;
  const SC = {'Open':'blue','In Progress':'blue','In Review':'watch','Pending sign-off':'watch','Blocked':'act','Done':'good','Cancelled':'na','Archived':'na'};
  const chip = s => `<span class="chip ${SC[s] || 'na'} nodot">${s}</span>`, pchip = p => `<span class="chip ${PRI[p][0]} nodot">${p}</span>`, el = (x, c = '') => `<span class="trv-el ${c}" title="${esc(x)}">${esc(x)}</span>`;
  const who = t => t.to.length ? t.to[0] + (t.to.length > 1 ? ' +' + num(t.to.length - 1) : '') : QUEUE;
  const dueT = t => !t.due ? '<span class="muted">No due date</span>' : late(t) ? `<span class="tk-late">${num(days(t))} day${days(t) === 1 ? '' : 's'} late</span>` : live(t) && t.due === TODAY ? '<span class="tk-today">Today</span>' : fd(t.due);
  const prog = t => { const a = [...t.crit, ...t.stages, ...t.subs]; return t.st === 'Done' ? 100 : a.length ? Math.round(a.filter(x => x.d).length / a.length * 100) : 0; };
  const bar = n => `<div class="tk-bar"><div class="hbar"><span style="width:${n}%"></span></div><b class="num">${n}%</b></div>`;
  const counts = () => { if(counts.v === ver) return counts.c; const c = {}; Object.keys(SCOPE).forEach(k => c[k] = {late: 0, today: 0, act: 0, done: 0});
    T.forEach(t => Object.keys(SCOPE).forEach(k => { if(!SCOPE[k](t)) return; const x = c[k]; if(t.st === 'Done') x.done++; else if(live(t)){ x.act++; const g = grp(t); if(g === 0) x.late++; else if(g === 1) x.today++; } })); counts.v = ver; return counts.c = c; };
  const pager = (total, page, size, sizes) => { const last = Math.max(1, Math.ceil(total / size)); if(!sizes && last === 1) return '';
    const b = (p, t, o = {}) => `<button type="button" data-pg="${p}"${o.on ? ' class="on" aria-current="page"' : ''}${o.off ? ' disabled' : ''}${o.l ? ` aria-label="${o.l}"` : ''}>${t}</button>`, nums = [...new Set([1, page - 1, page, page + 1, last])].filter(p => p >= 1 && p <= last).sort((a, b) => a - b);
    const mid = !sizes ? '' : nums.map((p, i) => (i && p - nums[i - 1] > 1 ? '<i>…</i>' : '') + b(p, num(p), {on: p === page})).join('');
    return `<span class="num">${total ? num((page - 1) * size + 1) + ' to ' + num(Math.min(total, page * size)) : 0} of ${num(total)}</span>` + (sizes ? `<label class="pgr-size"><span>Rows</span><select data-pgs>${[10, 25, 50].map(n => `<option${n === size ? ' selected' : ''}>${n}</option>`).join('')}</select></label>` : '')
      + `<nav aria-label="Pages">${b(page - 1, '<svg class="i"><use href="#chev"/></svg>', {off: page === 1, l: 'Previous page'})}${mid}${b(page + 1, '<svg class="i"><use href="#chev"/></svg>', {off: page === last, l: 'Next page'})}</nav>`; };

  /* ---- 3. Ticket lists: whatever the size of the data, only one page of rows is ever drawn ---- */
  const G = [['Overdue', 'clear these first'], ['Due today', ''], ['Later / no due date', '']], W = [31, 15, 12, 13, 11, 11, 7], AZ = (a, b) => a < b ? -1 : a > b ? 1 : 0;
  const SORT = {urg: (a, b) => grp(a) - grp(b) || PRI[a.pri][1] - PRI[b.pri][1] || AZ(a.due || '9', b.due || '9') || AZ(a.id, b.id), due: (a, b) => AZ(a.due || '9', b.due || '9') || AZ(a.id, b.id), prop: (a, b) => AZ(a.prop, b.prop) || AZ(a.id, b.id), new: (a, b) => AZ(b.at, a.at) || AZ(b.id, a.id)};
  const list = key => {
    const view = $('#view-tk-' + key), root = $('[data-tkl]', view), k4 = $('.mt-k4', view), st = {q: '', prop: '', dept: '', st: 'act', sort: 'urg', tile: '', page: 1, size: 10}; let rows = [], cnt = [], seen = -1;
    root.classList.add('trv-l');
    root.innerHTML = `<div class="hlp-ctl trv-tools"><label class="fld grow"><span>Search</span><input type="search" maxlength="80" placeholder="Title, code or description"></label><label class="fld"><span>Property</span><select data-f="prop"></select></label><label class="fld"><span>Department</span><select data-f="dept"></select></label>
      <label class="fld"><span>Status</span><select data-f="st"><option value="act">Active (open)</option>${opts(STS)}<option value="">All statuses</option></select></label><label class="fld"><span>Sort by</span><select data-f="sort"><option value="urg">Urgency</option><option value="due">Due date</option><option value="prop">Property</option><option value="new">Newest</option></select></label><button class="btn-ghost" type="button" data-clr hidden>Clear</button></div>
      <div class="tbl-wrap"><table class="compact trv-t tk-l"><colgroup>${W.map(w => `<col style="width:${w}%">`).join('')}</colgroup><thead><tr><th>Ticket</th><th>Property</th><th>Raised by</th><th>Assignee</th><th>Due</th><th>Status</th><th></th></tr></thead><tbody></tbody></table></div><div class="mt-empty" hidden></div><div class="pgr"></div>`;
    const body = $('tbody', root), q = $('input', root), clr = $('[data-clr]', root), emp = $('.mt-empty', root), pg = $('.pgr', root), box = $('.tbl-wrap', root);
    const row = t => `<tr data-id="${esc(t.id)}"><td><a class="tk-ti" href="#tk-t-${encodeURIComponent(t.id)}" title="${esc(t.title)}">${esc(t.title)}</a><span class="tk-meta"><code>${esc(t.id)}</code>${pchip(t.pri)}${t.photos ? `<span class="tk-ph" title="Photo evidence attached">${ic('image')}${num(t.photos)}</span>` : ''}</span></td><td>${el(t.prop)}${el(t.dept, 'muted')}</td><td>${el(t.by)}${t.cat ? el(t.cat, 'muted') : ''}</td><td>${el(who(t))}</td><td>${dueT(t)}</td><td>${chip(t.st)}</td><td class="r"><a class="btn-ghost sm" href="#tk-t-${encodeURIComponent(t.id)}" aria-label="Open ${esc(t.id)}">Open</a></td></tr>`;
    const draw = () => { const last = Math.max(1, Math.ceil(rows.length / st.size)); st.page = Math.min(Math.max(1, st.page), last); let g = -1;
      body.innerHTML = rows.slice((st.page - 1) * st.size, st.page * st.size).map(t => { let h = ''; if(st.sort === 'urg' && live(t) && grp(t) !== g){ g = grp(t); h = `<tr class="tk-grp"><td colspan="7">${G[g][0]} · ${num(cnt[g])}${G[g][1] ? `<em> - ${G[g][1]}</em>` : ''}</td></tr>`; } return h + row(t); }).join('');
      box.hidden = !rows.length; pg.hidden = !rows.length; emp.hidden = !!rows.length; pg.innerHTML = pager(rows.length, st.page, st.size, true);
      const f = st.q || st.prop || st.dept || st.st !== 'act' || st.tile; clr.hidden = !f;
      if(!rows.length){ emp.className = 'mt-empty' + (f ? '' : ' pp-big'); emp.innerHTML = f ? 'Nothing matches. Try another search or clear the filters.' : `<svg class="i"><use href="#check"/></svg><b>All clear!</b><span>There are no tickets in this view right now.</span><a class="btn-solid" href="#tk-new">${ic('plus')}Raise a ticket</a>`; }
      const c = counts()[key]; [['late', 'Overdue', 'bad'], ['today', 'Due today', 'hr-w'], ['act', 'Open & active', ''], ['done', 'Completed', 'ok']].forEach(([n, l, cl], i) => { const b = k4.children[i], on = st.tile ? st.tile === n : n === 'act' && st.st === 'act'; b.dataset.tile = n; b.setAttribute('aria-pressed', on); b.innerHTML = `<small>${esc(l)}</small><b class="num ${cl}">${num(c[n])}</b>`; });
      $('[data-tkn]', view).textContent = num(rows.length); };
    const run = () => { if(seen !== ver){ seen = ver; const ps = new Set(), ds = new Set(); T.forEach(t => { if(SCOPE[key](t)){ ps.add(t.prop); ds.add(t.dept); } }); [['prop', ps, 'All properties'], ['dept', ds, 'All departments']].forEach(([k, s, l]) => { if(st[k] && !s.has(st[k])) s.add(st[k]); $(`[data-f=${k}]`, root).innerHTML = `<option value="">${l}</option>` + opts([...s].sort(), st[k]); }); }
      const w = st.q.toLowerCase().split(/\s+/).filter(Boolean); rows = T.filter(t => SCOPE[key](t) && (st.st === 'act' ? live(t) : !st.st || t.st === st.st) && (st.tile === 'late' ? late(t) : st.tile === 'today' ? live(t) && t.due === TODAY : true) && (!st.prop || t.prop === st.prop) && (!st.dept || t.dept === st.dept) && w.every(x => text(t).includes(x)));
      rows.sort(st.st === '' && st.sort === 'urg' ? (a, b) => live(b) - live(a) || SORT.urg(a, b) : SORT[st.sort]); cnt = [0, 0, 0]; rows.forEach(t => { if(live(t)) cnt[grp(t)]++; }); draw(); };
    const sync = () => { root.querySelectorAll('[data-f]').forEach(s => s.value = st[s.dataset.f]); q.value = st.q; };
    let tm; q.addEventListener('input', () => { clearTimeout(tm); tm = setTimeout(() => { st.q = q.value.trim(); st.page = 1; run(); }, 150); });
    root.addEventListener('change', e => { const s = e.target; if(s.dataset.f){ st[s.dataset.f] = s.value; if(s.dataset.f === 'st') st.tile = ''; st.page = 1; run(); } else if('pgs' in s.dataset){ st.size = +s.value; st.page = 1; draw(); } });
    root.addEventListener('click', e => { const b = e.target.closest('button'); if(b){ if(b.dataset.pg){ st.page = +b.dataset.pg; draw(); if(root.getBoundingClientRect().top < 0) root.scrollIntoView({block: 'start'}); } else if(b === clr){ Object.assign(st, {q: '', prop: '', dept: '', st: 'act', tile: '', page: 1}); sync(); run(); q.focus(); } return; }
      const tr = e.target.closest('tr[data-id]'); if(tr && !e.target.closest('a') && !String(getSelection())) go('tk-t-' + encodeURIComponent(tr.dataset.id)); });
    k4.addEventListener('click', e => { const b = e.target.closest('[data-tile]'); if(!b) return; tile(b.dataset.tile); });
    const tile = n => { st.tile = n === 'act' || st.tile === n ? '' : n; st.st = st.tile === 'done' ? 'Done' : 'act'; st.page = 1; run(); sync(); };
    return {run, tile: n => { Object.assign(st, {q: '', prop: '', dept: '', tile: ''}); tile(n); }};
  };
  const L = {}; Object.keys(SCOPE).forEach(k => L[k] = list(k));

  /* ---- 4. Overview ---- */
  const overview = () => { const c = counts(); Object.keys(SCOPE).forEach(k => $(`[data-tko="${k}"]`).textContent = num(c[k].act)); };

  /* ---- 5. Ticket and project page ---- */
  const shown = {}, STEP = 10;   /* long lists inside a ticket open a few rows at a time */
  const some = (a, key, row, none, tail) => { if(!a.length) return `<p class="mt-note">${none}</p>`; const n = shown[key] || STEP, from = tail ? Math.max(0, a.length - n) : 0, cut = a.slice(from, from + n), rest = a.length - cut.length, more = rest > 0 ? `<button class="link tk-more" type="button" data-more="${esc(key)}">Show ${num(Math.min(50, rest))} ${tail ? 'earlier' : 'more'} of ${num(rest)}</button>` : '';
    return (tail ? more : '') + `<ul class="tk-ul">${cut.map((x, i) => row(x, from + i)).join('')}</ul>` + (tail ? '' : more); };
  const long = (s, key) => s.length > 700 && !shown[key] ? esc(s.slice(0, 600).replace(/\s+\S*$/, '')) + `… <button class="link" type="button" data-more="${esc(key)}">Show all</button>` : esc(s);
  const panel = (h, sub, body, act = '') => `<section class="card panel"><div class="mod-h"><div><h3>${h}</h3>${sub ? `<p>${sub}</p>` : ''}</div>${act}</div>${body}</section>`;
  const pin = (k, l = 'Person') => `<input data-k="${k}" data-person list="tk-people" autocomplete="off" aria-label="${l}" placeholder="${l}">`;
  const PH = {}, pics = (t, k) => { const l = PH[t.id + k] || []; return `<label class="btn-ghost tk-file">${ic('image')}Add photos<input type="file" accept="image/*" multiple data-file="${k}"></label>` + (l.length ? `<div class="tk-pics">${l.map((p, i) => `<span><img src="${p.url}" alt="${esc(p.name)}"><button type="button" data-a="unpic" data-fk="${k}" data-i="${i}" aria-label="Remove ${esc(p.name)}">${ic('x')}</button></span>`).join('')}</div>` : ''); };
  const del = (a, i, l) => `<button class="tk-x" type="button" data-a="${a}" data-i="${i}" aria-label="Remove ${esc(l)}">${ic('x')}</button>`;
  const detail = (root, t) => {
    const on = live(t) && !t.archived, F = full(t), k = t.id, left = t.crit.filter(c => !c.d).length, chk = (c, i, a, x) => `<li><label class="pp-chk"><input type="checkbox" data-c="${a}" data-i="${i}"${c.d ? ' checked' : ''}${on ? '' : ' disabled'}><span><span${c.d ? ' class="tk-dn"' : ''}>${esc(c.t)}</span>${x ? `<small>${x}</small>` : ''}</span></label>`;
    const review = t.st === 'In Review' ? panel(t.proj ? 'Pending sign-off' : 'Submitted for review', t.review ? `${esc(t.review.by)} · ${ft(t.review.at)}` : '', `${t.review && t.review.note ? `<p class="tk-desc">${long(t.review.note, k + 'rv')}</p>` : ''}${on ? `<form data-do="back" class="tk-col" novalidate><label class="fld"><span>Reason, if you are sending it back</span><textarea data-k="back" rows="2" maxlength="1000"></textarea></label><div class="hlp-ctl tk-end"><button class="btn-ghost" type="submit">Send back</button><button class="btn-solid" type="button" data-a="approve">${t.proj ? 'Sign off' : 'Approve'} (Done)</button></div></form>` : ''}`)
      : on ? panel(t.proj ? 'Send for sign-off' : 'Submit for review', F && left ? `Tick ${left === 1 ? 'the last completion criterion' : 'all ' + num(left) + ' remaining completion criteria'} first.` : 'Describe what was done and attach photos as proof. This goes to the person who raised the ticket to review and approve.', F && left ? '' : `<form data-do="review" class="tk-col" novalidate><label class="fld"><span>What was done</span><textarea data-k="review" rows="3" maxlength="2000" placeholder="e.g. Replaced thermostat and cleaned filter; cooling restored at 22°C."></textarea></label>${pics(t, 'rv')}<div class="hlp-ctl tk-end"><button class="btn-solid" type="submit">${t.proj ? 'Send for sign-off' : 'Submit for review'}</button></div></form>`) : '';
    const work = !F ? '' : panel('Progress', t.rep ? 'Repeats ' + t.rep.toLowerCase() + '. Closing this one opens the next.' : '', bar(prog(t)) + (t.obj ? `<div class="tk-obj"><small class="trv-bh">Core objective</small><p>${long(t.obj, k + 'ob')}</p></div>` : ''))
      + panel(`Completion criteria <span class="chip na nodot">${num(t.crit.length - left)} of ${num(t.crit.length)}</span>`, 'What "done" means. The task cannot be closed until every box is ticked.', some(t.crit, k + 'cr', (c, i) => chk(c, i, 'crit') + (on ? del('xcrit', i, c.t) : '') + '</li>', 'No criteria yet.') + (on ? `<form class="tk-in" data-do="crit" novalidate><input data-k="crit" maxlength="200" aria-label="Completion criterion" placeholder="Add a completion criterion"><button class="btn-ghost" type="submit">${ic('plus')}Add</button></form>` : ''))
      + panel('Stages', 'They run in parallel. A stage closes when you tick it, or when its last sub-task is done.', some(t.stages, k + 'sg', (c, i) => chk(c, i, 'stage', esc(c.own) + (c.from || c.to ? ' · ' + fd(c.from) + ' to ' + fd(c.to) : '') + (c.note ? ' · ' + esc(c.note) : '')) + (on ? del('xstage', i, c.t) : '') + '</li>', 'No stages yet.') + (on ? `<form class="tk-in" data-do="stage" novalidate><input data-k="sgt" maxlength="120" aria-label="Stage name" placeholder="New stage name">${pin('sgo', 'Owner')}<span class="dp"><input type="date" data-k="sgf" aria-label="Starts"></span><span class="dp"><input type="date" data-k="sge" aria-label="Ends"></span><button class="btn-ghost" type="submit">${ic('plus')}Add</button></form>` : ''))
      + panel(`Sub-tasks <span class="chip na nodot">${num(t.subs.filter(x => x.d).length)} of ${num(t.subs.length)}</span>`, 'Each has an owner and a due date. Linking one to a stage is optional.', some(t.subs, k + 'sb', (c, i) => chk(c, i, 'sub', esc(c.own) + (c.stage ? ' · ' + esc(c.stage) : '') + (c.due ? ' · due ' + fd(c.due) : '')) + (on ? del('xsub', i, c.t) : '') + '</li>', 'No sub-tasks yet.') + (on ? `<form class="tk-in" data-do="sub" novalidate><input data-k="sbt" maxlength="120" aria-label="Sub-task" placeholder="Add a sub-task">${pin('sbo', 'Owner')}<label class="fld"><select data-k="sbs" aria-label="Stage"><option value="">No stage</option>${t.stages.slice(0, 50).map(s => `<option>${esc(s.t)}</option>`).join('')}</select></label><span class="dp"><input type="date" data-k="sbd" aria-label="Due"></span><button class="btn-ghost" type="submit">${ic('plus')}Add</button></form>` : ''))
      + panel('Blockers & risks', 'A stuck task should say so loudly, with an owner and a date.', some(t.blocks, k + 'bl', (c, i) => `<li><span><b class="${c.d ? 'tk-dn' : 'tk-late'}">${esc(c.t)}</b><small>${esc(c.own)}${c.eta ? ' · expected ' + fd(c.eta) : ''}</small></span>${on && !c.d ? `<button class="btn-ghost sm" type="button" data-a="unblock" data-i="${i}">Resolve</button>` : c.d ? '<span class="chip good nodot">Resolved</span>' : ''}</li>`, 'No blockers.') + (on ? `<form class="tk-in" data-do="block" novalidate><input data-k="blt" maxlength="200" aria-label="Blocker" placeholder="What is blocking this?">${pin('blo', 'Owner')}<span class="dp"><input type="date" data-k="ble" aria-label="Expected by"></span><button class="btn-ghost" type="submit">Raise</button></form>` : ''));
    const dir = t.dept === 'IT' && !F && (on || t.director) ? panel('Director approval', 'Repairs and purchases that carry a cost can be sent to a Director for sign-off before IT proceeds.', '', t.director ? `<span class="chip watch nodot">${esc(t.director)}</span>` : `<button class="btn-ghost" type="button" data-a="director">Send for Director approval</button>`) : '';
    const kv = (a, b, c) => `<div><dt>${a}</dt><dd${c ? ` class="${c}"` : ''}>${b}</dd></div>`, evs = t.ev;
    root.innerHTML = `<section class="card panel trv-all"><div class="mod-h"><div class="trv-st"><code>${esc(t.id)}</code>${pchip(t.pri)}${chip(t.proj ? pst(t) : t.st)}${late(t) ? `<span class="chip act nodot">${num(days(t))} day${days(t) === 1 ? '' : 's'} late</span>` : ''}${t.proj ? '<span class="chip na nodot">Project</span>' : ''}</div>
        <div class="hlp-ctl">${on && t.st === 'Open' ? '<button class="btn-solid" type="button" data-a="start">Start</button>' : ''}${on && !t.proj ? '<button class="btn-ghost" type="button" data-a="project">Convert to project</button>' : ''}${t.proj && !live(t) ? `<button class="btn-ghost" type="button" data-a="archive">${t.archived ? 'Unarchive' : 'Archive'}</button>` : ''}${on ? `<button class="btn-ghost" type="button" data-a="cancel">${shown[k + 'cx'] ? 'Yes, cancel it' : t.proj ? 'Cancel project' : 'Cancel ticket'}</button>` : ''}${on && shown[k + 'cx'] ? '<button class="btn-ghost" type="button" data-a="keep">Keep it</button>' : ''}</div></div>
        <dl class="trv-kv tk-kv">${kv('Property', esc(t.prop))}${kv('Department', esc(t.dept))}${kv('Due', t.due ? fd(t.due) + (t.time ? ', ' + esc(t.time) : '') : '-', late(t) ? 'tk-late' : '')}${kv('Raised by', esc(t.by) + (t.at ? ' · ' + fd(t.at) : ''))}</dl></section>
      <div class="trv-main">${dir}${t.desc ? panel('Description', '', `<p class="tk-desc">${long(t.desc, k + 'ds')}</p>${t.asset ? `<p class="mt-note">Asset ID: ${esc(t.asset)}</p>` : ''}`) : ''}${work}${review}
        ${panel(`Discussion <span class="chip na nodot">${num(t.cm.length)}</span>`, '', some(t.cm, k + 'cm', (c, i) => `<li><span><b>${esc(c[1])}</b> <small class="tk-in1">${ft(c[0])}</small><p class="tk-desc">${long(c[2], k + 'cm' + i)}</p></span></li>`, 'No comments yet.', true) + `<form data-do="post" class="tk-col" novalidate><textarea data-k="post" rows="2" maxlength="2000" aria-label="Add a comment" placeholder="Add a comment"></textarea><div class="hlp-ctl tk-end">${t.to.length ? '<button class="btn-ghost" type="button" data-a="mention">@ mention assignee</button>' : ''}<button class="btn-solid" type="submit">Post</button></div></form>`)}</div>
      <aside class="trv-main">${panel(t.to.length > 1 ? `Assigned to <span class="chip na nodot">${num(t.to.length)}</span>` : 'Assigned to', '', some(t.to.length ? t.to : [QUEUE], k + 'to', p => `<li><span><b>${esc(p)}</b></span></li>`, '') + (on ? `<form class="tk-in" data-do="assign" novalidate>${pin('asg', 'Assign to')}<button class="btn-ghost" type="submit">Assign</button></form>` : ''))}
        ${F ? panel('People & roles', 'Actioners work it. Observers only read it.', some(t.people, k + 'pp', (p, i) => `<li><span><b>${esc(p[0])}</b><small>${esc(p[1])}</small></span>${on && p[1] !== 'Owner' ? del('xperson', i, p[0]) : ''}</li>`, 'Nobody yet.') + (on ? `<form class="tk-in" data-do="person" novalidate>${pin('ppl')}<label class="fld"><select data-k="ppr" aria-label="Role"><option>Actioner</option><option>Observer</option></select></label><button class="btn-ghost" type="submit">Add</button></form>` : '')) : ''}
        ${panel('Details', '', `<dl class="trv-dl"><dt>Created</dt><dd>${ft(t.at)}</dd><dt>Started</dt><dd>${ft(t.started)}</dd>${t.closed ? `<dt>Closed</dt><dd>${ft(t.closed)}</dd>` : ''}${t.mob ? `<dt>Mobile</dt><dd>${esc(t.mob)}</dd>` : ''}${t.cat ? `<dt>Category</dt><dd>${esc(t.cat)}</dd>` : ''}${t.rep ? `<dt>Repeats</dt><dd>${t.rep}</dd>${t.due ? `<dt>Next opens</dt><dd>${fd(addD(t.due, REP[t.rep]))}</dd>` : ''}` : ''}${t.photos ? `<dt>Photos</dt><dd>${num(t.photos)}</dd>` : ''}</dl>`)}
        ${panel('Activity', '', evs.length ? `<ol class="trv-tl">${evs.slice(0, shown[k + 'ev'] || 6).map(e => `<li><b>${esc(e[1])}</b><span>${esc(e[2])} · ${ft(e[0])}</span>${e[3] ? `<q>${esc(e[3].slice(0, 160))}${e[3].length > 160 ? '…' : ''}</q>` : ''}</li>`).join('')}</ol>${evs.length > (shown[k + 'ev'] || 6) ? `<button class="link tk-more" type="button" data-more="${esc(k)}ev">Show more of ${num(evs.length)}</button>` : ''}` : '<p class="mt-note">No entries yet.</p>')}</aside>`;
    root.dataset.id = t.id;
  };
  const again = (root, drop) => { const t = byId.get(root.dataset.id); if(!t) return; const keep = {}; root.querySelectorAll('[data-k]').forEach(i => { if(i.value && !(drop || []).includes(i.dataset.k)) keep[i.dataset.k] = i.value; }); const y = scrollY; detail(root, t); root.querySelectorAll('[data-k]').forEach(i => { if(keep[i.dataset.k] !== undefined) i.value = keep[i.dataset.k]; }); scrollTo(0, y); };
  const val = (root, k) => { const i = $(`[data-k="${k}"]`, root); return i ? i.value.trim() : ''; };
  const need = (root, k, m) => { say(m); const i = $(`[data-k="${k}"]`, root); if(i) i.focus(); return true; };
  const person = (root, k, must) => { const v = val(root, k); if(!v) return must ? (need(root, k, 'Pick a person from the list.'), null) : ME; const f = [ME, ...PEOPLE].find(p => p.toLowerCase() === v.toLowerCase()); if(!f) need(root, k, 'Pick a person from the list.'); return f || null; };
  const close = t => { t.st = 'Done'; t.closed = stamp(); log(t, t.proj ? 'Signed off (Done)' : 'Approved (Done)');
    if(t.rep){ const due = addD(t.due && t.due > TODAY ? t.due : TODAY, REP[t.rep]); const n = add({...t, id: newId(), st: 'Open', due, at: stamp(), started: '', closed: '', review: null, photos: 0, cm: [], crit: t.crit.map(c => ({...c, d: false})), stages: t.stages.map(s => ({...s, d: false, note: ''})), subs: t.subs.map(s => ({...s, d: false})), blocks: [], ev: [[stamp(), 'Created', 'System (repeat)', 'Next of ' + t.id]]}); return ' Next one opened: ' + n.id + '.'; } return ''; };
  const wire = root => {
    root.addEventListener('click', e => { const m = e.target.closest('[data-more]'); if(m){ const k = m.dataset.more; shown[k] = (shown[k] || (k.endsWith('ev') ? 6 : STEP)) + 50; return again(root); }
      const b = e.target.closest('[data-a]'); if(!b) return; const t = byId.get(root.dataset.id), a = b.dataset.a, i = +b.dataset.i; if(!t) return;
      if(a === 'mention'){ const x = $('[data-k="post"]', root); x.value = '@' + t.to[0] + ' ' + x.value; return x.focus(); }
      if(a === 'unpic'){ PH[t.id + b.dataset.fk].splice(i, 1); return again(root); }
      if(a === 'keep'){ delete shown[t.id + 'cx']; return again(root); }
      if(a === 'cancel' && !shown[t.id + 'cx']){ shown[t.id + 'cx'] = 1; return again(root); }
      if(a === 'start'){ t.st = 'In Progress'; t.started = stamp(); log(t, 'Started'); say(t.id + ' started.'); }
      else if(a === 'cancel'){ delete shown[t.id + 'cx']; t.st = 'Cancelled'; t.closed = stamp(); log(t, 'Cancelled'); say(t.id + ' cancelled.'); }
      else if(a === 'project'){ t.proj = true; if(!t.obj) t.obj = t.title; if(!t.people.length) t.people = [[ME, 'Owner'], ...t.to.filter(p => p !== ME).map(p => [p, 'Actioner'])]; else if(!part(t)) t.people.push([ME, 'Actioner']); if(!t.crit.length) t.crit = [{t: 'The work is complete', d: false}]; log(t, 'Converted to a project'); say(t.id + ' is now a project. Find it in Projects.'); }
      else if(a === 'archive'){ t.archived = !t.archived; log(t, t.archived ? 'Archived' : 'Unarchived'); say(t.id + (t.archived ? ' archived.' : ' unarchived.')); }
      else if(a === 'director'){ t.director = 'Waiting for Director'; log(t, 'Sent for Director approval'); say('Sent for Director approval.'); }
      else if(a === 'approve'){ if(full(t) && t.crit.some(c => !c.d)) return say('Tick every completion criterion first.'); if(blocked(t)) return say('Resolve the open blockers first.'); say(t.id + ' is done.' + close(t)); }
      else if(a === 'unblock'){ t.blocks[i].d = true; log(t, 'Blocker resolved', t.blocks[i].t); }
      else if(a === 'xcrit'){ if(t.crit.length === 1) return say('At least one completion criterion is required.'); log(t, 'Criterion removed', t.crit[i].t); t.crit.splice(i, 1); }
      else if(a === 'xstage'){ const n = t.stages[i].t; t.subs.forEach(s => { if(s.stage === n) s.stage = ''; }); t.stages.splice(i, 1); }
      else if(a === 'xsub') t.subs.splice(i, 1); else if(a === 'xperson'){ const p = t.people[i][0]; t.people.splice(i, 1); log(t, 'Person removed', p); }
      changed(t); again(root, a === 'approve' ? ['back'] : []); side(); });
    root.addEventListener('change', e => { const t = byId.get(root.dataset.id), c = e.target; if(!t) return;
      if(c.dataset.file){ const k = t.id + c.dataset.file, l = PH[k] = PH[k] || []; [...c.files].forEach(f => { if(!/^image\//.test(f.type)) return say(f.name + ' is not a photo.'); if(f.size > 15728640) return say(f.name + ' is over 15 MB.'); if(l.length >= 10) return say('Up to 10 photos.'); l.push({name: f.name, url: URL.createObjectURL(f)}); }); return again(root); }
      if(!c.dataset.c) return; const i = +c.dataset.i, list = {crit: t.crit, stage: t.stages, sub: t.subs}[c.dataset.c]; list[i].d = c.checked; log(t, (c.checked ? 'Ticked' : 'Unticked'), list[i].t);
      if(c.dataset.c === 'sub' && list[i].stage){ const s = t.stages.find(x => x.t === list[i].stage); if(s){ s.d = t.subs.filter(x => x.stage === s.t).every(x => x.d); } }
      const sel = `[data-c="${c.dataset.c}"][data-i="${i}"]`; changed(t); again(root); const n = $(sel, root); if(n) n.focus({preventScroll: true}); side(); });
    root.addEventListener('submit', e => { e.preventDefault(); const t = byId.get(root.dataset.id), d = e.target.dataset.do; if(!t) return; let drop = [], p;
      if(d === 'post'){ const v = val(root, 'post'); if(!v) return need(root, 'post', 'Write a comment first.'); t.cm.push([stamp(), ME, v]); drop = ['post']; }
      else if(d === 'review'){ const v = val(root, 'review'); if(!v) return need(root, 'review', 'Say what was done first.'); if(blocked(t)) return say('Resolve the open blockers first.'); const l = PH[t.id + 'rv'] || []; t.photos += l.length; PH[t.id + 'rv'] = []; t.st = 'In Review'; if(!t.started) t.started = stamp(); t.review = {at: stamp(), by: ME, note: v}; log(t, t.proj ? 'Sent for sign-off' : 'Submitted for review', v); drop = ['review']; say(t.id + (t.proj ? ' sent for sign-off.' : ' submitted for review.')); }
      else if(d === 'back'){ const v = val(root, 'back'); if(!v) return need(root, 'back', 'Give a reason for sending it back.'); t.st = 'In Progress'; t.review = null; log(t, 'Sent back', v); drop = ['back']; say(t.id + ' sent back.'); }
      else if(d === 'crit'){ const v = val(root, 'crit'); if(!v) return need(root, 'crit', 'Type a criterion first.'); t.crit.push({t: v, d: false}); drop = ['crit']; }
      else if(d === 'stage'){ const v = val(root, 'sgt'); if(!v) return need(root, 'sgt', 'Name the stage first.'); if(t.stages.some(s => s.t.toLowerCase() === v.toLowerCase())) return need(root, 'sgt', 'There is already a stage with that name.'); if(!(p = person(root, 'sgo'))) return; const f = val(root, 'sgf'), z = val(root, 'sge'); if(f && z && z < f) return need(root, 'sge', 'The end date is before the start date.'); t.stages.push({t: v, own: p, from: f, to: z, d: false, note: ''}); drop = ['sgt', 'sgo', 'sgf', 'sge']; }
      else if(d === 'sub'){ const v = val(root, 'sbt'); if(!v) return need(root, 'sbt', 'Type a sub-task first.'); if(!(p = person(root, 'sbo'))) return; const sg = val(root, 'sbs'); t.subs.push({t: v, own: p, stage: sg, due: val(root, 'sbd'), d: false}); const s = t.stages.find(x => x.t === sg); if(s) s.d = false; drop = ['sbt', 'sbo', 'sbs', 'sbd']; }
      else if(d === 'block'){ const v = val(root, 'blt'); if(!v) return need(root, 'blt', 'Say what is blocking this.'); if(!(p = person(root, 'blo'))) return; t.blocks.push({t: v, own: p, eta: val(root, 'ble'), d: false}); log(t, 'Blocker raised', v); drop = ['blt', 'blo', 'ble']; }
      else if(d === 'assign'){ if(!(p = person(root, 'asg', true))) return; if(t.to.includes(p)) return need(root, 'asg', p + ' is already assigned.'); t.to = [p]; log(t, 'Assigned', p); drop = ['asg']; say(t.id + ' assigned to ' + p + '.'); }
      else if(d === 'person'){ if(!(p = person(root, 'ppl', true))) return; if(t.people.some(x => x[0] === p)) return need(root, 'ppl', p + ' is already on it.'); t.people.push([p, val(root, 'ppr') || 'Actioner']); log(t, 'Person added', p); drop = ['ppl']; }
      changed(t); again(root, drop); const f = $(`form[data-do="${d}"] [data-k]`, root); if(f) f.focus({preventScroll: true}); side(); });
  };
  wire($('#tkt-b')); wire($('#tkp-b'));
  /* Person boxes suggest at most 20 names, however many people there are */
  const dl = document.createElement('datalist'); dl.id = 'tk-people'; document.body.append(dl);
  const hint = e => { const i = e.target; if(!i.matches || !i.matches('[data-person]')) return; const v = i.value.trim().toLowerCase(), out = []; for(const p of [ME, ...PEOPLE]){ if(p.toLowerCase().includes(v)) out.push(p); if(out.length === 20) break; } dl.innerHTML = out.map(p => `<option value="${esc(p)}">`).join(''); };
  document.addEventListener('input', hint); document.addEventListener('focusin', hint);

  /* ---- 6. Projects ---- */
  const pj = {st: 'All', q: '', page: 1, size: 8};
  const side = () => { if($('#view-tk-proj').hidden) return; const id = cur(); const all = T.filter(t => t.proj && part(t)), w = pj.q.toLowerCase();
    const rows = all.filter(t => (pj.st === 'All' ? !t.archived : pst(t) === pj.st) && (!w || text(t).includes(w))).sort((a, b) => live(b) - live(a) || AZ(a.due || '9', b.due || '9')), last = Math.max(1, Math.ceil(rows.length / pj.size)); pj.page = Math.min(Math.max(1, pj.page), last);
    $('#tkp-n').textContent = num(rows.length); $('#tkp-st').querySelectorAll('button').forEach(b => { const on = b.textContent === pj.st; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
    $('#tkp-l').innerHTML = rows.length ? `<div class="tm-pg tk-pl">${rows.slice((pj.page - 1) * pj.size, pj.page * pj.size).map(t => `<a href="#tk-p-${encodeURIComponent(t.id)}"${t.id === id ? ' class="on" aria-current="true"' : ''}><span>${el(t.title, 'b')}<small>${chip(pst(t))} ${dueT(t)}</small>${bar(prog(t))}</span></a>`).join('')}</div><div class="pgr mini">${pager(rows.length, pj.page, pj.size)}</div>` : '<div class="mt-empty">No projects match this filter.</div>'; };
  const cur = () => { const m = location.hash.match(/^#tk-p-(.+)$/); try { return m ? decodeURIComponent(m[1]) : ''; } catch(e) { return ''; } };
  $('#tkp-st').addEventListener('click', e => { const b = e.target.closest('button'); if(b){ pj.st = b.textContent; pj.page = 1; side(); } });
  $('#tkp-l').addEventListener('click', e => { const b = e.target.closest('[data-pg]'); if(b){ pj.page = +b.dataset.pg; side(); } });
  let pt; $('#tkp-q').addEventListener('input', e => { clearTimeout(pt); pt = setTimeout(() => { pj.q = e.target.value.trim(); pj.page = 1; side(); }, 150); });
  const miss = '<section class="card panel trv-all"><div class="mt-empty">There is no ticket with this number.</div></section>';

  /* ---- 7. New ticket, new project ---- */
  const nf = $('#tkn-f'), NW = {crit: [], stages: [], people: [], files: []}, isP = () => location.hash === '#tk-new-project';
  $('#tkn-prop').innerHTML = opts(PROPS, MYPROP); $('#tkn-dept').innerHTML = '<option value="">Select</option>' + opts(DEPTS); $('#tki-loc').innerHTML = opts(PROPS, MYPROP);
  const li = (a, k, row) => a.map((x, i) => `<li>${row(x)}<button type="button" data-x="${k}" data-i="${i}" aria-label="Remove">${ic('x')}</button></li>`).join('');
  const ndraw = () => { $('#tkn-cn').textContent = NW.crit.length; $('#tkn-crits').innerHTML = li(NW.crit, 'crit', x => `<span>${esc(x)}</span>`); $('#tkn-stages').innerHTML = li(NW.stages, 'stages', x => `<span>${esc(x[0])}</span><span class="muted">${esc(x[1])}</span>`); $('#tkn-people').innerHTML = '<li><span>You</span><span class="chip blue nodot">Owner</span></li>' + li(NW.people, 'people', x => `<span>${esc(x[0])}</span><span class="muted">${esc(x[1])}</span>`); $('#tkn-pics').innerHTML = li(NW.files, 'files', x => `<span>${esc(x.name)}</span>`); };
  const sub = () => { const a = $('#tkn-dept').value === 'Admin'; $('#tkn-sub').innerHTML = '<option value="">' + (a ? 'Select' : 'None for this department') + '</option>' + (a ? '<option>PA to the Director</option>' : ''); $('#tkn-sub').disabled = !a; };
  const due = () => { const d = $('#tkn-due').value; $('#tkn-time').disabled = !d; if(!d) $('#tkn-time').value = ''; $('#tkn-th').hidden = !!d; };
  $('#tkn-due').min = TODAY; $('#tkn-due').max = LAST; $('#tkn-dept').addEventListener('change', sub); ['input', 'change'].forEach(x => $('#tkn-due').addEventListener(x, due));
  const namePick = (id, must) => { const i = $(id), v = i.value.trim(); if(!v) return must ? (say('Pick a person from the list.'), i.focus(), null) : ''; const f = [ME, ...PEOPLE].find(p => p.toLowerCase() === v.toLowerCase()); if(!f){ say('Pick a person from the list.'); i.focus(); return null; } return f; };
  const addCrit = () => { const i = $('#tkn-crit'), v = i.value.trim(); if(!v){ say('Type a criterion first.'); return i.focus(); } NW.crit.push(v); i.value = ''; ndraw(); i.focus(); };
  const addStage = () => { const i = $('#tkn-stage'), v = i.value.trim(); if(!v){ say('Name the stage first.'); return i.focus(); } if(NW.stages.some(s => s[0].toLowerCase() === v.toLowerCase())) return say('There is already a stage with that name.'); const p = namePick('#tkn-sown'); if(p === null) return; NW.stages.push([v, p || ME]); i.value = $('#tkn-sown').value = ''; ndraw(); i.focus(); };
  const addPerson = () => { const p = namePick('#tkn-person', true); if(!p) return; if(p === ME || NW.people.some(x => x[0] === p)) return say(p + ' is already on it.'); NW.people.push([p, $('#tkn-role').value]); $('#tkn-person').value = ''; ndraw(); };
  [['#tkn-crit', addCrit], ['#tkn-stage', addStage], ['#tkn-sown', addStage], ['#tkn-person', addPerson]].forEach(([s, f]) => $(s).addEventListener('keydown', e => { if(e.key === 'Enter'){ e.preventDefault(); f(); } }));
  $('#tkn-crit-add').addEventListener('click', addCrit); $('#tkn-stage-add').addEventListener('click', addStage); $('#tkn-person-add').addEventListener('click', addPerson);
  nf.addEventListener('click', e => { const b = e.target.closest('[data-x]'); if(b){ NW[b.dataset.x].splice(+b.dataset.i, 1); ndraw(); } });
  const takeFiles = (inp, l, img) => { [...inp.files].forEach(f => { if(img && !/^image\//.test(f.type)) return say(f.name + ' is not a photo.'); if(!img && !/^image\/|\.(pdf|docx?|xlsx?|csv|txt)$/i.test(f.type + f.name)) return say(f.name + ' is not an allowed file type.'); if(f.size > 15728640) return say(f.name + ' is over 15 MB.'); if(l.length >= 10) return say('Up to 10 files.'); l.push({name: f.name}); }); inp.value = ''; };
  $('#tkn-file').addEventListener('change', e => { takeFiles(e.target, NW.files, true); ndraw(); });
  const bad = (id, m) => { const i = $(id); i.setAttribute('aria-invalid', 'true'); say(m); i.focus(); i.addEventListener('input', () => i.removeAttribute('aria-invalid'), {once: true}); };
  const wipe = () => { nf.reset(); NW.crit = []; NW.stages = []; NW.people = []; NW.files = []; nf.querySelectorAll('[aria-invalid]').forEach(i => i.removeAttribute('aria-invalid')); sub(); due(); ndraw(); };
  nf.addEventListener('submit', e => { e.preventDefault(); const v = id => $(id).value.trim();
    if(!v('#tkn-title')) return bad('#tkn-title', 'Give it a title.'); if(!v('#tkn-obj')) return bad('#tkn-obj', 'Write the core objective.'); if(!v('#tkn-dept')) return bad('#tkn-dept', 'Pick a department.');
    const d = v('#tkn-due'); if(d && d < TODAY) return bad('#tkn-due', 'The due date is in the past.'); if(d > LAST) return bad('#tkn-due', 'Pick a due date within one year.'); if($('#tkn-rep').value !== 'One-off' && !d) return bad('#tkn-due', 'A repeating task needs a due date.');
    if(!NW.crit.length && v('#tkn-crit')) addCrit(); if(!NW.crit.length) return bad('#tkn-crit', 'Add at least one completion criterion.'); const to = namePick('#tkn-asg'); if(to === null) return;
    const p = isP(), t = add({id: newId(), title: v('#tkn-title'), obj: v('#tkn-obj'), desc: v('#tkn-desc'), prop: v('#tkn-prop'), dept: v('#tkn-dept') , pri: v('#tkn-pri'), cat: v('#tkn-cat'), due: d, time: v('#tkn-time'), rep: v('#tkn-rep'), by: ME, to: to ? [to] : [], at: stamp(), photos: NW.files.length, proj: p, crit: NW.crit.map(t => ({t})), stages: NW.stages.map(s => ({t: s[0], own: s[1]})), people: [[ME, 'Owner'], ...NW.people], ev: [[stamp(), 'Created', ME, v('#tkn-sub')]]});
    wipe(); say((p ? 'Project ' : 'Ticket ') + t.id + ' created.'); go((p ? 'tk-p-' : 'tk-t-') + t.id); });
  $('#tkn-cancel').addEventListener('click', () => { const p = isP(); wipe(); go(p ? 'tk-proj' : 'tk-my'); });

  /* ---- 8. IT Support ---- */
  const itf = $('#tki-f'), itFiles = []; const itd = () => { $('#tki-files').innerHTML = li(itFiles, 'f', x => `<span>${esc(x.name)}</span>`); };
  const itReset = () => { itf.reset(); itFiles.length = 0; itd(); const d = new Date(); $('#tki-date').max = TODAY; $('#tki-date').value = TODAY; $('#tki-time').value = p2(d.getHours()) + ':' + p2(d.getMinutes()); };
  $('#tki-file').addEventListener('change', e => { takeFiles(e.target, itFiles); itd(); }); $('#tki-files').addEventListener('click', e => { const b = e.target.closest('[data-i]'); if(b){ itFiles.splice(+b.dataset.i, 1); itd(); } });
  $('#tki-clear').addEventListener('click', () => { itReset(); say('Form cleared.'); });
  itf.addEventListener('submit', e => { e.preventDefault(); const v = id => $(id).value.trim(); if(!/^[6-9]\d{9}$/.test(v('#tki-mob'))) return bad('#tki-mob', 'Enter a 10-digit mobile number.'); if(!v('#tki-cat')) return bad('#tki-cat', 'Pick an issue category.'); const d = v('#tki-date'), n = new Date(); if(!d) return bad('#tki-date', 'Pick the date of the issue.'); if(d > TODAY) return bad('#tki-date', 'The date of the issue is in the future.'); if(!v('#tki-time')) return bad('#tki-time', 'Add the time of the issue.'); if(d === TODAY && v('#tki-time') > p2(n.getHours()) + ':' + p2(n.getMinutes())) return bad('#tki-time', 'The time of the issue is in the future.'); if(!v('#tki-desc')) return bad('#tki-desc', 'Describe the problem.');
    const t = add({id: newId(), title: '[IT] ' + v('#tki-cat') + ' - ' + ME, cat: v('#tki-cat'), dept: 'IT', prop: v('#tki-loc'), by: ME, to: [ITDESK], pri: v('#tki-pri'), at: stamp(), desc: v('#tki-desc') + '\n\nHappened on ' + fd(d) + ' at ' + v('#tki-time') + (v('#tki-rem') ? '\nRemarks: ' + v('#tki-rem') : ''), asset: v('#tki-asset'), mob: v('#tki-mob'), photos: itFiles.length, ev: [[stamp(), 'Created', ME, 'IT Support form']]});
    itReset(); say('Ticket ' + t.id + ' sent to ' + ITDESK + '.'); go('tk-t-' + t.id); });

  /* ---- 9. Draw the page that is open, and nothing else ---- */
  let from = 'tk-all';
  const show = () => { const raw = location.hash.slice(1), h = pageOf();
    if(h.startsWith('tk-') && L[h.slice(3)]){ from = h; L[h.slice(3)].run(); }
    else if(h === 'tk-overview' || !h){ from = 'tk-overview'; overview(); }
    else if(h === 'tk-t'){ let id = ''; try { id = decodeURIComponent(raw.slice(5)); } catch(e) {} const t = byId.get(id), b = $('#tkt-back'); b.href = '#' + from; b.textContent = 'Back to ' + ({'tk-overview':'Overview','tk-my':'My tickets','tk-proj':'Projects'}[from] || NAMES[from.slice(3)]); $('#tkt-t').textContent = t ? t.title : 'Ticket not found'; $('#tkt-t').title = t ? t.title : ''; if(t) detail($('#tkt-b'), t); else { $('#tkt-b').innerHTML = miss; $('#tkt-b').dataset.id = ''; } }
    else if(h === 'tk-proj'){ from = 'tk-proj'; const id = cur(), t = byId.get(id), v = $('#view-tk-proj'); v.classList.toggle('sel', !!id); side(); const bx = $('#tkp-b'); $('#tkp-none').hidden = !!id; $('#tkp-d').hidden = !id; $('#tkp-t').textContent = t ? t.title : 'Project not found'; $('#tkp-t').title = t ? t.title : ''; if(t) detail(bx, t); else { bx.innerHTML = id ? miss : ''; bx.dataset.id = ''; } }
    else if(h === 'tk-new'){ const p = isP(); $('#tkn-h').textContent = p ? 'New project' : 'New ticket'; const b = $('#tkn-back'); b.href = p ? '#tk-proj' : '#tk-my'; b.textContent = 'Back to ' + (p ? 'Projects' : 'My tickets'); $('#tkn-go').textContent = p ? 'Create project' : 'Create ticket'; }
  };
  MS.tasks = {load, all: () => T};
  wipe(); itReset(); load(dummy(), true);
  addEventListener('hashchange', show);
})();

