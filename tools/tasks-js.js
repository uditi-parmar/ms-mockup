/* ---------- Tasks & Projects pages (read from the live app, 30 Nov 2026; names replaced by Employee N, nothing is saved) ---------- */
(() => {
  const say = m => { let t = $('#toast'); if(!t){ t = document.createElement('div'); t.id='toast'; t.className='toast'; t.setAttribute('role','status'); document.body.appendChild(t); }
    t.innerHTML = `<span>${esc(m)}</span>`; t.hidden = false; clearTimeout(t._h); t._h = setTimeout(() => t.hidden = true, 3500); };
  const TODAY = '2026-11-30';
  const HO = 'Head Office', Q = '- queue -';

  /* Row: [priority U/H/N/L, code, title, property, department, raised by, category, assignee, due (days late | 'T' | 'YYYY-MM-DD' | null), status, photos, note] */
  const mpo = (code, date, prop, dept, who, late, st = 'Open', ph = 0) =>
    ['H', 'TKT-20' + code, `Missed punch-out on ${date} - please regularize`, prop, dept, 'System (auto-checkout)', 'Missing Punch-Out', who, late, st, ph];
  const nudge = (code, prop, day, map) =>
    ['N', 'TKT-20' + code, `Missing HLP reading - ${prop} · ${day} 2026`, prop, 'Engineering', 'Maintenance Portal', 'HLP Nudge', Q, null, 'Open', 0, map ? 'Mapping does not exist' : ''];
  const itr = (pri, code, cat, who, ph = 0) => [pri, 'TKT-20' + code, `[IT] ${cat} - ${who}`, HO, 'IT', who, cat, 'Employee 62', null, 'In Review', ph];
  const onb = (code, who, prop, by) => [['N', 'TKT-20' + code, `Onboarding approval (HR Ops) - ${who}`, prop, 'HR', by, 'Hiring - Onboarding', 'Employee 87', null, 'Open', 0],
    ['N', 'TKT-20' + (code.slice(0, 5) + (+code.slice(5) - 1)), `Onboarding approval (HR Ops) - ${who}`, prop, 'HR', by, 'Hiring - Onboarding', 'Employee 81', null, 'Open', 0]];

  /* IT tab (live ?scope=dept, 6 rows) */
  const IT = [itr('U','2608-581','Network / Internet / Wi-Fi','Employee 63'), itr('U','2608-121','Hardware (Desktop / Laptop)','Employee 61'),
    itr('N','2611-231','System Issue (Laptop/Desktop)','Employee 64'), itr('N','2610-295','Other IT Issue','Employee 65'),
    itr('N','2609-113','Power/Battery Issue','Employee 66', 1), itr('N','2608-565','Hardware (Desktop / Laptop)','Employee 67')];

  /* My property tab (live ?scope=property, 78 rows, Head Office) */
  const PROP = [
    mpo('2606-135','2026-06-02',HO,'Marketing','Employee 68',181), mpo('2606-144','2026-06-04',HO,'Operations','Employee 56',179,'In Review',1),
    mpo('2606-160','2026-06-08',HO,'Marketing','Employee 68',175), mpo('2606-210','2026-06-10',HO,'Finance','Employee 69',173),
    mpo('2606-499','2026-06-16',HO,'Finance','Employee 70',167),
    ['H','TKT-202606-496','A D Standardisation SOP',HO,'Business Controller','Employee 71','','Employee 48',166,'In Review',1],
    mpo('2606-521','2026-06-19',HO,'Business Development','Employee 43',164), mpo('2606-540','2026-06-23',HO,'Business Development','Employee 54',160,'In Review'),
    mpo('2606-554','2026-06-24',HO,'Business Controller','Employee 48',159), mpo('2606-568','2026-06-26',HO,'Revenue','Employee 72',157,'In Review'),
    mpo('2606-575','2026-06-29',HO,'Revenue','Employee 73',154), mpo('2607-132','2026-07-04',HO,'Sales - B2B','Employee 60',149),
    mpo('2607-152','2026-07-07',HO,'Revenue','Employee 73',146), mpo('2607-306','2026-07-08',HO,'Sales - B2B','Employee 60',145),
    ['H','TKT-202607-632','BD Property Inspection - Unnamed - Bhalon Jim Corbett (LEAD-2607-011)',HO,'Operations','Employee 46','BD Inspection','Employee 74',138,'Open',0],
    ['H','TKT-202607-631','BD Property Inspection - Under constructing - Barasi Jim Corbett 40 (LEAD-2607-045)',HO,'Operations','Employee 46','BD Inspection','Employee 74',138,'Open',0],
    mpo('2608-101','2026-07-31',HO,'Revenue','Employee 72',122), mpo('2609-101','2026-08-31',HO,'Sales - B2C','Employee 75',91),
    mpo('2609-120','2026-09-10',HO,'Sales - B2B','Employee 60',81), mpo('2610-478','2026-10-27',HO,'Business Controller','Employee 48',34),
    mpo('2610-516','2026-10-28',HO,'Business Controller','Employee 48',33), mpo('2610-553','2026-10-29',HO,'Business Controller','Employee 48',32),
    mpo('2610-589','2026-10-30',HO,'Engineering','Employee 76',31), mpo('2610-588','2026-10-30',HO,'Operations','Employee 53',31),
    mpo('2611-235','2026-11-03',HO,'Sales - B2C','Employee 77',27), mpo('2611-351','2026-11-06',HO,'Sales - B2C','Employee 78',24),
    mpo('2611-350','2026-11-06',HO,'Sales - B2B','Employee 60',24), mpo('2611-348','2026-11-06',HO,'Operations','Employee 53',24),
    mpo('2611-422','2026-11-08',HO,'Sales - B2C','Employee 78',22), mpo('2611-496','2026-11-10',HO,'Business Controller','Employee 48',20),
    mpo('2611-531','2026-11-11',HO,'Business Controller','Employee 48',19), mpo('2611-566','2026-11-12',HO,'Transformation','Employee 44',18),
    mpo('2611-607','2026-11-13',HO,'Operations','Employee 51',17), mpo('2611-641','2026-11-14',HO,'Management','Employee 71',16),
    mpo('2611-773','2026-11-17',HO,'Operations','Employee 53',13), mpo('2611-849','2026-11-19',HO,'Human Resources','Employee 79',11),
    mpo('2611-847','2026-11-19',HO,'Management','Employee 80',11),
    ['N','TKT-202606-301','Undertaking Form at Front Desk',HO,'Business Controller','Employee 71','','Employee 72',153,'Open',0],
    ['N','TKT-202606-194','Gas Leakage Testing and Reporing SOP',HO,'Internal Audit','Employee 71','','Employee 48',143,'Open',0],
    ['N','TKT-202607-619','Paytm API',HO,'Finance','Employee 80','',Q,135,'Open',0],
    IT[0], IT[1]];
  [['2611-972','22 Nov'],['2611-933','21 Nov'],['2611-898','20 Nov'],['2611-856','19 Nov'],['2611-816','18 Nov'],['2611-780','17 Nov'],['2611-735','16 Nov'],
   ['2611-687','15 Nov'],['2611-651','14 Nov'],['2611-614','13 Nov'],['2611-574','12 Nov'],['2611-539','11 Nov'],['2611-504','10 Nov'],['2611-468','09 Nov'],
   ['2611-432','08 Nov'],['2611-395','07 Nov'],['2611-358','06 Nov'],['2611-324','05 Nov'],['2611-283','04 Nov'],['2611-247','03 Nov'],'IT',
   ['2611-205','02 Nov'],['2611-165','01 Nov'],['2611-111','31 Oct'],['2610-597','30 Oct'],['2610-562','29 Oct'],['2610-524','28 Oct'],['2610-489','27 Oct'],
   ['2610-448','25 Oct'],['2610-414','24 Oct'],['2610-379','23 Oct'],['2610-343','22 Oct']].forEach(n => PROP.push(n === 'IT' ? IT[2] : nudge(n[0], HO, n[1])));
  PROP.push(IT[3], IT[4], IT[5], ['N','TKT-202605-121','Attendance regularization - Employee 81 (2026-05-27)',HO,'Human Resources','System (Regularization)','Attendance · Regularization','Employee 79',null,'In Progress',0]);

  /* All tab (live ?scope=all, 475 open): every overdue / due today row, the first rows of "Later", and every onboarding row */
  const ALL = [
    mpo('2611-532','2026-11-11','Mussoorie Select','Operations','Employee 82',19), mpo('2611-531','2026-11-11',HO,'Business Controller','Employee 48',19),
    mpo('2611-566','2026-11-12',HO,'Transformation','Employee 44',18), mpo('2611-607','2026-11-13',HO,'Operations','Employee 51',17),
    mpo('2611-605','2026-11-13','Ranthambore','Operations','Employee 83',17), mpo('2611-643','2026-11-14','Ranthambore','Operations','Employee 83',16),
    mpo('2611-641','2026-11-14',HO,'Management','Employee 71',16), mpo('2611-773','2026-11-17',HO,'Operations','Employee 53',13),
    mpo('2611-772','2026-11-17','Ranthambore','Operations','Employee 83',13),
    ['H','TKT-202611-728','License Renewal Certificate Of Registration','Goa Luxuria','Operations','(email hidden)','',Q,13,'Open',0],
    mpo('2611-849','2026-11-19',HO,'Human Resources','Employee 79',11), mpo('2611-847','2026-11-19',HO,'Management','Employee 80',11),
    mpo('2611-889','2026-11-20','Ranthambore','Operations','Employee 83',10), mpo('2611-925','2026-11-21','Udaipur Verandah','Operations','Employee 84',9),
    ['N','TKT-202611-715','BD · Wrap up Prospecting for New UTR - Gurgaon - 36','New UTR - Gurgaon - 36','Business Development','BD Pipeline','BD Stage Due','Employee 43','T','Open',0],
    ['H','TKT-202611-882','Approve new position - Front Desk Associate (Jaipur Hostel)','Jaipur Hostel','HR','Employee 86','Hiring - Position','Employee 85',null,'Open',0],
    ...['2611-808|Mussoorie Select','2611-679|Udaipur Select Haridasji','2611-530|Jaipur Hostel'].map(s => { const [c, p] = s.split('|');
      return ['H','TKT-20' + c,`HLP cumulative excess crossed 10% - ${p} · Nov 2026`,p,'Engineering','Maintenance Portal','HLP Alert',Q,null,'Open',0]; })];
  const NUD = { '22 Nov': '999 Varanasi Luxuria*|998 Varanasi Hostel*|997 Udaipur Hostel*|996 Srinagar Houseboat Select*|995 Srinagar Hostel*|994 Shoja Hostel*|993 Sales B2C|992 Rishikesh Select Mohanchatti|991 Rishikesh Riverside|990 Rishikesh Luxuria|989 Pushkar Hostel*|988 Pahalgam Hostel*|987 Naukuchiatal Select*|986 Nainital Hostel*|985 Mussoorie Select|984 Mukteshwar Select*|983 Moustache Luxuria Jim Corbett|982 Moustache Hostel Tapovan, Rishikesh|981 Moustache Hostel Palolem*|980 Moustache Camps Jaisalmer*|979 Manali Select*|978 Manali Hostel*|977 Lonavala Hostel*|976 Khajuraho Hostel*|975 Jodhpur Hostel*|974 Jaisalmer Hostel*|973 Jaipur Hostel|972 Head Office|971 Gangtok Hostel*|970 Delhi Hostel*|969 Delhi Cowork|968 Daman Hostel*|967 Bir Hostel*|966 Bhimtal Select*',
    '21 Nov': '959 Varanasi Luxuria*|958 Varanasi Hostel*|957 Udaipur Hostel*|956 Srinagar Houseboat Select*|955 Srinagar Hostel*|954 Shoja Hostel*|953 Sales B2C|952 Rishikesh Select Mohanchatti|951 Rishikesh Luxuria|950 Ranthambore|949 Pushkar Hostel*|948 Pahalgam Hostel*|947 Naukuchiatal Select*|946 Nainital Hostel*|945 Mussoorie Select|944 Mukteshwar Select*|943 Moustache Luxuria Jim Corbett|942 Moustache Hostel Tapovan, Rishikesh|941 Moustache Hostel Palolem*|940 Moustache Camps Jaisalmer*|939 Manali Select*' };
  Object.entries(NUD).forEach(([day, s]) => s.split('|').forEach(x => { const m = x.match(/^(\d+) (.+?)(\*?)$/); ALL.push(nudge('2611-' + m[1], m[2], day, !!m[3])); }));
  [['2611-886','Employee 93','Jaipur Hostel','Employee 86'],['2611-884','Employee 94','Moustache Luxuria Jim Corbett','Employee 88'],['2611-845','Employee 95','Udaipur Luxuria','Employee 89'],
   ['2611-843','Employee 96','Udaipur Luxuria','Employee 89'],['2611-767','Employee 97','Sisodia Bagh','Employee 90'],['2611-765','Employee 98','Sisodia Bagh','Employee 90'],
   ['2611-763','Employee 99','Mcleodganj Select','Employee 91'],['2611-727','Employee 100','Goa Luxuria','Employee 92'],['2611-725','Employee 101','Goa Luxuria','Employee 92'],
   ['2611-723','Employee 102','Mcleodganj Select','Employee 91'],['2611-721','Employee 103','Mcleodganj Select','Employee 91'],['2611-719','Employee 104','Goa Luxuria','Employee 92'],
   ['2611-717','Employee 105','Goa Luxuria','Employee 92']].forEach(o => ALL.push(...onb(...o)));

  /* Live counts per view: completed (not listed on the live page) and the open rows not copied (All only) */
  const V = { my: {rows: [], done: 0}, raised: {rows: [], done: 0}, itq: {rows: IT.slice(), done: 32}, prop: {rows: PROP, done: 96},
    all: {rows: ALL, done: 25, more: 475 - ALL.length} };
  const NAMES = {my: 'Assigned to me', raised: 'Raised by me', itq: 'IT', prop: 'My property', all: 'All'};
  const PROPS = ['Bhimtal Select','Bir Hostel','Daman Hostel','Delhi Cowork','Delhi Hostel','Gangtok Hostel','Goa Luxuria','Gokarna Luxuria','Head Office','Jaipur Hostel','Jaisalmer Hostel','Jodhpur Hostel','Khajuraho Hostel','Koksar Luxuria','Lonavala Hostel','Manali Hostel','Manali Select','Mcleodganj Select','Moustache Camps Jaisalmer','Moustache Hostel Palolem','Moustache Hostel Tapovan, Rishikesh','Moustache Luxuria Jim Corbett','Mukteshwar Select','Mussoorie Select','Nainital Hostel','Naukuchiatal Select','New UTR - Gurgaon - 36','Pahalgam Hostel','Pushkar Hostel','Ranthambore','Rishikesh Luxuria','Rishikesh Riverside','Rishikesh Select','Rishikesh Select Mohanchatti','Sales B2C','Shoja Hostel','Sisodia Bagh','Srinagar Hostel','Srinagar Houseboat Select','Udaipur Hostel','Udaipur Luxuria','Udaipur Select Haridasji','Udaipur Verandah','Varanasi Hostel','Varanasi Luxuria'];
  const DEPTS = ['Admin','Business Controller','Business Development','Corporate F&B','Engineering','Finance','HR','Human Resources','IT','Internal Audit','Management','Marketing','Operations','Revenue','Sales - B2B','Sales - B2C','Transformation'];
  const opt = (a, sel) => a.map(x => `<option${x === sel ? ' selected' : ''}>${esc(x)}</option>`).join('');
  document.querySelectorAll('[data-tkf] [data-f="prop"]').forEach(s => s.insertAdjacentHTML('beforeend', opt(PROPS)));
  document.querySelectorAll('[data-tkf] [data-f="dept"]').forEach(s => s.insertAdjacentHTML('beforeend', opt(DEPTS)));
  document.querySelectorAll('select[data-tkprops]').forEach(s => s.innerHTML = opt(PROPS, s.dataset.tkprops));

  const PRI = {U: ['act','Urgent'], H: ['watch','High'], N: ['blue','Normal'], L: ['na','Low']};
  const ST = {'Open': 'na', 'In Progress': 'blue', 'In Review': 'watch', 'Done': 'good', 'Cancelled': 'na'};
  const grp = r => typeof r[8] === 'number' ? 'late' : r[8] === 'T' ? 'today' : 'later';
  const dueTxt = d => typeof d === 'number' ? `<span class="tk-late">${d} days late</span>` : d === 'T' ? '<span class="tk-today">Today</span>' : d ? `<span class="num">${esc(d)}</span>` : '<span class="tk-none">No due date</span>';
  const counts = k => { const v = V[k], c = {late: 0, today: 0, later: 0};
    v.rows.forEach(r => c[grp(r)]++); c.later += v.more || 0; c.open = c.late + c.today + c.later; return c; };
  const rowHtml = (r, k, i) => `<tr data-i="${i}" data-k="${k}"><td><span class="chip ${PRI[r[0]][0]} nodot">${PRI[r[0]][1]}</span></td>
    <td class="tk-tt"><b><code>${esc(r[1])}</code>${esc(r[2])}</b><small>${[r[6] ? esc(r[6]) : '', r[10] ? `<svg class="i"><use href="#image"/></svg> ${r[10]}` : '', r[11] ? `<span class="chip watch nodot">${esc(r[11])}</span>` : ''].filter(Boolean).join(' · ')}</small></td>
    <td class="tk-w">${esc(r[3])}</td><td class="tk-w">${esc(r[4])}</td><td class="tk-w">${esc(r[5])}</td><td class="tk-w">${esc(r[7])}</td>
    <td>${dueTxt(r[8])}</td><td><span class="chip ${ST[r[9]] || 'na'}">${esc(r[9])}</span></td></tr>`;
  const GL = {late: ['Overdue', 'clear these first'], today: ['Due today', ''], later: ['Later / no due date', '']};

  const render = k => {
    const v = V[k], f = document.querySelector(`[data-tkf="${k}"]`), g = n => f.querySelector(`[data-f="${n}"]`).value;
    const q = g('q').trim().toLowerCase(), pr = g('prop'), dp = g('dept'), st = g('st'), so = g('sort');
    const plain = !q && !pr && !dp && st === 'act';
    const list = v.rows.map((r, i) => [r, i]).filter(([r]) => (!q || (r[1] + ' ' + r[2] + ' ' + r[6]).toLowerCase().includes(q)) && (!pr || r[3] === pr) && (!dp || r[4] === dp)
      && (st === '' || (st === 'act' ? ['Open','In Progress','In Review'].includes(r[9]) : r[9] === st)));
    let html = '';
    if(so === 'urg'){
      ['late','today','later'].forEach(gk => { const part = list.filter(([r]) => grp(r) === gk); if(!part.length) return;
        const n = part.length + (plain && gk === 'later' ? (v.more || 0) : 0);
        html += `<tr class="tk-grp"><td colspan="8">${GL[gk][0]} · ${n}${GL[gk][1] ? ' <em>- ' + GL[gk][1] + '</em>' : ''}${n > part.length ? ` <em>(${part.length} shown)</em>` : ''}</td></tr>` + part.map(([r, i]) => rowHtml(r, k, i)).join(''); });
    } else {
      const key = so === 'due' ? ([r]) => typeof r[8] === 'number' ? -r[8] : r[8] === 'T' ? 0 : r[8] ? 1 : 2 : null;
      const s = list.slice().sort(so === 'due' ? (a, b) => key(a) - key(b) : so === 'prop' ? (a, b) => a[0][3].localeCompare(b[0][3]) : (a, b) => b[0][1].localeCompare(a[0][1]));
      html = s.map(([r, i]) => rowHtml(r, k, i)).join('');
    }
    document.querySelector(`[data-tkb="${k}"]`).innerHTML = html;
    document.querySelector(`[data-tkw="${k}"]`).hidden = !list.length;
    document.querySelector(`[data-tke="${k}"]`).hidden = !!list.length;
    const c = counts(k);
    document.querySelector(`[data-tkn="${k}"]`).textContent = plain && v.more ? `${list.length} of ${c.open} shown` : list.length + (list.length === 1 ? ' ticket' : ' tickets');
    [['late', c.late], ['today', c.today], ['open', c.open], ['done', v.done]].forEach(([n, x]) => document.querySelector(`[data-tkk="${k}-${n}"]`).textContent = x);
  };
  const overview = () => {
    $('#tko-body').innerHTML = Object.keys(V).map(k => { const c = counts(k);
      return `<tr><td><b>${NAMES[k]}</b></td><td class="r num${c.late ? ' bad' : ''}">${c.late}</td><td class="r num">${c.today}</td><td class="r num">${c.open}</td><td class="r num ok">${V[k].done}</td><td class="r"><a class="btn-ghost" href="#tk-${k}">Open${'<svg class="i ic-s"><use href="#chev"/></svg>'}</a></td></tr>`; }).join('');
    document.querySelectorAll('[data-tko]').forEach(b => b.textContent = counts(b.dataset.tko).open);
  };
  const all = () => { Object.keys(V).forEach(render); overview(); };

  document.querySelectorAll('[data-tkf]').forEach(f => { f.addEventListener('submit', e => e.preventDefault());
    f.addEventListener('input', () => render(f.dataset.tkf)); f.addEventListener('change', () => render(f.dataset.tkf)); });
  document.querySelectorAll('[data-tkb]').forEach(b => b.addEventListener('click', e => { const tr = e.target.closest('tr[data-i]'); if(!tr) return;
    say(`Ticket ${V[tr.dataset.k].rows[tr.dataset.i][1]} opens on its own page, which has not been designed yet.`); }));

  /* add a new ticket to the views it belongs to */
  let seq = 0;
  const addRow = r => { V.raised.rows.unshift(r); V.all.rows.unshift(r); if(r[3] === HO) V.prop.rows.unshift(r); if(r[4] === 'IT') V.itq.rows.unshift(r); all(); };
  const lateOf = d => { if(!d) return null; const n = Math.round((Date.parse(TODAY) - Date.parse(d)) / 864e5); return n > 0 ? n : n === 0 ? 'T' : d; };

  /* New ticket: due time needs a date, criteria / stages / people lists, mock create */
  const nf = $('#tkn-f'), val = id => $('#' + id).value.trim();
  $('#tkn-due').addEventListener('input', () => { const on = !!val('tkn-due'); $('#tkn-time').disabled = !on; $('#tkn-th').hidden = on; });
  const x = '<button type="button" aria-label="Remove" data-tkx><svg class="i"><use href="#x"/></svg></button>';
  const crit = () => $('#tkn-cn').textContent = $('#tkn-crits').children.length;
  const addItem = (inp, ul, html, cb) => { const v = $('#' + inp).value.trim(); if(!v){ $('#' + inp).focus(); say('Type something to add first.'); return; }
    $('#' + ul).insertAdjacentHTML('beforeend', `<li>${html(v)}${x}</li>`); $('#' + inp).value = ''; $('#' + inp).focus(); cb && cb(); };
  $('#tkn-crit-add').addEventListener('click', () => addItem('tkn-crit', 'tkn-crits', v => `<span>${esc(v)}</span>`, crit));
  $('#tkn-stage-add').addEventListener('click', () => addItem('tkn-stage', 'tkn-stages', v => `<span>${esc(v)}</span><span class="chip na nodot">${esc($('#tkn-sown').value === 'Owner...' ? 'No owner' : $('#tkn-sown').value)}</span>`));
  $('#tkn-person-add').addEventListener('click', () => addItem('tkn-person', 'tkn-people', v => `<span>${esc(v)}</span><span class="chip ${$('#tkn-role').value === 'Actioner' ? 'watch' : 'na'} nodot">${esc($('#tkn-role').value)}</span>`));
  [['tkn-crit','tkn-crit-add'],['tkn-stage','tkn-stage-add'],['tkn-person','tkn-person-add']].forEach(([i, b]) =>
    $('#' + i).addEventListener('keydown', e => { if(e.key === 'Enter'){ e.preventDefault(); $('#' + b).click(); } }));
  nf.addEventListener('click', e => { const b = e.target.closest('[data-tkx]'); if(b){ b.closest('li').remove(); crit(); return; }
    const p = e.target.closest('[data-tknd]'); if(p) say('Photos upload after the ticket is created (mock only).'); });
  const resetN = () => { nf.reset(); ['tkn-crits','tkn-stages'].forEach(id => $('#' + id).innerHTML = ''); $('#tkn-people').querySelectorAll('li+li').forEach(l => l.remove());
    $('#tkn-time').disabled = true; $('#tkn-th').hidden = false; crit(); };
  $('#tkn-cancel').addEventListener('click', () => { resetN(); location.hash = 'tk-my'; });
  nf.addEventListener('submit', e => { e.preventDefault();
    const miss = [['tkn-title','Title'],['tkn-obj','Core objective']].filter(([id]) => !val(id)).map(m => m[1]);
    if(!$('#tkn-crits').children.length) miss.push('at least one completion criterion');
    if(miss.length){ say('Required: ' + miss.join(', ') + '.'); (val('tkn-title') ? (val('tkn-obj') ? $('#tkn-crit') : $('#tkn-obj')) : $('#tkn-title')).focus(); return; }
    addRow([{Low:'L',Normal:'N',High:'H',Urgent:'U'}[val('tkn-pri')], 'TKT-NEW-' + (++seq), val('tkn-title'), val('tkn-prop'), val('tkn-dept'), 'You', val('tkn-cat'), val('tkn-asg') || Q, lateOf(val('tkn-due')), 'Open', 0]);
    resetN(); location.hash = 'tk-raised'; say('Ticket created and listed under Raised by me (mock only, nothing is saved).'); });

  /* IT Support: date and time of issue default to now, mock submit */
  const itf = $('#tki-f');
  const now = () => { $('#tki-date').value = TODAY; const d = new Date(); $('#tki-time').value = String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'); };
  $('#tki-att').addEventListener('click', () => say('Attachments upload with the ticket (mock only).'));
  $('#tki-clear').addEventListener('click', () => { itf.reset(); now(); });
  itf.addEventListener('submit', e => { e.preventDefault();
    const req = [['tki-name','Employee name'],['tki-mob','Mobile number'],['tki-mail','Email address'],['tki-dept','Department'],['tki-loc','Location'],['tki-cat','Issue category'],['tki-desc','Issue description'],['tki-date','Date of issue'],['tki-time','Time of issue']];
    const miss = req.filter(([id]) => !val(id));
    if(miss.length){ say('Required: ' + miss.map(m => m[1]).join(', ') + '.'); $('#' + miss[0][0]).focus(); return; }
    if(!/^\d{10}$/.test(val('tki-mob'))){ say('Mobile number must be 10 digits.'); $('#tki-mob').focus(); return; }
    addRow([{Low:'L',Normal:'N',High:'H',Urgent:'U'}[val('tki-pri')], 'TKT-NEW-' + (++seq), `[IT] ${val('tki-cat')} - ${val('tki-name')}`, val('tki-loc'), 'IT', 'You', val('tki-cat'), val('tki-to'), null, 'Open', 0]);
    itf.reset(); now(); location.hash = 'tk-raised'; say('IT ticket submitted to the IT team (mock only, nothing is saved).'); });
  now();

  /* Projects: status pills filter an empty list; New project form was not captured */
  $('#tkp-st').addEventListener('click', e => { const b = e.target.closest('button'); if(!b) return;
    $('#tkp-st').querySelectorAll('button').forEach(o => o.classList.toggle('on', o === b)); });
  $('#tkp-new').addEventListener('click', () => say('The New project form was not captured from the live app, so it has not been designed yet.'));

  all();
})();

