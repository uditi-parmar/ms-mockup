/* ---------- fix62: HR / Hiring / Offer Letter & Templates, one side list of letter types instead of stacked tab bars ---------- */
(() => {
  const V = document.getElementById('view-hr-letters'); if(!V) return;
  const $ = s => V.querySelector(s), $$ = s => [...V.querySelectorAll(s)];
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const say = m => { let t = document.getElementById('toast'); if(!t){ t = document.createElement('div'); t.id='toast'; t.className='toast'; t.setAttribute('role','status'); document.body.appendChild(t); }
    t.innerHTML = `<span>${esc(m)}</span>`; t.hidden = false; clearTimeout(t._h); t._h = setTimeout(() => t.hidden = true, 3500); };
  const today = '2026-12-02';
  const SIGN = ['HR Head','Reporting manager (name and designation)'];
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
      ['SIGNED BY', [['sign','Signed by',SIGN,1,'HR\'s template: HR Head, or the manager\'s name and designation.','HR Head']]]],
    promotion: [['EMPLOYEE', [['name','Employee name','t',1], ['des','Previous designation','t',1,'Filled from MS; if MS already shows the new role, correct it here.'], ['first','First name (for "Dear ...")','t',0,'Leave blank to use the first word of the name.']]],
      ['PROMOTION', [['nd','New designation','t',1,'The role the person is promoted to.'], ['wef','With effect from','d',1], ['ctc','Enhanced monthly CTC (INR)','n',1], ['next','Next appraisal in','m',1,'Month and year. Filled as the coming April, as in HR\'s template.','2027-04']]],
      ['SIGNED BY', [['sign','Signed by',SIGN,1,'HR\'s template: HR Head, or the manager\'s name and designation.','HR Head']]]],
    transfer: [['EMPLOYEE', [['name','Employee name','t',1], ['des','Current designation','t',1], ['prop','Current property','t',1]]],
      ['TRANSFER & DESIGNATION', [['nd','New designation','t',1], ['ndept','New department','t',1], ['nprop','New property','t',1], ['wef','With effect from','d',1]]],
      ['SIGNED BY', [['sign','Signed by',SIGN,1,'','HR Head']]]],
    custom: [['EMPLOYEE', [['name','Employee name','t',1], ['des','Designation','t',1]]],
      ['LETTER', [['date','Letter date','d',1,'',today], ['subj','Letter title','t',1], ['body','Letter wording','a',1]]],
      ['SIGNED BY', [['sign','Signed by',SIGN,1,'','HR Head']]]]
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
  const fieldHtml = (f, v) => { const [k, l, ty, req, hint] = f, val = v[k] || '';
    let ctl;
    if(Array.isArray(ty)) ctl = `<select data-f="${k}"><option value="">- choose -</option>${ty.map(o => `<option${o === val ? ' selected' : ''}>${esc(o)}</option>`).join('')}</select>`;
    else if(ty === 'a') ctl = `<textarea data-f="${k}" rows="5">${esc(val)}</textarea>`;
    else ctl = `<input data-f="${k}" type="${({t:'text', n:'number', d:'date', m:'month'})[ty]}" value="${esc(val)}"${ty === 'n' ? ' min="0" inputmode="numeric"' : ''}>`;
    return `<label class="fld ol-f${ty === 'a' ? ' ol-wide' : ''}"><span>${esc(l)}${req ? ' <b class="ol-req">*</b>' : ''}</span>${ctl}${hint ? `<small>${esc(hint)}</small>` : ''}</label>`; };
  const preview = (k, v, t) => { const nm = v.name || '[name]', first = v.first || (v.name ? v.name.split(' ')[0] : '[first name]');
    const d = x => x || '[ ]';
    const body = {
      offer: `We are pleased to offer you the position of ${d(v.des)} in ${d(v.dept)} at ${d(v.prop)}, reporting to ${d(v.mgr)}. Your CTC will be INR ${d(v.ctc)} per month${v.own ? ' ' + v.own : (v.meals && v.meals !== 'No meals') || (v.acc && v.acc !== 'No accommodation') ? ` (along with ${[v.meals !== 'No meals' ? (v.meals || '').toLowerCase() : '', v.acc !== 'No accommodation' ? (v.acc || '').toLowerCase() : ''].filter(Boolean).join(' and ')})` : ''}. You are entitled to ${d(v.pl)} paid leaves per annum. Salary is paid on the ${d(v.sd)}. Notice period: ${d(v.np)}.`,
      intern: `We are pleased to offer you an internship as ${d(v.des)} in ${d(v.dept)} at ${d(v.prop)}, reporting to ${d(v.mgr)}, beginning ${d(v.start)} for ${d(v.dur)}. Your stipend will be INR ${d(v.ctc)} per month, paid on the ${d(v.sd)}.`,
      trainee: `We are pleased to take you on as a job trainee (${d(v.des)}) at ${d(v.prop)} from ${d(v.start)} for ${d(v.dur)}, reporting to ${d(v.mgr)}. Stipend: INR ${d(v.ctc)} per month. Week off: ${d(v.wo)}. Accommodation & food: ${d(v.af)}.`,
      exp: `This is to certify that ${d(v.sal)} ${nm}, ${v.gen === 'Female' ? 'daughter' : 'son'} of ${d(v.fat)}, worked with us as ${d(v.des)} in ${d(v.dept)} at ${d(v.prop)} from ${d(v.doj)} to ${d(v.dor)}. We wish them the very best.`,
      appraisal: `In recognition of your performance, your CTC is revised to INR ${d(v.ctc)} with effect from ${d(v.wef)}. Your next appraisal is due in ${d(v.next)}.`,
      promotion: `We are pleased to promote you from ${d(v.des)} to ${d(v.nd)} with effect from ${d(v.wef)}. Your enhanced monthly CTC is INR ${d(v.ctc)}. Your next appraisal is due in ${d(v.next)}.`,
      transfer: `You are transferred from ${d(v.prop)} to ${d(v.nprop)} as ${d(v.nd)} in ${d(v.ndept)}, with effect from ${d(v.wef)}.`,
      custom: v.body || '[letter wording]'}[k];
    return `<div class="ol-paper"><p class="ol-pm">${esc(v.date || today)}</p><p class="ol-pt">${esc(k === 'custom' ? v.subj || 'Custom Letter' : t.doc)}</p>${k === 'exp' ? '<p>To whom it may concern,</p>' : `<p>Dear ${esc(first)},</p>`}<p>${esc(body)}</p><p class="ol-pm">${esc(v.sign || 'HR Head')}<br>Moustache Hostels</p></div>`; };
  // Letter types. who: cand = typed in (not in MS yet), emp = picked from MS. gen = can write from a template; up = can upload a letter
  const T = [
    {k:'offer', l:'Offer Letter', g:'cand', gen:1, up:1, ack:1, doc:'Offer Letter', filed:'Offer of Employment', noun:'offer letter', empty:'No offer of employment sent yet.', tpl:['Corporate offer letter','Jawai offer letter','Jawai internship letter','Koksar offer letter'], d:'For a candidate who is not in MS yet, so every detail is typed in.'},
    {k:'appoint', l:'Appointment Letter', g:'cand', up:1, doc:'Appointment Letter', filed:'Appointment Letter', empty:'No appointment letter sent yet.', d:'Uploaded and emailed directly, no candidate record needed yet. Map it to the employee record once they are onboarded.'},
    {k:'intern', l:'Internship', g:'cand', gen:1, up:1, doc:'Internship Letter', filed:'Internship Letter', noun:'internship letter', empty:'No internship letter sent yet.', d:'For an intern who is not in MS yet, so every detail is typed in.'},
    {k:'trainee', l:'Job Trainee', g:'cand', gen:1, up:1, doc:'Job Trainee Letter', filed:'Job Trainee Letter', noun:'job trainee letter', empty:'No job trainee letter sent yet.', d:'For a job trainee who is not in MS yet, so every detail is typed in.'},
    {k:'exp', l:'Experience', g:'emp', gen:1, up:1, pick:1, doc:'Experience Letter', filed:'Experience Letter', noun:'experience letters', empty:'No experience letter sent yet.', d:'For current or former staff. Pick one or more people; their details come from MS.'},
    {k:'appraisal', l:'Appraisal', g:'emp', gen:1, srch:1, doc:'Appraisal Letter', filed:'Appraisal Letter', noun:'appraisal letter', empty:'No appraisal letter sent yet.', tpl:['Appraisal letter','Jawai appraisal letter','MVR appraisal letter'], d:'Revised pay for an employee. Saved to their profile when completed.'},
    {k:'promotion', l:'Promotion', g:'emp', gen:1, srch:1, doc:'Promotion Letter', filed:'Promotion Letter', noun:'promotion letter', empty:'No promotion letter sent yet.', tpl:['Promotion letter','Jawai promotion letter','MVR promotion letter'], d:'New role and pay for an employee. Saved to their profile when completed.'},
    {k:'transfer', l:'Transfer & Designation', g:'emp', gen:1, srch:1, doc:'Transfer & Designation Letter', filed:'Transfer Letter', noun:'transfer letter', empty:'No transfer letter sent yet.', d:'Move an employee to another property, department or designation.'},
    {k:'custom', l:'Custom Letters', g:'emp', gen:1, srch:1, doc:'Custom Letter', filed:'Custom Letter', noun:'custom letter', empty:'No custom letter sent yet.', d:'Write your own wording for an employee.'},
    {k:'templates', l:'Letter Templates', g:'lib', d:'Every template HR can generate a letter from, and the details each one asks for.'}];
  const GROUPS = [['cand','New candidates'],['emp','Employees'],['lib','Library']];
  const S = {}; T.forEach(t => S[t.k] = {drafts:[], cur:-1, sent:[], up:false, who:'Former', sel:new Set(), q:'', prev:false, ack:'December 2026', view:'sent', picking:false, adding:false, tpl:0});
  const fkOf = (t, dr) => t.k === 'offer' && dr && dr.tpl === 2 ? 'intern' : t.k; // Jawai internship template uses the internship fields
  S.appraisal.drafts.push({name:'Employee 137', tpl:0, meta:'IHPL9901 · Executive · Udaipur Select Haridasji', v:blank('appraisal', {name:'Employee 137', des:'Executive', ctc:'32000', wef:'2026-12-01'})}); S.appraisal.cur = 0;
  S.promotion.drafts.push({name:'Employee 138', tpl:0, meta:'IHPL9902 · Executive · Udaipur Select Haridasji', v:blank('promotion', {name:'Employee 138', des:'Executive', nd:'Senior Executive', wef:'2026-12-01', ctc:'36000'})}); S.promotion.cur = 0;
  let tab = 'offer';
  const tdef = () => T.find(t => t.k === tab);
  const ico = (n, c = 'i ic-s') => `<svg class="${c}"><use href="#${n}"/></svg>`;

  const navHtml = () => GROUPS.map(([g, gl]) => `<div class="ol-ng"><p>${esc(gl)}</p>${T.filter(t => t.g === g).map(t => { const n = S[t.k].drafts.length;
      return `<button type="button" data-olt="${t.k}"${t.k === tab ? ' aria-current="true" class="on"' : ''}><span>${esc(t.l)}</span>${n ? `<em title="${n} draft${n > 1 ? 's' : ''} in progress">${n}</em>` : ''}</button>`; }).join('')}</div>`).join('');
  const editor = (t, st) => { const dr = st.drafts[st.cur]; if(!dr) return ''; const k = fkOf(t, dr), miss = missing(k, dr.v);
    const head = t.tpl ? `<label class="fld ol-tplf"><span>Template</span><select data-ola="tpl">${t.tpl.map((x, i) => `<option value="${i}"${i === dr.tpl ? ' selected' : ''}>${esc(x)}</option>`).join('')}</select></label>` : '';
    return `<div class="ol-ed"><div class="ol-form"><div class="ol-edh"><div><h4>${esc(t.tpl ? t.tpl[dr.tpl] : t.doc)}: <span class="ol-dn">${esc(dr.name)}</span></h4>${dr.meta ? `<p class="muted">${esc(dr.meta)}</p>` : ''}</div>${head}</div>
      ${F[k].map(([g, fs]) => `<fieldset class="ol-g"><legend>${esc(g)}</legend><div class="ol-gr">${fs.map(f => fieldHtml(f, dr.v)).join('')}</div></fieldset>`).join('')}
      <p class="ol-miss ${miss.length ? 'bad' : 'ok'}" aria-live="polite">${miss.length ? `${miss.length} detail${miss.length > 1 ? 's' : ''} still needed: ${esc(miss.join(', '))}.` : 'All details filled. Ready to complete.'}</p>
      <div class="ol-act"><button class="btn-solid" type="button" data-ola="done">${ico('check')}${t.g === 'emp' ? 'Complete · save to profile · download' : 'Complete & download'}</button><button class="btn-ghost" type="button" data-ola="pdf">${ico('down')}Download PDF</button><button class="btn-ghost" type="button" data-ola="word">${ico('down')}Download Word</button><button class="btn-ghost" type="button" data-ola="prev" aria-pressed="${st.prev}">${ico('file')}${st.prev ? 'Hide preview' : 'Preview'}</button><button class="btn-ghost ol-del" type="button" data-ola="discard">${ico('x')}Discard draft</button></div></div>
      ${st.prev ? `<aside class="ol-prev" aria-label="Letter preview"><p class="ol-prevh">Preview <span class="muted">1 page</span></p>${preview(k, dr.v, t)}</aside>` : ''}</div>`; };
  const chips = (t, st) => !st.drafts.length ? '' : `<div class="ol-ip" role="list">${st.drafts.map((d, i) => { const m = missing(fkOf(t, d), d.v).length;
      return `<span class="ol-dr${i === st.cur ? ' on' : ''}" role="listitem"><button type="button" data-old="${i}">${esc(d.name)} <span class="muted">· ${m ? m + ' to fill' : 'ready'}</span></button><button type="button" class="ol-x" data-olx="${i}" aria-label="Discard ${esc(d.name)}">${ico('x', 'i')}</button></span>`; }).join('')}</div>`;
  const sent = (t, st) => {
    const tools = t.ack ? `<div class="ol-sv" role="group" aria-label="Show"><button type="button" data-olv="sent" aria-pressed="${st.view === 'sent'}" class="${st.view === 'sent' ? 'on' : ''}">Sent</button><button type="button" data-olv="ack" aria-pressed="${st.view === 'ack'}" class="${st.view === 'ack' ? 'on' : ''}">Acknowledged</button></div>` : '';
    let body;
    if(st.view === 'ack' && t.ack) body = `<div class="ol-ack"><label class="fld"><span>Month</span><select data-ola="ackm">${['December 2026','November 2026','October 2026','September 2026'].map(m => `<option${m === st.ack ? ' selected' : ''}>${m}</option>`).join('')}</select></label><b class="num">0 acknowledged</b></div><div class="mt-empty">No offer letter was acknowledged in ${esc(st.ack)}.</div>`;
    else body = st.sent.length ? `<div class="tbl-wrap"><table class="compact"><thead><tr><th>Name</th><th>Letter</th><th>Filed as</th><th>Date</th><th>Status</th></tr></thead><tbody>${st.sent.map(s => `<tr><td>${esc(s[0])}</td><td>${esc(s[1])}</td><td>${esc(t.filed)}</td><td class="num">${esc(s[2])}</td><td><span class="chip ${s[3] === 'Emailed' ? 'blue' : 'good'} nodot">${esc(s[3])}</span></td></tr>`).join('')}</tbody></table></div>` : `<div class="mt-empty">${esc(t.empty)}</div>`;
    return `<section class="ol-sec"><div class="ol-sech"><h4>${t.ack ? 'Letters' : 'Sent letters'} <span class="muted">${st.view === 'ack' && t.ack ? '' : st.sent.length}</span></h4>${tools}</div>${body}</section>`; };
  const upload = (t, st) => !st.up ? '' : `<section class="ol-sec ol-up"><div class="ol-sech"><h4>Upload &amp; email: ${esc(t.filed)}</h4><button class="btn-ghost sm" type="button" data-ola="upclose">${ico('x')}Close</button></div>
      <form class="ol-upf" novalidate><label class="fld"><span>Recipient name <b class="ol-req">*</b></span><input name="n" type="text" placeholder="Full name"></label><label class="fld"><span>Recipient email <b class="ol-req">*</b></span><input name="e" type="email" placeholder="name@example.com"></label><label class="fld"><span>Letter file (PDF or Word) <b class="ol-req">*</b></span><input name="f" type="file" accept=".pdf,.doc,.docx"></label><label class="fld ol-wide"><span>Email message</span><textarea name="m" rows="3">Please find your ${esc(t.doc.toLowerCase())} attached.</textarea></label>
        <div class="ol-act"><button class="btn-solid" type="submit">${ico('check')}Upload &amp; send</button><button class="btn-ghost" type="button" data-ola="upclose">Cancel</button></div></form></section>`;
  const pickList = (t, st) => { const list = PEOPLE.filter(p => st.who === 'Everyone' || (st.who === 'Former' ? p[5] === 'Left' : p[5] === 'Current'));
    return `<section class="ol-sec"><div class="ol-sech"><h4>Choose people</h4><div class="ol-sv" role="group" aria-label="Who">${[['Current','Current staff'],['Former','Former staff'],['Everyone','Everyone']].map(([k, l]) => `<button type="button" data-olw="${k}" aria-pressed="${k === st.who}" class="${k === st.who ? 'on' : ''}">${l}</button>`).join('')}</div></div>
      <label class="ol-all"><input type="checkbox" class="hr-cb" data-ola="selall"${list.length && list.every(p => st.sel.has(p[1])) ? ' checked' : ''}> Select all ${list.length} shown</label>
      <ul class="ol-pp">${list.map(p => `<li><label><input type="checkbox" class="hr-cb" data-olp="${p[1]}"${st.sel.has(p[1]) ? ' checked' : ''}><span><b>${esc(p[0])}</b> <span class="muted num">· ${p[1]}</span><small>${esc(p[2])} · ${esc(p[3])} · ${esc(p[4])}</small></span><span class="chip ${p[5] === 'Left' ? 'na' : 'good'} nodot">${p[5] === 'Left' ? 'Left · ' + p[7] : 'Current'}</span></label></li>`).join('')}</ul>
      <div class="ol-act"><button class="btn-solid" type="button" data-ola="mkexp"${st.sel.size ? '' : ' disabled'}>${ico('plus')}${st.sel.size ? `Write ${st.sel.size} experience letter${st.sel.size === 1 ? '' : 's'}` : 'Select people to write letters'}</button>${st.drafts.length ? '<button class="btn-ghost" type="button" data-ola="pickclose">Cancel</button>' : ''}</div></section>`; };
  const search = (t, st) => { const q = st.q.trim().toLowerCase(), hits = q ? PEOPLE.filter(p => (p[0] + ' ' + p[1]).toLowerCase().includes(q)) : [];
    return `<section class="ol-sec"><div class="ol-srch"><label class="fld"><span>Employee</span><input type="search" data-ola="q" value="${esc(st.q)}" placeholder="Search by employee code or name..." autocomplete="off"></label>
      ${q ? `<ul class="hr-pick ol-hits">${hits.length ? hits.map(p => `<li><button type="button" data-olpick="${p[1]}">${esc(p[0])} · ${p[1]}<span>${esc(p[2])} · ${esc(p[4])}</span></button></li>`).join('') : '<li class="muted ol-none">No employee matches.</li>'}</ul>` : ''}</div>${st.drafts.length ? '' : '<div class="mt-empty">Pick an employee above to get started.</div>'}</section>`; };
  const library = () => { const G = [['Offer letters',['Offer Letter','Jawai Offer Letter','Koksar Offer Letter']],['Internship & trainee',['Internship Letter','Jawai Internship Letter','Job Trainee Letter']],['Experience',['Experience Letter']],['Appraisal',['Appraisal Letter','Jawai Appraisal Letter','MVR Appraisal Letter']],['Promotion',['Promotion Letter','Jawai Promotion Letter','MVR Promotion Letter']]];
    return G.map(([gl, names]) => `<section class="ol-sec"><h4 class="ol-libh">${esc(gl)}</h4><div class="ol-cat">${names.map(nm => { const c = CAT.find(x => x[0] === nm), cd = CD[nm];
      return `<article class="ol-card"><div class="ol-ch"><b>${esc(c[0])}</b><span class="chip good nodot">ready</span></div><p class="muted">${esc(c[3])} · Filed as: ${esc(c[4])}</p><p><b>${c[5]} personal details:</b> ${esc(cd[0])}</p>${c[6] ? `<p><b>${c[6]} choice${c[6] > 1 ? 's' : ''}:</b> ${esc(cd[1])}</p>` : ''}<button class="btn-ghost sm ol-open" type="button" data-olgo="${c[1]}" data-oltp="${c[2]}">Use this template ${ico('chev', 'i')}</button></article>`; }).join('')}</div></section>`).join(''); };

  const render = () => { const t = tdef(), st = S[t.k];
    $('#ol-nav').innerHTML = navHtml();
    const who = {cand:'New candidate', emp:'Employee in MS', lib:'Library'}[t.g];
    let acts = '';
    if(t.up) acts += `<button class="${t.gen ? 'btn-ghost' : 'btn-solid'}" type="button" data-ola="upopen" aria-expanded="${st.up}">${ico(t.gen ? 'down' : 'plus', 'i ic-s' + (t.gen ? ' hr-up' : ''))}${t.gen ? 'Upload a letter' : 'Upload &amp; Email'}</button>`;
    if(t.gen) acts += t.pick ? `<button class="btn-solid" type="button" data-ola="pick">${ico('plus')}Choose people</button>`
      : t.srch ? `<button class="btn-solid" type="button" data-ola="add">${ico('plus')}Add employee</button>`
      : `<button class="btn-solid" type="button" data-ola="new">${ico('plus')}Write ${esc(t.noun)}</button>`;
    let h = `<header class="ol-hd"><div><p class="ol-who">${esc(who)}</p><h2 id="ol-title">${esc(t.l)}</h2><p class="muted">${esc(t.d)}</p></div>${acts ? `<div class="ol-hda">${acts}</div>` : ''}</header>`;
    if(t.g === 'lib') h += library();
    else {
      h += upload(t, st);
      if(t.pick && (st.picking || !st.drafts.length)) h += pickList(t, st);
      if(t.srch && (st.adding || !st.drafts.length)) h += search(t, st);
      if(st.drafts.length) h += `<section class="ol-sec"><div class="ol-sech"><h4>In progress <span class="muted">${st.drafts.length}</span></h4></div>${chips(t, st)}${editor(t, st)}</section>`;
      h += sent(t, st);
    }
    $('#ol-main').innerHTML = h; };

  const newDraft = (t, st, tpl) => { const dr = {name:'New letter', tpl:tpl || 0}; dr.v = blank(fkOf(t, dr)); st.drafts.push(dr); st.cur = st.drafts.length - 1; };
  const addPerson = (t, st, p) => { st.drafts.push({name:p[0], tpl:st.tpl || 0, meta:`${p[1]} · ${p[2]} · ${p[4]}`, v:blank(t.k, fromPerson(p, t.k))}); st.cur = st.drafts.length - 1; st.adding = false; st.q = ''; };
  const focus = s => { const e = $(s); if(e) e.focus(); };
  V.addEventListener('click', e => { const t = tdef(), st = S[t.k], x = e.target;
    const tb = x.closest('[data-olt]'); if(tb){ tab = tb.dataset.olt; render(); focus(`[data-olt="${tab}"]`); return; }
    const go = x.closest('[data-olgo]'); if(go){ tab = go.dataset.olgo; const t2 = tdef(), s2 = S[tab], tp = +go.dataset.oltp;
      if(t2.pick){ s2.picking = true; s2.sel.clear(); } else if(t2.srch){ s2.tpl = tp; s2.adding = true; } else newDraft(t2, s2, tp);
      render(); focus(t2.srch ? '[data-ola="q"]' : '.ol-form input:not([type=date]),.ol-pp input'); return; }
    const vb = x.closest('[data-olv]'); if(vb){ st.view = vb.dataset.olv; render(); return; }
    const wb = x.closest('[data-olw]'); if(wb){ st.who = wb.dataset.olw; render(); return; }
    const db = x.closest('[data-old]'); if(db){ st.cur = +db.dataset.old; render(); return; }
    const xb = x.closest('[data-olx]'); if(xb){ const i = +xb.dataset.olx, nm = st.drafts[i].name; st.drafts.splice(i, 1); st.cur = Math.min(st.cur, st.drafts.length - 1); render(); say(`Draft for ${nm} discarded.`); return; }
    const pk = x.closest('[data-olpick]'); if(pk){ addPerson(t, st, PEOPLE.find(p => p[1] === pk.dataset.olpick)); render(); return; }
    const pp = x.closest('[data-olp]'); if(pp){ pp.checked ? st.sel.add(pp.dataset.olp) : st.sel.delete(pp.dataset.olp); render(); return; }
    const a = x.closest('[data-ola]'); if(!a) return; const act = a.dataset.ola, dr = st.drafts[st.cur];
    if(act === 'new'){ newDraft(t, st, 0); render(); focus('.ol-form .ol-g input:not([type=date]),.ol-form .ol-g select'); }
    else if(act === 'add'){ st.adding = true; render(); focus('[data-ola="q"]'); }
    else if(act === 'pick'){ st.picking = true; st.sel.clear(); render(); }
    else if(act === 'pickclose'){ st.picking = false; render(); }
    else if(act === 'selall'){ const list = PEOPLE.filter(p => st.who === 'Everyone' || (st.who === 'Former' ? p[5] === 'Left' : p[5] === 'Current')); list.forEach(p => a.checked ? st.sel.add(p[1]) : st.sel.delete(p[1])); render(); }
    else if(act === 'mkexp'){ st.picking = false; PEOPLE.filter(p => st.sel.has(p[1])).forEach(p => { if(!st.drafts.some(d => d.meta && d.meta.startsWith(p[1]))) st.drafts.push({name:p[0], tpl:0, meta:`${p[1]} · ${p[2]} · ${p[4]}`, v:blank('exp', fromPerson(p, 'exp'))}); }); st.cur = st.drafts.length - 1; st.sel.clear(); render(); }
    else if(act === 'discard' && dr){ st.drafts.splice(st.cur, 1); st.cur = st.drafts.length - 1; render(); say(`Draft for ${dr.name} discarded.`); }
    else if(act === 'prev'){ st.prev = !st.prev; render(); }
    else if(act === 'pdf' || act === 'word'){ say(`${act === 'pdf' ? 'PDF' : 'Word'} download is not wired in this mockup.`); }
    else if(act === 'done' && dr){ const k = fkOf(t, dr), m = missing(k, dr.v);
      if(m.length){ say(`Fill ${m.length} more detail${m.length > 1 ? 's' : ''} first: ${m.slice(0, 3).join(', ')}${m.length > 3 ? ' and more' : ''}.`); const f = $(`.ol-form [data-f="${F[k].flatMap(g => g[1]).find(f => f[1] === m[0])[0]}"]`); if(f) f.focus(); return; }
      st.sent.unshift([dr.v.name || dr.name, t.tpl ? t.tpl[dr.tpl] : t.doc, '02 Dec 2026', t.g === 'emp' ? 'Saved to profile' : 'Generated']); st.view = 'sent'; st.drafts.splice(st.cur, 1); st.cur = st.drafts.length - 1; render(); say(`${t.doc} for ${dr.v.name || dr.name} completed. The download is not wired in this mockup.`); }
    else if(act === 'upopen'){ st.up = !st.up; render(); if(st.up) focus('.ol-upf input'); }
    else if(act === 'upclose'){ st.up = false; render(); }
  });
  V.addEventListener('input', e => { const t = tdef(), st = S[t.k], x = e.target;
    if(x.dataset.ola === 'q'){ st.q = x.value; const pos = x.selectionStart; render(); const q = $('[data-ola="q"]'); q.focus(); q.setSelectionRange(pos, pos); return; }
    if(!x.dataset.f) return; const dr = st.drafts[st.cur]; if(!dr) return; dr.v[x.dataset.f] = x.value;
    if(x.dataset.f === 'name' && !dr.meta) dr.name = x.value.trim() || 'New letter';
    const k = fkOf(t, dr), m = missing(k, dr.v), ms = $('.ol-miss');
    ms.className = 'ol-miss ' + (m.length ? 'bad' : 'ok'); ms.textContent = m.length ? `${m.length} detail${m.length > 1 ? 's' : ''} still needed: ${m.join(', ')}.` : 'All details filled. Ready to complete.';
    const chip = $('.ol-dr.on [data-old]'); if(chip) chip.innerHTML = `${esc(dr.name)} <span class="muted">· ${m.length ? m.length + ' to fill' : 'ready'}</span>`;
    const dn = $('.ol-dn'); if(dn) dn.textContent = dr.name;
    const pv = $('.ol-prev .ol-paper'); if(pv) pv.outerHTML = preview(k, dr.v, t);
  });
  V.addEventListener('change', e => { const t = tdef(), st = S[t.k], x = e.target;
    if(x.dataset.ola === 'ackm'){ st.ack = x.value; render(); }
    else if(x.dataset.ola === 'tpl'){ const dr = st.drafts[st.cur], before = fkOf(t, dr); dr.tpl = +x.value; if(fkOf(t, dr) !== before) dr.v = blank(fkOf(t, dr), dr.v); render(); }
  });
  V.addEventListener('submit', e => { if(!e.target.classList.contains('ol-upf')) return; e.preventDefault(); e.stopPropagation(); const t = tdef(), st = S[t.k], f = e.target;
    const n = f.n.value.trim(), em = f.e.value.trim(), file = f.f.files.length;
    const miss = [!n && 'recipient name', !/^\S+@\S+\.\S+$/.test(em) && 'a valid email', !file && 'the letter file'].filter(Boolean);
    if(miss.length){ say(`Add ${miss.join(', ')} first.`); return; }
    st.sent.unshift([n, t.doc, '02 Dec 2026', 'Emailed']); st.up = false; st.view = 'sent'; render(); say(`${t.doc} uploaded for ${n}. Sending email is not wired in this mockup.`); }, true);
  V.addEventListener('keydown', e => { const tb = e.target.closest('[data-olt]'); if(!tb || !/Arrow(Up|Down)/.test(e.key)) return; e.preventDefault();
    const i = T.findIndex(t => t.k === tab), j = (i + (e.key === 'ArrowDown' ? 1 : T.length - 1)) % T.length; tab = T[j].k; render(); focus(`[data-olt="${tab}"]`); });
  render();
})();

