/* ---------- fix65: HR / Exits & F&F / Exit Report matched to live (read 2 Dec 2026): joiners & exits list + exits by month per property ---------- */
(() => {
  const V = document.getElementById('view-hr-exitrep'); if(!V) return;
  const $ = s => V.querySelector(s);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const say = m => { let t = document.getElementById('toast'); if(!t){ t = document.createElement('div'); t.id='toast'; t.className='toast'; t.setAttribute('role','status'); document.body.appendChild(t); }
    t.innerHTML = `<span>${esc(m)}</span>`; t.hidden = false; clearTimeout(t._h); t._h = setTimeout(() => t.hidden = true, 3500); };
  const dash = '<span class="na">-</span>';
  // Exits by month, FY 2026-27, all properties, all departments: copied from live.
  const PROPS = ['No property','Goa Luxuria','Gokarna Luxuria','Head Office','Jaipur Hostel','Jawai Luxuria','Kings Abode Ranakpur','Mcleodganj Select','Moustache Luxuria Jim Corbett','Mussoorie Select','Nainital Select','Ranthambore','Rishikesh Luxuria','Rishikesh Riverside','Rishikesh Select','Rishikesh Select Mohanchatti','Sisodia Bagh','Udaipur Luxuria','Udaipur Select Fateh Sagar','Udaipur Select Haridasji','Udaipur Verandah'];
  const MONTHS = ['Apr 26','May 26','Jun 26','Jul 26','Aug 26','Sept 26','Oct 26','Nov 26','Dec 26','Jan 27','Feb 27','Mar 27'];
  const M = {
    'Apr 26': [0,0,0,1,0,0,0,2,0,0,1,0,0,0,0,0,0,0,0,0,0],
    'May 26': [7,1,0,5,3,0,0,3,0,1,0,2,13,1,0,2,0,1,0,0,1],
    'Jun 26': [1,4,0,4,2,0,0,1,0,3,0,0,3,2,2,2,0,0,3,3,5],
    'Jul 26': [2,6,0,9,2,6,0,0,0,1,6,0,6,2,1,5,0,1,0,2,2],
    'Aug 26': [0,1,0,9,5,5,0,9,0,4,7,0,0,2,0,3,0,1,0,4,3],
    'Sept 26':[0,7,2,5,2,1,2,1,0,1,3,1,0,1,1,2,1,1,0,1,7],
    'Oct 26': [1,7,3,6,6,3,3,4,2,1,2,2,0,1,1,3,3,2,0,2,2],
    'Nov 26': [1,8,0,3,1,1,0,4,3,6,1,3,0,1,0,4,3,3,0,0,6],
    'Dec 26': [0,0,0,2,4,1,0,2,0,2,1,0,0,0,0,0,0,0,0,0,0]};
  const rowTot = m => (M[m] || []).reduce((a, b) => a + b, 0);
  const colTot = i => MONTHS.reduce((a, m) => a + (M[m] ? M[m][i] : 0), 0);
  const GRAND = MONTHS.reduce((a, m) => a + rowTot(m), 0);
  const c = v => v ? `<td class="r num">${v}</td>` : `<td class="r">${dash}</td>`;
  $('#xr-mh').innerHTML = `<th scope="col">Month</th>${PROPS.map(p => `<th scope="col" class="r xr-v"><span>${esc(p)}</span></th>`).join('')}<th scope="col" class="r xr-v xr-t"><span>Total</span></th>`;
  $('#xr-mb').innerHTML = MONTHS.map(m => `<tr><th scope="row">${m}</th>${PROPS.map((p, i) => c(M[m] ? M[m][i] : 0)).join('')}${c(rowTot(m)).replace('r num', 'r num xr-t')}</tr>`).join('');
  $('#xr-mf').innerHTML = `<th scope="row">Total</th>${PROPS.map((p, i) => c(colTot(i))).join('')}<td class="r num xr-t">${GRAND}</td>`;
  $('#xr-mt').textContent = `FY 2026-27 · ${GRAND} total`;

  // Joiners & exits for December 2026: types, departments, designations, properties, dates, statuses and reasons as on live; names and codes made up.
  const L1 = 'Left (exit formalities completed)', L2 = 'Left (exit formalities pending)', N = 'On Notice';
  const DEC = [
    ['J','IHPL9601','Arjun','Bhandari','Operations','Head Chef','Moustache Luxuria Jim Corbett','1 Dec','Active',''],
    ['J','IHPL9602','Komal','Sethi','Operations','Manager','Moustache Luxuria Jim Corbett','1 Dec','Active',''],
    ['J','IHPL9603','Varun','Meena','Operations','Steward','Sisodia Bagh','1 Dec','Active',''],
    ['J','IHPL9604','Hemant','Saini','Operations','Associate','Sisodia Bagh','1 Dec','Active',''],
    ['J','IHPL9605','Nitin','Negi','Operations','Executive','Mussoorie Select','1 Dec','Active',''],
    ['L','IHPL9606','Ramesh','Gurjar','Operations','Junior Steward','Jaipur Hostel','1 Dec',L1,'Absconded'],
    ['L','IHPL9607','Sohan','Lal Meghwal','Operations','Helper','Jaipur Hostel','1 Dec',L1,'Absconded'],
    ['L','IHPL9608','Ritika','Jain','Marketing','Executive','Head Office','1 Dec',L1,'Personal reasons'],
    ['L','IHPL9609','Gaurav','Pandey','Business Development','Manager','Head Office','2 Dec',L2,'Performance'],
    ['L','IHPL9610','Aman','Thapa','Operations','Executive','Mussoorie Select','5 Dec',N,'Better opportunity'],
    ['L','IHPL9611','Sachin','Rana','Operations','Associate','Nainital Select','11 Dec',N,''],
    ['L','IHPL9612','Mukesh','Kumawat','Operations','Associate','Jaipur Hostel','13 Dec',N,'Better opportunity'],
    ['L','IHPL9613','Pallavi','Sharma','Operations','Associate','Jaipur Hostel','13 Dec',N,'Higher studies'],
    ['L','JAW9614','Bhanu','Pratap','Operations','Associate','Jawai Luxuria','13 Dec',N,''],
    ['L','IHPL9615','Sandeep','Kaintura','Operations','Head Chef','Mcleodganj Select','15 Dec',N,''],
    ['L','IHPL9616','Tenzin','Dorje','Operations','Steward','Mcleodganj Select','16 Dec',N,''],
    ['L','IHPL9617','Naveen','Bisht','Operations','Executive','Mussoorie Select','21 Dec',N,'Better opportunity']];
  // Other months: live was only read for December, so the exits are sample rows that match the Exits by month table (count per property). Joiners not known.
  const FN = ['Akash','Bhavna','Chetan','Dinesh','Ekta','Farhan','Geeta','Hitesh','Isha','Jatin','Kiran','Lalit','Mansi','Nakul','Omkar','Payal','Rajat','Sakshi','Tarun','Usha','Vinod','Yash'];
  const LN = ['Agarwal','Bhatia','Chauhan','Dhillon','Garg','Joshi','Kapoor','Lodha','Mathur','Nagar','Oberoi','Purohit','Rathore','Sisodia','Tiwari','Upadhyay','Vyas'];
  const DES = ['Associate','Steward','Executive','Commi III','Housekeeping Associate','Security Guard','Commi II','Front Office Associate'];
  const WHY = ['Better opportunity','Personal reasons','Absconded','Higher studies','Relocation','Health reasons',''];
  const MI = {'December 2026':'Dec 26','November 2026':'Nov 26','October 2026':'Oct 26','September 2026':'Sept 26','August 2026':'Aug 26','July 2026':'Jul 26','June 2026':'Jun 26','May 2026':'May 26','April 2026':'Apr 26'};
  const sample = label => { const m = MI[label], mm = label.slice(0, 3), out = []; let k = 0;
    PROPS.forEach((p, i) => { for(let j = 0; j < M[m][i]; j++, k++){ const h = (k * 7 + i * 3 + m.length) % 997;
      out.push(['L', `IHPL95${String(k % 100).padStart(2, '0')}`, FN[h % FN.length], LN[(h * 5) % LN.length], p === 'Head Office' ? ['Finance','Marketing','Revenue','Sales - B2C','Human Resources'][h % 5] : 'Operations', DES[h % DES.length], p === 'No property' ? '' : p, `${1 + (h % 28)} ${mm}`, L1, WHY[h % WHY.length]]); } });
    return out.sort((a, b) => parseInt(a[7]) - parseInt(b[7])); };
  const st = {mon:'December 2026', dept:'All departments'};
  const render = () => { const rows = (st.mon === 'December 2026' ? DEC : sample(st.mon)).filter(r => st.dept === 'All departments' || r[4] === st.dept);
    const j = rows.filter(r => r[0] === 'J').length, l = rows.length - j, dec = st.mon === 'December 2026';
    $('#xr-jm').textContent = st.mon;
    $('#xr-jc').textContent = `${dec ? j : '-'} joined · ${l} left`;
    $('#xr-jb').innerHTML = rows.length ? rows.map(r => `<tr><td>${r[0] === 'J' ? '<span class="chip good nodot xr-ty">↗ Joined</span>' : '<span class="chip act nodot xr-ty">↘ Left</span>'}</td><td class="num">${r[1]}</td><td>${esc(r[2])}</td><td>${esc(r[3])}</td><td>${esc(r[4])}</td><td>${esc(r[5])}</td><td>${r[6] ? esc(r[6]) : dash}</td><td class="r num xr-nw">${r[7]}</td><td>${esc(r[8])}</td><td>${r[9] ? esc(r[9]) : (r[0] === 'L' ? dash : '')}</td></tr>`).join('')
      : `<tr><td colspan="10"><div class="mt-empty">No joiners or exits in ${esc(st.dept)} for ${esc(st.mon)}.</div></td></tr>`;
    $('#xr-jn').textContent = dec ? 'Names and codes are made up; type, department, designation, property, date, status and exit reason are as on live.'
      : `Live was read for December only. These exits are sample rows that match the Exits by month table below (${rowTot(MI[st.mon])} in ${MI[st.mon]}); joiners for this month were not captured.`; };
  $('#xr-mon').addEventListener('change', e => { st.mon = e.target.value; render(); });
  $('#hrx-dept').addEventListener('change', e => { st.dept = e.target.value; render(); });
  $('#xr-notify').addEventListener('click', () => say(`Notify is not wired in this mockup (joiners & exits for ${st.mon}).`));
  $('#xr-csv').addEventListener('click', () => {
    const q = s => /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
    const lines = [['Month', ...PROPS, 'Total'].map(q).join(','), ...MONTHS.map(m => [m, ...PROPS.map((p, i) => M[m] ? M[m][i] : 0), rowTot(m)].join(',')), ['Total', ...PROPS.map((p, i) => colTot(i)), GRAND].join(',')];
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([lines.join('\n')], {type:'text/csv'})); a.download = 'monthly-exits-FY2026-27.csv';
    document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500); say('Downloaded monthly-exits-FY2026-27.csv.'); });
  render();
})();

