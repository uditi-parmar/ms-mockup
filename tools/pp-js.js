/* ---------- Founder approvals + My Portal pages (data read from the live app, 30 Nov 2026) ---------- */
(() => {
  const say = m => { let t = $('#toast'); if(!t){ t = document.createElement('div'); t.id='toast'; t.className='toast'; t.setAttribute('role','status'); document.body.appendChild(t); }
    t.innerHTML = `<span>${esc(m)}</span>`; t.hidden = false; clearTimeout(t._h); t._h = setTimeout(() => t.hidden = true, 3500); };
  const td = (v, c='') => `<td${c ? ` class="${c}"` : ''}>${v}</td>`;

  /* ID card and Change password live inside My profile (as on the live app): show that view and scroll to the section */
  const JUMP = {'mp-idcard':'idc-h', 'mp-password':'pw-h'};
  const jump = () => { const h = location.hash.slice(1); if(!JUMP[h]) return;
    $('#view-mp-profile').hidden = false; $('#view-'+h).hidden = true;
    const s = document.getElementById(JUMP[h]); if(s) s.closest('section').scrollIntoView({block:'start'}); };
  addEventListener('hashchange', () => setTimeout(jump, 0));
  addEventListener('load', () => setTimeout(jump, 0));

  /* Year / FY navigation: only the current year is in the captured data */
  document.querySelectorAll('.pp-yr button').forEach(b => b.addEventListener('click', () => say('Only the current ' + (b.parentElement.dataset.k === 'fy' ? 'financial year' : 'year') + ' is in this mockup.')));

  /* Holidays 2026 */
  const HOL = [['1 Jan','Thursday','New Year',1],['14 Jan','Wednesday','Makar Sankranti / Pongal',0],['26 Jan','Monday','Republic Day',1],['4 Mar','Wednesday','Holi',1],
    ['21 Mar','Saturday','EID-UL-Fitr',0],['27 May','Wednesday','EID-UL-Adha',0],['15 Aug','Saturday','Independence Day',1],['28 Aug','Friday','Raksha Bandhan',1],
    ['4 Sep','Friday','Janmashtami',0],['14 Sep','Monday','Ganesh Chaturthi',0],['2 Oct','Friday','Gandhi Jayanti',1],['20 Oct','Tuesday','Dussehra (Vijayadashmi)',1],
    ['9 Nov','Monday','Diwali',1],['10 Nov','Tuesday','Diwali',1],['25 Dec','Friday','Christmas',0]];
  const req = new Set();
  const drawHol = () => { $('#hol-body').innerHTML = HOL.map((h,i) => `<tr>${td(h[0],'num')}${td(h[1])}${td(`<span class="nm">${h[2]}</span>`)}${td(h[3] ? '<span class="chip good nodot">Compulsory</span>' : '<span class="chip watch nodot">Optional</span>')}${td('<span class="na">-</span>')}${td(h[3] ? '<span class="chip good">Auto</span>' : req.has(i) ? '<span class="chip watch">Requested</span>' : `<button class="btn-solid sm hol-req" type="button" data-i="${i}">Request</button>`)}</tr>`).join(''); };
  $('#hol-body').addEventListener('click', e => { const b = e.target.closest('.hol-req'); if(!b) return; req.add(+b.dataset.i); drawHol(); say(`Requested ${HOL[+b.dataset.i][2]} - it counts once approved.`); });
  drawHol();

  /* My shifts: week view, nothing assigned */
  let wk = new Date(2026, 10, 30);
  const f = d => `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
  const drawWeek = () => { const days = Array.from({length:7}, (_,i) => new Date(wk.getFullYear(), wk.getMonth(), wk.getDate()+i));
    $('#sh-range').textContent = f(days[0]) + ' - ' + f(days[6]);
    $('#sh-week').innerHTML = days.map(d => `<button type="button"><b>${['Sun','Mon','Tue','Wed','Thu','Fri','Sat'][d.getDay()]} - ${f(d).slice(5)}</b><em>Not assigned</em></button>`).join(''); };
  $('#sh-prev').addEventListener('click', () => { wk.setDate(wk.getDate()-7); drawWeek(); });
  $('#sh-next').addEventListener('click', () => { wk.setDate(wk.getDate()+7); drawWeek(); });
  $('#sh-week').addEventListener('click', e => { if(e.target.closest('button')) say('No shift is assigned on this day, so there is nothing to swap.'); });
  drawWeek();

  /* Regularization */
  const regs = [];
  const outDate = () => { const d = new Date($('#rg-date').value || '2026-11-30'); if($('#rg-night').checked) d.setDate(d.getDate()+1); $('#rg-outd').textContent = f(d); };
  $('#rg-mode').addEventListener('click', e => { const b = e.target.closest('button'); if(!b) return;
    $('#rg-mode').querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b));
    const man = b.dataset.v === 'man'; $('#rg-in').readOnly = !man; $('#rg-in-l').textContent = man ? 'manual' : 'recorded'; });
  $('#rg-night').addEventListener('change', outDate); $('#rg-date').addEventListener('change', outDate);
  $('#rg-f').addEventListener('submit', e => { e.preventDefault();
    const r = $('#rg-reason').value.trim(); if(!r){ $('#rg-reason').focus(); say('Add a reason before submitting.'); return; }
    if(regs.length >= 6){ say('All 6 regularizations for this month are used.'); return; }
    regs.push([$('#rg-date').value, 'Punch-time correction', $('#rg-in').value, $('#rg-out').value || '-', r]);
    $('#rg-body').innerHTML = regs.map(x => `<tr>${td(x[0],'num')}${td(x[1])}${td(x[2],'num')}${td(x[3],'num')}${td(esc(x[4]),'wrap')}${td('<span class="chip watch">Pending manager</span>')}</tr>`).join('');
    $('#rg-tw').hidden = false; $('#rg-empty').hidden = true; $('#rg-reason').value = '';
    $('#rg-used').textContent = `${regs.length} of 6 used this month`; $('#rg-used2').textContent = `${regs.length} of 6 regularizations used this month (${6-regs.length} left).`;
    say('Request sent to your manager for approval.'); });

  /* Expenses & travel */
  $('#ex-new').addEventListener('click', () => say('The new claim form has not been designed yet.'));
  const trips = [];
  $('#tr-bud').addEventListener('input', () => { const v = +$('#tr-bud').value || 0;
    $('#tr-who').textContent = v > 5000 ? 'Above the ₹5,000 limit - the Founder will approve.' : 'Within the ₹5,000 limit - Devanshu Ojha (department head) will approve.'; });
  $('#tr-f').addEventListener('submit', e => { e.preventDefault();
    const miss = [['#tr-dest','destination'],['#tr-dep','departure date'],['#tr-purp','purpose']].find(([s]) => !$(s).value.trim());
    if(miss){ $(miss[0]).focus(); say('Add the ' + miss[1] + '.'); return; }
    const v = +$('#tr-bud').value || 0;
    trips.push([$('#tr-dest').value.trim(), $('#tr-dep').value, $('#tr-ret').value || '-', v ? '₹' + v.toLocaleString('en-IN') : '-', v > 5000 ? 'Founder' : 'Devanshu Ojha']);
    $('#tr-body').innerHTML = trips.map(t => `<tr>${td(esc(t[0]))}${td(t[1],'num')}${td(t[2],'num')}${td(t[3],'r num')}${td(t[4])}${td('<span class="chip watch">Pending approval</span>')}</tr>`).join('');
    $('#tr-tw').hidden = false; $('#tr-empty').hidden = true; $('#tr-f').reset(); say('Travel request submitted.'); });

  /* Assets, referrals, resignation */
  $('#as-print').addEventListener('click', () => say('Printing is not part of this mockup.'));
  $('#rf-new').addEventListener('click', () => say('The referral form has not been designed yet.'));
  $('#rs-f').addEventListener('submit', e => { e.preventDefault(); say('Resignations are not submitted from this mockup.'); });
})();

