/* ---------- Travel module pages (read from the live app, 30 Nov 2026; names replaced by Employee N, nothing is saved) ---------- */
(() => {
  const say = m => { let t = $('#toast'); if(!t){ t = document.createElement('div'); t.id='toast'; t.className='toast'; t.setAttribute('role','status'); document.body.appendChild(t); }
    t.innerHTML = `<span>${esc(m)}</span>`; t.hidden = false; clearTimeout(t._h); t._h = setTimeout(() => t.hidden = true, 3500); };
  const inr = n => '₹' + Number(n).toLocaleString('en-IN');

  /* Booking queue (live /travel/admin, 28 cards, all "Departed"). Row: employee, department, request, late, destination, dates, mode, budget, items (null = legacy request).
     Item: [what, detail, done, word shown after it] */
  const Q = [
    ['Employee 43','Business Development','TR-202607-102','0d','Shimla','2026-07-07 - 2026-07-21','Train',35000,null],
    ['Employee 44','Transformation','TR-202607-105','-1d','Udaipur','2026-07-09 - 2026-07-15','Other',5000,null],
    ['Employee 43','Business Development','TR-202607-106','1d','Jammu (Katra)','2026-07-11 - 2026-07-15','Train',35000,null],
    ['Employee 45','Marketing','TR-202607-107','0d','Mandsaur','2026-07-11 - 2026-07-18','Other',0,null],
    ['Employee 46','Business Development','TR-202607-104','3d','Ahmedabad','2026-07-13','Train',25000,null],
    ['Employee 47','Operations','TR-202610-111','-8d','Goa','2026-09-28 - 2026-10-05','Bus',600,null],
    ['Employee 48','Business Controller','TR-202610-104','6d','Goa','2026-10-09','Flight',null,[
      ['Cab','Goa Airport to Goa Property (Moustache Luxuria Goa) · 2026-10-09 · "Prick up time depends upon the flight booked and the arrival time at the Airport."',0,''],
      ['Ticket','Jaipur → Goa · 2026-10-09 · "Please See a morning flight, I need reach there before 12:00 PM."',1,'Done']]],
    ['Employee 49','Marketing','TR-202610-115','2d','Haridwar','2026-10-12 - 2026-10-16','Train',0,[
      ['Ticket','Jaipur → Haridwar · 2026-10-11',0,''],['Ticket','Haridwar → Rishikesh · 2026-10-13',0,''],['Ticket','Rishikesh → Jaipur · 2026-10-15',0,''],
      ['Property stay','Rishikesh Select · 2026-10-13 - 2026-10-15 · meals at property',0,'']]],
    ['Employee 50','Marketing','TR-202610-114','3d','haridwar','2026-10-13 - 2026-10-17','Train',0,[
      ['Property stay','Rishikesh Select · 2026-10-14 - 2026-10-16 · meals at property',0,''],['Ticket','Jaipur → Haridwar · 2026-10-12',0,''],['Ticket','Haridwar → Rishikesh · 2026-10-14',0,'']]],
    ['Employee 51','Operations','TR-202610-119','0d','Rishikesh','2026-10-14 - 2026-10-18',null,null,null],
    ['Employee 52','Revenue','TR-202610-120','1d','Gurgaon','2026-10-15 - 2026-10-15',null,null,null],
    ['Employee 53','Operations','TR-202610-121','1d','Mussoorie','2026-10-20 - 2026-10-23','Other',3000,[
      ['Property stay','Mussoorie Select · 2026-10-20 - 2026-10-23 · meals at property',0,'']]],
    ['Employee 54','Business Development','TR-202610-125','2d','GOA','2026-10-26 - 2026-11-02','Flight',null,[
      ['Ticket','pune → goa · 2026-10-26',0,''],['Ticket','goa → pune · 2026-11-02',0,''],
      ['Property stay','Goa Luxuria · 2026-10-26 - 2026-10-29 · meals at property',0,''],['Property stay','Goa Luxuria · 2026-10-29 - 2026-11-02 · meals at property',0,''],
      ['Cab','Goa · 2026-10-26 · "Airport to property"',0,''],['Cab','Goa · 2026-11-02 · "Property to Airport"',0,'']]],
    ['Employee 48','Business Controller','TR-202610-127','4d','Jaipur','2026-11-01 - 2026-11-01','Flight',12000,[['Ticket','Goa → Jaipur · 2026-11-01',0,'']]],
    ['Employee 55','Admin','TR-202611-105','5d','Rishikesh / Gokarna','2026-11-17 - 2026-11-30',null,null,null],
    ['Employee 43','Business Development','TR-202611-108','2d','Udaipur','2026-11-23 - 2026-11-30','Car',15000,[
      ['Property stay','Udaipur Select Haridasji · 2026-11-23 - 2026-11-30 · meals at property',0,'']]],
    ['Employee 46','Business Development','TR-202607-108','1d','Ahmedabad','2026-07-15','Train',25000,[
      ['Ticket','Jaipur → Ahmedabad · 2026-07-15 · "Train No.: 12958 - Swarna Jayanti Rajdhani Express Departure: 23:55"',1,'Done'],
      ['External hotel','Ahmedabad · 2026-07-16 - 2026-07-18 · "Mango Hotels Tune"',1,'Done']]],
    ['Employee 56','Operations','TR-202607-119','1d','Gokarna','2026-07-25 - 2026-07-25','Car',5500,[
      ['Other','"meals .."',1,''],['Cab','Goa to Gokarna · 2026-07-25 · "self drive .."',1,'']]],
    ['Employee 43','Business Development','TR-202608-103','1d','Delhi & Rishikesh','2026-08-04 - 2026-08-07','Train',12000,[
      ['Property stay','Rishikesh Riverside · 2026-08-04 - 2026-08-06 · meals at property',1,'All arranged']]],
    ['Employee 43','Business Development','TR-202607-118',null,'Goa','2026-08-14 - 2026-08-26','Flight',45000,[['Ticket','14/08/2026 → 26/08/2026 · 2026-07-23',1,'Done']]],
    ['Employee 57','Transformation','TR-202608-119','3d','Goa','2026-08-30 - 2026-08-30','Flight',15000,[['Ticket','Delhi → Goa',1,'Booked']]],
    ['Employee 58','Sales - B2B','TR-202609-111','1d','Ahmedabad','2026-09-09 - 2026-09-13','Bus',15000,[
      ['Ticket','Ahmedabad → Jaipur · 2026-09-13',1,'Booked'],['External hotel','Ahmedabad · 2026-09-10 - 2026-09-13 · "No Moustache property - external hotel"',1,'Booked']]],
    ['Employee 59','Operations','TR-202609-110','2d','Ahmedabad','2026-09-10 - 2026-09-12','Train',8000,[
      ['Ticket','Falna → Sabarmati · 2026-09-10 · "12461 Vande Bharat Exp. And return Same Vandebhrat Train Sabarmati to Falna."',1,'Booked'],['Other','"Saty and Meal"',1,'Booked']]],
    ['Employee 59','Operations','TR-202609-109',null,'Jaipur -','2026-09-16 - 2026-09-23','Car',12000,[
      ['Other','"1.On the way Ranakpur to jaipur."',1,'done'],['Property stay','Head Office · 2026-09-17 - 2026-09-19 · meals at property',1,'Done']]],
    ['Employee 58','Sales - B2B','TR-202609-123','3d','Jodhpur','2026-09-19 - 2026-09-23','Train',6000,[['Ticket','Jodhpur → Jaipur · 2026-09-23 · "Bus or Train"',1,'Done']]],
    ['Employee 60','Sales - B2B','TR-202609-136','1d','Udaipur','2026-09-29 - 2026-10-03','Train',6000,[
      ['Ticket','Udaipur → Jaipur · 2026-10-03',1,'Done'],['Property stay','Udaipur Select Haridasji · 2026-09-29 - 2026-10-03 · meals at property',1,'Done'],['Ticket','Jaipur → Udaipur · 2026-09-29',1,'Done']]],
    ['Employee 61','Sales - B2B','TR-202609-135','1d','Udaipur','2026-09-29 - 2026-10-03','Train',6000,[
      ['Ticket','Jaipur → Udaipur · 2026-09-29',1,'Done'],['Property stay','Udaipur Hostel · 2026-09-29 - 2026-10-03 · meals at property',1,'Done'],['Ticket','Udaipur → Jaipur · 2026-10-03',1,'Done']]],
    ['Employee 48','Business Controller','TR-202610-105','1d','Jaipur','2026-10-04','Bus',null,[['Cab','Bus From Nainital to Jaipur · 2026-10-04',1,'Done']]]
  ];

  const prog = items => { const d = items.filter(i => i[2]).length;
    return d === items.length ? '<span class="chip good">All arranged</span>' : `<span class="chip watch">${d} of ${items.length} done</span>`; };
  const item = (it, r, k) => `<label class="pp-chk trv-it${it[2] ? ' done' : ''}"><input type="checkbox" data-r="${r}" data-k="${k}"${it[2] ? ' checked' : ''}><span><b>${esc(it[0])}</b> - ${esc(it[1])}<i>${it[3] ? ' - ' + esc(it[3]) : ''}</i></span></label>`;
  const body = $('#tva-body');
  body.innerHTML = Q.map((q, r) => `<tr>
    <td><span class="nm">${esc(q[0])}</span><br><span class="muted">${esc(q[1])} · ${q[2]}</span></td>
    <td><span class="nm">${esc(q[4])}</span><br><span class="num">${q[5]}</span><br><span class="muted">${q[6] ? esc(q[6]) : '-'}${q[7] !== null ? ' · <span class="num">' + inr(q[7]) + '</span>' : ''}</span></td>
    <td><div class="trv-st"><span class="chip blue nodot">Departed</span>${q[3] ? `<span class="chip act">Late (${q[3]})</span>` : ''}</div></td>
    <td class="wrap trv-bk"><div class="trv-bkw">${q[8] ? q[8].map((it, k) => item(it, r, k)).join('') : '<span class="muted">Legacy request - open it to tick flight / hotel / cab.</span>'}</div></td>
    <td data-p="${r}">${q[8] ? prog(q[8]) : '<span class="muted">-</span>'}</td>
    <td><button class="btn-ghost sm" type="button" data-nd="request detail page">Open<svg class="i ic-s"><use href="#arrow"/></svg></button></td></tr>`).join('');

  const counts = () => { const c = {all: Q.length, legacy: 0, prog: 0, done: 0};
    Q.forEach(q => { if(!q[8]) c.legacy++; else if(q[8].every(i => i[2])) c.done++; else c.prog++; });
    document.querySelectorAll('[data-tvq]').forEach(b => b.textContent = c[b.dataset.tvq]); };
  body.addEventListener('change', e => { const c = e.target.closest('input[data-r]'); if(!c) return;
    const it = Q[c.dataset.r][8][c.dataset.k]; it[2] = c.checked ? 1 : 0; it[3] = c.checked ? (it[3] || 'Done') : '';
    c.closest('label').outerHTML = item(it, c.dataset.r, c.dataset.k);
    body.querySelector(`[data-p="${c.dataset.r}"]`).innerHTML = prog(Q[c.dataset.r][8]); counts();
    say(it[2] ? `${it[0]} marked done for ${Q[c.dataset.r][2]}.` : `${it[0]} reopened for ${Q[c.dataset.r][2]}.`); });
  counts();

  /* Buttons for pages that do not exist in this mockup */
  document.querySelectorAll('[id^="view-tv-"]').forEach(v => v.addEventListener('click', e => {
    const b = e.target.closest('[data-nd]'); if(!b) return; e.preventDefault(); say(`The ${b.dataset.nd} has not been designed yet.`); }));

  /* History: period label, filters, export */
  const per = $('#tvh-per');
  per.addEventListener('change', () => { $('#tvh-tl').textContent = 'Trips · last ' + per.value + ' months'; });
  $('#tvh-f').addEventListener('submit', e => e.preventDefault());
  $('#tvh-x').addEventListener('click', () => say('No trips in this period.'));

  /* New travel request: live summary, optional booking blocks, mock submit */
  const f = $('#tvn-f'), mode = $('#tvn-mode');
  const val = id => $('#' + id).value.trim();
  const setDD = (id, v) => { const d = $('#' + id); d.textContent = v || 'Not set'; d.classList.toggle('na', !v); };
  const NAMES = {tick:'Tickets', stay:'Stay', cab:'Cab', meal:'Meals / other'};
  const tasks = () => [...f.querySelectorAll('[data-tvo]:checked')].map(c => NAMES[c.dataset.tvo]);
  const sync = () => {
    $('#tvs-dept').textContent = val('tvn-dept');
    setDD('tvs-dest', val('tvn-dest'));
    setDD('tvs-dates', val('tvn-dep') ? val('tvn-dep') + (val('tvn-ret') ? ' - ' + val('tvn-ret') : '') : '');
    $('#tvs-mode').textContent = mode.querySelector('.on').textContent;
    setDD('tvs-bud', val('tvn-bud') ? inr(val('tvn-bud')) : '');
    const t = tasks(); $('#tvs-tasks').textContent = t.length ? t.join(', ') : 'None - self-arranged';
    $('#tvs-last').textContent = t.length ? 'Booking desk' : 'Done - nothing to book';
  };
  f.addEventListener('input', sync); f.addEventListener('change', e => {
    const o = e.target.closest('[data-tvo]');
    if(o){ f.querySelector(`[data-tvb="${o.dataset.tvo}"]`).hidden = !o.checked; o.closest('.trv-opt').classList.toggle('on', o.checked); }
    sync(); });
  mode.addEventListener('click', e => { const b = e.target.closest('button'); if(!b) return;
    mode.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); sync(); });
  f.addEventListener('click', e => { const a = e.target.closest('[data-tvadd]'); if(!a) return;
    const rows = a.previousElementSibling, row = rows.firstElementChild.cloneNode(true);
    row.querySelectorAll('input').forEach(i => i.value = ''); rows.appendChild(row); row.querySelector('input').focus(); });
  const reset = () => { f.reset(); mode.querySelectorAll('button').forEach((x, i) => x.classList.toggle('on', i === 0));
    f.querySelectorAll('[data-tvb]').forEach(b => { b.hidden = true; const rows = b.querySelector('.trv-rows'); while(rows.children.length > 1) rows.lastElementChild.remove(); });
    f.querySelectorAll('.trv-opt').forEach(o => o.classList.remove('on')); sync(); };
  $('#tvn-cancel').addEventListener('click', () => { reset(); location.hash = 'tv-my'; });

  let active = 0;
  f.addEventListener('submit', e => { e.preventDefault();
    const miss = [['tvn-dest','Destination city'],['tvn-dep','Departure'],['tvn-purp','Purpose']].filter(([id]) => !val(id));
    if(miss.length){ say('Required: ' + miss.map(m => m[1]).join(', ') + '.'); $('#' + miss[0][0]).focus(); return; }
    const t = tasks();
    $('#tvm-body').insertAdjacentHTML('afterbegin', `<tr><td>${esc(val('tvn-dept'))}</td><td>${esc(val('tvn-dest'))}</td><td class="num">${esc($('#tvs-dates').textContent)}</td><td>${esc($('#tvs-mode').textContent)}</td><td class="r num">${val('tvn-bud') ? inr(val('tvn-bud')) : '-'}</td><td>${esc(t.length ? t.join(', ') : 'None - self-arranged')}</td><td><span class="chip watch">Awaiting L1</span></td></tr>`);
    $('#tvm-tw').hidden = false; $('#tvm-cols').hidden = false; $('#tvm-empty').hidden = true;
    active++; document.querySelectorAll('[data-tvk]').forEach(b => b.textContent = active);
    reset(); location.hash = 'tv-my'; say('Travel request sent to your reporting manager (mock only, nothing is saved).'); });
  sync();
})();

