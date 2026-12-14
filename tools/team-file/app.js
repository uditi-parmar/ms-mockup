/* ---------- Team (fix194): the Team pages with sample data. Names, codes and figures are made up; nothing is saved. ---------- */
(() => {
  const say = MS.toast, V = k => document.getElementById('view-tm-' + k), q = (s, r = document) => [...r.querySelectorAll(s)];
  const p2 = n => String(n).padStart(2, '0'), inr = n => '₹' + n.toLocaleString('en-IN');
  const MON = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  const day = (d, m = 12, y = 2026) => { const t = new Date(y, m - 1, d); return `${p2(t.getDate())}-${MON[t.getMonth()]}-${t.getFullYear()}`; };
  const pick = (a, i) => a[i % a.length], chip = (t, c) => `<span class="chip ${c} nodot">${t}</span>`;
  const ST = {Pending: 'watch', Approved: 'good', Rejected: 'act', Open: 'watch', Done: 'good', Joined: 'good', 'In progress': 'blue'};
  const st = s => chip(s, ST[s] || 'blue');

  /* ---- people: 14 direct reports and 34 under them ---- */
  const FIRST = ['Aarav','Ishita','Kabir','Meera','Rohan','Sana','Vihaan','Tara','Arjun','Nisha','Dev','Pooja','Kunal','Riya','Aman','Sneha'];
  const LAST = ['Sharma','Nair','Verma','Iyer','Khan','Bose','Rawat','Pillai','Joshi','Das','Menon','Gill'];
  const PROPS = ['Gokarna Luxuria','Goa Luxuria','Udaipur Select','Rishikesh Hostel','Manali Hostel'];
  const HEADS = ['Front Office Manager','Housekeeping Supervisor','F&B Manager','Maintenance Lead','Sales Executive','Accounts Executive','Property Manager'];
  const STAFF = ['Front Office Executive','Room Attendant','Steward','Commis','Electrician','Guest Relations Executive','Security Guard','Night Auditor'];
  const E = [...Array(48)].map((_, i) => { const direct = i < 14, first = pick(FIRST, i), last = pick(LAST, i * 5 + Math.floor(i / 12));
    return {i, id: 'IHPL' + (9001 + i), name: first + ' ' + last, des: direct ? pick(HEADS, i) : pick(STAFF, i * 3), prop: pick(PROPS, direct ? i : (i - 14) % 7),
      mob: '00000 0' + p2(i + 1) + '00', mail: `${first}.${last}${i}@example.com`.toLowerCase(), doj: day(3 + i * 7 % 24, 1 + i % 12, 2022 + i % 4), mgr: direct ? null : (i - 14) % 7}; });
  const D = E.filter(e => e.mgr === null), kids = e => E.filter(x => x.mgr === e.i);
  const who = e => `<b>${e.name}</b>`;

  /* ---- paged table put in place of an empty-state box ---- */
  const tables = [];
  function table(at, cols, rows, empty, size = 10){
    const box = document.createElement('div'); at.replaceWith(box); let page = 1;
    const draw = () => { const all = rows(), last = Math.max(1, Math.ceil(all.length / size)); page = Math.min(page, last);
      if(!all.length){ box.innerHTML = `<div class="mt-empty">${empty}</div>`; return; }
      const nums = [...Array(last)].map((_, k) => `<button type="button" data-pg="${k + 1}"${k + 1 === page ? ' class="on" aria-current="page"' : ''}>${k + 1}</button>`).join('');
      box.innerHTML = `<div class="tbl-wrap"><table class="compact tmc"><thead><tr>${cols.map(c => `<th${c[2] ? ` class="${c[2]}"` : ''}>${c[0]}</th>`).join('')}</tr></thead><tbody>`
        + all.slice((page - 1) * size, page * size).map(r => `<tr>${cols.map(c => `<td data-l="${c[0]}"${c[2] ? ` class="${c[2]}"` : ''}>${c[1](r)}</td>`).join('')}</tr>`).join('')
        + `</tbody></table></div><div class="pgr"><span class="num">${(page - 1) * size + 1} to ${Math.min(all.length, page * size)} of ${all.length}</span>${last > 1 ? `<nav aria-label="Pages">${nums}</nav>` : ''}</div>`; };
    box.addEventListener('click', e => { const b = e.target.closest('[data-pg]'); if(b){ page = +b.dataset.pg; draw(); } });
    const api = {draw, first: () => { page = 1; draw(); }}; tables.push(api); draw(); return api;
  }
  const empties = v => q('.mt-empty', v);

  /* ---- requests: one list each, shared by every page that shows them ---- */
  const state = i => i % 3 ? (i % 7 === 2 ? 'Rejected' : 'Approved') : 'Pending';
  const LV = [...Array(27)].map((_, i) => ({id: 'l' + i, e: E[(i * 5) % 48], type: pick(['Casual leave','Sick leave','Earned leave','Comp off'], i), from: day(2 + i), to: day(2 + i + i % 3), days: 1 + i % 3, bal: 2 + i * 3 % 14, s: state(i)}));
  const PU = [...Array(19)].map((_, i) => ({id: 'p' + i, e: E[(i * 7 + 3) % 48], date: day(13 - i % 12), time: (i % 2 ? '06:' : '09:') + p2(10 + i * 7 % 49) + (i % 2 ? ' pm' : ' am'), kind: i % 2 ? 'Out' : 'In', dist: 120 + i * 85 % 900 + ' m', s: i < 11 ? 'Pending' : state(i)}));
  const RG = [...Array(23)].map((_, i) => ({id: 'r' + i, e: E[(i * 11 + 1) % 48], date: day(13 - i % 13), in: '09:' + p2(i * 3 % 60), out: '06:' + p2(i * 9 % 60), why: pick(['Forgot to punch out','Phone battery died','Network issue','On property errand','Device not working'], i), s: i < 9 ? 'Pending' : pick(['Approved','Approved','Rejected','Cancelled'], i)}));
  const PA = [...Array(18)].map((_, i) => ({id: 'a' + i, e: E[(i * 13 + 2) % 48], type: i % 3 === 2 ? 'Deduction' : 'Addition', head: i % 3 === 2 ? pick(['Fine','Recovery'], i) : pick(['Incentive','Bonus','Reimbursement'], i), amt: 500 + i * 7 % 11 * 250, month: i % 2 ? 'Nov 2026' : 'Dec 2026', s: i < 6 ? 'Pending' : state(i)}));
  const IT = [...Array(16)].map((_, i) => ({id: 't' + i, e: E[(i * 17 + 4) % 48], item: pick(['Email account','Laptop','eZee login','Mobile SIM','MS portal access','Printer access'], i), on: day(12 - i % 11), with: pick(['Approver','IT desk'], i), s: i < 7 ? 'Open' : 'Done'}));
  const EX = [{e: E[20], last: day(31), why: 'Better opportunity', s: 'In progress'}, {e: E[33], last: day(15), why: 'Higher studies', s: 'In progress'}, {e: E[41], last: day(30, 11), why: 'Relocation', s: 'Done'}, {e: E[27], last: day(31, 10), why: 'Personal reasons', s: 'Done'}];
  const POS = [...Array(12)].map((_, i) => ({role: pick(STAFF, i), dept: pick(['Operations','Corporate F&B','Engineering','Sales - B2C','Finance'], i), prop: pick(PROPS, i), min: 14000 + i % 5 * 1500, max: 19000 + i % 5 * 2000, on: day(12 - i), s: state(i)}));
  const ONB = [...Array(11)].map((_, i) => ({name: pick(FIRST, i + 7) + ' ' + pick(LAST, i + 4), role: pick(STAFF, i + 2), prop: pick(PROPS, i + 1), doj: day(5 + i * 2), s: i < 4 ? 'Pending' : i < 8 ? 'Approved' : 'Joined'}));

  const counts = () => ({l: LV.filter(r => r.s === 'Pending'), p: PU.filter(r => r.s === 'Pending'), r: RG.filter(r => r.s === 'Pending'), a: PA.filter(r => r.s === 'Pending')});
  const acts = r => r.s === 'Pending' ? `<button class="btn-ghost sm" type="button" data-ok="${r.id}">Approve</button> <button class="btn-ghost sm" type="button" data-no="${r.id}">Reject</button>` : '';
  const emp = [['Employee', r => who(r.e)], ['ID', r => r.e.id]];

  /* ---- overview figures ---- */
  V('overview').querySelector('.hr-ban').remove();
  const kpi = () => { const c = counts(); q('.hlp-kpis b', V('overview')).forEach((b, i) => b.textContent = [D.length, c.l.length, c.r.length, c.p.length, ONB.filter(o => o.s === 'Pending').length][i]); };

  /* ---- Direct reports ---- */
  const my = V('my');
  table(empties(my)[0], [['Name', who], ['ID', e => e.id], ['Designation', e => e.des], ['Property', e => e.prop], ['Mobile', e => e.mob, 'num'], ['Email', e => e.mail], ['Joined', e => e.doj, 'num']], () => D, 'No direct reports.');
  my.querySelector('.mt-note').remove();

  /* ---- Reporting tree ---- */
  const tr = V('tree'), open = new Set([0, 1]); let find = '';
  const treeRows = () => D.flatMap(m => { const ks = kids(m), hit = e => !find || (e.name + ' ' + e.id + ' ' + e.des).toLowerCase().includes(find);
    const under = ks.filter(hit); if(find) return hit(m) || under.length ? [{e: m, d: 0}, ...under.map(e => ({e, d: 1}))] : [];
    return [{e: m, d: 0}, ...(open.has(m.i) ? ks.map(e => ({e, d: 1})) : [])]; });
  tr.querySelector('.tbl-wrap').insertAdjacentHTML('beforebegin', '<div></div>');
  const at = tr.querySelector('.tbl-wrap').previousElementSibling; tr.querySelector('.tbl-wrap').remove();
  const tree = table(at, [['Name', r => r.d ? `<span style="padding-left:28px">${r.e.name}</span>` : kids(r.e).length ? `<button class="btn-ghost sm" type="button" data-node="${r.e.i}" aria-expanded="${open.has(r.e.i)}">${open.has(r.e.i) ? '-' : '+'}</button> ${who(r.e)} ${chip(kids(r.e).length, 'blue')}` : who(r.e)], ['Employee ID', r => r.e.id], ['Designation', r => r.e.des], ['Property', r => r.e.prop]], treeRows, 'No one matches that search.', 14);
  tr.querySelector('.mt-note').textContent = `${E.length} people in your team · ${D.length} direct`;
  const exp = tr.querySelector('form button[data-msg]'); exp.removeAttribute('data-msg');
  exp.addEventListener('click', () => { const all = open.size < D.length; open.clear(); if(all) D.forEach(m => open.add(m.i)); exp.textContent = all ? 'Collapse all' : 'Expand all'; tree.first(); });
  const search = () => { find = tr.querySelector('input').value.trim().toLowerCase(); tree.first(); };
  tr.querySelector('input').addEventListener('input', search);
  tr.addEventListener('click', e => { const b = e.target.closest('[data-node]'); if(b){ const i = +b.dataset.node; open.has(i) ? open.delete(i) : open.add(i); tree.draw(); } });

  /* ---- goals: made up, set / achieved / missed for this FY ---- */
  E.forEach(e => { e.set = 16 + e.i * 7 % 9; e.pend = e.i % 4; e.ach = Math.round((e.set - e.pend) * (45 + e.i * 13 % 50) / 100); e.miss = e.set - e.pend - e.ach; e.pct = Math.round(e.ach * 100 / (e.set - e.pend)); });
  const sum = k => E.reduce((s, e) => s + e[k], 0);

  /* ---- Org tree ---- */
  const org = V('org'), sel = org.querySelector('#tmm-view'); let cur = D[0], oq = '';
  org.querySelector('.chip.blue').textContent = D.length + ' Direct Reports';
  const list = table(org.querySelector('.tm-g12 .hr-sub > .mt-empty'), [['Name', e => `<button class="btn-ghost sm" type="button" data-sel="${e.i}" aria-pressed="${e === cur}">${e.name}</button>`], ['Designation', e => e.des]], () => (sel.value === 'all' ? E : D).filter(e => !oq || (e.name + ' ' + e.id + ' ' + e.des).toLowerCase().includes(oq)), 'No one matches that search.', 8);
  const person = () => { const ks = kids(cur), c = counts(), mine = a => a.filter(r => r.e === cur || ks.includes(r.e)).length;
    org.querySelector('.tm-pick').innerHTML = `<div class="mod-h"><div><h3>${cur.name}</h3><p>${cur.id} · ${cur.des} · ${cur.prop}</p></div></div>
      <div class="hlp-kpis hr-k6"><div><small>Achievement</small><b class="num">${cur.pct}%</b></div><div><small>Team size</small><b class="num">${ks.length}</b></div><div><small>Leave pending</small><b class="num">${mine(c.l)}</b></div><div><small>Punch pending</small><b class="num">${mine(c.p)}</b></div><div><small>Regularization</small><b class="num">${mine(c.r)}</b></div><div><small>Goals missed</small><b class="num bad">${cur.miss}</b></div></div>
      ${ks.length ? `<div class="tbl-wrap"><table class="compact tmc"><thead><tr><th>Team member</th><th>Designation</th><th class="num">Achievement</th></tr></thead><tbody>${ks.map(k => `<tr><td>${k.name}</td><td data-l="Designation">${k.des}</td><td data-l="Achievement" class="num">${k.pct}%</td></tr>`).join('')}</tbody></table></div>` : '<div class="mt-empty">No one reports to this person.</div>'}`;
    org.querySelector('.tm-pick').style.justifyContent = 'flex-start'; };
  const cnt = () => { org.querySelector('#tmm-cnt').textContent = (sel.value === 'all' ? E.length : D.length) + ' reports in this view'; };
  sel.addEventListener('change', () => { const all = sel.value === 'all'; org.querySelector('#tmm-sel').hidden = !all; org.querySelector('#tmm-allc').hidden = !all; cnt(); list.first(); });
  org.querySelector('.tm-g12 input').addEventListener('input', e => { oq = e.target.value.trim().toLowerCase(); list.first(); });
  org.addEventListener('click', e => { const b = e.target.closest('[data-sel]'); if(b){ cur = E[+b.dataset.sel]; list.draw(); person(); } });
  cnt();

  /* ---- Team analytics ---- */
  const an = V('an'), tot = [Math.round(sum('ach') * 100 / (sum('set') - sum('pend'))) + '%', E.length, sum('set'), sum('ach'), sum('miss'), sum('pend')];
  q('.hlp-kpis b', an).forEach((b, i) => b.textContent = tot[i]); an.querySelector('.hlp-kpis em').textContent = 'of scored goals';
  const [trend, top, per] = empties(an);
  const tm = document.createElement('div'); tm.className = 'tma-bars';
  tm.innerHTML = [['Apr',54],['May',58],['Jun',61],['Jul',57],['Aug',66],['Sep',69],['Oct',72],['Nov',68]].map(([m, v]) => `<div><b class="num">${v}%</b><span><s style="height:${v}%"></s></span><small>${m}</small></div>`).join(''); trend.replaceWith(tm);
  const ranked = [...E].sort((a, b) => b.pct - a.pct || b.ach - a.ach);
  table(top, [['Name', who], ['Property', e => e.prop], ['Achievement', e => e.pct + '%', 'num']], () => ranked.slice(0, 10), 'No scores yet.');
  table(per, [['Name', who], ['Set', e => e.set, 'num'], ['Achieved', e => e.ach, 'num'], ['Missed', e => e.miss, 'num'], ['Pending', e => e.pend, 'num']], () => E, 'No scores yet.');

  /* ---- Team attendance: daily, weekly, monthly ---- */
  const att = V('att'), DAY = e => ['A','L','W'][[3,9,6].indexOf((e.i * 5) % 17)] || 'P', WK = (e, k) => (e.i + k) % 7 === 0 ? 'W' : (e.i * 3 + k) % 19 === 0 ? 'A' : (e.i + k * 5) % 23 === 0 ? 'L' : 'P';
  const MARK = {P: ['Present','good'], A: ['Absent','act'], L: ['On leave','watch'], W: ['Week off','blue']}, mk = k => chip(k, MARK[k][1]);
  att.querySelector('.mod-h').insertAdjacentHTML('beforeend', '<div class="pp-seg" role="tablist" aria-label="Period"><button type="button" role="tab" data-per="d" class="on" aria-selected="true">Daily</button><button type="button" role="tab" data-per="w" aria-selected="false">Weekly</button><button type="button" role="tab" data-per="m" aria-selected="false">Monthly</button></div>');
  const slot = empties(att)[0]; slot.insertAdjacentHTML('beforebegin', '<div data-p="d"><div></div></div><div data-p="w" hidden><div></div></div><div data-p="m" hidden><div></div></div>'); slot.remove();
  const holder = k => att.querySelector(`[data-p="${k}"] > div`);
  const base = [['Name', who], ['ID', e => e.id], ['Property', e => e.prop]];
  table(holder('d'), [...base, ['In', e => DAY(e) === 'P' ? '09:' + p2(e.i * 7 % 40) + ' am' : '-', 'num'], ['Out', e => DAY(e) === 'P' && e.i % 3 === 0 ? '06:' + p2(e.i * 11 % 60) + ' pm' : '-', 'num'], ['Status · ' + day(14), e => chip(...MARK[DAY(e)])]], () => E, '');
  table(holder('w'), [...base.slice(0, 2), ...[...Array(7)].map((_, k) => [p2(8 + k) + ' Dec', e => mk(k === 6 ? DAY(e) : WK(e, k))])], () => E, '');
  const month = (e, m) => [...Array(14)].filter((_, k) => (k === 13 ? DAY(e) : WK(e, k - 6 + 7)) === m).length;
  table(holder('m'), [...base, ['Present', e => month(e, 'P'), 'num'], ['Absent', e => month(e, 'A'), 'num'], ['Leave', e => month(e, 'L'), 'num'], ['Week off', e => month(e, 'W'), 'num'], ['Late', e => e.i % 4, 'num'], ['Missing punch', e => e.i % 5 === 0 ? 1 : 0, 'num']], () => E, '');
  att.addEventListener('click', e => { const b = e.target.closest('[data-per]'); if(!b) return;
    q('[data-per]', att).forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-selected', x === b); }); q('[data-p]', att).forEach(p => p.hidden = p.dataset.p !== b.dataset.per); });

  /* ---- Leaves, punches, regularization ---- */
  table(empties(V('leaves'))[0], [...emp, ['Type', r => r.type], ['From', r => r.from, 'num'], ['To', r => r.to, 'num'], ['Days', r => r.days, 'num'], ['Balance', r => r.bal, 'num'], ['Status', r => st(r.s)], ['', acts]], () => LV, '');
  table(empties(V('punch'))[0], [...emp, ['Date', r => r.date, 'num'], ['Time', r => r.time, 'num'], ['In / Out', r => r.kind], ['From property', r => r.dist, 'num'], ['Status', r => st(r.s)], ['', acts]], () => PU, 'No punches awaiting approval');
  const rg = V('reg'), rgs = rg.querySelector('#tma-rgs');
  const rgt = table(rg.querySelector('#tma-rge'), [...emp, ['Date', r => r.date, 'num'], ['In', r => r.in + ' am', 'num'], ['Out', r => r.out + ' pm', 'num'], ['Reason', r => r.why], ['Status', r => st(r.s)], ['', acts]], () => RG.filter(r => rgs.value === 'All' || r.s === rgs.value), 'No requests.');
  rgs.addEventListener('change', () => rgt.first());

  /* ---- My approvals: everything still pending ---- */
  const waiting = () => { const c = counts(); return [...c.l.map(r => ({...r, k: 'Leave', d: `${r.type}, ${r.from} to ${r.to}`})), ...c.p.map(r => ({...r, k: 'Punch', d: `${r.kind} at ${r.time}, ${r.date}, ${r.dist} away`})), ...c.r.map(r => ({...r, k: 'Regularization', d: `${r.date}, ${r.why}`})), ...c.a.map(r => ({...r, k: 'Payroll', d: `${r.head} ${inr(r.amt)}, ${r.month}`}))]; };
  table(empties(V('req'))[0], [['Type', r => chip(r.k, 'blue')], ...emp, ['Detail', r => r.d], ['', acts]], waiting, 'Nothing pending. New requests routed to you will show here.');

  /* ---- Exit ---- */
  const ex = V('exit'), form = ex.querySelector('form'), [who_, ] = q('select', form);
  who_.innerHTML = '<option value="">- pick from your team -</option>' + E.map(e => `<option value="${e.i}">${e.name} (${e.id})</option>`).join(''); who_.parentElement.querySelector('small').remove();
  const ext = table(empties(ex)[0], [...emp, ['Last working day', r => r.last, 'num'], ['Reason', r => r.why], ['Status', r => st(r.s)]], () => EX, 'No notifications yet.');
  const exn = () => ex.querySelector('.hr-sub h3 .muted').textContent = `(${EX.length})`; exn();

  /* ---- Payroll and IT ---- */
  const two = (v, open_, done, cols, rows, isOpen) => { const sub = v.querySelector('.hr-sub'); sub.insertAdjacentHTML('afterend', `<div class="hr-sub"><div class="mod-h"><h3>${done} <span class="muted"></span></h3></div><div class="mt-empty"></div></div>`);
    const [a, b] = q('.mt-empty', v);
    const count = () => q('.hr-sub h3 .muted', v).forEach((s, i) => s.textContent = `(${rows.filter(r => isOpen(r) === !i).length})`);
    table(a, cols, () => rows.filter(isOpen), 'Nothing open.'); table(b, cols.filter(c => c[0]), () => rows.filter(r => !isOpen(r)), 'Nothing yet.'); count(); return count; };
  const pac = two(V('payadj'), 'Open requests', 'Closed requests', [...emp, ['Type', r => r.type], ['Head', r => r.head], ['Amount', r => inr(r.amt), 'num'], ['Month', r => r.month], ['Status', r => st(r.s)]], PA, r => r.s === 'Pending');
  two(V('itacc'), 'Open requests', 'Closed requests', [...emp, ['Access or item', r => r.item], ['Raised', r => r.on, 'num'], ['With', r => r.s === 'Open' ? r.with : '-'], ['Status', r => st(r.s)]], IT, r => r.s === 'Open');

  /* ---- Hiring (both pages) ---- */
  const posCols = [['Role', r => `<b>${r.role}</b>`], ['Property', r => r.prop], ['Budget', r => `${inr(r.min)} to ${inr(r.max)}`, 'num'], ['Status', r => st(r.s)]];
  const onbCols = [['Name', r => `<b>${r.name}</b>`], ['Role', r => r.role], ['Joining', r => r.doj, 'num'], ['Status', r => st(r.s)]];
  const apCols = [['Role', r => `<b>${r.role}</b>`], ['Department', r => r.dept], ['Property', r => r.prop], ['Budget', r => `${inr(r.min)} to ${inr(r.max)}`, 'num'], ['Raised', r => r.on, 'num'], ['', r => `<button class="btn-ghost sm" type="button" data-pos="Approved" data-n="${POS.indexOf(r)}">Approve</button> <button class="btn-ghost sm" type="button" data-pos="Rejected" data-n="${POS.indexOf(r)}">Reject</button>`]];
  const hiring = v => { const [a, b, c] = empties(v); if(!c) return;
    table(a, posCols, () => POS, 'None yet.', 6); table(b, onbCols, () => ONB, 'None yet.', 6); table(c, apCols, () => POS.filter(r => r.s === 'Pending'), 'Nothing awaiting your approval.'); };
  hiring(V('hire')); hiring(V('addemp'));

  /* ---- actions, forms and buttons ---- */
  const refresh = () => { tables.forEach(t => t.draw()); kpi(); person(); pac();
    const n = waiting().length; V('req').querySelector('h3 .muted').textContent = n ? n + ' waiting on you' : 'Nothing is waiting on you';
    V('reg').querySelector('h3 .muted').textContent = counts().r.length + ' pending'; };
  refresh();
  q('[id^="view-tm-"]').forEach(v => {
    v.addEventListener('submit', e => { e.preventDefault();
      if(e.target !== form) return say(e.target.closest('#view-tm-tree') ? 'Search applied.' : e.target.dataset.msg || 'Filters applied.');
      const [w, why] = q('select', form), d = form.querySelector('input[type="date"]').value;
      if(!w.value) return say('Pick the employee who is leaving.');
      EX.unshift({e: E[+w.value], last: d ? day(+d.slice(8), +d.slice(5, 7), +d.slice(0, 4)) : '-', why: why.selectedIndex ? why.value : '-', s: 'Pending'}); form.reset(); ext.first(); exn(); say('Added to the list. Nothing is sent to HR from this mockup.'); });
    v.addEventListener('click', e => {
      const a = e.target.closest('[data-ok],[data-no]');
      if(a){ const id = a.dataset.ok || a.dataset.no, r = [...LV, ...PU, ...RG, ...PA].find(x => x.id === id); r.s = a.dataset.ok ? 'Approved' : 'Rejected'; refresh(); return say(`${r.e.name}: ${r.s.toLowerCase()}.`); }
      const h = e.target.closest('[data-pos]'); if(h){ POS[+h.dataset.n].s = h.dataset.pos; refresh(); return say('Position request ' + h.dataset.pos.toLowerCase() + '.'); }
      const b = e.target.closest('[data-nd],button[data-msg]'); if(b){ e.preventDefault(); say(b.dataset.nd ? `The ${b.dataset.nd} has not been designed yet.` : b.dataset.msg); }
    });
  });
  q('.tm-file').forEach(f => f.addEventListener('change', () => { f.closest('.tm-up').querySelector('small').textContent = f.files.length ? f.files[0].name : 'No file chosen'; }));
  document.addEventListener('click', e => { const b = e.target.closest('.ae-seg button'); if(!b) return; const v = b.closest('main');
    q('.ae-seg button', v).forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-selected', x === b); });
    q('section[data-ap]', v).forEach(p => p.hidden = p.dataset.ap !== b.dataset.ap); });
})();
