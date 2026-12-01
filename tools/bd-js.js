/* ---------- BD Control Center pages, one view per live page (read from the live app, 1 Dec 2026; people masked, lead contacts and brokers made up) ---------- */
(() => {
  if(!$('#view-bd-overview')) return;
  const say = m => { let t = $('#toast'); if(!t){ t = document.createElement('div'); t.id='toast'; t.className='toast'; t.setAttribute('role','status'); document.body.appendChild(t); }
    t.innerHTML = `<span>${esc(m)}</span>`; t.hidden = false; clearTimeout(t._h); t._h = setTimeout(() => t.hidden = true, 3500); };
  const dash = '<span class="na">-</span>';
  const td = (v, c='') => `<td${c ? ` class="${c}"` : ''}>${v === '' || v == null ? dash : v}</td>`;
  const n = (v, c='') => td(v === '' || v == null ? '' : v, 'r num' + (c ? ' ' + c : ''));
  const fill = (sel, html) => document.querySelectorAll(sel).forEach(e => e.innerHTML = html);
  const fmt = v => Number(v).toLocaleString('en-IN');
  const views = [...document.querySelectorAll('.bdmv')];

  /* shared: generic "not designed" buttons, data-msg forms, period segments */
  views.forEach(v => {
    v.addEventListener('click', e => { const b = e.target.closest('[data-nd]'); if(!b) return; e.preventDefault(); say(`The ${b.dataset.nd} has not been designed yet.`); });
    v.addEventListener('submit', e => { const f = e.target; if(!f.dataset.msg) return; e.preventDefault(); say(f.dataset.msg); });
    v.querySelectorAll('.bdm-per').forEach(sg => sg.addEventListener('click', e => { const b = e.target.closest('button'); if(!b) return;
      sg.querySelectorAll('button').forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); });
      if(b.textContent !== 'All time') say('Only the All time figures were captured, so the numbers stay the same.'); }));
  });

  /* ---------- Team measurement matrix (Overview and Team Performance) ---------- */
  const pace = (t, cls) => `<span class="chip ${cls}">${t}</span>`;
  const TM_H = `<tr><th>BD</th><th>Today<small>5 new leads</small></th><th>New leads<small>5/day · 100/mo</small></th><th>Qualified leads<small>2/day · 45/mo</small></th><th>Lease agreement<small>1/mo</small></th><th>Management contracts<small>1/mo</small></th><th>Franchise contracts<small>1/mo</small></th><th>MaxUp contract<small>2/mo</small></th></tr>`;
  const cell = (v, p) => `<td><span class="bdm-cell"><b>${v}</b>${p || ''}</span></td>`;
  const z = () => pace('0%', 'na nodot');
  const TM = [['Employee 43', '4 / 5', ['4 / 100', pace('on pace', 'good')], ['0 / 45', pace('behind by 2', 'act')], '0 / 1', '0 / 1', '0 / 1', '0 / 2'],
    ['Employee 54', '0 / 5', ['0 / 100', pace('behind by 4', 'act')], ['0 / 45', pace('behind by 2', 'act')], '0 / 1', '0 / 1', '0 / 1', '0 / 2']];
  const tmRow = (r, tot) => `<tr${tot ? ' class="bdm-totr"' : ''}><td>${r[0]}</td>${cell(r[1])}${cell(r[2][0], r[2][1])}${cell(r[3][0], r[3][1])}${r.slice(4).map(v => cell(v, z())).join('')}</tr>`;
  document.querySelectorAll('.bdm-tm').forEach(t => { t.tHead.innerHTML = TM_H;
    t.tBodies[0].innerHTML = TM.map(r => tmRow(r)).join('') + tmRow(['Team total<small>2 people · target x 2</small>', '4 / 10', ['9 / 200', pace('on pace', 'good')], ['0 / 90', pace('behind by 3', 'act')], '0 / 2', '0 / 2', '0 / 2', '0 / 4'], true); });

  /* ---------- Overview ---------- */
  const mix = (sel, rows) => { const max = Math.max(...rows.map(r => r[1]));
    fill(sel, rows.map(([k, v]) => `<div><span>${esc(k)}</span><b class="num">${fmt(v)}</b><i class="mt-bar"><s style="width:${Math.max(1, Math.round(v / max * 100))}%"></s></i></div>`).join('')); };
  mix('#bdo-stage', [['New Lead', 482], ['Prospecting', 13], ['Deal Discussion', 6], ['Contract Signing', 2], ['Pre-Live', 2], ['Launching', 1]]);
  mix('#bdo-src', [['Instagram', 178], ['Website', 103], ['Facebook', 91], ['Broker', 69], ['Direct', 65]]);
  mix('#bdo-prod', [['Max Up', 369], ['Fixed Lease', 78], ['Franchise', 43], ['Management Contract', 12], ['Only Marketing Support', 2]]);
  fill('#bdo-lb', [['Employee 43', 322, '0%', 261], ['Employee 46', 40, '4%', 40], ['Employee 74', 38, '0%', 38], ['Employee 54', 10, '18%', 5]]
    .map(r => `<tr>${td(r[0])}${n(r[1])}${n(r[2])}${n(r[3], 'bdm-bad')}</tr>`).join(''));
  fill('#bdo-pri', [['Rishikesh UTR Country Inn', 'LEAD-2609-017 · New Lead'], ['Bangalore 38 Room HSR', 'LEAD-2610-121 · New Lead'], ['Towns End Moti Doongri Road', 'LEAD-2608-007 · Deal Discussion'],
    ['Rishikesh Hostel - Country Inn Smart Stays', 'LEAD-2610-036 · New Lead'], ['Ananda Greens - Vrindavan', 'LEAD-2609-092 · New Lead']]
    .map(r => `<div><b>${esc(r[0])}</b><small>${r[1]}</small><span class="chip act">Stale</span></div>`).join(''));
  fill('#bdo-pe', [['Hotel Mivaante', 'PE-2026-0127', '₹92.29 L'], ['Vrindavan 20 UTR', 'PE-2026-0125', '₹36.16 L'], ['The Badra Kumbhalgarh', 'PE-2026-0129', '₹74.29 L'], ['HHW', 'PE-2026-0131', '₹55.14 L']]
    .map(r => `<div><b>${esc(r[0])}</b><small>${r[1]} · Location pending</small><span class="chip na">Draft</span><em>ROI 0% · Profit ${r[2]}</em></div>`).join(''));
  fill('#bdo-ic', [['Hotel Royal Aravali', 'LEAD-2609-124', '0/0', 'Draft'], ['Sariska Tiger Heaven', 'LEAD-2609-172', '0/64', 'Submitted'], ['Kutani Bagh Sariska', 'LEAD-2608-099', '0/64', 'Draft'],
    ['Tiaraa Lite - A Ganges Retreat', 'LEAD-2609-024', '0/0', 'Submitted'], ['Vanam- Sasan Gir 22', 'LEAD-2608-091', '0/64', 'Draft'], ['Vanam- Sasan Gir 22', 'LEAD-2608-091', '0/64', 'Submitted'],
    ['Kutani Bagh Sariska', 'LEAD-2608-099', '0/64', 'Submitted'], ['Chances Resort and Casino', 'LEAD-2608-104', '0/64', 'Submitted'], ['Aureva Rajbagh Retreat kukas', 'LEAD-2608-074', '0/64', 'Submitted'],
    ['Mansarovar - 28', 'LEAD-2608-067', '0/64', 'Draft'], ['Under Construction Kempty Village', 'LEAD-2608-044', '0/64', 'Submitted'], ["BUR'dera - A Boutique Hotel", 'LEAD-2608-058', '0/64', 'Draft'],
    ['Country Inn', 'LEAD-2608-019', '0/0', 'Draft'], ['Jaipur 55 rooms', 'LEAD-2608-008', '0/64', 'Draft']]
    .map(r => `<tr>${td(esc(r[0]))}${td(r[1])}${n(r[2])}${td(`<span class="chip ${r[3] === 'Draft' ? 'na' : 'good'}">${r[3]}</span>`)}</tr>`).join(''));
  const oSeg = $('#bdo-seg');
  oSeg.addEventListener('click', e => { const b = e.target.closest('button'); if(!b) return;
    oSeg.querySelectorAll('button').forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); });
    const desk = b.dataset.v === 'desk', box = $('#bdo-desk'), pair = box.parentElement;
    [...document.querySelectorAll('#view-bd-overview .bdm-lead>*'), $('#view-bd-overview .bdm-kl')].forEach(x => x.hidden = desk && x !== pair);
    [...pair.children].forEach(x => x.hidden = desk && x !== box);
    pair.classList.toggle('bdm-one', desk); });
  $('#bdo-per').addEventListener('change', () => say('Only the All time figures were captured, so the numbers stay the same.'));

  /* ---------- Pipeline Kanban ---------- */
  /* [title, location, contact or broker, isBroker, deal type, % complete, days in stage, starred] */
  const FL = 'Fixed Lease';
  const STAGES = [
    ['New Lead', 474, [['Premium Hostel · Siliguri', 'Siliguri · West Bengal', 'Kabir Sen', 0, 'Franchise', 0, 77], ['Great Himalayan Hikes Homestay Shangarh', 'Kullu · Himachal Pradesh', 'Dev Rana', 0, 'Franchise', 0, 3],
      ['Under-construction - Jorawar singh gate', 'Rajasthan', 'Rohan Mehra', 1, FL, 5, 119], ['Braj Villa 32 Rooms - Vrindavan', 'Vrindavan', 'Alok Tandon', 0, 'Franchise', 40, 147, 1],
      ['Motera Stadium - Under construction BTS', 'Ahmedabad · Gujarat', 'Nisha Parekh', 1, FL, 20, 128], ['Auralia - Bhalon Jim Corbett', 'Jim Corbett', 'Karan Bisht', 1, FL, 20, 137],
      ['Dwarka under construction - 54', 'Dwarka', 'Paresh Vora', 1, FL, 25, 129], ['SG highway under-construction -54', 'Ahmedabad', 'Nisha Parekh', 1, FL, 15, 128],
      ['Hotel Padmawati Palace', 'Jaipur', 'Vivek Bhandari', 0, 'Max Up', 0, 76], ['Luxury Hotel · Pune', 'Pune · Maharashtra', 'Sahil Deshmukh', 0, 'Franchise', 0, 56],
      ['Sariska Safari Lodge', 'Sariska · Rajasthan', 'Kamal Rathi', 0, FL, 0, 68], ['CALUX Joia Do Mar Resort', 'North Goa · Goa', 'Vikram Chauhan', 1, FL, 0, 110],
      ['Premium Hostel · Sonipat', 'Sonipat · Haryana', 'Tarun Malik', 0, 'Invest in Moustache', 0, 98], ['Hotel Trimurti - Ayodhya', 'Ayodhya', 'Rohan Mehra', 1, 'Revenue Share', 0, 97],
      ["HomeInn Bed'z", 'Agra · Uttar Pradesh', 'Naveen Goel', 0, 'Only Marketing Support', 0, 84], ['Aarav Khanna', '', 'Aarav Khanna', 0, 'Max Up', 0, 3]]],
    ['Qualify', 11, [['Vythiri Palace - Hotel in Vythiri, Wayanad', 'Old Vythiri · Kerala', 'Sameer Kulkarni', 1, FL, 0, 0], ['Hotel Kadamb Bagh', 'Alwar · Rajasthan', 'Arjun Rathore', 1, FL, 0, 0],
      ['New UTR - Gurgaon - 36', 'Gurgaon · Haryana', 'Sameer Kulkarni', 1, FL, 0, 13], ['New UTR - Noida - 33', 'Noida · Uttar Pradesh', 'Sameer Kulkarni', 1, FL, 0, 14],
      ['Viman Nagar MC', 'Pune', 'Tanvi Properties', 1, 'Management Contract', 0, 13], ['Oakwood Hamlet Resort - Shoghi', '', 'Ns2 Holidays', 1, FL, 0, 14],
      ['BTS Joshimath', 'Joshimath · Uttarakhand', 'Sameer Kulkarni', 1, FL, 0, 0], ['Bhimtal UTR', 'Bhimtal · Uttarakhand', 'Sameer Kulkarni', 1, FL, 0, 0],
      ['Hotel Royal Aravali', 'Udaipur · Rajasthan', 'Sameer Kulkarni', 1, FL, 0, 68], ['Ananda Greens - Vrindavan', 'Vrindavan · Uttar Pradesh', 'Sameer Kulkarni', 1, 'Franchise', 0, 67],
      ['Chikkamagaluru UTR - 48', 'Chikkamagaluru · Karnataka', 'Sameer Kulkarni', 1, FL, 0, 17]]],
    ['Financial Preparation', 8, [['Hotel Skyline Manali', 'Manali · Himachal Pradesh', 'Sameer Kulkarni', 1, FL, 0, 32], ['Nirvana Retreat - Leh', 'Leh · Ladakh', 'Tenzin Norbu', 1, FL, 0, 90],
      ['Vrindavan 20 UTR', 'Vrindavan · Uttar Pradesh', 'Sameer Kulkarni', 1, FL, 0, 14], ['Woodrock Hotel Manali', 'Manali · Himachal Pradesh', 'Rohan Mehra', 1, FL, 0, 14],
      ['Country Inn Tarika : South Goa', 'South Goa', 'Siddharth Rao', 1, FL, 20, 98], ['Sector 52 (32)', '', 'Harish Menon', 1, FL, 0, 72],
      ['Plaz Inn', 'Calangute · Goa', 'Employee 46', 1, FL, 0, 14], ['Aparna Towers Hyd', 'Hyderabad', 'Meera Iyer', 1, FL, 0, 15]]],
    ['Visits', 2, [['Lawrence Solitaire Resort - Nainital', 'Nainital', 'Karan Bisht', 1, FL, 0, 113], ['Neelams by the Glitz', 'North Goa · Goa', 'Ritu Malhotra', 1, FL, 10, 124]]],
    ['Panel Approval', 1, [['Kings Abode', 'Ranakpur · Rajasthan', 'Girish Purohit', 0, FL, 10, 115]]],
    ['Final Negotiation & Agreement', 1, [['Rishikesh UTR Country Inn', 'Rishikesh · Uttarakhand', 'Manav Gill', 1, FL, 0, 31]]],
    ['Signing', 2, [['Traverse Luxe hostel', 'South Goa · Goa', 'Neel Fernandes', 0, 'Franchise', 80, 124, 1], ['La-Hostel (Zostel) Leh', 'Leh', 'Imran Lone', 0, 'Franchise', 55, 93, 1]]],
    ['Post-Signing Completion', 1, [['Sisodia Bagh', 'Jaipur · Rajasthan', 'Narayan Real Estate', 1, FL, 100, 48, 1]]]];
  const DT = {'Max Up': 'blue', 'Fixed Lease': 'good', 'Franchise': 'watch', 'Management Contract': 'na', 'Revenue Share': 'na', 'Only Marketing Support': 'na', 'Invest in Moustache': 'na'};
  const card = c => `<article class="bdm-card" draggable="true" data-dt="${esc(c[4])}" data-q="${esc((c[0] + ' ' + c[1] + ' ' + c[2]).toLowerCase())}">
      <div class="t"><b>${esc(c[0])}</b><svg class="i bdm-star${c[7] ? ' on' : ''}" viewBox="0 0 24 24" role="img" aria-label="${c[7] ? 'Starred' : 'Not starred'}"><path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8-4.3-4.1 5.9-.9z"/></svg></div>
      <small>${c[1] ? esc(c[1]) : '-'}</small>
      <span class="ow">${c[3] ? `No owner contact · broker ${esc(c[2])}` : esc(c[2])}</span>
      <div class="ft"><span class="chip ${DT[c[4]] || 'na'} nodot">${esc(c[4])}</span><i title="${c[5]}% of checklist done"><s style="width:${c[5]}%"></s></i><em>${c[5]}% · ${c[6]}d</em></div></article>`;
  const board = $('#bdp-board');
  board.innerHTML = STAGES.map((s, i) => `<section class="bdm-col" data-i="${i}" aria-label="Stage ${i + 1}: ${esc(s[0])}"><header><small>Stage ${i + 1}</small><b>${esc(s[0])}</b><span class="chip na nodot num">${s[1]}</span></header>
      <div class="bdm-cards">${s[2].map(card).join('')}</div><div class="mt-empty" hidden>No card matches.</div></section>`).join('');
  const kf = () => { const q = $('#bdp-q').value.trim().toLowerCase(), dt = $('#bdp-dt').value;
    board.querySelectorAll('.bdm-col').forEach(col => { let k = 0;
      col.querySelectorAll('.bdm-card').forEach(c => { const show = (!q || c.dataset.q.includes(q)) && (!dt || c.dataset.dt === dt); c.hidden = !show; if(show) k++; });
      col.querySelector('.mt-empty').hidden = k > 0; }); };
  $('#bdp-q').addEventListener('input', kf);
  $('#bdp-f').addEventListener('submit', e => { e.preventDefault(); kf(); say('Search and Deal type filter the cards shown; the other filters are not wired.'); });
  let drag = null;
  board.addEventListener('dragstart', e => { drag = e.target.closest('.bdm-card'); if(drag) e.dataTransfer.effectAllowed = 'move'; });
  board.addEventListener('dragover', e => { const col = e.target.closest('.bdm-col'); if(!drag || !col) return; e.preventDefault();
    board.querySelectorAll('.bdm-col.drop').forEach(x => x !== col && x.classList.remove('drop')); col.classList.add('drop'); });
  board.addEventListener('dragleave', e => { const col = e.target.closest('.bdm-col'); if(col && !col.contains(e.relatedTarget)) col.classList.remove('drop'); });
  board.addEventListener('drop', e => { const col = e.target.closest('.bdm-col'); if(!drag || !col) return; e.preventDefault(); col.classList.remove('drop');
    const from = drag.closest('.bdm-col'); if(from === col) return;
    col.querySelector('.bdm-cards').prepend(drag);
    [[from, -1], [col, 1]].forEach(([c, d]) => { const b = c.querySelector('header .chip'); b.textContent = +b.textContent + d; });
    say(`Moved "${drag.querySelector('b').textContent}" to ${col.querySelector('header b').textContent} (mockup only, not saved).`); drag = null; kf(); });
  board.addEventListener('click', e => { const c = e.target.closest('.bdm-card'); if(c) say('The lead detail page has not been designed yet.'); });

  /* ---------- Stale Leads ---------- */
  const IDLE = [['LEAD-2606-002', 'Braj Villa 32 Rooms - Vrindavan', 'Vrindavan', 'Direct', 'Employee 46', 147], ['LEAD-2607-045', 'Under constructing - Barasi Jim Corbett 40', '', 'Broker', 'Employee 46', 139],
    ['LEAD-2607-011', 'Auralia - Bhalon Jim Corbett', 'Jim Corbett', 'Broker', 'Employee 46', 137], ['LEAD-2607-040', 'Private Villa · Bhimtal', 'Bhimtal · Uttarakhand', 'Website', 'Employee 43', 130],
    ['LEAD-2606-071', 'Pride hotel Srinagar', 'Srinagar · Delhi', 'Website', 'Employee 43', 130], ['LEAD-2607-058', 'Dwarka under construction - 54', 'Dwarka', 'Broker', 'Employee 46', 129],
    ['LEAD-2607-067', 'Motera Stadium - Under construction BTS', 'Ahmedabad · Gujarat', 'Broker', 'Employee 46', 128], ['LEAD-2607-055', 'SG highway under-construction -54', 'Ahmedabad', 'Broker', 'Employee 46', 128],
    ['LEAD-2607-066', 'Lion valley Resort - Sasan Gir 40', 'Sasan Gir', 'Broker', 'Employee 46', 127], ['LEAD-2607-073', 'Synnova Atmsphere - Vadodara', 'Vadodara · Gujarat', 'Broker', 'Employee 46', 127]];
  fill('#bdi-body', IDLE.map(r => `<tr><td class="bdm-cbc"><input type="checkbox" class="hr-cb" aria-label="Select ${r[0]}"></td>${td(r[0])}${td(`${esc(r[1])}<small>${r[2] ? esc(r[2]) : '-'}</small>`)}${td(r[3])}${td(r[4])}${n(r[5], 'bdm-bad')}</tr>`).join(''));
  const iSync = () => { const c = [...document.querySelectorAll('#bdi-body .hr-cb')], k = c.filter(x => x.checked).length;
    $('#bdi-n').textContent = k; $('#bdi-arc').disabled = !k; $('#bdi-all').checked = k === c.length; $('#bdi-all').indeterminate = k > 0 && k < c.length; };
  $('#bdi-all').addEventListener('change', e => { document.querySelectorAll('#bdi-body .hr-cb').forEach(x => x.checked = e.target.checked); iSync(); });
  $('#bdi-body').addEventListener('change', iSync);
  $('#bdi-arc').addEventListener('click', () => say(`Archiving ${$('#bdi-n').textContent} leads is not wired in this mockup.`));

  /* ---------- Brokers and Broker Leaderboard (broker names made up; live order kept) ---------- */
  const BR = [['Aisha Kapoor', 'AISH-K7Q2', 1, 0], ['Akash Bhatt', 'AKAS-3MZD', 2, 0], ['Advisure Hospitality Consultants', 'ADVI-VWL8', 0, 0], ['Vikram Chauhan', 'VIKR-8TJC', 11, 0],
    ['Alok Mishra', 'ALOK-P4XN', 2, 0], ['Anuj Kohli', 'ANUJ-6HRB', 0, 0], ['Pooja Saxena', 'POOJ-2LWE', 3, 0], ['Kavita Joshi', 'KAVI-9DFA', 5, 0], ['Rohan Mehra', 'ROHA-5GUV', 16, 0], ['Arvind Shetty', 'ARVI-Q1MS', 0, 0]];
  const conv = (l, w) => l ? (w / l * 100).toFixed(0) + '%' : '';
  const bRows = () => { const st = $('#bdb-st').value; const rows = BR.filter(() => st !== 'inactive');
    $('#bdb-body').innerHTML = rows.map(r => `<tr>${td(`<span class="nm">${esc(r[0])}</span>`)}${td('<span class="na">Hidden</span>')}${td(`<span class="bdm-id">${r[1]}</span>`)}${td('<span class="chip good">Active</span>')}${n(r[2])}${n(r[3])}${n(conv(r[2], r[3]))}<td class="r"><button class="btn-ghost" type="button" data-nd="Edit broker form"><svg class="i ic-s"><use href="#pen"/></svg>Edit</button></td></tr>`).join('')
      || `<tr><td colspan="8"><div class="mt-empty">No broker has this status.</div></td></tr>`;
    $('#bdb-n').textContent = st === 'inactive' ? '0 brokers' : '81 brokers'; };
  $('#bdb-st').addEventListener('change', bRows); bRows();
  const BDS = ['Employee 43', 'Employee 54', 'Employee 46', 'Employee 74'];
  const LB = [[0, 1, 0, 0, 1, ''], [1, 2, 0, 0, 2, ''], [2, 0, 0, 0, 0, ''], [3, 11, 3, 0, 8, 'Employee 43'], [4, 2, 0, 0, 2, ''], [5, 0, 0, 0, 0, 'Employee 43'], [6, 3, 3, 0, 0, ''], [7, 5, 3, 0, 1, 'Employee 43']];
  fill('#bdl-body', LB.map(r => `<tr>${td(esc(BR[r[0]][0]))}<td><select class="bdm-rel" aria-label="Relationship BD for ${esc(BR[r[0]][0])}"><option value="">Select...</option>${BDS.map(b => `<option${b === r[5] ? ' selected' : ''}>${b}</option>`).join('')}</select></td>${n(r[1])}${n(r[2])}${n(r[3])}${n(r[4])}${n('0.0%')}${n('')}${n('')}${td('<span class="chip good">Active</span>')}</tr>`).join(''));
  $('#bdl-body').addEventListener('change', e => { const s = e.target.closest('.bdm-rel'); if(s) say(`Relationship BD set to ${s.value || 'none'} (mockup only, not saved).`); });

  /* ---------- Source and Product Analytics ---------- */
  const SRC = [['Broker', 'BROKER', 207, 69, 0, 128, 0.0, 17, 20, 170, '', '', 113.53, 'Reject (22), Property / location unfit (10), no need (8)'],
    ['Website', 'DIRECT', 189, 103, 0, 82, 0.0, 24, 20, 145, '', '', 3.14, 'Low Standards (5), Not responding (4), test (3)'],
    ['Instagram', 'PAID_AD · PAID', 185, 178, 1, 5, 16.7, 47, 83, 55, '0d', '', '', 'Owner would not proceed with this property (1), Test (1), call done (1)'],
    ['Direct', 'DIRECT', 122, 65, 1, 54, 1.8, 3, 4, 115, '0d', '', 45.08, 'no need (29), Reject (4), Test'],
    ['Facebook', 'PAID_AD · PAID', 91, 91, 0, 0, 0.0, '', 61, 30, '', '', '', ''],
    ['Website Inquiry', 'WEBSITE', 18, 0, 0, 18, 0.0, '', '', 18, '', '', '', 'Property size and location (1), Not up to brand standards (1), No response from the owner (1)'],
    ['Referral', 'REFERRAL', 0, 0, 0, 0, 0.0, '', '', '', '', '', '', ''],
    ['Google Ads', 'PAID_AD · PAID', 0, 0, 0, 0, 0.0, '', '', '', '', '', '', '']];
  let sk = 2, sd = -1;
  const sRows = () => { const rows = [...SRC].sort((a, b) => { const x = a[sk] === '' ? -1 : a[sk], y = b[sk] === '' ? -1 : b[sk]; return (typeof x === 'string' ? x.localeCompare(y) : x - y) * sd; });
    $('#bds-body').innerHTML = rows.map(r => `<tr>${td(`<span class="nm">${r[0]}</span><small><span class="bdm-src">${r[1]}</span></small>`)}${n(r[2])}${n(r[3])}${n(r[4], r[4] ? 'bdm-ok' : '')}${n(r[5])}${n(r[6].toFixed(1) + '%')}${n(r[7])}${n(r[8])}${n(r[9])}${n(r[10])}${n(r[11])}${n(r[12] === '' ? '' : '₹' + r[12].toFixed(2) + ' Cr')}${td(r[13] ? esc(r[13]) : '', 'bdm-lr')}</tr>`).join(''); };
  sRows();
  $('#bds-tbl thead').addEventListener('click', e => { const th = e.target.closest('.rvm-sort'); if(!th) return; const k = +th.dataset.k;
    sd = k === sk ? -sd : (k === 0 ? 1 : -1); sk = k;
    document.querySelectorAll('#bds-tbl .rvm-sort').forEach(x => { x.classList.toggle('on', x === th); x.classList.toggle('up', x === th && sd === 1); }); sRows(); });
  fill('#bdpr-body', [['Max Up', 452, 369, 2, 79, '2.5%', 60, 154, 238, 'Employee 43'], ['Fixed Lease', 242, 78, 0, 154, '0.0%', 20, 20, 202, 'Employee 43'], ['Franchise', 73, 43, 0, 27, '0.0%', 7, 9, 57, 'Employee 46'],
    ['Management Contract', 33, 12, 0, 19, '0.0%', 4, 4, 25, 'Employee 46'], ['Revenue Share', 4, 1, 0, 3, '0.0%', '', '', 4, 'Employee 54'], ['Only Marketing Support', 4, 2, 0, 2, '0.0%', '', 1, 3, 'Employee 46'],
    ['Invest in Moustache', 4, 1, 0, 3, '0.0%', '', '', 4, 'Employee 46']]
    .map(r => `<tr>${td(`<span class="nm">${r[0]}</span>`)}${n(r[1])}${n(r[2])}${n(r[3], r[3] ? 'bdm-ok' : '')}${n(r[4])}${n(r[5])}${n(r[6])}${n(r[7])}${n(r[8])}${n('')}${n('')}${td(r[9])}</tr>`).join(''));

  /* ---------- Team Performance ---------- */
  fill('#bdt-act', [['1', 'Employee 54', 93, 40, 10, 114, 10, 0, '0.0%', 6, '18%'], ['2', 'Employee 43', 99, 482, 109, 389, 322, 0, '0.0%', 261, '0%']]
    .map(r => `<tr>${td(`<span class="nm"><span class="chip ${r[0] === '1' ? 'watch' : 'na'} nodot">#${r[0]}</span> ${r[1]}</span><small>Active</small>`)}${n(r[2])}${n(r[3])}${n(r[4])}${n(r[5])}${n(r[6])}${n(r[7])}${n(r[8])}${n('')}${n(r[9], 'bdm-bad')}${n(r[10])}</tr>`).join(''));
  const tot = rows => rows.map(r => `<tr>${td(r[0])}${r.slice(1).map(v => n(fmt(v))).join('')}</tr>`).join('');
  fill('#bdt-stage', tot([['Employee 54', 73, 20, 19, 0, 1, 1, 114], ['Employee 43', 348, 11, 23, 6, 1, 0, 389], ['Org total', 544, 67, 85, 10, 4, 1, 711]]));
  fill('#bdt-rec', tot([['Employee 54', 0, 0, 10, 1, 101, 2, 114], ['Employee 43', 1, 0, 10, 1, 77, 300, 389], ['Org total', 1, 0, 21, 2, 338, 349, 711]]));
  fill('#bdt-age', tot([['Employee 54', 0, 6, 1, 8, 34, 65, 114], ['Employee 43', 46, 12, 3, 160, 101, 67, 389], ['Org total', 46, 18, 4, 168, 183, 292, 711]]));

  /* ---------- BD Settings ---------- */
  document.querySelectorAll('#view-bd-settings .bdm-pool input').forEach(c => c.addEventListener('change', () => {
    const chip = c.closest('label').querySelector('.chip'); chip.className = c.checked ? 'chip good' : 'chip na nodot'; chip.textContent = c.checked ? 'In pool' : 'Not in pool';
    say(`${c.closest('label').querySelector('b').textContent} ${c.checked ? 'added to' : 'removed from'} the round-robin pool (mockup only).`); }));
  $('#bdst-th').addEventListener('submit', e => { e.preventDefault(); const v = +e.target.querySelector('input').value;
    say(v >= 1 ? `Stale-lead threshold set to ${v} days (mockup only, not saved).` : 'Enter a number of days of 1 or more.'); });
  const H10 = ['Signing Fee', 'Refundable Security Deposit', 'Onboarding Fee', 'Marketing Fee', 'Photoshoot', 'Pre-Launch Charges', 'Launch Fee', 'Brand Fee', 'Business Development Fee', 'Others'];
  const heads = (k) => H10.slice(0, k).map((h, i) => [(i + 1) * 10, h, 1]).concat(k < 10 ? [[100, 'Others', 1]] : []);
  const HEADS = [['Max Up', heads(10)], ['Fixed Lease', heads(10)], ['Revenue Share', heads(10)], ['Management Contract', heads(10)], ['Franchise', heads(7)], ['Only Marketing Support', []], ['Invest in Moustache', []]];
  const hRender = () => { $('#bdst-heads').innerHTML = HEADS.map(([p, hs], pi) => `<div class="bdm-hd" data-p="${pi}"><header><b>${esc(p)}</b><span class="chip ${hs.some(h => h[2]) ? 'good' : 'na nodot'}">${hs.filter(h => h[2]).length} active</span></header>
      ${hs.length ? `<ol>${hs.map((h, i) => `<li class="${h[2] ? '' : 'off'}"><em>${h[0]}</em><span>${esc(h[1])}</span><button class="link" type="button" data-h="${i}">${h[2] ? 'Deactivate' : 'Activate'}</button></li>`).join('')}</ol>` : '<div class="mt-empty">No heads yet.</div>'}
      <form novalidate><input placeholder="New head label" aria-label="New head label for ${esc(p)}"><button class="btn-ghost" type="submit"><svg class="i ic-s"><use href="#plus"/></svg>Add</button></form></div>`).join(''); };
  hRender();
  $('#bdst-heads').addEventListener('click', e => { const b = e.target.closest('[data-h]'); if(!b) return; const h = HEADS[+b.closest('.bdm-hd').dataset.p][1][+b.dataset.h]; h[2] = h[2] ? 0 : 1; hRender(); });
  $('#bdst-heads').addEventListener('submit', e => { e.preventDefault(); const f = e.target, v = f.querySelector('input').value.trim(); if(!v){ say('Type a head label first.'); return; }
    const hs = HEADS[+f.closest('.bdm-hd').dataset.p][1]; hs.push([hs.length ? Math.max(...hs.map(h => h[0])) + 10 : 10, v, 1]); hRender(); say(`"${v}" added (mockup only, not saved).`); });

  /* ---------- Stage Templates ---------- */
  fill('#bdsg-body', [[1, 'New Lead', 'Assigned BD', 7, 7, ''], [2, 'Qualify', 'Employee 80 only', 3, 3, 'qualify'], [3, 'Financial Preparation', 'BD + Revenue', 2, 2, 'evaluation'],
    [4, 'Visits', 'BD · property inspection report', 2, 0, 'inspection'], [5, 'Panel Approval', 'All departments, blocking', 0, 0, 'panel'], [6, 'Final Negotiation & Agreement', 'BD + Employee 80 · Legal drafts · dept visits', 8, 7, 'visits'],
    [7, 'Signing', 'BD · signed by founders', 6, 4, ''], [8, 'Post-Signing Completion', 'BD + Finance + Legal', 7, 5, '']]
    .map(r => `<tr>${n(r[0])}${td(`<span class="nm">${esc(r[1])}</span>`)}${td(esc(r[2]))}${n(r[3])}${n(r[4])}${td(r[5] ? `<span class="chip blue nodot">${r[5]}</span>` : '')}<td class="r"><button class="btn-ghost" type="button" data-nd="stage checklist editor">Edit items</button></td></tr>`).join(''));
  $('#bdsg-seg').addEventListener('click', e => { const b = e.target.closest('button'); if(!b) return;
    $('#bdsg-seg').querySelectorAll('button').forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); }); $('#bdsg-p').textContent = b.textContent;
    if(b.textContent !== 'Lease') say(`Only the Lease stages were captured; ${b.textContent} shows the same rows.`); });

  /* ---------- Stage Due Defaults ---------- */
  const PRI = ['Low', 'Normal', 'High', 'Urgent'];
  fill('#bdd-body', [[0, 'New Lead', '', 'Normal', 'BD · New Lead for {{property}}'], [1, 'Prospecting', 14, 'Normal', 'BD · Wrap up Prospecting for {{property}}'], [2, 'Deal Discussion', 7, 'Normal', 'BD · Close Deal Discussion for {{property}}'],
    [3, 'Contract Signing', 5, 'High', 'BD · Sign contract for {{property}}'], [4, 'Pre-Live', 7, 'High', 'BD · Pre-live checklist for {{property}}'], [5, 'Launching', 3, 'Urgent', 'BD · Launch {{property}}']]
    .map(r => `<tr>${n(r[0])}${td(`<span class="nm">${r[1]}</span>`)}<td><label class="bdm-cbl"><input type="checkbox" class="hr-cb" checked> Active</label></td><td><input class="n" type="number" min="0" value="${r[2]}" placeholder="Blank" aria-label="Days after ${r[1]} starts"></td><td><select aria-label="Priority for ${r[1]}">${PRI.map(p => `<option${p === r[3] ? ' selected' : ''}>${p}</option>`).join('')}</select></td><td><input class="w" value="${esc(r[4])}" aria-label="Task title for ${r[1]}"></td><td class="r"><button class="btn-solid" type="button" data-st="${r[1]}">Save</button></td></tr>`).join(''));
  $('#bdd-body').addEventListener('click', e => { const b = e.target.closest('[data-st]'); if(b) say(`${b.dataset.st} defaults saved (mockup only, not saved).`); });

  /* ---------- Meta Lead Filters ---------- */
  const ALLOW = [['Lead Form', '1123107203477526', 'Ranakpur Wedding B2B', 'B2B CRM', '', 'Employee 67', '27/10/2026'], ['Lead Form', '1439628667599984', 'Mohanchatti', 'B2B CRM', '', 'Employee 112', '23/10/2026']];
  const TO = ['BD pipeline', 'B2C CRM', 'B2B CRM'];
  const HINT = {'BD pipeline': 'Lands in the BD property-acquisition pipeline as an inbound lead.', 'B2C CRM': 'Lands in the B2C CRM as a guest enquiry.', 'B2B CRM': 'Lands in the B2B CRM as a New lead, source Meta Ads, given to the next present executive in the round robin.'};
  const aRender = () => { $('#bdmt-body').innerHTML = ALLOW.map((r, i) => `<tr>${td(r[0])}${td(`<span class="bdm-id">${r[1]}</span>`)}${td(esc(r[2]))}<td><span class="chip blue nodot">${r[3]}</span> <button class="link" type="button" data-ch="${i}">Change</button></td>${td(esc(r[4]))}${td(`${r[5]}<small>${r[6]}</small>`)}<td class="r"><button class="btn-ghost" type="button" data-rm="${i}">Remove</button></td></tr>`).join('')
      || `<tr><td colspan="7"><div class="mt-empty">No filters yet. Meta leads are not routed until one is added.</div></td></tr>`;
    $('#bdmt-n').textContent = ALLOW.length + (ALLOW.length === 1 ? ' filter' : ' filters'); };
  aRender();
  $('#bdmt-to').addEventListener('change', e => $('#bdmt-hint').textContent = HINT[e.target.value]);
  $('#bdmt-body').addEventListener('click', e => { const c = e.target.closest('[data-ch]'), r = e.target.closest('[data-rm]');
    if(c){ const row = ALLOW[+c.dataset.ch]; row[3] = TO[(TO.indexOf(row[3]) + 1) % 3]; aRender(); say(`${row[2]} now goes to ${row[3]} (mockup only).`); }
    if(r){ const row = ALLOW.splice(+r.dataset.rm, 1)[0]; aRender(); say(`${row[2] || row[1]} removed from the allowlist (mockup only).`); } });
  $('#bdmt-f').addEventListener('submit', e => { e.preventDefault(); const id = $('#bdmt-id').value.trim();
    if(!/^\d{6,}$/.test(id)){ say('Enter the Meta ID: the long number from Ads Manager or Business Suite.'); $('#bdmt-id').focus(); return; }
    ALLOW.unshift([$('#bdmt-t').value, id, $('#bdmt-l').value.trim(), $('#bdmt-to').value, $('#bdmt-no').value.trim(), 'You', 'today']); aRender(); e.target.reset(); $('#bdmt-hint').textContent = HINT['BD pipeline']; say('Filter added to the allowlist (mockup only).'); });
  const nc = '<span class="na">Not captured</span>';
  fill('#bdmt-wh', [['1 Dec, 11:14 am', 'Instagram', '', '', 'Sneha Arora', 'adset 52562808892311 · form 112310720347', 'B2B lead LD-2026-3025 to Employee 58'],
    ['1 Dec, 10:43 am', 'Instagram', 'BD pipeline', 'LEAD-2612-007', 'Rakesh Yadav', 'adset 52573445980911 · form 215248215870', ''],
    ['1 Dec, 10:18 am', 'Instagram', 'BD pipeline', 'LEAD-2612-004', 'Mahesh Gurjar', 'adset 52573445980911 · form 215248215870', ''],
    ['1 Dec, 12:13 am', 'Instagram', '', '', '', null, 'B2B lead LD-2026-3007'], ['30 Nov, 10:43 pm', 'Facebook', '', '', '', null, 'B2B lead LD-2026-3006'],
    ['30 Nov, 05:56 pm', 'Instagram', '', '', '', null, 'B2B lead LD-2026-3003'], ['30 Nov, 05:46 pm', 'Instagram', '', '', '', null, 'B2B lead LD-2026-3002'], ['30 Nov, 04:36 pm', 'Instagram', '', '', '', null, 'B2B lead LD-2026-2999']]
    .map(r => `<tr>${td(`<span class="nm">${r[0]}</span>`)}${td(`<span class="chip good">Accepted</span><small>${r[1]}</small>`)}${td(r[2])}${td(r[3])}${td(r[4] ? esc(r[4]) : (r[5] === null ? nc : ''))}${td(r[5] === null ? nc : `<span class="bdm-id">${r[5]}</span>`)}${td(r[6])}</tr>`).join(''));

  /* ---------- Department Approvers ---------- */
  const DEP = [['Revenue', 'Before LOI, at projection finalization', 'Can edit revenue numbers on the Property Evaluator.', [['Employee 52', 1, 0], ['Employee 72', 1, 1]]],
    ['Engineering', 'After LOI, before Final Agreement', 'View access on the entire lead.', [['Employee 76', 1, 1]]],
    ['Marketing', 'Before LOI', 'Edit access on the Marketing Calculator; view rest.', [['Employee 45', 1, 1]]],
    ['HR', 'Before LOI', 'Edit access on the Salaries tab; view rest.', [['Employee 79', 1, 1]]],
    ['B2B', 'Before LOI', 'View access on the entire lead.', [['Employee 45', 1, 1]]],
    ['Business Controller', '', '', [['Employee 72', 1, 1], ['Employee 71', 0, 1]]],
    ['Transformation', 'After LOI, before Final Agreement', 'Edit access on the Initial Investment (ROI tab); view rest.', [['Employee 57', 1, 1], ['Employee 44', 0, 1]]],
    ['Founder', '', '', [['Employee 80', 1, 1], ['Employee 71', 0, 1]]]];
  const PEOPLE = [...new Set(DEP.flatMap(d => d[3].map(a => a[0])))].sort((a, b) => +a.split(' ')[1] - +b.split(' ')[1]);
  const dRender = () => { $('#bdda-list').innerHTML = DEP.map((d, di) => `<section class="card panel bdm-dep" data-d="${di}"><header><h3>${esc(d[0])}</h3><span class="chip na nodot">${d[3].length} approver${d[3].length === 1 ? '' : 's'}</span></header>
      ${d[1] || d[2] ? `<dl>${d[1] ? `<dt>Timing</dt><dd>${esc(d[1])}</dd>` : ''}${d[2] ? `<dt>Access</dt><dd>${esc(d[2])}</dd>` : ''}</dl>` : ''}
      ${d[3].map((a, ai) => `<div class="bdm-ap${a[2] ? '' : ' off'}" data-a="${ai}"><b>${a[0]}</b>${a[1] ? '<span class="chip blue nodot">Primary</span>' : ''}${a[2] ? '' : '<span class="chip act nodot">Inactive</span>'}
        ${a[1] ? '<button class="btn-ghost" type="button" data-x="demote">Demote</button>' : '<button class="btn-ghost" type="button" data-x="primary">Make primary</button>'}<button class="btn-ghost" type="button" data-x="act">${a[2] ? 'Deactivate' : 'Activate'}</button><button class="btn-ghost" type="button" data-x="rm">Remove</button></div>`).join('') || '<div class="mt-empty">No approver yet.</div>'}
      <form novalidate><select aria-label="Employee for ${esc(d[0])}"><option value="">Pick an employee</option>${PEOPLE.map(p => `<option>${p}</option>`).join('')}</select><select class="s" aria-label="Role for ${esc(d[0])}"><option>Primary</option><option>Backup</option></select><button class="btn-ghost" type="submit"><svg class="i ic-s"><use href="#plus"/></svg>Add</button></form></section>`).join(''); };
  dRender();
  $('#bdda-list').addEventListener('click', e => { const b = e.target.closest('[data-x]'); if(!b) return; const d = DEP[+b.closest('.bdm-dep').dataset.d], a = d[3][+b.closest('.bdm-ap').dataset.a];
    if(b.dataset.x === 'demote') a[1] = 0; if(b.dataset.x === 'primary'){ d[3].forEach(x => x[1] = 0); a[1] = 1; } if(b.dataset.x === 'act') a[2] = a[2] ? 0 : 1;
    if(b.dataset.x === 'rm') d[3].splice(d[3].indexOf(a), 1); dRender(); say(`${d[0]} approvers updated (mockup only, not saved).`); });
  $('#bdda-list').addEventListener('submit', e => { e.preventDefault(); const f = e.target, d = DEP[+f.closest('.bdm-dep').dataset.d], [p, r] = [...f.querySelectorAll('select')].map(s => s.value);
    if(!p){ say('Pick an employee first.'); return; } if(d[3].some(a => a[0] === p)){ say(`${p} is already an approver for ${d[0]}.`); return; }
    if(r === 'Primary') d[3].forEach(x => x[1] = 0); d[3].push([p, r === 'Primary' ? 1 : 0, 1]); dRender(); say(`${p} added to ${d[0]} (mockup only).`); });

  /* ---------- Salary Role Defaults ---------- */
  const SR = [['Accommodation', 'GM', 100000, 1], ['Accommodation', 'AGM', 75000, 0], ['Accommodation', 'TOM', 50000, 2], ['Accommodation', 'FDM', 35000, 0], ['Accommodation', 'FDE', 30000, 2], ['Accommodation', 'FDA', 25000, 2],
    ['Accommodation', 'Housekeeping Supervisor', 25000, 1], ['Accommodation', 'Housekeeping', 18000, 6], ['Accommodation', 'Security Guard', 18000, 2], ['Accommodation', 'Driver', 20000, 2], ['Accommodation', 'Sales Manager', 40000, 1], ['Accommodation', 'Gardener', 10000, 1],
    ['F&B', 'Restaurant Manager (RM)', 35000, 1], ['F&B', 'Sr. Captain', 25000, 1], ['F&B', 'Captain', 20000, 0], ['F&B', 'Sr. Bartender', 25000, 0], ['F&B', 'Junior Bartender', 18000, 1], ['F&B', 'GSA', 16000, 4],
    ['F&B', 'Store Manager', 25000, 0], ['F&B', 'Banquet Manager', 40000, 1], ['F&B', 'Sales Manager', 40000, 0],
    ['Kitchen', 'Unit Head Chef', 50000, 1], ['Kitchen', 'Sous Chef', 35000, 1], ['Kitchen', 'CDP', 28000, 1], ['Kitchen', 'DCDP', 24000, 1], ['Kitchen', 'Commi 1', 22000, 0], ['Kitchen', 'Commi 2', 20000, 2],
    ['Kitchen', 'Commi 3', 16000, 3], ['Kitchen', 'Helper', 14000, 6], ['Kitchen', 'KST', 13000, 3], ['Kitchen', 'Intern JT/IT', 10000, 0]].map((r, i) => [...r, (i < 12 ? (i + 1) * 10 : i < 21 ? 210 + (i - 12) * 10 : 310 + (i - 21) * 10), 1]);
  let srDept = '';
  const rupee = v => '₹' + fmt(v);
  const srK = () => { const a = SR.filter(r => r[6]); const cost = a.reduce((s, r) => s + r[2] * r[3] * 12, 0), hc = a.reduce((s, r) => s + r[3], 0);
    $('#bdsr-k').innerHTML = `<div><small>Roles</small><b class="num">${SR.length}</b></div><div><small>Default headcount</small><b class="num">${hc}</b></div><div><small>Monthly cost</small><b class="num">${rupee(cost / 12)}</b></div><div><small>Annual cost</small><b class="num">${rupee(cost)}</b></div>`;
    $('#bdsr-n').textContent = SR.length + ' roles'; };
  const srRender = () => { $('#bdsr-body').innerHTML = SR.map((r, i) => (srDept && r[0] !== srDept) ? '' : `<tr data-i="${i}"><td><select data-f="0" aria-label="Department">${['Accommodation', 'F&B', 'Kitchen'].map(d => `<option${d === r[0] ? ' selected' : ''}>${esc(d)}</option>`).join('')}</select></td><td><input data-f="1" value="${esc(r[1])}" aria-label="Role"></td><td class="r"><input class="n" data-f="2" type="number" min="0" step="1000" value="${r[2]}" aria-label="Default salary for ${esc(r[1])}"></td><td class="r"><input class="n" data-f="3" type="number" min="0" value="${r[3]}" aria-label="Headcount for ${esc(r[1])}"></td><td class="r"><input class="n" data-f="4" type="number" min="0" value="${r[4]}" aria-label="Order"></td><td class="r num" data-c>${rupee(r[2] * r[3] * 12)}</td><td><label class="bdm-cbl"><input type="checkbox" class="hr-cb" data-f="5"${r[5] ? ' checked' : ''}> Active</label></td><td class="r"><button class="btn-ghost bdm-x" type="button" aria-label="Remove ${esc(r[1])}"><svg class="i ic-s"><use href="#x"/></svg></button></td></tr>`).join(''); srK(); };
  srRender();
  $('#bdsr-body').addEventListener('input', e => { const f = e.target.closest('[data-f]'); if(!f) return; const tr = f.closest('tr'), r = SR[+tr.dataset.i], k = +f.dataset.f;
    r[k] = k === 5 ? (f.checked ? 1 : 0) : (k >= 2 ? Math.max(0, +f.value || 0) : f.value); tr.querySelector('[data-c]').textContent = rupee(r[2] * r[3] * 12); srK(); });
  $('#bdsr-body').addEventListener('click', e => { const b = e.target.closest('.bdm-x'); if(!b) return; const r = SR.splice(+b.closest('tr').dataset.i, 1)[0]; srRender(); say(`${r[1]} removed (mockup only, not saved).`); });
  $('#bdsr-add').addEventListener('click', () => { SR.push([srDept || 'Accommodation', '', 0, 1, 999, 1]); srRender(); const ins = document.querySelectorAll('#bdsr-body input[data-f="1"]'); ins[ins.length - 1].focus(); });
  $('#bdsr-seg').addEventListener('click', e => { const b = e.target.closest('button'); if(!b) return; srDept = b.dataset.d;
    $('#bdsr-seg').querySelectorAll('button').forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); }); srRender(); });

  /* ---------- Inspection Questions ---------- */
  const SECS = [['Visit Details', 11], ['Reception & Lobby', 9], ['Basement', 7], ['Parking', 7], ['Staff Room', 8], ['Guard Cabin', 6], ['HK Store Room', 6], ['Linen Store', 6], ['Clock Room', 6], ['Garden Area', 5],
    ['Swimming Pool', 29], ['Changing Room', 17], ['Shower Area', 16], ['Common Space', 8], ['Main Entrance & Facade', 9], ['Building Condition', 28], ['Terrace', 16], ['Kitchen', 32], ['Guest Common Washroom', 7],
    ['Water Storage', 14], ['STP Plant', 4], ['Electrical Meter', 5], ['Hot Water', 10], ['Transformer', 5], ['Lightning Arrestor', 7], ['Diesel Generator', 11], ['Panel & Capacitor', 12], ['Lift', 19], ['Fire Safety', 16],
    ['CCTV', 11], ['Intercom', 3], ['WiFi', 7], ['Air Conditioners', 14], ['Porch & Security Equipment', 6], ['Electronic Door Locks', 4], ['TV', 11], ['Mini Fridge', 4], ['Exhaust Setup', 5], ['Dorm Rooms', 2],
    ['Private Rooms', 2], ['Linen', 5], ['Restaurant', 41], ['Buffet Setup', 7], ['Bar Setup', 9], ['F&B Equipment', 7], ['Restaurant Washroom', 17], ['Legal & Compliance', 26], ['Financial', 7], ['Competition', 5],
    ['Scope of Improvement', 4], ['Final Evaluation', 5]];
  const VQ = [['bdName', 'BD name?', 'text'], ['propName', 'Property registered name?', 'text'], ['bizModel', 'Business model?', 'choice'], ['location', 'Location / City?', 'text'], ['address', 'Full property address?', 'textarea'],
    ['propStage', 'Property stage?', 'choice'], ['constAge', 'Construction age?', 'number'], ['totalArea', 'Total area?', 'number'], ['numFloors', 'Number of floors?', 'number'], ['numKeys', 'Number of keys (rooms)?', 'number'],
    ['exteriorPhotos', 'Upload property exterior photos.', 'photos']];
  let sec = 0, qi = 0;
  const secR = () => { const q = $('#bdq-sq').value.trim().toLowerCase();
    $('#bdq-secs').innerHTML = SECS.map((s, i) => q && !s[0].toLowerCase().includes(q) ? '' : `<button type="button" data-s="${i}" class="${i === sec ? 'on' : ''}"><span>${esc(s[0])}</span><em>${i === 0 ? VQ.length : s[1]}</em></button>`).join('') || '<div class="mt-empty">No section matches.</div>'; };
  const qR = () => { $('#bdq-st').textContent = SECS[sec][0]; $('#bdq-sn').textContent = (sec === 0 ? VQ.length : SECS[sec][1]) + ' questions';
    $('#bdq-qs').innerHTML = sec === 0 ? VQ.map((q, i) => `<button type="button" data-q="${i}" class="${i === qi ? 'on' : ''}"><em>${i + 1}</em><b>${esc(q[1])}</b><small>${q[0]} · ${q[2]}</small></button>`).join('')
      : `<div class="mt-empty">The ${SECS[sec][1]} questions in this section were not captured from the live page.</div>`;
    const q = sec === 0 && VQ[qi]; ['#bdq-id', '#bdq-sec', '#bdq-tx', '#bdq-hint', '#bdq-skip'].forEach(s => $(s).disabled = !q); ['#bdq-ty', '#bdq-rq', '#bdq-up', '#bdq-dn', '#bdq-rm'].forEach(s => $(s).disabled = !q);
    $('#bdq-id').value = q ? q[0] : ''; $('#bdq-sec').value = q ? SECS[0][0] : ''; $('#bdq-tx').value = q ? q[1] : ''; $('#bdq-hint').value = ''; $('#bdq-skip').value = '';
    if(q) $('#bdq-ty').value = q[2]; $('#bdq-rq').value = 'Required'; };
  secR(); qR();
  $('#bdq-sq').addEventListener('input', secR);
  $('#bdq-secs').addEventListener('click', e => { const b = e.target.closest('[data-s]'); if(!b) return; sec = +b.dataset.s; qi = 0; secR(); qR(); });
  $('#bdq-qs').addEventListener('click', e => { const b = e.target.closest('[data-q]'); if(!b) return; qi = +b.dataset.q; qR(); });
  $('#bdq-tx').addEventListener('input', e => { if(sec === 0 && VQ[qi]){ VQ[qi][1] = e.target.value; const b = $(`#bdq-qs [data-q="${qi}"] b`); if(b) b.textContent = e.target.value; } });
  $('#bdq-ty').addEventListener('change', e => { if(sec === 0 && VQ[qi]){ VQ[qi][2] = e.target.value; qR(); } });
  const mv = d => { const j = qi + d; if(sec !== 0 || j < 0 || j >= VQ.length) return; [VQ[qi], VQ[j]] = [VQ[j], VQ[qi]]; qi = j; qR(); };
  $('#bdq-up').addEventListener('click', () => mv(-1)); $('#bdq-dn').addEventListener('click', () => mv(1));
  $('#bdq-rm').addEventListener('click', () => { if(sec !== 0 || !VQ[qi]) return; const q = VQ.splice(qi, 1)[0]; qi = Math.max(0, qi - 1); secR(); qR(); say(`"${q[1]}" removed (mockup only).`); });
  $('#bdq-ed').addEventListener('submit', e => e.preventDefault());
  $('#bdq-save').addEventListener('click', () => say('Saving creates the editable admin copy of the questionnaire (not saved in this mockup).'));
})();

