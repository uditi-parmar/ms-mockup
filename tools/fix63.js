/* ---------- fix63: HR / Hiring / Offer Letter & Templates, every section matched to the live page (read 2 Dec 2026) ---------- */
(() => {
  const V = document.getElementById('view-hr-letters'); if(!V) return;
  const $ = s => V.querySelector(s), $$ = s => [...V.querySelectorAll(s)];
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const say = m => { let t = document.getElementById('toast'); if(!t){ t = document.createElement('div'); t.id='toast'; t.className='toast'; t.setAttribute('role','status'); document.body.appendChild(t); }
    t.innerHTML = `<span>${esc(m)}</span>`; t.hidden = false; clearTimeout(t._h); t._h = setTimeout(() => t.hidden = true, 3500); };
  const today = '2026-12-02';
  const SIGN = ['HR Head: Employee 152','Reporting manager (name and designation)'];
  const MEALS = ['No meals','All meals','One meal a day'], ACC = ['No accommodation','Shared accommodation','Single accommodation'];
  const SAL = ['7th of the month','15th of the month'], NOTICE = ['15 days','30 days','60 days'], DUR = ['1 month','2 months','3 months','6 months'];
  // field: [key, label, type ('t' text, 'n' number, 'd' date, 'm' month, 'a' long text, or an array of options), required, hint, default]
  const F = {
    offer: [['LETTER', [['date','Letter date','d',1,'',today]]],
      ['CANDIDATE', [['sal','Mr. / Miss',['Mr.','Miss'],1], ['name','Candidate full name','t',1], ['first','First name (for "Dear ...")','t',0,'Leave blank to use the first word of the full name.']]],
      ['ROLE', [['des','Designation','t',1], ['dept','Department / Division','t',1], ['prop','Property / Location','t',1], ['mgr','Reporting manager','t',1]]],
      ['PAY & BENEFITS', [['ctc','CTC per month (INR)','n',1], ['meals','Meals',MEALS,1,'With no meals and no accommodation nothing is added after "per month".','No meals'], ['acc','Accommodation',ACC,1,'','No accommodation'], ['own','Or write the wording yourself','t',0,'Optional. Replaces the meals / accommodation wording, e.g. (along with all meals and shared accommodation).']]],
      ['TERMS', [['pl','Paid leaves per annum (working days)','n',1], ['sd','Salary date',SAL,1,'Paid on the 7th or the 15th depending on the grade / band.'], ['np','Notice period',NOTICE,1]]]],
    intern: [['LETTER', [['date','Letter date','d',1,'',today]]],
      ['INTERN', [['name','Intern full name','t',1], ['addr','Permanent address','t',1], ['pin','Pin code','t',1], ['first','First name (for "Dear ...")','t',0,'Leave blank to use the first word of the full name.']]],
      ['ROLE', [['des','Position','t',1], ['dept','Department','t',1], ['prop','Location','t',1], ['mgr','Reporting manager','t',1]]],
      ['INTERNSHIP', [['start','Internship begins on','d',1], ['dur','Duration',DUR,1], ['eval','Performance evaluated after',DUR,1], ['ctc','Stipend per month (INR)','n',1], ['sd','Stipend date',SAL,1]]],
      ['BENEFITS', [['meals','Meals',MEALS,1,'','No meals'], ['acc','Accommodation',ACC,1,'','No accommodation'], ['own','Or write the wording yourself','t',0,'Optional. Replaces the meals / accommodation wording.']]]],
    trainee: [['LETTER', [['date','Letter date','d',1,'',today]]],
      ['TRAINEE', [['name','Trainee full name','t',1], ['addr','Permanent address','t',1], ['pin','Pin code','t',1], ['first','First name (for "Dear ...")','t',0,'Leave blank to use the first word of the full name.']]],
      ['ROLE', [['des','Position / Designation','t',1], ['prop','Property location','t',1], ['start','Start date','d',1], ['dur','Duration',DUR,1], ['mgr','Reporting to','t',1]]],
      ['PAY', [['ctc','Stipend per month (INR)','n',1], ['wo','Week off',['1 day a week','2 days a month','4 days a month'],1], ['af','Accommodation & food',['Provided','Not provided'],1], ['sd','Pay date',SAL,1]]]],
    exp: [['LETTER', [['date','Letter date','d',1,'',today]]],
      ['EMPLOYEE', [['sal','Mr. / Miss',['Mr.','Miss'],1], ['name','Employee full name','t',1], ['gen','Gender',['Male','Female','Other'],1], ['fat','Father\'s name','t',1]]],
      ['ROLE', [['des','Designation','t',1], ['dept','Department','t',1], ['prop','Property location','t',1], ['doj','Date of joining','d',1], ['dor','Date of relieving','d',1]]]],
    appraisal: [['EMPLOYEE', [['name','Employee name','t',1], ['des','Current designation','t',1], ['first','First name (for "Dear ...")','t',0,'Leave blank to use the first word of the name.']]],
      ['APPRAISAL', [['ctc','Revised CTC (INR)','n',1], ['wef','With effect from','d',1], ['next','Next appraisal in','m',1,'Month and year. Filled as the coming April, as in HR\'s template.','2027-04']]],
      ['SIGNED BY', [['sign','Signed by',SIGN,1,'HR\'s template: HR Head, or the manager\'s name and designation.','HR Head: Employee 152']]]],
    promotion: [['EMPLOYEE', [['name','Employee name','t',1], ['des','Previous designation','t',1,'Filled from MS; if MS already shows the new role, correct it here.'], ['first','First name (for "Dear ...")','t',0,'Leave blank to use the first word of the name.']]],
      ['PROMOTION', [['nd','New designation','t',1,'The role the person is promoted to.'], ['wef','With effect from','d',1], ['ctc','Enhanced monthly CTC (INR)','n',1], ['next','Next appraisal in','m',1,'Month and year. Filled as the coming April, as in HR\'s template.','2027-04']]],
      ['SIGNED BY', [['sign','Signed by',SIGN,1,'HR\'s template: HR Head, or the manager\'s name and designation.','HR Head: Employee 152']]]],
    transfer: [['EMPLOYEE', [['name','Employee name','t',1], ['des','Current designation','t',1], ['prop','Current property','t',1]]],
      ['TRANSFER & DESIGNATION', [['nd','New designation','t',1], ['ndept','New department','t',1], ['nprop','New property','t',1], ['wef','With effect from','d',1]]],
      ['SIGNED BY', [['sign','Signed by',SIGN,1,'','HR Head: Employee 152']]]],
    custom: [['EMPLOYEE', [['name','Employee name','t',1], ['des','Designation','t',1]]],
      ['LETTER', [['date','Letter date','d',1,'',today], ['subj','Letter title','t',1], ['body','Letter wording','a',1]]],
      ['SIGNED BY', [['sign','Signed by',SIGN,1,'','HR Head: Employee 152']]]]
  };
  // Sample people (placeholder names). Left = former staff.
  const PEOPLE = [['Employee 137','IHPL9901','Executive','Operations','Udaipur Select Haridasji','Current','2025-06-12'],
    ['Employee 138','IHPL9902','Executive','Operations','Udaipur Select Haridasji','Current','2024-11-03'],
    ['Employee 139','IHPL9903','KST','Operations','Sisodia Bagh','Left','2025-02-10','2026-11-30'],
    ['Employee 140','IHPL9904','Associate','Operations','Rishikesh Select Mohanchatti','Left','2025-08-01','2026-10-09'],
    ['Employee 141','IHPL9905','Associate','Operations','Udaipur Verandah','Left','2025-04-21','2026-11-16'],
    ['Employee 142','IHPL9906','Associate','Operations','Goa Luxuria','Left','2024-12-05','2026-09-20'],
    ['Employee 143','IHPL9907','Commi II','Operations','Jawai Luxuria','Left','2025-09-14','2026-10-28'],
    ['Employee 144','IHPL9908','Executive','Operations','Nainital Select','Left','2025-01-07','2026-08-17'],
    ['Employee 145','IHPL9909','Associate','Front Desk','Gokarna Luxuria','Current','2026-03-02'],
    ['Employee 146','IHPL9910','Steward','F&B - Service','Goa Luxuria','Current','2025-10-18'],
    ['Employee 147','IHPL9911','Executive','Sales - B2C','Head Office','Left','2024-07-15','2026-07-06'],
    ['Employee 148','IHPL9912','Supervisor','Housekeeping','Jaipur Hostel','Current','2023-05-29']];
  const fromPerson = (p, kind) => { const v = {name:p[0], des:p[2], dept:p[3], prop:p[4]};
    if(kind === 'exp'){ v.doj = p[6]; v.dor = p[7] || ''; }
    return v; };
  const CAT = [['Offer Letter','offer',0,'Candidate, typed in','Offer of Employment',11,5],['Jawai Offer Letter','offer',1,'Candidate, typed in','Offer of Employment',10,6],['Jawai Internship Letter','offer',2,'Candidate, typed in','Internship Letter',14,2],['Koksar Offer Letter','offer',3,'Candidate, typed in','Offer of Employment',12,4],
    ['Internship Letter','intern',0,'Candidate, typed in','Internship Letter',15,2],['Job Trainee Letter','trainee',0,'Candidate, typed in','Job Trainee Letter',11,3],['Experience Letter','exp',0,'People from MS','Experience Letter',10,0],
    ['Appraisal Letter','appraisal',0,'People from MS','Appraisal Letter',8,1],['Jawai Appraisal Letter','appraisal',1,'People from MS','Appraisal Letter',8,0],['MVR Appraisal Letter','appraisal',2,'People from MS','Appraisal Letter',8,1],
    ['Promotion Letter','promotion',0,'People from MS','Promotion Letter',9,1],['Jawai Promotion Letter','promotion',1,'People from MS','Promotion Letter',9,0],['MVR Promotion Letter','promotion',2,'People from MS','Promotion Letter',9,1]];
  const CD = {
    'Offer Letter':['Letter date, Mr. / Miss, Candidate full name, First name (for "Dear ..."), Designation, Department / Division, Property / Location, Reporting manager, CTC per month (INR), Or write the wording yourself, Paid leaves per annum (working days)','Meals, Accommodation, Salary date, Security deposit instalments, Notice period'],
    'Jawai Offer Letter':['Letter date, Ref. no., Mr. / Miss, Candidate full name, First name (for "Dear ..."), Designation, Department / Division, Reporting manager, CTC per month (INR), Or write the wording yourself','Meals, Accommodation, Paid leaves per annum, Salary date, Security deposit instalments, Notice period'],
    'Jawai Internship Letter':['Letter date, Intern full name, Permanent address, Pin code, First name (for "Dear ..."), Position, Department, Reporting manager, Internship begins on, Duration, Performance evaluated after, Stipend per month (INR), Stipend date, Or write the wording yourself','Meals, Accommodation'],
    'Koksar Offer Letter':['Letter date, Mr. / Miss, Candidate full name, First name (for "Dear ..."), Designation, Department / Division, Property / Location, Reporting manager, CTC per month (INR), Or write the wording yourself, Paid leaves per annum (working days), Salary date','Meals, Accommodation, Security deposit, Notice period'],
    'Internship Letter':['Letter date, Intern full name, Permanent address, Pin code, First name (for "Dear ..."), Position, Department, Location, Reporting manager, Internship begins on, Duration, Performance evaluated after, Stipend per month (INR), Stipend date, Or write the wording yourself','Meals, Accommodation'],
    'Job Trainee Letter':['Letter date, Trainee full name, Permanent address, Pin code, First name (for "Dear ..."), Position / Designation, Property location, Start date, Duration, Reporting to, Stipend per month (INR)','Week off, Accommodation & food, Pay date'],
    'Experience Letter':['Letter date, Mr. / Miss, Employee full name, Gender, Father\'s name, Designation, Department, Property location, Date of joining, Date of relieving',''],
    'Appraisal Letter':['Employee name, Current designation, First name (for "Dear ..."), Revised CTC (INR), With effect from, Next appraisal in, Manager\'s name, Manager\'s designation','Signed by'],
    'Jawai Appraisal Letter':['Letter date, Ref. no., Employee name, Current designation, First name (for "Dear ..."), Revised CTC (INR), With effect from, Next appraisal in',''],
    'MVR Appraisal Letter':['Employee name, Current designation, First name (for "Dear ..."), Revised CTC (INR), With effect from, Next appraisal in, Manager\'s name, Manager\'s designation','Signed by'],
    'Promotion Letter':['Employee name, Previous designation, First name (for "Dear ..."), New designation, With effect from, Enhanced monthly CTC (INR), Next appraisal in, Manager\'s name, Manager\'s designation','Signed by'],
    'Jawai Promotion Letter':['Letter date, Ref. no., Employee name, Previous designation, First name (for "Dear ..."), New designation, With effect from, Enhanced monthly CTC (INR), Next appraisal in',''],
    'MVR Promotion Letter':['Employee name, Previous designation, First name (for "Dear ..."), New designation, With effect from, Enhanced monthly CTC (INR), Next appraisal in, Manager\'s name, Manager\'s designation','Signed by']};
  const blank = (k, v = {}) => { const d = {}; F[k].forEach(([, fs]) => fs.forEach(f => d[f[0]] = v[f[0]] != null ? v[f[0]] : (f[5] || ''))); return d; };
  const missing = (k, v) => { const m = []; F[k].forEach(([, fs]) => fs.forEach(f => { if(f[3] && !String(v[f[0]] || '').trim()) m.push(f[1]); })); return m; };
  const fieldHtml = (f, v) => { const [k, l, ty, req, hint] = f, val = v[k] || '', pick = Array.isArray(ty);
    let ctl;
    if(pick) ctl = `<select data-f="${k}"><option value="">- choose -</option>${ty.map(o => `<option${o === val ? ' selected' : ''}>${esc(o)}</option>`).join('')}</select>`;
    else if(ty === 'a') ctl = `<textarea data-f="${k}" rows="5">${esc(val)}</textarea>`;
    else ctl = `<input data-f="${k}" type="${({t:'text', n:'text', d:'date', m:'month'})[ty]}" value="${esc(val)}"${ty === 'n' ? ' inputmode="numeric"' : ''}>`;
    return `<label class="fld ol-f"><span><i class="ol-dot ${pick ? 'ch' : 'pd'}" aria-hidden="true"></i>${esc(l)}${req ? ' <b class="ol-req">*</b>' : ''}</span>${ctl}${hint ? `<small>${esc(hint)}</small>` : ''}</label>`; };
  const MON = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  const dmy = s => /^\d{4}-\d{2}-\d{2}$/.test(s || '') ? s.split('-').reverse().join('-') : '[date]';
  const mon = s => /^\d{4}-\d{2}$/.test(s || '') ? `${MON[+s.slice(5) - 1]} ${s.slice(0, 4)}` : '[month]';
  const rs = s => { const n = String(s || '').replace(/[^\d]/g, ''); return n ? 'Rs.' + Number(n).toLocaleString('en-IN') + '/-' : 'Rs.[amount]/-'; };
  const B = s => `<b>${esc(s)}</b>`;
  // Letter on the company letterhead. Appraisal and Promotion wording is copied from the live preview; the others are sample wording.
  const preview = (k, v, t) => { const nm = v.name || '[Name]', first = (v.first || '').trim() || (v.name ? v.name.trim().split(/\s+/)[0] : '[First name]');
    const sig = (v.sign || 'HR Head: Employee 152').replace(/^HR Head: /, ''), x = s => s ? esc(s) : '[ ]';
    const PS = '<p class="ol-ps">P.S. Please note salary information is confidential and should not be discussed in the workplace. Any employee violating this policy will be considered to have committed a breach of confidentiality.</p>';
    const SIGNOFF = `<p class="ol-gap">Regards,<br>${esc(sig)}<br>HR Head<br>Moustache</p>`;
    const L = {
      appraisal: `<p>To,</p><p>${B(nm)},</p><p>${x(v.des)},</p><p>Sub: ${B('Appraisal Letter')}</p><p>Dear ${B(first)},</p><p class="ol-j">We are pleased to inform you that after reviewing your performance over the year, your salary has been revised to ${B(rs(v.ctc))} CTC with effect from ${B(dmy(v.wef))}. The revised salary structure is attached. All other terms and conditions of your letter of appointment remain unchanged. The next appraisal shall be done in ${B(mon(v.next))}.</p><p>Once again, congratulations on your success, and cheers to more good work in the future.</p><p>Please sign and return the duplicate copy as a token of your acceptance.</p><p>Wish you all the best.</p>${SIGNOFF}${PS}`,
      promotion: `<p>To,</p><p>${B(nm)},<br>${x(v.des)},</p><p>Sub: ${B('Promotion Letter')}</p><p>Dear ${B(first)},</p><p>${B('Congratulations!')}</p><p class="ol-j">Based on your continuous performance over the year and our assessment of your readiness to take up higher responsibilities, we are happy to promote you to ${B(v.nd || '[new designation]')}, Your monthly CTC w.e.f. ${B(dmy(v.wef))}, has been enhanced to ${B(rs(v.ctc))}. The revised salary structure is attached. The next appraisal shall be done in ${B(mon(v.next))}.</p><p class="ol-j">Please note, all other terms and conditions of your letter of appointment remain unchanged. Please sign and return the duplicate copy in token of your acceptance.</p><p>Wish you all the best.</p>${SIGNOFF}${PS}`,
      offer: `<p>${esc(dmy(v.date))}</p><p>To,</p><p>${x(v.sal)} ${B(nm)}</p><p>Sub: ${B('Offer of Employment')}</p><p>Dear ${B(first)},</p><p class="ol-j">We are pleased to offer you the position of ${B(v.des || '[designation]')} in ${x(v.dept)} at ${x(v.prop)}, reporting to ${x(v.mgr)}. Your CTC will be ${B(rs(v.ctc))} per month${v.own ? ' ' + esc(v.own) : ''}. You are entitled to ${x(v.pl)} paid leaves per annum. Salary is paid on the ${x(v.sd)}. Notice period: ${x(v.np)}.</p>${SIGNOFF}`,
      intern: `<p>${esc(dmy(v.date))}</p><p>To,</p><p>${B(nm)}<br>${x(v.addr)} ${x(v.pin)}</p><p>Sub: ${B('Internship Letter')}</p><p>Dear ${B(first)},</p><p class="ol-j">We are pleased to offer you an internship as ${B(v.des || '[position]')} in ${x(v.dept)}, reporting to ${x(v.mgr)}, beginning ${B(dmy(v.start))} for ${x(v.dur)}. Your stipend will be ${B(rs(v.ctc))} per month, paid on the ${x(v.sd)}.</p>${SIGNOFF}`,
      trainee: `<p>${esc(dmy(v.date))}</p><p>To,</p><p>${B(nm)}<br>${x(v.addr)} ${x(v.pin)}</p><p>Sub: ${B('Job Trainee Letter')}</p><p>Dear ${B(first)},</p><p class="ol-j">We are pleased to take you on as a job trainee (${B(v.des || '[position]')}) at ${x(v.prop)} from ${B(dmy(v.start))} for ${x(v.dur)}, reporting to ${x(v.mgr)}. Stipend: ${B(rs(v.ctc))} per month. Week off: ${x(v.wo)}. Accommodation & food: ${x(v.af)}.</p>${SIGNOFF}`,
      exp: `<p>${esc(dmy(v.date))}</p><p class="ol-c">${B('TO WHOM IT MAY CONCERN')}</p><p class="ol-j">This is to certify that ${x(v.sal)} ${B(nm)}, ${v.gen === 'Female' ? 'daughter' : 'son'} of ${x(v.fat)}, worked with us as ${B(v.des || '[designation]')} in ${x(v.dept)} at ${x(v.prop)} from ${B(dmy(v.doj))} to ${B(dmy(v.dor))}. We wish them the very best.</p>${SIGNOFF}`,
      transfer: `<p>To,</p><p>${B(nm)},<br>${x(v.des)},</p><p>Sub: ${B('Transfer & Designation Letter')}</p><p>Dear ${B(first)},</p><p class="ol-j">You are transferred from ${x(v.prop)} to ${B(v.nprop || '[new property]')} as ${B(v.nd || '[new designation]')} in ${x(v.ndept)}, with effect from ${B(dmy(v.wef))}.</p>${SIGNOFF}`,
      custom: `<p>${esc(dmy(v.date))}</p><p>To,</p><p>${B(nm)},<br>${x(v.des)},</p><p>Sub: ${B(v.subj || '[letter title]')}</p><p class="ol-j">${esc(v.body || '[letter wording]')}</p>${SIGNOFF}`}[k];
    return `<div class="ol-paper"><div class="ol-lh"><div><b>INDIA HOSTELS PRIVATE LIMITED</b><span>7, Park House Scheme, MI Road, Jaipur, Rajasthan 302001</span><u>www.moustachescapes.com</u></div><span class="ol-logo">MOUSTACHE</span></div>${L}<div class="ol-foot"></div></div>`; };

  // Letter types, in the live order. modes: gen = Generate from template, up = Upload a letter, ack = Offer Letter Acknowledged
  const T = [
    {k:'offer', l:'Offer Letter', g:'cand', modes:['gen','up','ack'], tpl:['Corporate offer letter','Jawai offer letter','Jawai internship letter','Koksar offer letter'], doc:'Offer Letter', upl:'Offer of Employment', art:'an offer letter', noun:'offer letter', empty:'offer of employment', pages:3},
    {k:'appoint', l:'Appointment Letter', g:'cand', modes:['up'], doc:'Appointment Letter', upl:'Appointment Letter', empty:'appointment letter'},
    {k:'intern', l:'Internship', g:'cand', modes:['gen','up'], doc:'Internship Letter', upl:'Internship', art:'an internship letter', noun:'internship letter', empty:'internship', pages:2},
    {k:'trainee', l:'Job Trainee', g:'cand', modes:['gen','up'], doc:'Job Trainee Letter', upl:'Job Trainee', art:'a job trainee letter', noun:'job trainee letter', empty:'job trainee', pages:2},
    {k:'exp', l:'Experience', g:'emp', modes:['gen','up'], pick:1, doc:'Experience Letter', upl:'Experience Letter', empty:'experience letter', pages:1},
    {k:'appraisal', l:'Appraisal', g:'emp', tpl:['Appraisal letter','Jawai appraisal letter','MVR appraisal letter'], doc:'Appraisal Letter', empty:'appraisal letter', pages:1},
    {k:'promotion', l:'Promotion', g:'emp', tpl:['Promotion letter','Jawai promotion letter','MVR promotion letter'], doc:'Promotion Letter', empty:'promotion letter', pages:1},
    {k:'transfer', l:'Transfer & Designation', g:'emp', doc:'Transfer & Designation Letter', empty:'transfer letter', pages:1},
    {k:'custom', l:'Custom Letters', g:'emp', doc:'Custom Letter', empty:'custom letter', pages:1},
    {k:'templates', l:'Letter Templates', g:'lib'}];
  const MODE = {gen:'Generate from template', up:'Upload a letter', ack:'Offer Letter Acknowledged'};
  const GROUPS = [['cand','New candidates'],['emp','Employees'],['lib','Library']];
  const INFO = {form:'Orange dot: a personal detail you type in. Green dot: choose one option. Fields with * are required.', prev:'The preview redraws as you type and shows the letter exactly as it will download.', pick:'Filter by property and staff status, tick one or more people, then press Start letters. Each person gets their own draft, filled in from MS.', tpl:'Every template HR can generate a letter from, with the details each one asks for. Open a template to start a letter with it.'};
  const S = {}; T.forEach(t => S[t.k] = {mode:(t.modes || ['gen'])[0], tpl:0, drafts:[], cur:-1, sent:[], who:'Former', prop:'All properties', eq:'', sel:new Set(), q:'', adding:false, picking:false, ack:'December 2026', upPick:null});
  const fkOf = (t, dr) => t.k === 'offer' && dr && dr.tpl === 2 ? 'intern' : t.k; // Jawai internship template uses the internship fields
  S.appraisal.drafts.push({name:'Employee 137', tpl:0, meta:'IHPL9901 · Executive · Udaipur Select Haridasji', v:blank('appraisal', {name:'Employee 137', des:'Front Desk Executive', first:'', ctc:'24,889', wef:'2026-10-01'})}); S.appraisal.cur = 0;
  S.promotion.drafts.push({name:'Employee 138', tpl:0, meta:'IHPL9902 · Executive · Udaipur Select Haridasji', v:blank('promotion', {name:'Employee 138', des:'Front Office Associate', nd:'Front Office Executive', wef:'2026-10-01', ctc:'24,019'})}); S.promotion.cur = 0;
  let tab = 'offer';
  const tdef = () => T.find(t => t.k === tab);
  const ico = (n, c = 'i ic-s') => `<svg class="${c}"><use href="#${n}"/></svg>`;
  const info = (k, l) => `<button type="button" class="ol-i" data-oli="${k}" title="${esc(l)}" aria-label="${esc(l)}">i</button>`;
  const numbered = (items, cur, attr, cls) => `<div class="${cls}" role="group">${items.map(([k, l], i) => `<button type="button" ${attr}="${k}" aria-pressed="${String(k) === String(cur)}" class="${String(k) === String(cur) ? 'on' : ''}"><i>${i + 1}</i>${esc(l)}</button>`).join('')}</div>`;

  const navHtml = () => GROUPS.map(([g, gl]) => `<div class="ol-ng"><p>${esc(gl)}</p>${T.filter(t => t.g === g).map(t => { const n = S[t.k].drafts.length;
      return `<button type="button" data-olt="${t.k}"${t.k === tab ? ' aria-current="true" class="on"' : ''}><span>${esc(t.l)}</span>${n ? `<em title="${n} in progress">${n}</em>` : ''}</button>`; }).join('')}</div>`).join('');
  const editor = (t, st) => { const dr = st.drafts[st.cur]; if(!dr) return ''; const k = fkOf(t, dr), miss = missing(k, dr.v), emp = t.g === 'emp';
    return `<div class="ol-ed"><p class="ol-edh"><b>${esc(t.doc)}: <span class="ol-dn">${esc(dr.name)}</span></b>${dr.meta ? `<span class="muted">${esc(dr.meta)}</span>` : ''}</p>
      <div class="ol-edg"><div class="ol-form"><p class="ol-key"><span class="ol-kp">personal detail</span><span class="ol-kc">choose one</span>${info('form', 'About this form')}</p>
        ${F[k].map(([g, fs]) => `<fieldset class="ol-g"><legend>${esc(g)}</legend>${fs.map(f => fieldHtml(f, dr.v)).join('')}</fieldset>`).join('')}
        <p class="ol-miss ${miss.length ? 'bad' : 'ok'}" aria-live="polite">${miss.length ? `${miss.length} detail${miss.length > 1 ? 's' : ''} still needed: ${esc(miss.join(', '))}.` : 'All details filled. Ready to complete.'}</p>
        <button class="btn-solid ol-done" type="button" data-ola="done">${emp ? 'Complete · save to profile · download' : 'Complete &amp; download'}</button>
        <div class="ol-act3"><button class="btn-ghost" type="button" data-ola="pdf"${miss.length ? ' disabled' : ''}>Download PDF</button><button class="btn-ghost" type="button" data-ola="word"${miss.length ? ' disabled' : ''}>Download Word</button><button class="btn-ghost ol-del" type="button" data-ola="discard">Discard draft</button></div></div>
        <div class="ol-prev"><p class="ol-prevh">Preview ${info('prev', 'About the preview')}<span class="muted">${t.pages} page${t.pages > 1 ? 's' : ''}</span></p>${preview(k, dr.v, t)}</div></div></div>`; };
  const chips = (t, st, add) => `<div class="ol-ip"><small>IN PROGRESS (${st.drafts.length})</small>${st.drafts.map((d, i) => { const m = missing(fkOf(t, d), d.v).length;
      return `<span class="ol-dr${i === st.cur ? ' on' : ''}"><button type="button" data-old="${i}" title="${m ? m + ' details still needed' : 'Ready to complete'}"><i>${i + 1}</i>${esc(d.name)} <span class="ol-st">· ${m ? m + ' to fill' : 'ready'}</span></button><button type="button" class="ol-x" data-olx="${i}" title="Remove this person (discards their draft)" aria-label="Remove ${esc(d.name)} (discards their draft)">${ico('x', 'i')}</button></span>`; }).join('')}<button type="button" class="btn-ghost sm" data-ola="${add}">${ico('plus')}${add === 'new' ? 'New letter' : 'Add more people'}</button></div>`;
  const sentList = (t, st) => st.sent.length ? `<div class="tbl-wrap ol-sent"><table class="compact"><thead><tr><th>Letter</th><th>Template</th><th>Date</th><th>Status</th></tr></thead><tbody>${st.sent.map(s => `<tr><td>${esc(s[0])}</td><td>${esc(s[1])}</td><td class="num">${esc(s[2])}</td><td><span class="chip ${s[3] === 'Emailed' ? 'blue' : 'good'} nodot">${esc(s[3])}</span></td></tr>`).join('')}</tbody></table></div>` : `<p class="ol-none0">No ${esc(t.empty)} sent yet.</p>`;
  const uploadBox = (t, st, who) => `<form class="ol-upf" novalidate><p class="ol-upt">Upload &amp; email: ${esc(who ? `${t.upl} for ${who[0]}` : t.upl)}</p>
      <div class="ol-upr"><input name="n" type="text" aria-label="Name this letter" placeholder="Name this letter (e.g. Offer: Employee 152)" value="${who ? esc(t.doc + ': ' + who[0]) : ''}"><input name="e" type="email" aria-label="Recipient email" placeholder="Recipient email"></div>
      <div class="ol-upr"><input name="f" type="file" aria-label="Letter file" accept=".pdf,.doc,.docx"><button class="btn-solid" type="submit">${ico('plus')}Upload &amp; Email</button></div>
      <p class="muted">This is uploaded and emailed directly, no candidate record needed yet. Once they're onboarded, map the letter below to their employee record.</p></form>`;
  const search = (st, emptyMsg) => { const q = st.q.trim().toLowerCase(), hits = q ? PEOPLE.filter(p => (p[0] + ' ' + p[1]).toLowerCase().includes(q)) : [];
    return `<div class="ol-srch"><label class="fld"><span>Employee</span><input type="search" data-ola="q" value="${esc(st.q)}" placeholder="Search by employee code or name..." autocomplete="off"></label>
      ${q ? `<ul class="hr-pick ol-hits">${hits.length ? hits.map(p => `<li><button type="button" data-olpick="${p[1]}">${esc(p[0])} · ${p[1]}<span>${esc(p[2])} · ${esc(p[4])}</span></button></li>`).join('') : '<li class="muted ol-none">No employee matches.</li>'}</ul>` : ''}</div>${emptyMsg ? '<p class="ol-none0">Pick an employee above to get started.</p>' : ''}`; };
  const pickList = st => { const props = ['All properties', ...new Set(PEOPLE.map(p => p[4]))], q = st.eq.trim().toLowerCase();
    const list = PEOPLE.filter(p => (st.who === 'Everyone' || (st.who === 'Former' ? p[5] === 'Left' : p[5] === 'Current')) && (st.prop === 'All properties' || p[4] === st.prop) && (!q || (p[0] + ' ' + p[1]).toLowerCase().includes(q)));
    return `<div class="ol-pk"><p class="ol-q">Who are the experience letters for? ${info('pick', 'About picking people')}</p>
      <div class="ol-pkr"><select data-ola="prop" aria-label="Property">${props.map(o => `<option${o === st.prop ? ' selected' : ''}>${esc(o)}</option>`).join('')}</select>${numbered([['Current','Current staff'],['Former','Former staff'],['Everyone','Everyone']], st.who, 'data-olw', 'ol-seg')}<input type="search" data-ola="eq" value="${esc(st.eq)}" placeholder="Search name or code..." aria-label="Search name or code"></div>
      <div class="ol-ppw"><label class="ol-all"><input type="checkbox" class="hr-cb" data-ola="selall"${list.length && list.every(p => st.sel.has(p[1])) ? ' checked' : ''}> Select all ${list.length} shown</label>
      <ul class="ol-pp">${list.length ? list.map(p => `<li><label><input type="checkbox" class="hr-cb" data-olp="${p[1]}"${st.sel.has(p[1]) ? ' checked' : ''}><span><b>${esc(p[0])}</b> <span class="muted">· ${p[1]}</span><small>${esc(p[2])} · ${esc(p[3])} · ${esc(p[4])}</small></span><span class="ol-left">${p[5] === 'Left' ? 'Left · ' + p[7] : 'Current'}</span></label></li>`).join('') : '<li class="ol-none">Nobody matches these filters.</li>'}</ul></div>
      <div class="ol-pkb"><button class="btn-solid" type="button" data-ola="mkexp"${st.sel.size ? '' : ' disabled'}>Start letters${st.sel.size ? ` (${st.sel.size})` : ''}</button>${st.drafts.length ? '<button class="btn-ghost" type="button" data-ola="pickclose">Back to drafts</button>' : ''}</div>
      <p class="mt-note">Sample rows. Live shows 335 former staff, 556 current staff and 600 in all.</p></div>`; };
  const library = () => `<p class="ol-q">Letters you can generate ${info('tpl', 'About letter templates')}</p><div class="ol-cat">${CAT.map(c => { const cd = CD[c[0]];
      return `<article class="ol-card"><div class="ol-ch"><b>${esc(c[0])}</b><span class="chip good nodot">ready</span></div><p class="muted">${c[3] === 'People from MS' ? 'People from MS' : 'Candidate: typed in'}</p><p>Filed as: <b>${esc(c[4])}</b></p><p><b>${c[5]} personal details:</b> ${esc(cd[0])}</p>${c[6] ? `<p><b>${c[6]} choice${c[6] > 1 ? 's' : ''}:</b> ${esc(cd[1])}</p>` : ''}<button class="link ol-open" type="button" data-olgo="${c[1]}" data-oltp="${c[2]}">Open ${esc(c[0].toLowerCase())} →</button></article>`; }).join('')}</div>`;

  const render = () => { const t = tdef(), st = S[t.k];
    $('#ol-nav').innerHTML = navHtml();
    let h = `<header class="ol-hd"><p class="ol-who">${esc({cand:'New candidates', emp:'Employees', lib:'Library'}[t.g])}</p><h2 id="ol-title">${esc(t.l)}</h2></header>`;
    if(t.g === 'lib'){ $('#ol-main').innerHTML = h + library(); return; }
    if(t.modes && t.modes.length > 1) h += `<div class="ol-row"><span class="ol-lbl">Create it by</span>${numbered(t.modes.map(m => [m, MODE[m]]), st.mode, 'data-olm', 'ol-seg')}</div>`;
    const mode = t.modes ? st.mode : 'gen';
    if(mode === 'gen' && t.tpl) h += `<div class="ol-row"><span class="ol-lbl">Template</span>${numbered(t.tpl.map((x, i) => [i, x]), st.drafts[st.cur] && t.g === 'emp' ? st.drafts[st.cur].tpl : st.tpl, 'data-oltpl', 'ol-tpls')}</div>`;
    h += '<div class="ol-body">';
    if(mode === 'ack') h += `<div class="ol-ack"><select data-ola="ackm" aria-label="Month">${['December 2026','November 2026','October 2026','September 2026','August 2026'].map(m => `<option${m === st.ack ? ' selected' : ''}>${m}</option>`).join('')}</select><b class="num">0 acknowledged</b></div><p class="ol-none0">No offer letter was acknowledged in ${esc(st.ack)}.</p>`;
    else if(mode === 'up'){
      if(t.k === 'exp'){ h += st.upPick ? uploadBox(t, st, st.upPick) + `<button class="btn-ghost sm" type="button" data-ola="unpick">Pick someone else</button>` : search(st, true); }
      else h += uploadBox(t, st) + sentList(t, st);
    } else if(t.pick){
      if(st.drafts.length && !st.picking) h += chips(t, st, 'pick') + editor(t, st); else h += pickList(st);
    } else if(t.g === 'cand'){
      h += st.drafts.length ? chips(t, st, 'new') + editor(t, st) : `<div class="hr-prop ol-start"><span>The ${esc(t.noun)} is for someone who is not in MS yet, so every detail is typed in here.</span><button class="btn-solid" type="button" data-ola="new">${ico('plus')}Write ${esc(t.art)}</button></div>`;
      h += sentList(t, st);
    } else { // appraisal, promotion, transfer, custom
      if(!st.drafts.length) h += search(st, true);
      else { h += chips(t, st, 'add'); if(st.adding) h += search(st, false); h += editor(t, st); }
      if(st.sent.length) h += sentList(t, st);
    }
    $('#ol-main').innerHTML = h + '</div>'; };

  const newDraft = (t, st, tpl) => { const dr = {name:'New letter', tpl}; dr.v = blank(fkOf(t, dr)); st.drafts.push(dr); st.cur = st.drafts.length - 1; };
  const addPerson = (t, st, p) => { st.drafts.push({name:p[0], tpl:st.tpl, meta:`${p[1]} · ${p[2]} · ${p[4]}`, v:blank(t.k, fromPerson(p, t.k))}); st.cur = st.drafts.length - 1; st.adding = false; st.q = ''; };
  const focus = s => { const e = $(s); if(e) e.focus(); };
  V.addEventListener('click', e => { const t = tdef(), st = S[t.k], x = e.target;
    const tb = x.closest('[data-olt]'); if(tb){ tab = tb.dataset.olt; render(); focus(`[data-olt="${tab}"]`); return; }
    const ib = x.closest('[data-oli]'); if(ib){ say(INFO[ib.dataset.oli]); return; }
    const go = x.closest('[data-olgo]'); if(go){ tab = go.dataset.olgo; const t2 = tdef(), s2 = S[tab], tp = +go.dataset.oltp;
      if(t2.modes) s2.mode = 'gen'; s2.tpl = tp; if(t2.pick){ s2.picking = true; } else if(t2.g === 'emp'){ if(s2.drafts.length){ s2.adding = true; } } render(); focus('#ol-title'); return; }
    const mb = x.closest('[data-olm]'); if(mb){ st.mode = mb.dataset.olm; render(); return; }
    const tp = x.closest('[data-oltpl]'); if(tp){ const i = +tp.dataset.oltpl, dr = st.drafts[st.cur];
      if(t.g === 'emp' && dr) dr.tpl = i; else { st.tpl = i; if(dr){ const before = fkOf(t, dr); dr.tpl = i; if(fkOf(t, dr) !== before) dr.v = blank(fkOf(t, dr), dr.v); } }
      render(); return; }
    const wb = x.closest('[data-olw]'); if(wb){ st.who = wb.dataset.olw; render(); return; }
    const db = x.closest('[data-old]'); if(db){ st.cur = +db.dataset.old; render(); return; }
    const xb = x.closest('[data-olx]'); if(xb){ const i = +xb.dataset.olx, nm = st.drafts[i].name; st.drafts.splice(i, 1); st.cur = Math.min(st.cur, st.drafts.length - 1); render(); say(`Draft for ${nm} discarded.`); return; }
    const pk = x.closest('[data-olpick]'); if(pk){ const p = PEOPLE.find(q => q[1] === pk.dataset.olpick); if(t.k === 'exp' && st.mode === 'up'){ st.upPick = p; st.q = ''; } else addPerson(t, st, p); render(); return; }
    const pp = x.closest('[data-olp]'); if(pp){ pp.checked ? st.sel.add(pp.dataset.olp) : st.sel.delete(pp.dataset.olp); render(); return; }
    const a = x.closest('[data-ola]'); if(!a) return; const act = a.dataset.ola, dr = st.drafts[st.cur];
    if(act === 'new'){ newDraft(t, st, st.tpl); render(); focus('.ol-form .ol-g input:not([type=date]),.ol-form .ol-g select'); }
    else if(act === 'add'){ st.adding = !st.adding; render(); focus('[data-ola="q"]'); }
    else if(act === 'pick'){ st.picking = true; st.sel.clear(); render(); }
    else if(act === 'pickclose'){ st.picking = false; render(); }
    else if(act === 'unpick'){ st.upPick = null; render(); focus('[data-ola="q"]'); }
    else if(act === 'selall'){ $$('.ol-pp [data-olp]').forEach(c => a.checked ? st.sel.add(c.dataset.olp) : st.sel.delete(c.dataset.olp)); render(); }
    else if(act === 'mkexp'){ st.picking = false; PEOPLE.filter(p => st.sel.has(p[1])).forEach(p => { if(!st.drafts.some(d => d.meta && d.meta.startsWith(p[1]))) st.drafts.push({name:p[0], tpl:0, meta:`${p[1]} · ${p[2]} · ${p[4]}`, v:blank('exp', fromPerson(p, 'exp'))}); }); st.cur = st.drafts.length - 1; st.sel.clear(); render(); }
    else if(act === 'discard' && dr){ st.drafts.splice(st.cur, 1); st.cur = st.drafts.length - 1; render(); say(`Draft for ${dr.name} discarded.`); }
    else if(act === 'pdf' || act === 'word'){ say(`${act === 'pdf' ? 'PDF' : 'Word'} download is not wired in this mockup.`); }
    else if(act === 'done' && dr){ const k = fkOf(t, dr), m = missing(k, dr.v);
      if(m.length){ say(`Fill ${m.length} more detail${m.length > 1 ? 's' : ''} first: ${m.slice(0, 3).join(', ')}${m.length > 3 ? ' and more' : ''}.`); const f = $(`.ol-form [data-f="${F[k].flatMap(g => g[1]).find(f => f[1] === m[0])[0]}"]`); if(f) f.focus(); return; }
      st.sent.unshift([`${t.doc}: ${dr.v.name || dr.name}`, t.tpl ? t.tpl[dr.tpl] : t.doc, '02 Dec 2026', t.g === 'emp' ? 'Saved to profile' : 'Generated']); st.drafts.splice(st.cur, 1); st.cur = st.drafts.length - 1; render(); say(`${t.doc} for ${dr.v.name || dr.name} completed${t.g === 'emp' ? ' and saved to their profile' : ''}. The download is not wired in this mockup.`); }
  });
  V.addEventListener('input', e => { const t = tdef(), st = S[t.k], x = e.target;
    if(x.dataset.ola === 'q' || x.dataset.ola === 'eq'){ st[x.dataset.ola] = x.value; const pos = x.selectionStart, w = x.dataset.ola; render(); const q = $(`[data-ola="${w}"]`); q.focus(); q.setSelectionRange(pos, pos); return; }
    if(!x.dataset.f) return; const dr = st.drafts[st.cur]; if(!dr) return; dr.v[x.dataset.f] = x.value;
    if(x.dataset.f === 'name' && !dr.meta) dr.name = x.value.trim() || 'New letter';
    const k = fkOf(t, dr), m = missing(k, dr.v), ms = $('.ol-miss');
    ms.className = 'ol-miss ' + (m.length ? 'bad' : 'ok'); ms.textContent = m.length ? `${m.length} detail${m.length > 1 ? 's' : ''} still needed: ${m.join(', ')}.` : 'All details filled. Ready to complete.';
    $$('[data-ola="pdf"],[data-ola="word"]').forEach(b => b.disabled = !!m.length);
    const chip = $('.ol-dr.on [data-old]'); if(chip){ chip.querySelector('.ol-st').textContent = '· ' + (m.length ? m.length + ' to fill' : 'ready'); chip.childNodes[1].nodeValue = dr.name + ' '; }
    const dn = $('.ol-dn'); if(dn) dn.textContent = dr.name;
    const pv = $('.ol-prev .ol-paper'); if(pv) pv.outerHTML = preview(k, dr.v, t);
  });
  V.addEventListener('change', e => { const st = S[tab], x = e.target;
    if(x.dataset.ola === 'ackm'){ st.ack = x.value; render(); }
    else if(x.dataset.ola === 'prop'){ st.prop = x.value; render(); }
  });
  V.addEventListener('submit', e => { if(!e.target.classList.contains('ol-upf')) return; e.preventDefault(); e.stopPropagation(); const t = tdef(), st = S[t.k], f = e.target;
    const n = f.n.value.trim(), em = f.e.value.trim(), file = f.f.files.length;
    const miss = [!n && 'a letter name', !/^\S+@\S+\.\S+$/.test(em) && 'a valid recipient email', !file && 'the letter file'].filter(Boolean);
    if(miss.length){ say(`Add ${miss.join(', ')} first.`); (f.querySelector(!n ? '[name=n]' : !/^\S+@\S+\.\S+$/.test(em) ? '[name=e]' : '[name=f]')).focus(); return; }
    st.sent.unshift([n, t.upl, '02 Dec 2026', 'Emailed']); st.upPick = null; render(); say(`${n} uploaded. Sending the email is not wired in this mockup.`); }, true);
  V.addEventListener('keydown', e => { const tb = e.target.closest('[data-olt]'); if(!tb || !/Arrow(Up|Down)/.test(e.key)) return; e.preventDefault();
    const i = T.findIndex(t => t.k === tab), j = (i + (e.key === 'ArrowDown' ? 1 : T.length - 1)) % T.length; tab = T[j].k; render(); focus(`[data-olt="${tab}"]`); });
  render();
})();

