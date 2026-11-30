/* ---------- HR module pages, one view per live page (data read from the live app, 30 Nov 2026; personal details masked) ---------- */
(() => {
  const say = m => { let t = $('#toast'); if(!t){ t = document.createElement('div'); t.id='toast'; t.className='toast'; t.setAttribute('role','status'); document.body.appendChild(t); }
    t.innerHTML = `<span>${esc(m)}</span>`; t.hidden = false; clearTimeout(t._h); t._h = setTimeout(() => t.hidden = true, 3500); };
  const dash = '<span class="na">-</span>';
  const td = (v, c='') => `<td${c ? ` class="${c}"` : ''}>${v === '' || v == null ? dash : v}</td>`;
  const n = (v, c='') => td(v === '' || v == null ? '' : v, 'r num' + (c ? ' ' + c : ''));
  const opts = (a, sel) => a.map(o => `<option${o === sel ? ' selected' : ''}>${esc(o)}</option>`).join('');
  const fill = (sel, html) => document.querySelectorAll(sel).forEach(e => e.innerHTML = html);
  const on = (sel, ev, fn) => { const e = $(sel); if(e) e.addEventListener(ev, fn); };
  const chev = '<svg class="i hr2-cv"><use href="#chev"/></svg>';
  const DEPTS = ['Admin','Business Controller','Business Development','Corporate F&B','Engineering','Finance','Human Resources','IT','Legal & Compilance','Management','Marketing','Operations','Revenue','Sales - B2B','Sales - B2C','Transformation'];

  /* ---------- Overview ---------- */
  /* Chart values: Nov 26 headcount 554 and exits 38 come from the KPI tiles; Oct 26 exits 64 = 38 + 26 (tile delta).
     ESTIMATED (read off the live chart, not in the DOM): headcount Jun 425, Jul 420, Aug 460, Sep 525, Oct 530;
     exits Jun 38, Jul 58, Aug 57, Sep 41 (the live capture only says bars run roughly 35-60). */
  if($('#hro-wrap')) combo($('#hro-wrap'), {
    padL: 48, padR: 40, barW: 26,
    data: [{m:'Jun 26', hc:425, ex:38}, {m:'Jul 26', hc:420, ex:58}, {m:'Aug 26', hc:460, ex:57}, {m:'Sept 26', hc:525, ex:41}, {m:'Oct 26', hc:530, ex:64}, {m:'Nov 26', hc:554, ex:38}],
    left:  {min:399, max:598, ticks:[399,449,499,598], fmt: v => v.toLocaleString('en-IN')},
    right: {min:0, max:80, ticks:[0,20,40,60,80], fmt: String},
    bar:  {key:'ex', axis:'right', cls:'xbar'},
    line: {key:'hc', axis:'left', cls:'ln2'},
    tip: d => `<b>${d.m}</b><span class="tr">Active headcount : ${d.hc}${d.m === 'Nov 26' ? '' : ' (estimated)'}</span><span class="tx">Exits : ${d.ex}${d.m === 'Nov 26' || d.m === 'Oct 26' ? '' : ' (estimated)'}</span>`,
  });
  const SEATS = [['Udaipur Verandah',18,10,70,166,8],['Head Office',15,15,81,145,''],['Kings Abode Ranakpur',13,13,77,104,''],['Moustache Luxuria Jim Corbett',13,13,57,71,''],
    ['Udaipur Select Haridasji',12,6,64,153,6],['Rishikesh Select Mohanchatti',12,5,38,49,7],['Goa Luxuria',11,7,37,69,4],['Gokarna Luxuria',9,1,62,62,8]];
  fill('#hro-seats', SEATS.map(r => `<tr data-go="hr-openpos">${td(`<a class="hr2-a" href="#hr-openpos">${r[0]}</a>`)}${n(r[1])}${n(r[2])}${n(r[3])}${n(r[4])}${n(r[5])}<td class="r">${chev}</td></tr>`).join(''));
  /* rows that carry data-go open that page when clicked anywhere */
  document.addEventListener('click', e => { const tr = e.target.closest('tr[data-go]'); if(tr && !e.target.closest('a,button,input,select')) location.hash = tr.dataset.go; });

  /* ---------- People: Employees ---------- */
  const EMP = [['IHPL9004','Employee 40','Commi II','Kitchen - Production','Permanent'],
    ['IHPL9001','Employee 31','Associate','Housekeeping','Probation','7d overdue · Manager: Pending · HR Head: Waiting'],
    ['IHPL9005','Employee 30','Supervisor','Housekeeping','Probation','3d overdue · Manager: Pending'],
    ['IHPL9006','Employee 23','Steward','F&B - Service','Probation','2d overdue'],
    ['IHPL9007','Employee 25','Manager','F&B - Service','Probation','2d overdue'],
    ['IHPL9008','Employee 24','Steward','F&B - Service','Probation','2d overdue'],
    ['IHPL9009','Employee 27','Associate','Front Desk','Probation','6d left · Review not raised yet'],
    ['IHPL9010','Employee 28','Associate','Housekeeping','Probation','5d left · Review not raised yet']];
  fill('#hrp-emp', EMP.map(r => `<tr><td><input type="checkbox" class="hr-cb" aria-label="Select ${r[1]}"></td>${td(r[0],'num')}${td(`<span class="nm">${r[1]}</span><small class="hr-s">${r[2]}</small>`)}${td('Operations')}${td(r[3])}${td('')}${td('Gokarna Luxuria')}${td('Employee 34')}${td('<span class="chip good">Active</span>')}${td((r[4] === 'Permanent' ? '<span class="chip good nodot">Permanent</span>' : '<span class="chip act nodot">Probation</span>') + (r[5] ? `<small class="hr-s">${r[5]}</small>` : ''))}${td('')}<td><button class="btn-ghost sm" type="button" data-nd="Quick edit panel">Quick Edit</button></td></tr>`).join(''));
  /* select-all boxes tick every row box of their own table */
  document.addEventListener('change', e => { const a = e.target.closest('.hr2-all'); if(a) a.closest('table').querySelectorAll('tbody .hr-cb').forEach(c => c.checked = a.checked); });

  /* ---------- People: Positions ---------- */
  const PROPS = [['Bhimtal Select','BHIM',0,0,'Bhimtal'],['Bir Hostel','BIR',0],['Coimbatore Hostel','MHC',0,1],['Daman Hostel','MHD',0],['Delhi Cowork','',0],['Delhi Hostel','DEL',0],['Gangtok Hostel','MHG',0],
    ['Goa Luxuria','GOL',51],['Gokarna Luxuria','',40],['Head Office','HQ',89],['Jaipur Hostel','JAI',61],['Jaisalmer Hostel','MHJ',0],['Jawai Luxuria','JAWAI',37],['Jodhpur Hostel','JOD',0],
    ['Khajuraho Hostel','KHJ',0],['Kings Abode Ranakpur','RANAK',51],['Koksar Luxuria','KOK',16],['Lonavala Hostel','MHL',0],['Manali Hostel','MANH',0],['Manali Select','MSM',0],['Mcleodganj Select','MCD',27],
    ['Moustache Camps Jaisalmer','MOUST',0],['Moustache Hostel Palolem','MOUSB',0],['Moustache Hostel Tapovan, Rishikesh','MOUSA',0],['Moustache Luxuria Jim Corbett','JIMCO',28],['Mukteshwar Select','MUK',0],
    ['Mussoorie Select','MUS',42],['Nainital Hostel','MHN',0],['Nainital Select','NAINI',36],['Naukuchiatal Select','NAUK',0],['Pahalgam Hostel','MHP',0],['Pushkar Hostel','PUS',0],['Ranthambore','RNT',19],
    ['Rishikesh Luxuria','RLT',0],['Rishikesh Riverside','RIVER',26],['Rishikesh Select','RST',30],['Rishikesh Select Mohanchatti','MOHAN',37],['Sales B2C','SALES',0],['Shoja Hostel','SHO',0],['Sisodia Bagh','KUKAS',30],
    ['Srinagar Hostel','SGR',0],['Srinagar Houseboat Select','MHB',0],['TST Test Property','TST',0,1],['Udaipur Hostel','MHU',0],['Udaipur Luxuria','UDLUX',23]];
  fill('#hrp-prop', '<option value="">- select a property -</option>' + PROPS.map((p,i) => `<option value="${i}"${p[0] === 'Gokarna Luxuria' ? ' selected' : ''}>${esc(p[0])}${p[1] ? ` (${p[1]})` : ''} - ${p[2]} positions${p[3] ? ' · inactive' : ''}</option>`).join(''));
  const POS = [['Assistant General Manager','Front Desk','On Hold'],['Associate','Housekeeping','Open'],['Commi I','Kitchen - Production','Open'],['Commi II','Kitchen - Production','Open'],
    ['Commi III','Kitchen - Production','Open'],['Executive','Front Desk','Open'],['Head Chef','Kitchen - Production','Open'],['Associate','Housekeeping','Working','Employee 28','IHPL9010']];
  const PST = {'On Hold':'na', Open:'act', Working:'good'};
  fill('#hrp-pos', POS.map(r => `<tr>${td('')}${td(`<span class="nm">${r[0]}</span>`)}${td(`Operations<small class="hr-s">${r[1]}</small>`)}${td(`<span class="chip ${PST[r[2]]}">${r[2]}</span>`)}${td(r[3] ? `<span class="nm">${r[3]}</span><small class="hr-s">${r[4]} · Active</small>` : '')}<td><button class="btn-ghost sm" type="button" data-nd="Edit position form">Edit</button> <button class="btn-ghost sm" type="button" data-nd="Remove position confirmation" aria-label="Remove position"><svg class="i ic-s"><use href="#x"/></svg></button></td></tr>`).join(''));
  on('#hrp-prop', 'change', e => { const p = PROPS[+e.target.value], has = e.target.value !== '' && !!p;
    $('#hrp-pname').textContent = has ? p[0] : 'No property selected'; $('#hrp-pcode').hidden = !has || !p[1]; if(has) $('#hrp-pcode').textContent = p[1];
    $('#hrp-pcity').textContent = has ? (p[4] || '') : '';
    $('#hrp-dl').innerHTML = `<svg class="i ic-s"><use href="#down"/></svg>Download "${esc(has ? p[0] : '')}"`;
    const gk = has && p[0] === 'Gokarna Luxuria', zero = has && !p[2];
    $('#hrp-pn').textContent = has ? `(${p[2]})` : '';
    $('#hrp-ptw').hidden = !gk; $('#hrp-pnote').hidden = !gk; $('#hrp-pe').hidden = !zero;
    if(has && !gk && !zero) say(`The ${p[2]} positions at ${p[0]} were not captured; only Gokarna Luxuria rows are in this mockup.`); });

  /* ---------- Hiring: Onboarding Request ---------- */
  const OB = [['Employee 26','Steward','15 Oct 2026','Approved'],['Employee 32','Associate','13 Oct 2026','Joined'],['Employee 37','Associate','13 Oct 2026','Joined']];
  const OBE = {Pending:'No pending requests for the chosen property.', Declined:'No declined requests for the chosen property.', Rejected:'No rejected requests for the chosen property.'};
  const drawOb = () => { const s = $('#hrh-obs').value, rows = OB.filter(r => s === 'all' || r[3] === s);
    $('#hrh-obw').hidden = !rows.length; $('#hrh-obe').hidden = !!rows.length; $('#hrh-obe').textContent = OBE[s] || '';
    $('#hrh-ob').innerHTML = rows.map(r => `<tr>${td(`<span class="nm">${r[0]}</span>`)}${td(r[1])}${td('Operations')}${td('Gokarna Luxuria')}${td(r[2],'num')}${n('₹ ••••••')}${n('₹ ••••••')}${td('Employee 34')}${td(`<span class="chip ${r[3] === 'Joined' ? 'good' : 'blue'}">${r[3]}</span><span class="chip watch nodot">Uniform pending 0/5</span>`)}<td>${r[3] === 'Approved' ? `<span class="hlp-ctl"><button class="btn-ghost sm" type="button" data-nd="Onboarding edit form" aria-label="Edit"><svg class="i ic-s"><use href="#pen"/></svg></button><button class="btn-ghost sm hr-dj" type="button">Didn't join</button><button class="btn-solid sm hr-jn" type="button"><svg class="i ic-s"><use href="#check"/></svg>Joined</button></span>` : dash}</td></tr>`).join(''); };
  if($('#hrh-obs')){ $('#hrh-obs').addEventListener('change', drawOb); drawOb(); }
  on('#hrh-ob', 'click', e => { if(e.target.closest('.hr-jn')) say('Marked as joined in the mockup only - nothing was sent.'); if(e.target.closest('.hr-dj')) say('Marked as did not join in the mockup only - nothing was sent.'); });

  /* ---------- Hiring: Opening requests ---------- */
  const URG = {Normal:'na', High:'watch'};
  const OR = [['Mcleodganj Select','Driver','Security','Normal','₹18000 - ₹20000','Employee 36','27/11/2026','Employee 20','Employee 1…',0],
    ['Jaipur Hostel','Front Desk Associate','Front Desk','High','₹15000 - ₹16000','Employee 16','20/11/2026','Employee 38','Employee 1…',0],
    ['Sisodia Bagh','Senior Captain','F&B - Service','Normal','₹10000 - ₹20000','Employee 39','4/11/2026','','',1],
    ['Sisodia Bagh','Steward','F&B - Service','Normal','₹8000 - ₹18000','Employee 39','4/11/2026','','',1],
    ['Sisodia Bagh','Steward','F&B - Service','Normal','₹8000 - ₹18000','Employee 39','4/11/2026','','',0],
    ['Sisodia Bagh','Associate','Housekeeping','Normal','₹8000 - ₹15000','Employee 39','4/11/2026','','',0],
    ['Jaipur Hostel','Housekeeping Associate','Housekeeping','High','₹15500 - ₹15500','Employee 16','17/10/2026','Employee 38…','Employee 1…',0],
    ['Nainital Select','KST','Corporate Kitchen','Normal','','Employee 9','11/10/2026','Employee 41…','Employee 1…',0,'Corporate F&B'],
    ['Mcleodganj Select','Job Trainee','Housekeeping','High','₹12000 - ₹12000','Employee 36','1/10/2026','','',0]];
  fill('#hrh-or', OR.map(r => `<tr>${td(`<span class="nm">${r[0]}</span>`)}${td(r[1])}${td(`${r[10] || 'Operations'}<small class="hr-s">${r[2]}</small>`)}${td(`<span class="chip ${URG[r[3]]} nodot">${r[3]}</span>`)}${td(r[4],'num')}${td('')}${td(`${r[5]}<small class="hr-s">${r[6]}</small>`)}${td(`<small class="hr-s">Superior: pending - ${r[7] || '-'}</small><small class="hr-s">Founder: pending - ${r[8] || '-'}</small>`)}${td('<span class="chip watch">Pending</span>')}${td(r[9] ? `<a class="link" href="#hr-openpos">view position <svg class="i"><use href="#arrow"/></svg></a>` : '')}</tr>`).join(''));
  on('#hrh-ors', 'change', e => { const all = e.target.value === 'all'; $('#hrh-orw').hidden = !all; $('#hrh-ore').hidden = all; });

  /* ---------- Hiring: Open Positions (Recruitment Assignment is a filtered copy, built below) ---------- */
  const OP = [['Associate','High priority'],['Commi I','Top priority'],['Commi II','Top priority'],['Commi III','Top priority'],['Commi III','Top priority'],['Executive','Top priority'],['Head Chef','Top priority'],['Security Guard','Top priority']];
  fill('#hrh-op', OP.map(r => `<tr><td><input type="checkbox" class="hr-cb" aria-label="Select ${r[0]}"></td>${td('Gokarna Luxuria')}${td(`<span class="nm">${r[0]}</span>`)}${td('Operations')}${td('<span class="chip act nodot">Open</span>')}${td(`<span class="chip ${r[1] === 'Top priority' ? 'act' : 'watch'}">${r[1]}</span>`)}${td('')}${td('')}${td('')}<td><label class="fld"><select aria-label="Recruiter"><option>Unassigned</option></select></label></td></tr>`).join(''));
  on('#hrh-lt', 'change', e => { if(e.target.selectedIndex) say(`The ${e.target.value} tab was not opened in the live capture.`); e.target.selectedIndex = 0; });
  on('#hrh-ls', 'change', e => { if(e.target.selectedIndex) say('The Upload a letter step was not opened in the live capture.'); e.target.selectedIndex = 0; });

  /* ---------- Exits ---------- */
  fill('#hrx-dept', opts(['All departments', ...DEPTS]));
  const MON = ['Apr 26','May 26','Jun 26','Jul 26','Aug 26','Sept 26','Oct 26','Nov 26','Dec 26','Jan 27','Feb 27','Mar 27'], EXM = {'Sept 26':2, 'Oct 26':3};
  fill('#hrx-rep', MON.map(m => `<tr>${td(m)}${n(EXM[m])}${n(EXM[m])}</tr>`).join(''));
  on('#hrx-ok', 'click', () => { $('#hrx-hr').className = 'chip good'; $('#hrx-hr').textContent = 'HR: Approved'; say('HR approval recorded in the mockup only - the manager still has to approve.'); });
  on('#hrx-rej', 'click', () => say('The reject reason form has not been designed yet.'));

  /* ---------- Attendance (Monthly Attendance is a copy, built below) ---------- */
  const months = []; for(let i = 0; i < 13; i++){ const d = new Date(2026, 10 - i, 1); months.push(d.toLocaleString('en-GB', {month:'long', year:'numeric'})); }
  fill('select.hr2-mon', opts(months));
  fill('select.hr-depts', opts(['All departments', ...DEPTS]));
  fill('select.hr2-sub', opts(['All sub-departments','Audit','Community Development','Corporate F&B','Digital','Experiential','F&B - Bar','F&B - Service','Front Desk','Gardening','Generic','HR OPS','Housekeeping','Interior','Kitchen - Production','Kitchen - Bakery','Kitchen - Others','Maintenance','OTA Management','PA to the Director','Projects','Property Management','Revenue Management','Sales - B2C','Security','Software Development','Talent Acquisition']));
  fill('select.hr2-ss', opts(['All','Chinese','Chinese and Conti','Continental','Indian','Multi','Offline Marketing','SEO','Social Media','Tandoor']));
  const ATT = [['IHPL9011','Employee 12','Front Desk','29.50',24,'5.0','0.0','0.0','0.0',0,0,0,1,'236:06','216:00','+20:06'],
    ['IHPL9012','Employee 7','Housekeeping','2.00',0,'0.0','0.0','0.0','2.0',0,0,'28.0',0,'00:00','00:00','00:00'],
    ['INT078','Employee 8','Housekeeping','29.50',22,'2.0','0.0','5.0','0.0',0,0,0,1,'227:57','198:00','+29:57'],
    ['IHPL9013','Employee 10','Security','29.00',28,'0.0','0.0','1.0','0.0',0,0,'1.0',0,'350:52','252:00','+98:52'],
    ['IHPL9014','Employee 13','Housekeeping','27.50',24,'3.0','0.0','1.0','0.0',0,0,0,1,'223:24','216:00','+07:24'],
    ['INT058','Employee 14','F&B - Service','29.50',26,'2.0','0.0','1.0','0.0',0,0,0,1,'238:13','234:00','+04:13'],
    ['IHPL9015','Employee 15','Housekeeping','27.50',24,'2.0','0.0','2.0','0.0',0,0,0,1,'220:28','216:00','+04:28'],
    ['INT088','Employee 17','F&B - Service','25.50',26,'0.0','0.0','0.0','0.0',0,0,'2.0',1,'275:42','234:00','+41:42']];
  fill('tbody.hr2-attb', ATT.map(r => `<tr>${td(r[0],'num')}${td(`<span class="nm">${r[1]}</span>`)}${td(`Operations · Gokarna Luxuria<small class="hr-s">${r[2]}</small>`)}${n(r[3],'n')}${n(r[4],'ok')}${n(r[5])}${n(r[6])}${n(r[7])}${n(r[8])}${n(r[9])}${n(r[10])}${n(r[11], +r[11] ? 'bad' : '')}${n(r[12])}${n(r[13])}${n(r[14])}${n(r[15], r[15][0] === '+' ? 'ok' : '')}${td('','r')}</tr>`).join(''));
  const PD = [['Employee 12','IHPL9011','08:16'],['Employee 8','INT078','10:08'],['Employee 8','INT078','10:08'],['Employee 8','INT078','10:08'],
    ['Employee 13','IHPL9014','09:03'],['Employee 14','INT058','08:59'],['Employee 15','IHPL9015','08:35'],['Employee 17','INT088','07:54']];
  fill('#hra-pd', PD.map(r => `<tr>${td(`<span class="nm">${r[0]}</span><small class="hr-s">${r[1]} · Operations</small>`)}${td('Gokarna Luxuria')}${td('30 Nov','num')}${td(r[2],'num')}${td('')}<td><button class="btn-ghost sm" type="button" data-nd="Selfie viewer" aria-label="Selfies"><svg class="i ic-s"><use href="#image"/></svg>View</button></td>${td(`<button class="link hr-lnk" type="button" data-nd="Punch map"><svg class="i"><use href="#ext"/></svg>Map</button><small class="hr-s">Om Beach Road, Sanekatta, Gokarna…</small>`)}${td('')}${td('<span class="chip act">No check-out</span>')}</tr>`).join(''));
  /* Leave balance: [name, code, policy, oct start, oct used, oct closing, nov added, nov used, nov quota, comp offs] */
  const LB = [['Employee 12','IHPL9011','PL 21','7.98','','7.98','+3.75','','11.73','0 / 0'],['Employee 7','IHPL9012','PL 7','3.86','','3.86','+0.58','','4.44','1 / 1'],
    ['Employee 8','INT078','0 Leaves','3','','3','+3','-5','1','0 / 0'],['Employee 10','IHPL9013','PL 7','5.88','','5.88','+0.58','-1','5.46','0 / 0'],
    ['Employee 13','IHPL9014','PL 7','8.03','','8.03','+2.58','-1','9.61','0 / 0'],['Employee 14','INT058','No Policy Set','7','-1','6','+3','-1','8','1 / 1'],
    ['Employee 15','IHPL9015','PL 7','7.99','','7.99','+3.59','-2','9.58','0 / 0'],['Employee 17','INT088','0 Leaves','0','','0','+2','','2','0 / 0'],
    ['Employee 18','IHPL9016','PL 14','5.1','-2','3.1','+3.17','-2','4.27','1 / 1'],['Employee 19','IHPL9017','PL 21']];
  fill('#hrl-lb', LB.map(r => `<tr>${td(`<span class="nm">${r[0]}</span><small class="hr-s">${r[1]} · Gokarna Luxuria</small>`)}${td(`<button class="link hr-lnk" type="button" data-nd="Leave policy panel">${r[2]}</button>`)}${r.length > 3 ? n(r[3]) + n(r[4], r[4] ? 'bad' : '') + n(r[5]) + n(r[6],'ok') + n(r[7], r[7] ? 'bad' : '') + n(r[8],'n') + n(r[9]) : `<td colspan="7"><span class="chip act nodot">Missing - no leave balance on file</span></td>`}${td('<span class="chip good">Active</span>')}<td><button class="btn-ghost sm" type="button" data-nd="Leave balance editor">Edit</button></td></tr>`).join(''));

  /* ---------- Analytics: Workforce & Attrition (the full-page variant is a copy, built below) ---------- */
  const WF = [['Moustache Luxuria Jim Corbett','Lease',28,15,-13,'53.6%',3,15,4,'133.3%',4,'',73],['Rishikesh Select Mohanchatti','Lease',33,21,-12,'63.6%',22,35,20,'90.9%',11,1,58],
    ['Goa Luxuria','Lease',48,33,-15,'68.8%',30,29,28,'93.3%',9,2,53],['Mcleodganj Select','Lease',25,20,-5,'80%',19,27,22,'115.8%',11,'',53],
    ['Business Development - Head Office','Team',4,2,-2,'50%',2,2,4,'66.7%',1,'',52],['Gokarna Luxuria','Lease',40,30,-10,'75%',9,30,5,'55.6%',5,'',47]];
  fill('tbody.hr2-wfov', WF.map(r => `<tr data-q="${esc(r[0].toLowerCase())}">${td(`<button class="link hr-lnk" type="button" data-nd="People list for this row">${r[0]}</button>`)}${td(`<span class="chip ${r[1] === 'Lease' ? 'blue' : 'na'} nodot">${r[1]}</span>`)}${n(r[2])}${n(r[3])}${n(r[4],'bad')}${n(r[5])}${n(r[6])}${n(r[7])}${n(r[8])}${n(r[9],'bad')}${n(r[10])}${n(r[11])}${n(r[12],'n')}</tr>`).join(''));
  document.addEventListener('input', e => { const q = e.target.closest('.hr2-wfq'); if(!q) return; const v = q.value.trim().toLowerCase();
    q.closest('section').querySelectorAll('tbody.hr2-wfov tr').forEach(r => r.hidden = !!v && !r.dataset.q.includes(v)); });
  const MV = [["Apr '26",0,0,0],["May '26",0,0,0],["Jun '26",0,0,0],["Jul '26",0,0,0],["Aug '26",6,0,6],["Sep '26",13,2,17],["Oct '26",8,3,22],["Nov '26",3,0,25]];
  fill('.hr2-mv', MV.map(r => `<div><em>+${r[1]}</em><span class="up"><s style="height:${r[1] / 13 * 100}%"></s></span><span class="dn"><s style="height:${r[2] / 13 * 100}%"></s></span><em>-${r[2]}</em><span class="roll"><s style="width:${r[3] / 25 * 100}%"></s></span><b class="num">${r[3]}</b><span>${r[0]}</span></div>`).join(''));
  const WX = [['Employee 29','IHPL9018','Steward','16 Oct','Absconded','6d'],['Employee 22','IHPL9019','Manager','14 Oct','Absconded','32d'],['Employee 21','IHPL9020','Associate','14 Oct','Absconded','34d'],
    ['Employee 35','IHPL9021','Associate','29 Sep','Absconded','21d'],['Employee 42','IHPL9022','Security Guard','25 Sep','Other','2d']];
  fill('tbody.hr2-wfex', WX.map(r => `<tr>${td(`<span class="nm">${r[0]}</span>`)}${td(r[1],'num')}${td('<span class="na">no email on file</span>')}${td(r[2])}${td(r[3],'num')}${td(`<span class="chip ${r[4] === 'Absconded' ? 'act' : 'na'} nodot">${r[4]}</span>`)}${n(r[5])}</tr>`).join(''));
  const OS = [['Rishikesh Select',3,2,2,153,153],['Jawai Luxuria',6,6,3,98,181],['Rishikesh Riverside',4,2,1,94,133],['Head Office',15,15,6,81,145],['Kings Abode Ranakpur',13,13,8,77,104],
    ['Udaipur Verandah',18,10,3,70,166],['Udaipur Select Haridasji',12,6,1,64,153],['Gokarna Luxuria',9,1,'',62,62]];
  fill('tbody.hr2-wfos', OS.map(r => `<tr>${td(r[0])}${n(r[1])}${td(`<span class="hr-bl"><span><i><s style="width:${r[2] / 18 * 100}%"></s></i></span></span><small class="hr-s">${r[2]} seats</small>`)}${n(r[3])}${n(r[4])}${n(r[5])}</tr>`).join(''));
  const AB = [['Goa Luxuria','Employee 33',30,11,'36.7%',4],['Jawai Luxuria','Employee 2',15,10,'66.7%',2],['Mcleodganj Select','Employee 36',19,9,'47.4%',3],['Rishikesh Luxuria','Employee 3',17,7,'41.2%',5],
    ['Rishikesh Select Mohanchatti','Employee 4',21,7,'33.3%',1],['Nainital Select','Employee 6',12,5,'41.7%',1],['Udaipur Verandah','Employee 5',18,5,'27.8%',7],['Gokarna Luxuria','Employee 34',5,4,'80%','']];
  fill('tbody.hr2-wfab', AB.map(r => `<tr>${td(`${r[0]}<small class="hr-s">${r[1]}</small>`)}${n(r[2])}${n(r[3],'bad')}${n(r[4])}${n(r[5])}</tr>`).join(''));

  /* ---------- Analytics: Headcount ---------- */
  const MIX = [['Offered',9,'var(--watch-fg)'],['Active',554,'var(--icon-blue)'],['On Notice',7,'var(--accent)'],['Left',321,'var(--act-fg)']];
  let acc = 0; if($('#hrc-donut')) $('#hrc-donut').style.background = 'conic-gradient(' + MIX.map(m => { const a = acc; acc += m[1] / 891 * 360; return `${m[2]} ${a}deg ${acc}deg`; }).join(',') + ')';
  fill('#hrc-leg', MIX.map(m => `<span><i class="sw" style="background:${m[2]}"></i>${m[0]}<b class="num">${m[1]}</b></span>`).join(''));
  const bars = (el, rows, max, ax) => fill(el, rows.map(r => `<div><span title="${esc(r[0])}">${esc(r[0])}</span><i><s style="width:${r[1] / max * 100}%"></s></i><b>${r[1]}${r[2] != null ? ` <small>(${r[2]})</small>` : ''}</b></div>`).join('') + (ax ? `<div class="hr-ax"><span></span><span>${ax.map(v => `<span>${v}</span>`).join('')}</span><span></span></div>` : ''));
  const BYD = [['Operations',492],['Marketing',11],['Sales - B2C',11],['Human Resources',8],['Business Controller',5],['IT',5],['Revenue',5],['Finance',4],['Sales - B2B',4],['Admin',3],['Engineering',3],['Transformation',3],['Business Development',2],['Management',2],['Corporate F&B',1],['Legal & Compilance',1],['Unassigned',1]];
  bars('#hrc-top', ['Operations','Sales - B2C','Marketing','Human Resources','IT','Business Controller','Revenue','Finance','Sales - B2B','Admin','Transformation','Engineering'].map(d => BYD.find(x => x[0] === d)), 600, [0,150,300,450,600]);
  bars('#hrc-dept', BYD, 492);
  bars('#hrc-prop-l', [['Head Office',70],['Jaipur Hostel',45],['Udaipur Verandah',41],['Kings Abode Ranakpur',39],['Goa Luxuria',33],['Jawai Luxuria',31],['Gokarna Luxuria',30],['Nainital Select',30],['Mussoorie Select',29],['Udaipur Select Haridasji',29],['Rishikesh Select',27],['Rishikesh Select Mohanchatti',25],['Sisodia Bagh',25],['Mcleodganj Select',22],['Rishikesh Riverside',21],['Udaipur Luxuria',18],['Koksar Luxuria',16],['Moustache Luxuria Jim Corbett',15],['Ranthambore',15]], 70);
  bars('#hrc-des', 'Associate:120,Executive:89,Steward:57,KST:37,Manager:33,Commi II:19,Security Guard:18,Helper:18,Commi I:17,Commi III:12,Supervisor:12,Intern:10,Gardener:10,Senior Steward:10,Senior Executive:9,Head Chef:8,CDP:8,Captain:7,Assistant General Manager:6,Deputy AGM:6,General Manager:5,Assistant Manager:5,Vice President:5,DCDP:5,Senior Captain:4,Cluster General Manager:3,Senior CDP:3,Director:2,Butler:2,Senior Assosciate:2,Laundry Boy:2,Technician:2,Assistant Vice President:2,Team Lead:2,Barista:1,Junior Steward:1,Pool Boy:1,Compliance & Legal Associate:1,Bartender:1,Junior Floor Manager:1,Painter:1,Partnerships Executive:1,Executive Chef:1,Senior Manager:1,Driver:1'.split(',').map(x => { const [a,b] = x.split(':'); return [a,+b]; }), 120);
  bars('#hrc-type', [['Full Time',540],['Intern',21]], 540);
  bars('#hrc-age', [['< 25',52,'50 w/ DOB'],['25-30',28,'27 w/ DOB'],['30-35',14,'13 w/ DOB'],['35-40',6,'6 w/ DOB'],['40-50',3,'3 w/ DOB'],['50+',2,'2 w/ DOB']], 52);
  fill('#hrc-prop', opts(['Whole company','None','Delhi Cowork','Goa Luxuria','Gokarna Luxuria','Head Office','Jaipur Hostel','Jawai Luxuria','Kings Abode Ranakpur','Koksar Luxuria','Mcleodganj Select','Moustache Hostel Tapovan, Rishikesh','Moustache Luxuria Jim Corbett','Mussoorie Select','Nainital Select','Ranthambore','Rishikesh Luxuria','Rishikesh Riverside','Rishikesh Select','Rishikesh Select Mohanchatti','Sales B2C','Sisodia Bagh','Udaipur Luxuria','Udaipur Select Haridasji','Udaipur Verandah']));

  /* ---------- Analytics: Tracking Gaps ---------- */
  const TG = [['Employee 7','IHPL9012','Associate'],['Employee 8','INT078','Associate'],['Employee 10','IHPL9013','Security Guard'],['Employee 13','IHPL9014','Associate'],
    ['Employee 14','INT058','Steward'],['Employee 15','IHPL9015','Associate'],['Employee 17','INT088','Steward'],['Employee 18','IHPL9016','Executive']];
  fill('#hrf-tg', TG.map(r => `<tr>${td(`<span class="nm">${r[0]}</span><small class="hr-s">${r[1]}</small>`)}${td(r[2])}${td('Operations')}${td('Gokarna Luxuria')}${td('Employee 34')}<td><button class="link hr-lnk" type="button" data-nd="Employee profile">Open profile <svg class="i"><use href="#arrow"/></svg></button></td></tr>`).join(''));
  on('#hrf-gap', 'change', e => { if(e.target.selectedIndex){ say('Only the No OKRs list was captured from the live app.'); e.target.selectedIndex = 0; } });

  /* ---------- Settings: list editors ---------- */
  const LISTS = {dept: ['Admin','Business Controller','Business Development','Corporate F&B','Engineering','Finance','Human Resources','Internal Audit','IT','Legal & Compilance','Management','Marketing','Operations','Revenue','Sales - B2B','Sales - B2C','Transformation'],
    des: 'Assistant General Manager,Assistant Manager,Assistant Vice President,Associate,Banquet Manager,Barista,Bartender,Butler,Captain,CDP,Cluster General Manager,Commi I,Commi II,Commi III,Compliance & Legal Associate,DCDP,Deputy AGM,Director,Driver,Electrician,Executive,Executive Chef,Gardener,General Manager,Head Chef,Helper,Intern,Junior Bartender,Junior Floor Manager,Junior Steward,KST,Laundry Boy,Manager,Painter,Partnerships Executive,Personal Assistant to Director,Plumber,Pool Boy,Security Guard,Senior Assosciate,Senior Captain,Senior CDP,Senior Executive,Senior Manager,Senior Steward,Steward,Store Manager,Supervisor,Team Lead,Technician,Uniform Manager,Valet,Vice President'.split(','),
    exit: ['Absconded','Better opportunity','End of contract','Health','Higher studies','Other','Performance','Personal reasons','Relocation','Retirement'],
    sal: ['11','15','7']};
  const row = t => `<li><span>${esc(t)}</span><button class="btn-ghost sm" type="button" data-nd="Rename dialog">Edit</button><button class="hr-rm" type="button">Remove</button></li>`;
  document.querySelectorAll('.hr-le').forEach(c => { const k = c.dataset.k, ul = c.querySelector('.hr-list'), cnt = () => c.querySelector('.hr-n').textContent = `${ul.children.length} entries`;
    ul.innerHTML = LISTS[k].map(row).join(''); cnt();
    c.querySelector('.hr-add').addEventListener('submit', e => { e.preventDefault(); const i = e.target.querySelector('input'), v = i.value.trim(); if(!v){ i.focus(); return; }
      ul.insertAdjacentHTML('afterbegin', row(v)); i.value = ''; cnt(); say(`Added "${v}" - click Save changes to keep it.`); });
    ul.addEventListener('click', e => { const b = e.target.closest('.hr-rm'); if(!b) return; const li = b.closest('li'), v = li.firstChild.textContent; li.remove(); cnt(); say(`Removed "${v}" - click Save changes to keep it.`); }); });
  on('#hrt-save', 'click', () => say('Changes are not saved in this mockup.'));
  const SDC = [['Admin',1],['Business Controller',1],['Business Development',0],['Corporate F&B',2],['Engineering',0],['Finance',0],['Human Resources',3],['Internal Audit',0],['IT',2],['Legal & Compilance',0],['Management',0],['Marketing',2],['Operations',12],['Revenue',2],['Sales - B2B',0],['Sales - B2C',1],['Transformation',2]];
  fill('#hrt-sdl', SDC.map((d,i) => `<li><button type="button" class="${i ? '' : 'on'}" data-d="${esc(d[0])}">${esc(d[0])}<span>${d[1]}</span></button></li>`).join(''));
  const sdPane = d => { if(!$('#hrt-sdi')) return; $('#hrt-sdi').placeholder = `New sub-department under "${d}"`;
    $('#hrt-sdr').innerHTML = d === 'Admin' ? '<li><span>PA to the Director</span><button class="btn-ghost sm" type="button" data-nd="Rename dialog">Edit</button><button class="hr-rm" type="button" data-nd="Remove confirmation">Remove</button></li>' : '<li><span class="na">Only the Admin list was captured from the live app.</span></li>'; };
  on('#hrt-sdl', 'click', e => { const b = e.target.closest('button'); if(!b) return; $('#hrt-sdl').querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); sdPane(b.dataset.d); });
  sdPane('Admin');
  if($('#hrt-ssd')) $('#hrt-ssd').insertAdjacentHTML('beforeend', opts(LISTS.dept));
  on('#hrt-ssd', 'change', e => { $('#hrt-sse').textContent = e.target.selectedIndex ? 'The sub-department list for this parent was not captured from the live app.' : 'Pick a Department first.'; });
  fill('#hrt-remap', opts(LISTS.dept));
  on('#hrt-rm', 'click', () => say(`Remap to ${$('#hrt-remap').value} is not wired in this mockup.`));
  on('#hrt-imp', 'submit', e => { e.preventDefault(); say(e.target.querySelector('input').files.length ? 'Import is not wired in this mockup - nothing was uploaded.' : 'Choose an .xlsx file first.'); });

  /* ---------- Settings: holidays, leave formations, salary components, document templates ---------- */
  const HOL = [['1 Jan','Thursday','New Year',1],['14 Jan','Wednesday','Makar Sankranti / Pongal',0],['26 Jan','Monday','Republic Day',1],['4 Mar','Wednesday','Holi',1],['21 Mar','Saturday','EID-UL-Fitr',0],
    ['27 May','Wednesday','EID-UL-Adha',0],['15 Aug','Saturday','Independence Day',1],['28 Aug','Friday','Raksha Bandhan',1],['4 Sep','Friday','Janmashtami',0],['14 Sep','Monday','Ganesh Chaturthi',0],
    ['2 Oct','Friday','Gandhi Jayanti',1],['20 Oct','Tuesday','Dussehra (Vijayadashmi)',1],['9 Nov','Monday','Diwali',1],['10 Nov','Tuesday','Diwali',1],['25 Dec','Friday','Christmas',0]];
  fill('#hrz-hol', HOL.map(h => `<tr>${td(h[0],'num')}${td(h[1])}${td(`<span class="nm">${h[2]}</span>`)}${td(h[3] ? '<span class="chip good nodot">Compulsory</span>' : '<span class="chip watch nodot">Optional</span>')}${td('')}<td><button class="btn-ghost sm" type="button" data-nd="Edit holiday form">Edit</button> <button class="btn-ghost sm" type="button" data-nd="Delete holiday confirmation" aria-label="Delete holiday"><svg class="i ic-s"><use href="#x"/></svg></button></td></tr>`).join(''));
  const LF = [['LEAVE 4','0 Leaves',14,0,'For Trainees'],['LEAVE3','Junior Level Leaves','',7],['LEAVE1','Leave Top Category Employees','',21],['LEAVE2','Mid Level Leaves',1,14],['PL_14','PL 14',166,14],['PL_21','PL 21',208,21],['PL_7','PL 7',136,7]];
  fill('#hrz-lf', LF.map(f => `<div><p><span class="chip blue nodot">${f[0]}</span><b>${f[1]}</b><small>(${f[2] === '' ? '-' : f[2]} employees)</small></p><small><b class="num">${f[3]}</b> Earned (per year)${f[4] ? ' · ' + f[4] : ''}</small><span class="hlp-ctl"><button class="btn-ghost sm" type="button" data-nd="Edit formation form">Edit</button><button class="btn-ghost sm" type="button" data-nd="Delete formation confirmation">Delete</button></span></div>`).join(''));
  const ok = '<span class="mt-d y"><svg class="i"><use href="#check"/></svg></span>';
  const SC = r => `<tr>${n(r[0])}${td(`<span class="nm">${r[1]}</span>`)}${td(r[2] ? ok : '')}${td(ok)}${td(r[3] || '')}<td><button class="btn-ghost sm" type="button" data-nd="Edit component form">Edit</button></td></tr>`;
  fill('#hrv-earn', [[10,'Basic',1],[20,'HRA',1],[30,'Other Allowances',1],[40,'Conveyance',1],[50,'Medical Allowance',1],[60,'Other Earnings',1]].map(SC).join(''));
  fill('#hrv-ded', [[110,'Provident Fund',1],[120,'ESI',1],[130,'Professional Tax',0],[135,'Labour Welfare Fund',0,'State Labour Welfare Fund. Optional - assign per employee only where the state levies it.'],[140,'TDS',0],[150,'Other Deductions',0]].map(SC).join(''));
  const SYS = ['Appraisal Letter','Change in Pay / Change in Designation','Confirmation Letter','Custom Letter','Department Transfer Letter','Experience Letter','HR Policy Handbook','Internship Letter','Joining Letter','Letter of Recommendation','Offer Letter','PIP Letter (Performance Improvement Plan)','Proof of Employment Letter'];
  const CUS = ['Offer Email','Offer of Employment - HQ','Salary Structure','Uniform Acknowledgement'];
  fill('#hrv-tpl', SYS.map((t,i) => `<li><button type="button" class="${i ? '' : 'on'}">${esc(t)}<span class="chip good nodot">System</span></button></li>`).join('') + CUS.map(t => `<li><button type="button">${esc(t)}<span class="chip na nodot">Custom</span></button></li>`).join(''));
  on('#hrv-tpl', 'click', e => { const b = e.target.closest('button'); if(b && !b.classList.contains('on')) say('Only the Appraisal Letter template was captured from the live app.'); });
  const VARS = {Identity:'full_name first_name employee_code designation department sub_department sub_sub_department property work_email personal_email phone employment_type', Dates:'date_of_joining date_of_birth date_of_exit today today_full',
    Manager:'manager_name manager_designation manager_email', Compensation:'total_ctc_monthly total_ctc_annual gross_monthly net_monthly basic hra conveyance special_allowance total_deductions employee_pf employee_esi employer_pf employer_esi gratuity',
    Company:'company_brand company_legal_name', 'Offer letter':'food_accommodation paid_leave_days salary_date notice_period_months hr_head_name hr_head_title', 'Free-form':'custom_purpose'};
  if($('#hrv-vars')) $('#hrv-vars').insertAdjacentHTML('beforeend', Object.entries(VARS).map(([g,v]) => `<div><b>${g}</b>${v.split(' ').map(x => `<button type="button" draggable="true" data-v="{{${x}}}">{{${x}}}</button>`).join('')}</div>`).join(''));
  const body = $('#hrv-body');
  on('#hrv-vars', 'click', e => { const b = e.target.closest('button'); if(!b || !body) return; const s = body.selectionStart ?? body.value.length, t = b.dataset.v;
    body.setRangeText(t, s, body.selectionEnd ?? s, 'end'); body.focus(); });
  on('#hrv-vars', 'dragstart', e => { const b = e.target.closest('button'); if(b) e.dataTransfer.setData('text/plain', b.dataset.v); });
  on('#hrv-ed', 'submit', e => { e.preventDefault(); say('Templates are not saved in this mockup.'); });
  on('#hrs-itf', 'submit', e => { e.preventDefault(); say('This form is a mockup - no IT request was raised.'); });

  /* ---------- Uniforms ---------- */
  const STEPS = [['Measurement','Every person at the property and their uniform status. Measure one, or the whole property by sheet.','GM + HR Ops'],['Order Queue','Who is waiting, and whose measurements are still missing.','GM / HR'],
    ['Purchase Orders','One PO per employee - style, their measurements and cost, on one page.','GM / HR'],['Receive & Dispatch','Received from the vendor, checked garment by garment, then sent on.','Admin'],
    ['Allotment','Hand over, employee accepts - the 1-year clock starts here.','GM'],['Reconciliation','Ordered vs received vs actually handed over.','GM / HR']];
  fill('#hru-steps', STEPS.map((s,i) => `<tr>${n(i + 1)}${td(`<span class="nm">${esc(s[0])}</span>`)}${td(esc(s[1]))}${td(`<span class="chip na nodot">${esc(s[2])}</span>`)}<td class="r"><button class="btn-ghost sm" type="button" data-nd="${esc(s[0])} page">Open <svg class="i ic-s"><use href="#arrow"/></svg></button></td></tr>`).join(''));
  const card = (t, role, p, link, ic) => `<div class="hr2-card"><div>${ic ? `<svg class="i"><use href="#${ic}"/></svg>` : ''}<b>${esc(t)}</b>${role ? `<span class="chip na nodot">${esc(role)}</span>` : ''}</div><p>${esc(p)}</p><button class="link" type="button" data-nd="${esc(t)} page">${esc(link)} <svg class="i"><use href="#arrow"/></svg></button></div>`;
  fill('#hru-cards', [['Uniform Masters','HR','Designations, categories, components, element counts, vendors, materials, sizes.'],['Item List (global)','HR','Where every uniform garment is defined and priced. Filter to "Uniform - ".'],
    ['Printable Blank Sheet','GM + HR Ops','The bilingual paper form, for measuring on the floor.'],['Inventory','GM · HR','Live stock - every uniform set and the stage it is at.'],
    ['Stock Ledger (history)','HR',"The older item-and-movement history, per property. Not today's stock."],['Requirement','GM',"Raise a property's bulk uniform requirement."],
    ['Reports','HR · GM','Stock, assignments, expiry, consumption - with CSV.']].map(c => card(c[0], c[1], c[2], `Open ${c[0]}`)).join(''));

  /* ---------- Location HR ---------- */
  fill('#hrl-cards', [['Location HR Summary','All positions, status, candidate, DOJ, salary, stay, food, and assignment details.','Open summary','users'],['Weekly Roster','Pick shifts, mark weekly offs, and publish one sub-department at a time.','Start weekly','cal'],
    ['Everyone - All Sub-departments','Every position at this property in one weekly grid, whatever its sub-department. Read-only overview.','See everyone','people3'],['Daily Roster','Review hourly coverage for the day, including off-duty and overnight coverage.','View daily','clock'],
    ['Position Requests','Raise, approve, and track requests to add or close property positions.','Manage requests','plus']].map(c => card(c[0], '', c[1], c[2], c[3])).join(''));
  fill('#hrl-sd', ['F&B - Service','Front Desk','Gardening','Housekeeping','Kitchen - Production','Kitchen - Others','Maintenance','Security'].map(s => `<div><span class="hu-ic"><svg class="i"><use href="#users"/></svg></span><b>${esc(s)}</b><button class="btn-ghost sm" type="button" data-nd="${esc(s)} weekly roster">Weekly</button><button class="btn-ghost sm" type="button" data-nd="${esc(s)} daily roster">Daily</button></div>`).join(''));

  /* ---------- Pages that are the same page on live: copy the source view's body ---------- */
  document.querySelectorAll('[data-hr2-clone]').forEach(ph => { const src = $('#view-' + ph.dataset.hr2Clone); if(!src) return;
    const nodes = [...src.children].slice(1).map(x => x.cloneNode(true));
    nodes.forEach(x => [x, ...x.querySelectorAll('[id],[aria-labelledby]')].forEach(e => { e.removeAttribute('id'); e.removeAttribute('aria-labelledby'); }));
    ph.replaceWith(...nodes); });
  /* Recruitment Assignment: live shows the Open Positions page filtered to you, with the recruiter filter hidden and no rows */
  const rv = $('#view-hr-recruit');
  if(rv){ rv.querySelectorAll('.hr2-mine').forEach(e => e.hidden = false); rv.querySelectorAll('.hr2-recf,.hr2-opw,.hr2-opnote').forEach(e => e.hidden = true); rv.querySelectorAll('.hr2-ope').forEach(e => e.hidden = false); }

  /* ---------- Shared light interactions (after the copies, so they cover them too) ---------- */
  document.querySelectorAll('[id^="view-hr-"]').forEach(v => {
    v.addEventListener('submit', e => { const f = e.target; if(f.id === 'hrs-itf' || f.id === 'hrv-ed' || f.id === 'hrt-imp' || f.classList.contains('hr-add') && !f.dataset.nd) return;
      e.preventDefault(); say(f.dataset.nd ? `The ${f.dataset.nd} has not been designed yet.` : f.dataset.msg || 'Filters applied.'); });
    v.addEventListener('click', e => {
      const sb = e.target.closest('.hr2-seg button');
      if(sb){ if(sb.dataset.msg){ say(sb.dataset.msg); return; } const g = sb.parentElement; g.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === sb));
        const t = g.closest('section,.f-head') && g.closest('section,main').querySelector('.hr2-segt'); if(t && sb.dataset.e) t.textContent = sb.dataset.e; return; }
      const b = e.target.closest('[data-nd],.hr-x'); if(!b || b.tagName === 'FORM') return; e.preventDefault();
      say(b.dataset.nd ? `The ${b.dataset.nd} has not been designed yet.` : `${b.dataset.x} export is not wired in this mockup.`); });
  });
})();

