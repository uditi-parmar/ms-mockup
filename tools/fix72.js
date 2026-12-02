/* ---------- fix72: HR pages from the live Overview lower tabs (Candidate Pipeline, Offers, Calculator, Referrals, BGV, Hiring Analytics, IT Access, Uniform pages, Internal Audits) ---------- */
(() => {
  const $ = s => document.querySelector(s);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const say = m => { let t = document.getElementById('toast'); if(!t){ t = document.createElement('div'); t.id='toast'; t.className='toast'; t.setAttribute('role','status'); document.body.appendChild(t); }
    t.innerHTML = `<span>${esc(m)}</span>`; t.hidden = false; clearTimeout(t._h); t._h = setTimeout(() => t.hidden = true, 3500); };
  const IN = n => Math.round(n).toLocaleString('en-IN');
  const dash = '<span class="na">-</span>';

  /* Candidate Pipeline: 7 referral applicants as on live (made-up names and phones). */
  const STAGES = ['Applied','Shortlisted','Interviewed','Selected','Offered','Joined'];
  const CAND = [['Imran Lone','Captain, Food and Beverage','Rishikesh Select Mohanchatti','98xxx x0412',9],['Devender Thakur','','','97xxx x1180',15],['Manish Saini','','','91xxx x2271',37],
    ['Harish Negi','Housekeeping Supervisor','Rishikesh / Nainital','63xxx x5530',57],['Jagat Rawat','F&B Captain or Manager','Any','70xxx x6614',152],['Arshad Khan','Front Desk Associate','Any','73xxx x0938',161],['Rohit Mishra','Executive','Udaipur Select Haridasji','77xxx x4405',161]]
    .map(c => ({n:c[0], role:c[1], prop:c[2], ph:c[3], d:c[4], st:'Applied', src:'Referral'}));
  const cpProps = [...new Set(CAND.map(c => c.prop).filter(p => p && p !== 'Any'))];
  if($('#cp-prop')) $('#cp-prop').innerHTML += cpProps.map(p => `<option>${esc(p)}</option>`).join('');
  const cpRender = () => { const b = $('#cp-board'); if(!b) return; const q = $('#cp-q').value.trim().toLowerCase(), pr = $('#cp-prop').value;
    const list = CAND.filter(c => (!q || (c.n + ' ' + c.ph + ' ' + c.role).toLowerCase().includes(q)) && (pr === 'All properties' || c.prop === pr));
    b.innerHTML = STAGES.map(s => { const cs = list.filter(c => c.st === s);
      return `<div class="cp-col"><p class="cp-ch"><b>${s}</b><span class="num">${cs.length}</span></p>${cs.length ? cs.map(c => { const i = CAND.indexOf(c);
        return `<article class="cp-card"><button class="link cp-n" type="button" data-nd="Candidate profile">${esc(c.n)}</button><span class="chip blue nodot">${c.src}</span><p>${c.role ? esc(c.role) + (c.prop ? ' · ' + esc(c.prop) : '') : '<span class="muted">role not set</span>'}</p><p class="muted num">${c.ph}</p>
          <div class="cp-ft"><span class="muted"><b class="num">${c.d}</b>d in stage</span><select data-cpi="${i}" aria-label="Stage for ${esc(c.n)}">${STAGES.map(x => `<option${x === c.st ? ' selected' : ''}>${x}</option>`).join('')}</select></div></article>`; }).join('') : '<p class="cp-e">empty</p>'}</div>`; }).join(''); };
  if($('#cp-board')){ cpRender(); $('#cp-q').addEventListener('input', cpRender); $('#cp-prop').addEventListener('change', cpRender);
    $('#cp-rej').addEventListener('change', e => say(e.target.checked ? 'No rejected or withdrawn candidates to show.' : 'Rejected and withdrawn candidates hidden.'));
    $('#cp-board').addEventListener('change', e => { const s = e.target.closest('[data-cpi]'); if(!s) return; const c = CAND[+s.dataset.cpi]; c.st = s.value; c.d = 0; cpRender(); say(`${c.n} moved to ${c.st}.`); }); }

  /* Salary Calculator: the live page's rules. */
  const calc = () => { if(!$('#sc-ctc')) return;
    const mode = document.querySelector('[name="sc-m"]:checked').value, bp = (+$('#sc-basic').value || 0) / 100, hp = (+$('#sc-hra').value || 0) / 100,
      pfOn = $('#sc-pf').value === 'Yes', esiAuto = $('#sc-esi').value === 'Auto', conv = +$('#sc-conv').value || 0, ptOn = $('#sc-pt').value === 'Applicable', lwf = +$('#sc-lwfe').value || 0;
    const parts = G => { const basic = Math.round(G * bp), hra = Math.round(basic * hp), other = Math.max(0, Math.round(G) - basic - hra - conv);
      const pf = pfOn ? Math.min(3000, Math.round(basic * 0.12)) : 0, esi = esiAuto && basic <= 21000, eEsi = esi ? Math.round(basic * 0.0325) : 0, wEsi = esi ? Math.round(basic * 0.0075) : 0;
      const gross = basic + hra + conv + other, pt = ptOn && gross >= 25000 ? 200 : 0;
      return {basic, hra, other, gross, pf, eEsi, wEsi, esi, pt, ctc: gross + pf + eEsi, net: gross - pf - wEsi - pt - lwf}; };
    const solve = (key, target) => { let lo = 0, hi = target * 2 + 1000; for(let i = 0; i < 60; i++){ const mid = (lo + hi) / 2; parts(mid)[key] < target ? lo = mid : hi = mid; } return parts(Math.round((lo + hi) / 2)); };
    const r = mode === 'ctc' ? solve('ctc', +$('#sc-ctc').value || 0) : solve('net', +$('#sc-net').value || 0);
    if(mode === 'ctc') $('#sc-net').value = r.net; else $('#sc-ctc').value = r.ctc;
    $('#sc-ctc').readOnly = mode !== 'ctc'; $('#sc-net').readOnly = mode === 'ctc';
    $('#sc-ctc-t').textContent = mode === 'ctc' ? 'Input' : 'Derived'; $('#sc-net-t').textContent = mode === 'ctc' ? 'Derived' : 'Input';
    $('#sc-ctc-a').textContent = `Annual: ₹${IN((+$('#sc-ctc').value || 0) * 12)}`;
    const row = (n, p, m, b) => `<tr${b ? ' class="sc-tot"' : ''}><td>${n}</td><td class="muted">${p || dash}</td><td class="r num">${m < 0 ? '−' : ''}₹${IN(Math.abs(m))}</td><td class="r num">${m < 0 ? '−' : ''}₹${IN(Math.abs(m) * 12)}</td></tr>`;
    $('#sc-earn').innerHTML = row('Basic Salary', `${(bp * 100).toFixed(1)}% of Gross`, r.basic) + row('HRA', `${(hp * 100).toFixed(1)}% of Basic`, r.hra) + row('Conveyance', '', conv) + row('Other Allowances', '', r.other) + row('Gross Pay', '', r.gross, 1);
    $('#sc-emp').innerHTML = row('Employer PF', pfOn ? '12.0% of Basic' : '', r.pf) + row('Employer ESI', r.esi ? '3.3% of Basic' : '', r.eEsi) + row('Total CTC', '', r.ctc, 1);
    $('#sc-ded').innerHTML = row('Employee PF', pfOn ? '12.0% of Basic' : '', r.pf) + row('Employee ESI', r.esi ? '0.8% of Basic' : '', r.wEsi) + (r.pt ? row('Professional Tax', '', r.pt) : '') + (lwf ? row('LWF (employee)', '', lwf) : '') + row('Total Deductions', '', -(r.pf + r.wEsi + r.pt + lwf), 1);
    $('#sc-nm').textContent = `₹${IN(r.net)}`; $('#sc-na').textContent = `Annual ₹${IN(r.net * 12)}`;
    const off = mode === 'ctc' ? r.ctc - (+$('#sc-ctc').value || 0) : 0;
    $('#sc-flags').innerHTML = `${r.esi ? '<span class="chip blue nodot">ESI charged</span>' : '<span class="chip na nodot">No ESI</span>'}${off ? ` <span class="chip watch nodot">CTC off by ₹${Math.abs(off)} (rounding)</span>` : ''}`; };
  if($('#sc-ctc')){ document.getElementById('view-hr-calc').addEventListener('input', calc); document.getElementById('view-hr-calc').addEventListener('change', calc); calc();
    $('#sc-print').addEventListener('click', () => { const n = $('#sc-cn').value.trim(); say(n ? `Offer breakup for ${n} is ready to print (printing is not wired in this mockup).` : 'Add the candidate\'s name first.'); if(!n) $('#sc-cn').focus(); }); }

  /* Referrals: same 7 applicants; referrers made up. */
  const RF = CAND.map((c, i) => ({c, by:['Tariq Hussain','Pawan Dubey','Jaswant Khan','Ramesh Rawat','Vivek Gupta','Vivek Gupta','Sunil Joshi'][i], code:['MVR09033','IHPL9390','IHPL9896','IHPL9169','IHPL9853','IHPL9853','IHPL9874'][i],
    bp:['Koksar Luxuria','Mcleodganj Select','Ranthambore','Mussoorie Select','Udaipur Luxuria','Udaipur Luxuria','Udaipur Select Haridasji'][i], st:'Submitted'}));
  let rfF = 'All';
  const rfRender = () => { const b = $('#rf-b'); if(!b) return; const list = RF.filter(r => rfF === 'All' || r.st === rfF);
    b.innerHTML = list.length ? list.map(r => { const i = RF.indexOf(r); return `<tr><td><span class="nm">${esc(r.c.n)}</span><small class="hr-s num">${r.c.ph}</small></td><td>${esc(r.by)}<small class="hr-s">${r.code} · ${esc(r.bp)}</small></td><td>${r.c.role ? esc(r.c.role) : dash}<small class="hr-s">${r.c.st}</small></td><td><span class="chip ${r.st === 'Closed' ? 'na' : 'blue'} nodot">${r.st}</span></td><td>${dash}</td>
      <td>${r.st === 'Closed' ? dash : `<span class="rf-a"><a class="link" href="#hr-cand">Link</a><button class="link hr-lnk" type="button" data-rfc="${i}">Close</button></span>`}</td></tr>`; }).join('')
      : `<tr><td colspan="6"><div class="mt-empty">No referrals in ${esc(rfF)}.</div></td></tr>`;
    const n = RF.filter(r => r.st === 'Submitted').length; const sb = document.querySelector('.rf-seg [data-rf="Submitted"]'); if(sb) sb.textContent = `Submitted · ${n}`; };
  if($('#rf-b')){ rfRender(); document.getElementById('view-hr-refs').addEventListener('click', e => { const f = e.target.closest('[data-rf]'); if(f){ rfF = f.dataset.rf; setTimeout(rfRender, 0); return; }
    const c = e.target.closest('[data-rfc]'); if(c){ const r = RF[+c.dataset.rfc]; r.st = 'Closed'; rfRender(); say(`Referral for ${r.c.n} closed.`); } }); }

  /* Hiring Analytics */
  if($('#ha-fun')){ const F = [['Applied',7,'100%'],['Shortlisted',0,'0%'],['Interviewed',0,'-'],['Selected',0,'-'],['Offered',0,'-'],['Joined',0,'-']];
    $('#ha-fun').innerHTML = F.map(([s, n, p]) => `<div class="ha-fr"><span>${s}</span><i><b style="width:${n ? Math.round(n / 7 * 100) : 0}%"></b></i><em class="num">${n}</em><small class="num">${p}</small></div>`).join('');
    const LO = [['Housekeeping Associate 2','Rishikesh Riverside',206],['Supervisor','Rishikesh Riverside',206],['Steward','Rishikesh Riverside',206],['Senior Steward','Udaipur Select Haridasji',206],['Commi I','Udaipur Select Haridasji',206],
      ['Deputy AGM','Udaipur Select Haridasji',206],['Steward','Udaipur Select Haridasji',206],['Associate','Udaipur Select Haridasji',206],['Associate','Udaipur Select Haridasji',206],['Deputy AGM','Nainital Select',187]];
    $('#ha-lo').innerHTML = LO.map(r => `<tr><td><span class="nm">${r[0]}</span><small class="hr-s">Operations</small></td><td>${r[1]}</td><td><span class="chip act nodot">Open</span></td><td class="r num">${r[2]}d</td></tr>`).join(''); }

  /* Who is waiting (Uniform Allotment): sample rows for Gokarna Luxuria. */
  const UW = [['Neeraj Pal','Steward','12 Sep 2026',5,81,'Pending',0],['Kavita Gaonkar','Associate','28 Aug 2026',4,96,'Pending',0],['Sameer Kudtarkar','Commi III','05 Oct 2026',5,58,'Pending',0],
    ['Lata Harmalkar','Housekeeping Associate','14 Oct 2026',4,49,'Pending',0],['Prakash Naik','Executive','01 Jul 2026',5,0,'Allotted',4850,'01 Jul 2027'],['Deepa Shet','Associate','16 Jul 2026',4,0,'Allotted',3620,'16 Jul 2027'],['Ganesh Bhat','Security Guard','03 Nov 2026',3,29,'Pending',0]];
  let uwF = 'All';
  const uwRender = () => { const b = $('#uw-b'); if(!b) return; const q = $('#uw-q').value.trim().toLowerCase();
    const list = UW.filter(r => (uwF === 'All' || r[5] === uwF) && (!q || (r[0] + ' ' + r[1]).toLowerCase().includes(q))).sort((a, b) => b[4] - a[4]);
    b.innerHTML = list.length ? list.map(r => `<tr><td><span class="nm">${esc(r[0])}</span></td><td>${esc(r[1])}</td><td class="num">${r[2]}</td><td class="r num">${r[3]}</td><td class="r num">${r[4] ? r[4] + 'd' : dash}</td><td><span class="chip ${r[5] === 'Pending' ? 'watch' : 'good'} nodot">${r[5]}</span></td><td class="r num">${r[6] ? '₹' + IN(r[6]) : dash}</td><td class="num">${r[7] || dash}</td></tr>`).join('')
      : `<tr><td colspan="8"><div class="mt-empty">No allotments match.</div></td></tr>`;
    const p = UW.filter(r => r[5] === 'Pending').length; $('#uw-k').textContent = `Pending ${p} · Allotted ${UW.length - p} · Expiring ≤30d 0`; $('#uw-val').textContent = '₹' + IN(UW.reduce((s, r) => s + r[6], 0)); };
  if($('#uw-b')){ uwRender(); $('#uw-q').addEventListener('input', uwRender); document.getElementById('view-hr-uwait').addEventListener('click', e => { const f = e.target.closest('[data-uw]'); if(f){ uwF = f.dataset.uw; setTimeout(uwRender, 0); } }); }

  /* Uniform Masters, Element counts: groups as on live; the Front Office table is open by default. */
  const UG = [['F&B Production',3],['F&B Production (Kitchen)',33],['F&B Service',56],['Front Office',34],['GM Operations',12],['Housekeeping & KST',35],['Maintenance / Security / Driver',21],['Management',3]];
  const FO_COLS = [['Koti / Waistcoat',2],['Name Tag',3],['Pant',1],['Polo T-Shirt',1],['Shirt (FS Chinese Collar)',1],['Shirt (Full Sleeve)',1],['Shoes',3],['Trouser',2]];
  const FO_ROWS = ['Bell Boy','Community Manager','Front Desk Associate','Front Desk Executive','Front Desk Manager','Front Office / Community Staff'];
  if($('#um-g')){ $('#um-g').innerHTML = UG.map(([g, n]) => `<details class="um-d"${g === 'Front Office' ? ' open' : ''}><summary><b>${esc(g)}</b><span class="muted">Hostel · Luxuria · Select</span><span class="um-n">${n} designations</span></summary>
      ${g === 'Front Office' ? `<div class="tbl-wrap"><table class="compact um-t"><thead><tr><th>Designation</th>${FO_COLS.map(c => `<th class="r">${esc(c[0])}<small class="hr-s">default ${c[1]}</small></th>`).join('')}</tr></thead><tbody>${FO_ROWS.map(d => `<tr><td><span class="nm">${d}</span><small class="hr-s">Hostel Front Office</small></td>${['', '1', '2', '2', '', '', '1', ''].map(v => `<td class="r num">${v || dash}</td>`).join('')}</tr>`).join('')}</tbody></table></div><p class="mt-note">6 of the 34 designations, as on live.</p>`
        : '<p class="mt-note um-nc">This group\'s table was not opened in the live capture.</p>'}</details>`).join(''); }

  /* Internal Audits: as on live, auditor name made up. */
  const AU = [['Rishikesh Select','10 Nov','Draft','64.47%',176,97,38],['Goa Luxuria','10 Nov','Draft','',0,0,0],['Goa Luxuria','27 Oct','Submitted','58.42%',163,116,32],['Nainital Select','28 Sep','Submitted','51.79%',130,121,60],
    ['Rishikesh Riverside','11 Aug','Submitted','47.47%',122,135,54],['Rishikesh Select Mohanchatti','6 Aug','Submitted','58.49%',155,110,46],['Udaipur Luxuria','2 Jul','Submitted','64.71%',154,84,73],
    ['Udaipur Select Haridasji','1 Jul','Submitted','62.26%',160,97,54],['Udaipur Verandah','30 Jun','Submitted','65.91%',174,90,47],['Jaipur Hostel','18 May','Submitted','60%',186,124,61]];
  if($('#au-b')) $('#au-b').innerHTML = AU.map(r => `<tr><td><span class="nm">${r[0]}</span></td><td class="num">${r[1]}</td><td>Rohit Bansal</td><td><span class="chip ${r[2] === 'Draft' ? 'watch' : 'good'} nodot">${r[2]}</span></td><td class="r num">${r[3] || dash}</td><td class="r num ok">${r[4]}</td><td class="r num bad">${r[5]}</td><td class="r num">${r[6]}</td><td class="r num">0</td><td><button class="link hr-lnk" type="button" data-nd="Audit report">Open <svg class="i"><use href="#arrow"/></svg></button></td></tr>`).join('');
})();

