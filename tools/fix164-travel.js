  /* ---- 1. One data store. Every Travel page reads REQS and nothing else. ----
     To connect real data: build the same records from the API and replace the LIVE and SAMPLE lines below.
     { id, emp, dept, mine, dest, dep, ret, mode, budget, hotel, days, late, submitted, status, l1, l2, purpose, notes, toReq, items, bk, ev }
     status: Approved | Pending | Rejected | Cancelled.  l1 / l2: [state, who, when].  items: null = legacy request, [] = self-arranged,
     else [{ k: kind, d: detail, done, w: word shown after it }].  ev (timeline): [when, what, who, note].  Dates are YYYY-MM-DD. */
  const TODAY = '2026-12-10', LIMIT = 5000;
  const DAY = 864e5, iso = t => new Date(t).toISOString().slice(0, 10), addD = (s, n) => iso(Date.parse(s) + n * DAY);
  const dmy = s => s.split('-').reverse().join('/');
  const LIVE = Q.map(q => {
    const [hotel, days, ap, rt, t1, t2, purpose, notes, toReq, ev] = RQ[q[2]], [dep, ret] = q[5].split(' - '), upd = ev.filter(x => x[1][0] === '*').pop();
    const route = {F:'Requester is a department head reporting to the Founder → routed to Founder', H:'Requester heads their department/property → routed to ' + ap,
      D:'Within department limit → routed to department head ' + ap, S:'Reporting manager is the department head → single approval', L:'Above department limit (' + inr(q[7]) + ' > ₹5,000) → routed to ' + ap}[rt];
    return {id:q[2], emp:q[0], dept:q[1], mine:false, dest:q[4], dep, ret:ret || '', mode:q[6] || '', budget:q[7], hotel:!!hotel, days, late:!!q[3], submitted:t1.slice(0, 10).split('/').reverse().join('-'),
      status:'Approved', l1:['Skipped', ap, t1], l2:['Approved', ap, t2], purpose, notes, toReq, bk:upd && {f:1, h:1, c:0, ref:upd[1].slice(1), at:upd[0]},
      items:q[8] && q[8].map(i => ({k:i[0], d:i[1], done:!!i[2], w:i[3]})),
      ev:[[t1, 'Create', q[0], route], [t2, 'L2 approve', ap, toReq], ...ev.map(x => x[1][0] === '*' ? [x[0], 'Book update', 'Booking desk', x[1].slice(1)] : [x[0], 'Arrangement done', 'Booking desk', x[1]])]};
  });
  /* Sample requests, so every list can be seen full. Same every time the page loads. */
  const sample = n => {
    let seed = 20261210; const rnd = () => (seed = (seed * 1664525 + 1013904223) % 4294967296) / 4294967296, int = (a, b) => a + Math.floor(rnd() * (b - a + 1)), pick = l => l[int(0, l.length - 1)];
    const CITY = ['Jaipur','Goa','Udaipur','Rishikesh','Delhi','Mussoorie','Ahmedabad','Jodhpur','Haridwar','Gokarna','Manali','Srinagar','Bhimtal','Ranakpur','Mumbai','Pune','Agra','Varanasi','Jaisalmer','Pushkar'];
    const DEPT = ['Operations','Business Development','Marketing','Sales - B2B','Sales - B2C','Engineering','Revenue','Finance','Human Resources','IT','Admin','Business Controller','Transformation','Corporate F&B','Internal Audit','Legal & Compilance','Management'];
    const WHY = ['Property visit','Property audit','Staff training','Opening support','Client meeting','Vendor meeting','Property scouting and market research','Travel mart','Photo and video shoot','Maintenance inspection','Corporate sales calls','Team review','Quarterly property audit covering rooms, kitchen, housekeeping, maintenance and guest feedback, followed by a review meeting with the property team and the cluster head to agree actions and dates'];
    const seq = {}, out = [];
    for(let i = 0; i < n; i++){
      const mine = i < 40, off = mine ? (i === 0 ? -1 : i < 3 ? -int(5, 7) : i < 17 ? int(2, 55) : -int(8, 340)) : rnd() < .13 ? int(0, 60) : -int(1, 338);
      const dep = addD(TODAY, off), one = rnd() < .08, nights = i === 0 ? 3 : mine && i < 3 ? 2 : int(0, 9), ret = one ? '' : addD(dep, nights);
      let days = int(-1, 21); if(off > 0 && days < off) days = off + int(0, 9); if(off <= 0 && days < 0 && Date.parse(dep) - days * DAY > Date.parse(TODAY)) days = 0;
      const submitted = addD(dep, -days), r = rnd(), status = off > 0 ? (r < .4 ? 'Pending' : r < .9 ? 'Approved' : r < .95 ? 'Rejected' : 'Cancelled') : mine && i < 3 ? 'Approved' : (r < .86 ? 'Approved' : r < .94 ? 'Rejected' : 'Cancelled');
      const ym = submitted.slice(0, 7).replace('-', ''); seq[ym] = (seq[ym] || 200) + 1; const id = 'TR-' + ym + '-' + seq[ym];
      const dest = rnd() < .08 ? pick(CITY) + ' / ' + pick(CITY) : pick(CITY), home = pick(CITY.filter(c => !dest.includes(c))), emp = mine ? 'You' : 'Employee ' + int(100, 420), dept = mine ? 'IT' : pick(DEPT);
      const budget = rnd() < .2 ? null : int(2, 60) * 1000, mode = pick(['Flight','Train','Train','Car','Bus','Flight + Train','Other']), hotel = rnd() < .6;
      const at = (d, h) => dmy(d) + ', ' + String(h).padStart(2, '0') + ':' + String(int(0, 59)).padStart(2, '0') + ':' + String(int(0, 59)).padStart(2, '0');
      const mgr = 'Employee ' + int(43, 60), head = pick(['Founder A','Founder B']), t1 = at(submitted, int(9, 11)), t2 = at(submitted, int(12, 14)), t3 = at(submitted, int(15, 18));
      const ev = [[t1, 'Create', emp, budget > LIMIT ? 'Above department limit (' + inr(budget) + ' > ₹5,000) → routed to ' + head : 'Within department limit → routed to department head']];
      let l1, l2, items = [];
      const atL1 = status === 'Pending' && rnd() < .5;
      if(status === 'Approved' || (status === 'Pending' && !atL1)){ l1 = ['Approved', mgr, t2]; ev.push([t2, 'L1 approve', mgr, '']); } else if(status === 'Rejected'){ l1 = ['Rejected', mgr, t2]; ev.push([t2, 'L1 reject', mgr, 'Please move this to a later date']); } else l1 = [status === 'Pending' ? 'Pending' : 'Not needed', mgr, ''];
      if(status === 'Approved'){ l2 = ['Approved', head, t3]; ev.push([t3, 'L2 approve', head, '']); } else l2 = [status === 'Pending' ? (atL1 ? 'Waiting for L1' : 'Pending') : 'Not needed', head, ''];
      if(status === 'Cancelled') ev.push([t3, 'Cancel', emp, '']);
      if((status === 'Approved' || status === 'Pending') && rnd() > .12){
        const c = dest.split(' / ')[0], end = ret || dep, all = [['Ticket', home + ' → ' + c + ' · ' + dep], ['Ticket', c + ' → ' + home + ' · ' + end], [pick(['Property stay','External hotel']), c + ' · ' + dep + ' - ' + end], ['Cab', c + ' · ' + dep + ' · "Pickup on arrival"'], ['Cab', c + ' · ' + end + ' · "Drop for departure"'], ['Other', '"Meals on the way"'], ['Ticket', c + ' → Delhi airport · ' + end], ['Cab', c + ' · "Day hire"']];
        const p = status === 'Pending' ? 0 : off < -20 ? .985 : off < 0 ? .8 : .4;
        items = all.slice(0, pick([1, 2, 2, 3, 3, 4, 5, 6, 8])).map(([k, d]) => { const done = rnd() < p; return {k, d, done, w: done ? pick(['Done','Booked']) : ''}; });
        items.forEach(x => { if(x.done) ev.push([t3, 'Arrangement done', 'Booking desk', x.k.toLowerCase() + ', ' + x.w]); });
      }
      const all = k => { const l = items.filter(x => k.test(x.k)); return l.length && l.every(x => x.done) ? 1 : 0; };
      out.push({id, emp, dept, mine, dest, dep, ret, mode, budget, hotel, days, late: days < 7, submitted, status, l1, l2, purpose: pick(WHY), notes:'', toReq:'', items, bk:{f: all(/Ticket/), h: all(/stay|hotel/), c: all(/Cab/), ref:'', at:''}, ev});
    }
    return out;
  };
  const SAMPLE = sample(window.TRV_SAMPLE || 570);
  const REQS = [...LIVE, ...SAMPLE];

  /* ---- 2. Rules used by more than one page ---- */
  const byId = new Map(), AZ = new Intl.Collator('en', {numeric: true});
  const index = r => { byId.set(r.id, r); r._s = [r.id, r.emp, r.dept, r.dest, r.mode, r.status, r.purpose].join(' ').toLowerCase(); };
  REQS.forEach(index);
  const back = r => r.ret || r.dep;                                             /* last day away */
  const queue = r => r.status === 'Approved' && (!r.items || r.items.length > 0);   /* the booking desk has something to do */
  const done = r => !!r.items && r.items.every(i => i.done);
  const away = r => r.status === 'Approved' && r.dep <= TODAY && back(r) >= TODAY;
  const when = r => away(r) ? 'now' : r.dep > TODAY ? 'next' : 'past';
  const byNext = (a, b) => (a.dep < TODAY) - (b.dep < TODAY) || (a.dep < TODAY ? b.dep.localeCompare(a.dep) : a.dep.localeCompare(b.dep)) || a.id.localeCompare(b.id);   /* upcoming first, then latest past */
  const fmtD = s => { const [y, m, d] = s.split('-'); return d + ' ' + 'JanFebMarAprMayJunJulAugSepOctNovDec'.substr((m - 1) * 3, 3) + (y === TODAY.slice(0, 4) ? '' : ' ' + y); };
  const span = r => back(r) === r.dep ? fmtD(r.dep) : fmtD(r.dep) + ' to ' + fmtD(r.ret);
  const num = n => Number(n).toLocaleString('en-IN');
  const money = n => n >= 1e7 ? '₹' + (n / 1e7).toFixed(2) + ' Cr' : inr(n);
  const ic = n => '<svg class="i ic-s"><use href="#' + n + '"/></svg>';
  const chip = s => `<span class="chip ${{Approved:'good', Pending:'watch', Rejected:'act'}[s] || 'na nodot'}">${esc(s)}</span>`;
  const el = (t, c) => `<span class="trv-el${c ? ' ' + c : ''}" title="${esc(t)}">${esc(t)}</span>`;               /* one line, cut with dots */
  const prog = r => !r.items ? '<span class="chip na nodot">Legacy request</span>' : !r.items.length ? '<span class="muted">Self-arranged</span>' : done(r) ? '<span class="chip good">All arranged</span>' : `<span class="chip watch">${r.items.filter(i => i.done).length} of ${r.items.length} done</span>`;
  const set = (k, v) => document.querySelectorAll(`[data-tvk="${k}"]`).forEach(b => b.textContent = typeof v === 'number' ? num(v) : v);
  const open = r => `<a class="btn-ghost sm" href="#tv-req-${r.id}" aria-label="Open ${r.id}">Open</a>`;

  /* ---- 3. Pager and list: only the rows on the current page are ever drawn ---- */
  const pager = (total, page, size, mini) => {
    const last = Math.max(1, Math.ceil(total / size)); if(mini && last === 1) return '';
    const b = (p, t, o = {}) => `<button type="button" data-pg="${p}"${o.on ? ' class="on" aria-current="page"' : ''}${o.off ? ' disabled' : ''}${o.l ? ` aria-label="${o.l}"` : ''}>${t}</button>`;
    const nums = []; for(let p = 1; p <= last; p++) if(p === 1 || p === last || Math.abs(p - page) <= 1) nums.push(p);
    const mid = mini ? '' : nums.map((p, i) => (i && p - nums[i - 1] > 1 ? '<i>…</i>' : '') + b(p, num(p), {on: p === page})).join('');
    return `<span class="num">${total ? num((page - 1) * size + 1) + ' to ' + num(Math.min(total, page * size)) : '0'} of ${num(total)}</span>`
      + (mini ? '' : `<label class="pgr-size"><span>Rows</span><select data-pgs>${[10, 25, 50].map(n => `<option${n === size ? ' selected' : ''}>${n}</option>`).join('')}</select></label>`)
      + `<nav aria-label="Pages">${b(page - 1, '<svg class="i"><use href="#chev"/></svg>', {off: page === 1, l: 'Previous page'})}${mid}${b(page + 1, '<svg class="i"><use href="#chev"/></svg>', {off: page === last, l: 'Next page'})}</nav>`;
  };
  /* cfg: cols [[label, width %, sort key | fn, class]], rows() all rows for this list, row(r) cells, filters [{key, label, all, opts(), test(r, v)}], empty */
  const list = (root, cfg) => {
    root = $(root); const st = {q:'', page:1, size:10, sort:-1, dir:1, f:{}};
    const opts = f => `<option value="">${f.all}</option>` + f.opts().map(o => { const [v, t] = Array.isArray(o) ? o : [o, o]; return `<option value="${esc(v)}">${esc(t)}</option>`; }).join('');
    root.classList.add('trv-l');
    root.innerHTML = `<div class="hlp-ctl trv-tools"><label class="fld grow"><span>Search</span><input type="search" maxlength="80" placeholder="${cfg.ph}"></label>${cfg.filters.map(f => `<label class="fld"><span>${f.label}</span><select data-f="${f.key}">${opts(f)}</select></label>`).join('')}<button class="btn-ghost" type="button" data-clr hidden>Clear</button></div>`
      + `<div class="tbl-wrap"><table class="compact trv-t"><colgroup>${cfg.cols.map(c => `<col style="width:${c[1]}%">`).join('')}</colgroup><thead><tr></tr></thead><tbody></tbody></table></div><div class="mt-empty" hidden></div><div class="pgr"></div>`;
    const body = $('tbody', root), head = $('thead tr', root), box = $('.tbl-wrap', root), emp = $('.mt-empty', root), pg = $('.pgr', root), clr = $('[data-clr]', root), q = $('input', root);
    let rows = [];
    const heads = () => head.innerHTML = cfg.cols.map((c, i) => `<th${c[3] ? ` class="${c[3]}"` : ''}${st.sort === i ? ` aria-sort="${st.dir > 0 ? 'ascending' : 'descending'}"` : ''}>${c[2] ? `<button type="button" data-s="${i}">${c[0]}<span class="arr">${st.sort === i ? (st.dir > 0 ? '▲' : '▼') : '▲▼'}</span></button>` : c[0]}</th>`).join('');
    const draw = () => {
      const last = Math.max(1, Math.ceil(rows.length / st.size)); st.page = Math.min(Math.max(1, st.page), last);
      body.innerHTML = rows.slice((st.page - 1) * st.size, st.page * st.size).map(r => `<tr data-id="${r.id}">${cfg.row(r)}</tr>`).join('');
      box.hidden = !rows.length; pg.hidden = !rows.length; emp.hidden = !!rows.length;
      if(!rows.length) emp.innerHTML = st.q || Object.values(st.f).some(Boolean) ? 'Nothing matches. Try another search or clear the filters.' : cfg.empty;
      pg.innerHTML = pager(rows.length, st.page, st.size); clr.hidden = !(st.q || Object.values(st.f).some(Boolean)); heads();
    };
    const load = () => {
      const words = st.q.toLowerCase().split(/\s+/).filter(Boolean);
      rows = cfg.rows().filter(r => words.every(w => r._s.includes(w)) && cfg.filters.every(f => !st.f[f.key] || f.test(r, st.f[f.key])));
      const c = st.sort >= 0 && cfg.cols[st.sort][2], g = typeof c === 'function' ? c : r => r[c];
      if(c) rows.sort((a, b) => { const x = g(a) ?? '', y = g(b) ?? ''; return (typeof x === 'number' && typeof y === 'number' ? x - y : AZ.compare(x, y)) * st.dir; });
      draw(); if(cfg.after) cfg.after(rows);
    };
    const top = () => { const y = root.getBoundingClientRect().top; if(y < 0) root.scrollIntoView({block: 'start'}); };
    let t; q.addEventListener('input', () => { clearTimeout(t); t = setTimeout(() => { st.q = q.value.trim(); st.page = 1; load(); }, 120); });
    root.addEventListener('change', e => { const s = e.target; if(s.dataset.f){ st.f[s.dataset.f] = s.value; st.page = 1; load(); } else if('pgs' in s.dataset){ st.size = +s.value; st.page = 1; draw(); } });
    root.addEventListener('click', e => { const b = e.target.closest('button'); if(!b) return;
      if(b.dataset.pg){ st.page = +b.dataset.pg; draw(); top(); }
      else if(b.dataset.s){ const i = +b.dataset.s; if(st.sort === i) st.dir = -st.dir; else { st.sort = i; st.dir = 1; } st.page = 1; load(); }
      else if(b === clr){ st.q = q.value = ''; st.f = {}; root.querySelectorAll('[data-f]').forEach(s => s.value = ''); st.page = 1; load(); q.focus(); } });
    return {load, draw, st, rows: () => rows, filter: (k, v) => { st.f[k] = v; const s = $(`[data-f="${k}"]`, root); if(s) s.value = v; st.page = 1; load(); }, reset: () => clr.click()};
  };
  /* Short card list with its own small pager */
  const mini = (root, size, row, empty) => { root = $(root); let rows = [], page = 1;
    const draw = () => { page = Math.min(page, Math.max(1, Math.ceil(rows.length / size))); root.innerHTML = rows.length ? `<div class="tm-pg">${rows.slice((page - 1) * size, page * size).map(row).join('')}</div><div class="pgr mini">${pager(rows.length, page, size, true)}</div>` : `<div class="mt-empty">${empty}</div>`; };
    root.addEventListener('click', e => { const b = e.target.closest('[data-pg]'); if(b){ page = +b.dataset.pg; draw(); } });
    return r => { rows = r; draw(); }; };
  const tripRow = (r, who) => `<a href="#tv-req-${r.id}"><span>${el((who ? r.emp + ' · ' : '') + r.dest, 'b')}<small class="trv-el">${esc(who ? r.dept + ' · ' : '')}${span(r)}</small></span><svg class="i"><use href="#chev"/></svg></a>`;

  /* ---- 4. Overview ---- */
  const nowList = mini('#tvo-now', 3, r => tripRow(r, 1), 'Nobody is travelling right now.');
  const tally = l => { const m = new Map(); l.forEach(x => m.set(x, (m.get(x) || 0) + 1)); return [...m].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])); };
  const overview = () => {
    const qs = REQS.filter(queue), todo = qs.filter(r => !done(r)).sort(byNext), now = REQS.filter(away).sort((a, b) => back(a).localeCompare(back(b)));
    set('all', REQS.length); set('trav', now.length); set('open', todo.length); set('done', qs.length - todo.length);
    const spend = REQS.reduce((s, r) => s + (r.status === 'Approved' ? r.budget || 0 : 0), 0); set('spend', money(spend)); $('[data-tvk="spend"]').title = inr(spend);
    $('#tvo-open').innerHTML = todo.slice(0, 8).map(r => `<tr><td>${el(r.emp, 'nm')}${el(r.dept, 'muted')}</td><td>${el(r.dest, 'nm')}${el(r.id, 'muted')}</td><td class="num">${span(r)}</td><td>${prog(r)}</td><td class="r">${open(r)}</td></tr>`).join('');
    $('#tvo-open').closest('.tbl-wrap').hidden = !todo.length; $('#tvo-none').hidden = !!todo.length; nowList(now);
    const bars = l => l.slice(0, 5).map(([n, c]) => `<div>${el(n)}<div class="hbar"><span style="width:${c / l[0][1] * 100}%"></span></div><b class="num">${num(c)}</b></div>`).join('');
    $('#tvo-dep').innerHTML = bars(tally(REQS.map(r => r.dept)));
    $('#tvo-dst').innerHTML = bars(tally(REQS.filter(r => r.status === 'Approved').flatMap(r => [...new Set(r.dest.split(/ [/&] /).map(s => s.replace(/\(.*\)| -$/g, '').trim().toLowerCase().replace(/^./, c => c.toUpperCase())))])));
    const ms = []; for(let i = 5; i >= 0; i--){ const d = new Date(Date.UTC(+TODAY.slice(0, 4), +TODAY.slice(5, 7) - 1 - i, 1)); ms.push(iso(d).slice(0, 7)); }
    const cnt = new Map(); REQS.forEach(r => { const k = r.submitted.slice(0, 7); cnt.set(k, (cnt.get(k) || 0) + 1); });
    const max = Math.max(1, ...ms.map(m => cnt.get(m) || 0));
    $('#tvo-mon').innerHTML = ms.map(m => `<div title="${num(cnt.get(m) || 0)} requests"><b class="num">${num(cnt.get(m) || 0)}</b><i style="height:${(cnt.get(m) || 0) / max * 110}px"></i><small>${fmtD(m + '-01').slice(3, 6)}</small></div>`).join('');
  };

  /* ---- 5. My requests, On travel, History ---- */
  const mine = () => REQS.filter(r => r.mine), cur = r => back(r) >= TODAY;
  const STAT = {key:'st', label:'Status', all:'All statuses', opts: () => ['Approved','Pending','Rejected','Cancelled'], test: (r, v) => r.status === v};
  const cols = [['Request', 16, 'id'], ['Destination', 18, 'dest'], ['Dates', 18, 'dep'], ['Transport', 12, 'mode'], ['Budget', 10, r => r.budget ?? -1, 'r'], ['Status', 12, 'status'], ['', 14, null, 'r']];
  const line = r => `<td><a class="link num" href="#tv-req-${r.id}">${r.id}</a><span class="muted trv-el">Sent ${fmtD(r.submitted)}</span></td><td>${el(r.dest, 'nm')}${el(r.purpose, 'muted')}</td><td class="num">${span(r)}</td><td>${el(r.mode || '-')}</td><td class="r num">${r.budget == null ? '-' : inr(r.budget)}</td><td>${chip(r.status)}</td>`;
  const myL = list('#tvm-l', {ph:'Request, city or purpose', cols, filters:[STAT], rows: () => mine().filter(r => cur(r) || r.submitted === TODAY).sort((a, b) => b.submitted.localeCompare(a.submitted) || b.id.localeCompare(a.id, 'en', {numeric: true})),
    row: r => line(r) + `<td class="r">${open(r)}</td>`, empty:'No travel requests yet. <a class="link" href="#tv-new">Raise your first' + ic('arrow') + '</a>'});
  const histL = list('#tvh-l', {ph:'Request, city or purpose', cols, filters:[
      {key:'per', label:'Period', all:'Last 6 months', opts: () => [['3','Last 3 months'],['12','Last 12 months']], test: () => true}, STAT],
    rows: () => { const n = +(histL && histL.st.f.per || 6), from = iso(Date.UTC(+TODAY.slice(0, 4), +TODAY.slice(5, 7) - 1 - n, +TODAY.slice(8))); return mine().filter(r => r.dep <= TODAY && r.dep >= from).sort((a, b) => b.dep.localeCompare(a.dep)); },
    row: r => line(r) + `<td class="r">${open(r)}</td>`, empty:'No trips in this period.',
    after: rows => { const n = histL && histL.st.f.per || 6, ok = rows.filter(r => r.status === 'Approved'), top = tally(ok.map(r => r.dest))[0];
      $('#tvh-tl').textContent = 'Trips · last ' + n + ' months'; set('h-n', rows.length); set('h-s', ok.length ? money(ok.reduce((s, r) => s + (r.budget || 0), 0)) : '-'); set('h-p', new Set(ok.map(r => r.emp)).size); set('h-v', top ? top[0] : '-');
      $('#tvh-c').textContent = num(rows.length) + ' shown'; }});
  const onNow = mini('#tvt-now', 5, r => tripRow(r), 'You are not travelling right now.'), onUp = mini('#tvt-up', 5, r => tripRow(r), 'No upcoming trips.'), onRet = mini('#tvt-ret', 5, r => tripRow(r), 'No one returned in the last 7 days.');
  const myPages = () => {
    const m = mine(), ok = m.filter(r => r.status === 'Approved'), n = ok.filter(away), up = ok.filter(r => r.dep > TODAY).sort(byNext), ret = ok.filter(r => back(r) < TODAY && back(r) >= addD(TODAY, -7)).sort((a, b) => back(b).localeCompare(back(a)));
    set('active', m.filter(r => cur(r) && /Approved|Pending/.test(r.status)).length); set('await', m.filter(r => r.status === 'Pending').length); set('desk', ok.filter(r => cur(r) && queue(r) && !done(r)).length);
    set('year', ok.filter(r => r.dep <= TODAY && r.dep.slice(0, 4) === TODAY.slice(0, 4)).length); set('now', n.length); set('soon', up.filter(r => r.dep <= addD(TODAY, 7)).length); set('ret', ret.length); set('up', up.length);
    onNow(n); onUp(up); onRet(ret); myL.load(); histL.load();
  };
  /* Export: what the list shows, all pages. A leading = + - @ is made safe for Excel. */
  $('#tvh-x').addEventListener('click', () => { const rows = histL.rows(); if(!rows.length){ say('No trips in this period.'); return; }
    const cell = v => '"' + String(v ?? '').replace(/^[=+\-@]/, "'$&").replace(/"/g, '""') + '"';
    const csv = '﻿' + [['Request','Destination','Departure','Return','Transport','Budget','Status','Purpose'], ...rows.map(r => [r.id, r.dest, r.dep, r.ret, r.mode, r.budget, r.status, r.purpose])].map(l => l.map(cell).join(',')).join('\r\n');
    const a = document.createElement('a'), u = URL.createObjectURL(new Blob([csv], {type:'text/csv'})); a.href = u; a.download = 'travel-history.csv'; a.click(); setTimeout(() => URL.revokeObjectURL(u), 1000);
    say(num(rows.length) + (rows.length === 1 ? ' trip' : ' trips') + ' exported.'); });

  /* ---- 6. Admin: Booking queue ---- */
  const more = new Set(), SHOW = 3;
  const item = (it, k) => `<label class="pp-chk trv-it${it.done ? ' done' : ''}"><input type="checkbox" data-k="${k}"${it.done ? ' checked' : ''}><span title="${esc(it.d)}"><b>${esc(it.k)}</b> - ${esc(it.d)}<i>${it.w ? ' - ' + esc(it.w) : ''}</i></span></label>`;
  const qRow = r => { const l = r.items, all = more.has(r.id);
    return `<td>${el(r.emp, 'nm')}${el(r.dept, 'muted')}<span class="muted num trv-el">${r.id}</span></td><td>${el(r.dest, 'nm')}<span class="num trv-el">${span(r)}</span><span class="muted trv-el">${esc(r.mode || '-')}${r.budget == null ? '' : ' · ' + inr(r.budget)}</span></td>
      <td><div class="trv-st"><span class="chip blue nodot">${r.dep <= TODAY ? 'Departed' : 'Upcoming'}</span>${r.late ? `<span class="chip act">Late (${r.days}d)</span>` : ''}</div></td>
      <td class="wrap">${l ? (all ? l : l.slice(0, SHOW)).map((it, k) => item(it, k)).join('') + (l.length > SHOW ? `<button class="link" type="button" data-more aria-expanded="${all}">${all ? 'Show less' : 'Show ' + (l.length - SHOW) + ' more'}</button>` : '') : '<span class="muted">Legacy request - open it to tick flight / hotel / cab.</span>'}</td><td data-p>${l ? prog(r) : '<span class="muted">-</span>'}</td><td class="r">${open(r)}</td>`; };
  const qL = list('#tva-l', {ph:'Employee, request, city or department', cols:[['Employee · request', 17, 'emp'], ['Trip', 17, 'dep'], ['Status', 11, null], ['Bookings', 33, null], ['Progress', 13, r => r.items ? r.items.filter(i => i.done).length / r.items.length : -1], ['', 9, null, 'r']],
    filters:[{key:'bk', label:'Bookings', all:'All bookings', opts: () => [['open','Still to arrange'],['done','All arranged'],['legacy','Legacy requests']], test: (r, v) => v === 'legacy' ? !r.items : v === 'done' ? done(r) : !done(r)},
      {key:'when', label:'Trip', all:'All trips', opts: () => [['now','Travelling now'],['next','Upcoming'],['past','Past']], test: (r, v) => when(r) === v},
      {key:'dept', label:'Department', all:'All departments', opts: () => [...new Set(REQS.map(r => r.dept))].sort(), test: (r, v) => r.dept === v}],
    rows: () => REQS.filter(queue).sort((a, b) => done(a) - done(b) || byNext(a, b)), row: qRow, empty:'No requests in the booking queue.'});
  const counts = () => { const c = {all:0, legacy:0, prog:0, done:0}; REQS.forEach(r => { if(!queue(r)) return; c.all++; if(!r.items) c.legacy++; else if(done(r)) c.done++; else c.prog++; });
    document.querySelectorAll('[data-tvq]').forEach(b => b.textContent = num(c[b.dataset.tvq])); };
  const qRoot = $('#tva-l');
  qRoot.addEventListener('change', e => { const c = e.target.closest('input[data-k]'); if(!c) return;
    const tr = c.closest('tr'), r = byId.get(tr.dataset.id), it = r.items[+c.dataset.k]; it.done = c.checked; it.w = c.checked ? 'Done' : '';
    const note = it.k + ': ' + it.d, n = new Date(), p = x => String(x).padStart(2, '0');
    if(it.done) r.ev.push([dmy(TODAY) + ', ' + p(n.getHours()) + ':' + p(n.getMinutes()) + ':' + p(n.getSeconds()), 'Arrangement done', 'Booking desk', note]); else r.ev = r.ev.filter(x => x[3] !== note);
    const k = c.dataset.k; c.closest('label').outerHTML = item(it, +k); $(`input[data-k="${k}"]`, tr).focus(); $('[data-p]', tr).innerHTML = prog(r);   /* the row stays where it is, so a list being worked through does not jump */
    counts(); overview(); myPages(); say(it.k + (it.done ? ' marked done for ' : ' reopened for ') + r.id + '.'); });
  qRoot.addEventListener('click', e => { const b = e.target.closest('[data-more]'); if(!b) return; const tr = b.closest('tr'), id = tr.dataset.id; more.has(id) ? more.delete(id) : more.add(id); tr.innerHTML = qRow(byId.get(id)); $('[data-more]', tr).focus(); });
  $('#tvo-all').addEventListener('click', () => { qL.reset(); qL.filter('bk', 'open'); });

  /* ---- 7. Request detail ---- */
  let from = 'tv-admin', full = false;
  const NAMES_P = {'tv-admin':'Booking queue', 'tv-overview':'Overview', 'tv-my':'My requests', 'tv-on':'On travel', 'tv-hist':'History'};
  const long = t => { t = String(t || ''); return t.length > 300 ? `<span data-long hidden>${esc(t)}</span><span>${esc(t.slice(0, 260).replace(/\s+\S*$/, ''))}…</span> <button class="link" type="button" data-full>Show all</button>` : esc(t); };
  const rqOpen = () => {
    const id = (location.hash.match(/^#tv-req-(.+)$/) || [])[1]; if(!id) return;
    const r = byId.get(decodeURIComponent(id)), bx = $('#tvr-b'); $('#tvr-back').href = '#' + from; $('#tvr-back').textContent = 'Back to ' + NAMES_P[from];
    if(!r){ $('#tvr-t').textContent = 'Request not found'; bx.innerHTML = '<section class="card panel trv-all"><div class="mt-empty">There is no travel request with this number.</div></section>'; return; }
    const kv = (k, v, w) => `<div${w ? ' class="w"' : ''}><dt>${k}</dt><dd>${v === null || v === undefined || v === '' ? '-' : w ? long(v) : esc(v)}</dd></div>`;
    const appr = (n, t, l, note) => `<section class="card panel"><div class="mod-h"><div><small class="trv-bh">${n}</small><h3>${t}</h3><p>${esc(l[1])} · ••••@moustachescapes.com${l[2] ? ' · decided ' + l[2] : ''}</p></div>${chip(l[0])}</div>${note ? `<p class="trv-rnote"><b>To requester:</b> ${long(note)}</p>` : ''}</section>`;
    const bk = (n, on) => `<span class="chip ${on ? 'good' : 'na'} nodot">${on ? ic('check') : ''}${n}</span>`, b = r.bk || {}, T = 6, ev = full ? r.ev : r.ev.slice(0, T);
    $('#tvr-t').textContent = r.id + ' · ' + r.dest;
    bx.innerHTML = `<section class="card panel trv-rst">${chip(r.status)}${r.late ? `<span class="chip act">Late (${r.days}d notice)</span>` : ''}<span class="muted">${esc(r.emp)} · ${esc(r.dept)} · submitted ${r.submitted}</span></section>
      <div class="trv-main"><section class="card panel"><div class="mod-h"><h3>Trip details</h3></div><dl class="trv-kv">${kv('Departure', r.dep)}${kv('Return', r.ret)}${kv('Transport', r.mode)}${kv('Hotel', r.hotel ? 'Required' : '')}${kv('Estimated budget', r.budget == null ? '' : inr(r.budget))}${kv('Days notice', r.days + 'd')}${kv('Purpose', r.purpose, 1)}${r.notes ? kv('Notes', r.notes, 1) : ''}</dl></section>
      ${appr('L1', 'HOD approval', r.l1)}${appr('L2', 'Founder approval', r.l2, r.toReq)}
      <section class="card panel"><div class="mod-h"><div><h3>Booking</h3><p>Booking status (read-only).</p></div></div><div class="trv-st">${bk('Flight', b.f)}${bk('Hotel', b.h)}${bk('Cab', b.c)}</div><dl class="trv-kv">${kv('Booking references', b.ref, 1)}</dl>${b.at ? `<p class="mt-note">Last updated by Booking desk · ${b.at}</p>` : ''}${r.mine && r.items && r.items.length ? `<ul class="trv-bl">${r.items.map(i => `<li>${el(i.k + ' - ' + i.d)}<span class="chip ${i.done ? 'good' : 'na nodot'}">${i.done ? esc(i.w || 'Done') : 'Not booked yet'}</span></li>`).join('')}</ul>` : ''}</section></div>
      <section class="card panel"><div class="mod-h"><h3>Timeline</h3></div><ol class="trv-tl">${ev.map(x => `<li><b>${esc(x[1])}</b><span>${esc(x[2])} · <span class="num">${x[0]}</span></span>${x[3] ? `<q>${esc(x[3])}</q>` : ''}</li>`).join('')}</ol>${r.ev.length > T ? `<button class="link" type="button" data-tl>${full ? 'Show less' : 'Show all ' + r.ev.length}</button>` : ''}</section>`;
  };
  $('#tvr-b').addEventListener('click', e => { const b = e.target.closest('button'); if(!b) return;
    if('tl' in b.dataset){ full = !full; rqOpen(); } else if('full' in b.dataset){ const s = b.previousElementSibling, l = s.previousElementSibling, o = l.hidden; l.hidden = !o; s.hidden = o; b.textContent = o ? 'Show less' : 'Show all'; } });
  let prev = location.hash.slice(1);
  addEventListener('hashchange', () => { const h = location.hash.slice(1); if(/^tv-req-/.test(h)){ if(NAMES_P[prev]) from = prev; else if(!/^tv-req-/.test(prev)) from = 'tv-admin'; full = false; } prev = h; rqOpen();
    if(/^tv-req-/.test(h)) setTimeout(() => { const my = /^tv-(my|on|hist)$/.test(from), ad = $('.nav [data-fv="tv-admin"]'); ad.classList.toggle('on', !my); my ? ad.removeAttribute('aria-current') : ad.setAttribute('aria-current', 'page'); $('.nav [data-trvreq]').classList.toggle('pg-open', my); }, 0); });
  rqOpen();

  /* ---- 8. New travel request ---- */
  const f = $('#tvn-f'), mode = $('#tvn-mode'), MAXROWS = 10;
  const val = id => $('#' + id).value.trim();
  const setDD = (id, v) => { const d = $('#' + id); d.textContent = v || 'Not set'; d.classList.toggle('na', !v); };
  const NAMES = {tick:'Tickets', stay:'Stay', cab:'Cab', meal:'Meals / other'};
  const tasks = () => [...f.querySelectorAll('[data-tvo]:checked')].map(c => NAMES[c.dataset.tvo]);
  [['tvn-dest', 80], ['tvn-purp', 500], ['tvn-note', 1000]].forEach(([id, n]) => $('#' + id).maxLength = n); f.querySelectorAll('.trv-row input[type=text]').forEach(i => i.maxLength = 120); $('#tvn-bud').max = 9999999;
  f.querySelectorAll('.trv-row').forEach(r => r.insertAdjacentHTML('beforeend', '<button class="hr2-ico" type="button" data-tvdel aria-label="Remove this row" title="Remove"><svg class="i"><use href="#x"/></svg></button>'));
  const sync = () => {
    $('#tvs-dept').textContent = val('tvn-dept'); setDD('tvs-dest', val('tvn-dest'));
    setDD('tvs-dates', val('tvn-dep') ? val('tvn-dep') + (val('tvn-ret') ? ' - ' + val('tvn-ret') : '') : '');
    $('#tvn-ret').min = val('tvn-dep'); $('#tvs-mode').textContent = mode.querySelector('.on').textContent; setDD('tvs-bud', val('tvn-bud') ? inr(val('tvn-bud')) : '');
    const t = tasks(); $('#tvs-tasks').textContent = t.length ? t.join(', ') : 'None - self-arranged'; $('#tvs-last').textContent = t.length ? 'Booking desk' : 'Done - nothing to book';
    f.querySelectorAll('.trv-rows').forEach(b => { const n = b.children.length; b.querySelectorAll('[data-tvdel]').forEach(x => x.hidden = n === 1); b.nextElementSibling && b.nextElementSibling.matches('[data-tvadd]') && (b.nextElementSibling.disabled = n >= MAXROWS); });
  };
  f.addEventListener('input', sync); f.addEventListener('change', e => { const o = e.target.closest('[data-tvo]');
    if(o){ f.querySelector(`[data-tvb="${o.dataset.tvo}"]`).hidden = !o.checked; o.closest('.trv-opt').classList.toggle('on', o.checked); } sync(); });
  mode.addEventListener('click', e => { const b = e.target.closest('button'); if(!b) return; mode.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); sync(); });
  f.addEventListener('click', e => { const d = e.target.closest('[data-tvdel]'); if(d){ const rows = d.closest('.trv-rows'); d.closest('.trv-row').remove(); sync(); rows.querySelector('input').focus(); return; }
    const a = e.target.closest('[data-tvadd]'); if(!a) return; const rows = a.previousElementSibling, row = rows.firstElementChild.cloneNode(true); row.querySelectorAll('input').forEach(i => i.value = ''); rows.appendChild(row); sync(); row.querySelector('input').focus(); });
  const reset = () => { f.reset(); mode.querySelectorAll('button').forEach((x, i) => x.classList.toggle('on', i === 0));
    f.querySelectorAll('[data-tvb]').forEach(b => { b.hidden = true; const rows = b.querySelector('.trv-rows'); while(rows.children.length > 1) rows.lastElementChild.remove(); });
    f.querySelectorAll('.trv-opt').forEach(o => o.classList.remove('on')); sync(); };
  $('#tvn-cancel').addEventListener('click', () => { reset(); location.hash = 'tv-my'; });
  const booked = () => { const out = [], KIND = {tick:'Ticket', stay:'Property stay', cab:'Cab', meal:'Other'};
    f.querySelectorAll('[data-tvo]:checked').forEach(o => f.querySelectorAll(`[data-tvb="${o.dataset.tvo}"] .trv-row`).forEach(row => { const v = [...row.querySelectorAll('input')].map(i => i.value.trim()), t = o.dataset.tvo;
      if(!v.some(Boolean)) return; const d = t === 'tick' ? [[v[0], v[1]].filter(Boolean).join(' → '), v[2], v[3] && '"' + v[3] + '"'] : t === 'stay' ? [v[0], [v[1], v[2]].filter(Boolean).join(' - '), v[3] && '"' + v[3] + '"'] : [v[0], v[1], v[2] && '"' + v[2] + '"'];
      out.push({k: KIND[t], d: d.filter(Boolean).join(' · '), done: false, w: ''}); })); return out; };
  f.addEventListener('submit', e => { e.preventDefault();
    const bad = (id, m) => { say(m); $('#' + id).focus(); };
    const miss = [['tvn-dest','Destination city'],['tvn-dep','Departure'],['tvn-purp','Purpose']].filter(([id]) => !val(id));
    if(miss.length) return bad(miss[0][0], 'Required: ' + miss.map(m => m[1]).join(', ') + '.');
    if(val('tvn-ret') && val('tvn-ret') < val('tvn-dep')) return bad('tvn-ret', 'Return cannot be before departure.');
    if(val('tvn-bud') && !(+val('tvn-bud') >= 0 && +val('tvn-bud') <= 9999999)) return bad('tvn-bud', 'Enter a budget between 0 and 99,99,999.');
    const t = tasks(), items = booked(); if(t.length && !items.length) return bad('tvn-dest', 'Fill in what Admin should book, or untick it.');
    const ym = TODAY.slice(0, 7).replace('-', ''), last = REQS.reduce((m, r) => r.id.startsWith('TR-' + ym + '-') ? Math.max(m, +r.id.slice(10)) : m, 100), n = new Date(), p = x => String(x).padStart(2, '0');
    const now = dmy(TODAY) + ', ' + p(n.getHours()) + ':' + p(n.getMinutes()) + ':' + p(n.getSeconds()), days = Math.round((Date.parse(val('tvn-dep')) - Date.parse(TODAY)) / DAY), bud = val('tvn-bud') ? +val('tvn-bud') : null;
    const r = {id:'TR-' + ym + '-' + (last + 1), emp:'You', dept:val('tvn-dept'), mine:true, dest:val('tvn-dest'), dep:val('tvn-dep'), ret:val('tvn-ret'), mode:mode.querySelector('.on').textContent, budget:bud, hotel:items.some(i => i.k === 'Property stay'), days, late:days < 7, submitted:TODAY,
      status:'Pending', l1:['Pending', 'Reporting manager', ''], l2:['Waiting for L1', 'Department head', ''], purpose:val('tvn-purp'), notes:val('tvn-note'), toReq:'', items, bk:{}, ev:[[now, 'Create', 'You', 'Sent to your reporting manager']]};
    REQS.push(r); index(r); counts(); overview(); myPages(); myL.reset(); reset(); location.hash = 'tv-my'; say('Travel request ' + r.id + ' sent to your reporting manager (mock only, nothing is saved).'); });
  sync(); counts(); overview(); myPages(); qL.load();
})();

