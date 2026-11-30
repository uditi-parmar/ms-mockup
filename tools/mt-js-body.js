(() => {
  const say = m => { let t = $('#toast'); if(!t){ t = document.createElement('div'); t.id='toast'; t.className='toast'; t.setAttribute('role','status'); document.body.appendChild(t); }
    t.innerHTML = `<span>${esc(m)}</span>`; t.hidden = false; clearTimeout(t._h); t._h = setTimeout(() => t.hidden = true, 3500); };
  const IN = n => Math.round(n).toLocaleString('en-IN');
  const rs = n => '₹' + IN(n);
  const dash = '<span class="na">-</span>';
  const td = (v, c='') => `<td${c ? ` class="${c}"` : ''}>${v}</td>`;

  /* Overview */
  const PROPS = ['Delhi Cowork','Goa Luxuria','Gokarna Luxuria','Head Office','Jaipur Hostel','Jawai Luxuria','Kings Abode Ranakpur','Koksar Luxuria','Mcleodganj Select','Moustache Hostel Tapovan, Rishikesh','Moustache Luxuria Jim Corbett','Mussoorie Select','Nainital Select','Ranthambore','Rishikesh Luxuria','Rishikesh Riverside','Rishikesh Select','Rishikesh Select Mohanchatti','Sales B2C','Sisodia Bagh','Udaipur Luxuria','Udaipur Select Haridasji','Udaipur Verandah'];
  $('#mto-stock').innerHTML = PROPS.map(p => `<tr>${td(p)}${p==='Goa Luxuria' ? td('₹4,830','r num') : td(dash,'r')}</tr>`).join('');
  const HLPM = [['Delhi Cowork',0,0],['Head Office',0,null],['Moustache Hostel Tapovan, Rishikesh',0,0],['Moustache Luxuria Jim Corbett',0,0],['Rishikesh Luxuria',0,null],['Sales B2C',0,null],
    ['Rishikesh Select Mohanchatti',5,16],['Rishikesh Riverside',9,0],['Jaipur Hostel',15,66],['Mussoorie Select',17,54],['Gokarna Luxuria',21,14569],['Mcleodganj Select',23,145],['Nainital Select',24,62],
    ['Udaipur Verandah',25,57],['Rishikesh Select',25,7],['Koksar Luxuria',27,160],['Udaipur Select Haridasji',27,88],['Sisodia Bagh',28,0],['Goa Luxuria',29,146],['Udaipur Luxuria',29,70],
    ['Kings Abode Ranakpur',29,30],['Ranthambore',29,30],['Jawai Luxuria',29,null]];
  $('#mto-hlp').innerHTML = HLPM.map(([p,e,a]) => `<tr>${td(p)}${td(e+' / 30','r num')}${td((30-e)+'d','r num'+(30-e >= 7 ? ' bad' : ''))}${a==null ? td(dash,'r') : td(IN(a)+'%','r num '+(a>100 ? 'bad' : 'ok'))}</tr>`).join('');
  const AGE = [['Delhi Cowork',1,0,0,0,1],['Goa Luxuria',295,5,27,45,218],['Gokarna Luxuria',1,0,1,0,0],['Head Office',12,0,0,2,10],['Jaipur Hostel',35,2,3,10,20],['Jawai Luxuria',11,0,1,4,6],
    ['Kings Abode Ranakpur',1,0,0,1,0],['Koksar Luxuria',5,1,0,0,4],['Mcleodganj Select',122,0,3,54,65],['Mussoorie Select',67,0,0,27,40],['Nainital Select',14,0,0,1,13],['Ranthambore',50,1,0,8,41],
    ['Rishikesh Luxuria',1,0,0,0,1],['Rishikesh Riverside',64,0,0,11,53],['Rishikesh Select',14,0,6,2,6],['Rishikesh Select Mohanchatti',12,2,0,1,9],['Sisodia Bagh',3,0,0,3,0],
    ['Udaipur Luxuria',32,0,0,0,32],['Udaipur Select Haridasji',76,0,1,1,74],['Udaipur Verandah',34,0,0,0,34]];
  $('#mto-age').innerHTML = AGE.map(r => `<tr>${td(r[0])}${td(r[1],'r num n')}${r.slice(2).map((v,i) => v ? td(v,'r num'+(i===3 ? ' bad' : '')) : td(dash,'r')).join('')}</tr>`).join('');
  const REN = [['PM','Goa Luxuria','DG Set service - DG',null],['PM','Mussoorie Select','Water tank cleaning - Heat Pump Tank cleaning',null],['PM','Mussoorie Select','Water tank cleaning',null],
    ['AMC','Mussoorie Select','Lifts','18 Aug'],['PM','Mussoorie Select','DG Set service - Disel Genset','27 Jul'],['PM','Mussoorie Select','HVAC / AC service - AC Servicing','16 Oct'],
    ['PM','Mussoorie Select','Water tank cleaning - Heat Pump tank cleaning A wing','29 Nov'],['PM','Mussoorie Select','Carpet shampoo - Carpet & Upholstery Shampooing','24 Feb'],
    ['PM','Mussoorie Select','Water tank cleaning - RO - HK','19 Jul'],['PM','Mussoorie Select','Lift service - Elevator A & B Wing','31 Jul'],['PM','Rishikesh Select','Pest control - United Pestcontrol Service','14 Nov']];
  $('#mto-ren').innerHTML = REN.map(([t,p,it,d]) => `<tr>${td(`<span class="chip blue nodot">${t}</span>`)}${td(p)}${td(esc(it))}${td(d || dash)}${td(d ? '<span class="chip watch">In 0d</span>' : '<span class="chip act">Never serviced</span>')}</tr>`).join('');

  /* Requests */
  $('#mtr-body').innerHTML = `<tr>${td('MNT-2611-001','num')}${td('Gokarna Luxuria')}${td('The Master file is not Accessible need to check and Resolve this issue.','wrap')}${td('Restaurant')}${td(dash)}${td('Normal')}${td('01 Nov 26')}${td(dash)}${td(dash)}${td(dash,'r')}${td(dash,'r')}${td('<span class="chip watch">Pending GM review</span>')}${td('Requester (email hidden)')}</tr>`;
  $('#mtr-f').addEventListener('submit', e => { e.preventDefault(); say('Filters applied - 1 request for Gokarna Luxuria.'); });

  /* HLP dashboard: daily log (1 = reading saved) */
  const LOG = [0,0,1,1,1,1,0,0,1,0,1,1,1,1,0,1,1,1,1,1,0,1,1,1,1,1,0,1,0,1];
  const DOW = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
  $('#mth-log-h2').innerHTML = `<tr><th>Property</th>${LOG.map((_,i) => `<th>${i+1}<small>${DOW[i%7]}</small></th>`).join('')}<th class="r">Missing</th></tr>`;
  const mark = v => `<span class="mt-d ${v ? 'y' : 'n'}" title="${v ? 'Reading saved' : 'Day missed'}"><svg class="i"><use href="#${v ? 'check' : 'x'}"/></svg></span>`;
  $('#mth-log').innerHTML = `<tr><td><span class="nm">Gokarna Luxuria</span><span class="loc">GM: Ranjan Prasad</span></td>${LOG.map(v => td(mark(v))).join('')}${td('9','r num bad')}</tr>`;
  $('#mth-log-f').innerHTML = `<tr><td>Total - logged of 1 property</td>${LOG.map(v => td(v+'/1','num')).join('')}${td('9','r num bad')}</tr>`;
  $('#mth-ref').addEventListener('click', () => say('Dashboard refreshed.'));

  /* Reading details: date, el reading, el units, el cost, diesel reading, diesel L, diesel cost, total */
  const DET = [[3,21736,936800,8431200,127,9,855,8432055],[4,22054,254400,2289600,103,24,2280,2291880],[5,22335,224800,2023200,103,0,0,2023200],[6,22638,242400,2181600,136,53,5035,2186635],
    [9,23980,1073600,9662400,128,8,760,9663160],[11,25230,1000000,9000000,120,8,760,9000760],[12,25973,594400,5349600,111,9,855,5350455],[13,26480,405600,3650400,161,0,0,3650400],
    [14,27020,432000,3888000,161,0,0,3888000],[16,27948,928,8352,153,8,760,9112],[17,28335,387,3483,154,0,0,3483],[18,28689,354,3186,153,1,95,3281],[19,29122,433,3897,119,34,3230,7127],
    [20,29391,269,2421,111,8,760,3181],[22,30290,899,8091,152,0,0,8091]];
  $('#mth-det').innerHTML = DET.map(r => `<tr>${td(String(r[0]).padStart(2,'0')+' Nov 2026')}${td(IN(r[1]),'r num gl')}${td(IN(r[2]),'r num')}${td('9.00','r num')}${td(rs(r[3]),'r num')}${td(r[4],'r num gl')}${td(r[5],'r num')}${td('95.00','r num')}${td(rs(r[6]),'r num')}${td('0','r num gl')}${td('0','r num')}${td('0.00','r num')}${td('₹0','r num')}${td(rs(r[7]),'r num gl')}</tr>`).join('');
  const byDay = Object.fromEntries(DET.map(r => [r[0], r]));
  combo($('#mth-wrap'), {
    padL: 72, padR: 40, barW: 14,
    data: LOG.map((_,i) => ({m: String(i+1), el: byDay[i+1] ? byDay[i+1][2] : null, ds: byDay[i+1] ? byDay[i+1][5] : null})),
    left:  {min:0, max:1200000, ticks:[0,300000,600000,900000,1200000], fmt: v => IN(v)},
    right: {min:0, max:60, ticks:[0,15,30,45,60], fmt: v => v},
    bar:  {key:'el', axis:'left', cls:'rbar'},
    line: {key:'ds', axis:'right', cls:'ln'},
    tip: d => `<b>${d.m} Nov 2026</b>` + (d.el==null ? `<span class="nd">No row in reading details</span>` : `<span class="tr">Electricity : ${IN(d.el)} kWh</span><span class="tn">Diesel : ${d.ds} L</span>`),
  });

  /* HLP budget */
  const UN = {E:['Electricity','₹ / kWh','kWh'], D:['Diesel','₹ / L','L'], W:['Water','₹ / tanker','tankers']};
  const rows = MT_BUD.trim().split('\n').map(l => { const [p,u,rate,m,tu,tr] = l.split('~');
    return {p, u, rate:+rate, m: m.split(' ').map(x => { const [a,b] = x.split(':'); return {u: a==='' ? null : +a, r:+b}; }), tu:+tu, tr:+tr}; });
  const cell = (m, rate) => `<td class="r"><span class="cell"><input type="number" min="0" step="0.01" value="${rate}" aria-label="Month rate"><span>${m.u==null ? '-' : IN(m.u)}</span><small>${rs(m.r)}</small></span></td>`;
  $('#mtb-body').innerHTML = rows.map((r,i) => { const first = r.u==='E';
    return `<tr class="${first ? 'g1' : ''}" data-i="${i}">${first ? `<td class="pr" rowspan="3">${esc(r.p)}</td>` : ''}<td class="ut"><b>${UN[r.u][0]}</b><small>${UN[r.u][1]}</small></td><td class="r"><input type="number" min="0" step="0.01" value="${r.rate}" class="mtb-all" aria-label="Rate for all months"></td>${r.m.map(m => cell(m, r.rate)).join('')}<td class="r num">${IN(r.tu)} ${UN[r.u][2]}</td><td class="r num n">${rs(r.tr)}</td><td><button class="btn-ghost mtb-save" type="button">Save</button></td></tr>`; }).join('');
  const sum = (u, f) => rows.filter(r => r.u===u).reduce((a,r) => a + f(r), 0);
  $('#mtb-foot').innerHTML = ['E','D','W'].map((u,k) => `<tr>${k ? '' : '<td rowspan="3">Total - all properties</td>'}<td class="ut"><b>${UN[u][0]}</b></td><td></td>${Array.from({length:12}, (_,j) => { const un = sum(u, r => r.m[j].u || 0), r = sum(u, r => r.m[j].r);
      return `<td class="r"><span class="cell"><span>${u==='W' ? '-' : IN(un)}</span><small>${rs(r)}</small></span></td>`; }).join('')}<td class="r num">${IN(sum(u, r => r.tu))} ${UN[u][2]}</td><td class="r num">${rs(sum(u, r => r.tr))}</td><td></td></tr>`).join('');
  $('#mtb-body').addEventListener('input', e => { if(!e.target.classList.contains('mtb-all')) return;
    e.target.closest('tr').querySelectorAll('.cell input').forEach(i => i.value = e.target.value); });
  $('#mtb-body').addEventListener('click', e => { const b = e.target.closest('.mtb-save'); if(!b) return;
    const r = rows[+b.closest('tr').dataset.i]; say(`Saved ${UN[r.u][0].toLowerCase()} rates for ${r.p}.`); });
  document.querySelectorAll('.mt-fy').forEach(b => b.addEventListener('click', () => say('Only FY 2026-27 is in this mockup.')));

  /* Spend & stock */
  const MB = ['Apr 26','May 26','Jun 26','Jul 26','Aug 26','Sep 26','Oct 26','Nov 26','Dec 26','Jan 27','Feb 27','Mar 27'];
  $('#mts-mb').innerHTML = MB.map((m,i) => i < 5 ? `<tr>${td(m)}${td(dash,'r')}${td(dash,'r')}${td(dash,'r')}${td(dash)}</tr>`
    : `<tr>${td(m)}${td('₹20.0 K','r num')}${td(dash,'r')}${td('0%','r num')}${td('<span class="chip good">On track</span>')}</tr>`).join('');
  const EL = {'Oct 26':['₹98.9 K',5919200,'₹5.33 Cr','53,866%'], 'Nov 26':['₹3.20 L',5172439,'₹4.66 Cr','14,569%'], 'Dec 26':['₹4.01 L'], 'Jan 27':['₹3.54 L'], 'Feb 27':['₹2.77 L'], 'Mar 27':['₹2.83 L']};
  $('#mts-el').innerHTML = MB.map(m => { const e = EL[m];
    if(!e) return `<tr>${td(m)}${td(dash,'r')}${td('0','r num')}${td(dash,'r')}${td(dash,'r')}${td(dash)}</tr>`;
    if(e.length===1) return `<tr>${td(m)}${td(e[0],'r num')}${td('0','r num')}${td(dash,'r')}${td('0%','r num')}${td('<span class="chip good">On track</span>')}</tr>`;
    return `<tr>${td(m)}${td(e[0],'r num')}${td(IN(e[1]),'r num')}${td(e[2],'r num')}${td(e[3],'r num bad')}${td('<span class="chip act">Over</span>')}</tr>`; }).join('');
  $('#mts-f').addEventListener('submit', e => { e.preventDefault(); say('Showing Gokarna Luxuria, FY 26-27.'); });

  /* Shared buttons */
  document.querySelectorAll('.mt-hlpnew').forEach(b => b.addEventListener('click', () => { location.hash = 'mt-hlp-read'; setTimeout(() => $('#hlp-new').click(), 60); }));
  document.querySelectorAll('.mtv .mt-newreq').forEach(b => b.addEventListener('click', () => say('The maintenance request form has not been designed yet.')));
  document.querySelectorAll('.mtv .mt-exp').forEach(b => b.addEventListener('click', () => say(b.dataset.x + ' download is not part of this mockup.')));
  document.querySelectorAll('.mtv .mt-nf').forEach(b => b.addEventListener('click', () => say('The new ' + b.dataset.f + ' form has not been designed yet.')));
})();

