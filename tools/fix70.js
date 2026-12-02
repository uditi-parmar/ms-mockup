/* ---------- fix70: HR Overview "HR areas": one card per sidebar area (replaces live's second tab strip) ---------- */
(() => {
  const box = document.getElementById('hro-areas'); if(!box) return;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  // Pages per area come straight from the HR sidebar, so the cards and the sidebar always list the same pages.
  const side = document.getElementById('hr-sub');
  const pagesOf = label => { if(!side) return [];
    const head = [...side.children].find(a => a.matches('a') && a.textContent.replace(/\s+/g, ' ').trim() === label); if(!head) return [];
    if(head.dataset.fv) return [[head.getAttribute('href'), head.textContent.trim()]];
    const sub = head.nextElementSibling; return sub ? [...sub.querySelectorAll('a[data-fv]')].map(a => [a.getAttribute('href'), a.textContent.trim()]) : []; };
  // Headline figures from the matching tab on live HR Overview (2 Dec 2026, all properties).
  const AREAS = [
    {l:'Employees', ic:'users', d:'Who works where, and how full each property is.', s:[['Headcount by department', [['Operations',486],['Sales - B2C',11],['Marketing',10]], ''], ['Seat fill, lowest', [['Moustache Luxuria Jim Corbett',55],['Udaipur Verandah',70],['Mussoorie Select',70]], '%']]},
    {l:'Hiring & onboarding', ic:'plus', d:'From opening a position to the first day, plus offer and appointment letters.', s:[['Onboarding requests by outcome (93)', [['Joined',74],['Approved',12],['Declined',8]], '%'], ['Oldest open seats', [['Rishikesh Select',103],['Kings Abode Ranakpur',83],['Jawai Luxuria',75]], 'd']]},
    {l:'Exits & F&F', ic:'arrow', d:'Resignations, manager-raised exits and full-and-final settlement.', s:[['Exit reasons, last 5 months (172)', [['Absconded',49],['Better opportunity',15],['Personal reasons',14]], '%'], ['Most exits, last 5 months', [['Goa Luxuria',23],['Head Office',18],['Mcleodganj Select',17]], '']]},
    {l:'Attendance & leave', ic:'cal', d:'Attendance, punches, leave, regularization and shift rules.', s:[['Pending approvals (98)', [['Regularizations',38],['Comp-off claims',34],['Leave requests',26]], ''], ['Checked in today, lowest', [['Jaipur Hostel',38],['Rishikesh Select Mohanchatti',38],['Udaipur Luxuria',50]], '%']]},
    {l:'Payroll', ic:'pay', d:'Tax deducted at source: who has chosen the old or new regime.', s:[], note:'No summary on live; this login sees access denied.'},
    {l:'Assets', ic:'clip', d:'Laptops, phones, badges and other items issued to staff.', s:[['Asset status (563)', [['Issued',79],['Available',11],['Damaged',4]], '%'], ['Most common items', [['Chargers',92],['Computer mice',80],['Business laptops',79]], '']]},
    {l:'Analytics', ic:'chart', d:'Workforce, attrition, headcount and performance, plus reports for payroll vendors and auditors.', s:[]},
    {l:'Settings', ic:'gear', d:'Holidays, leave formations, shifts, salary components, templates and categories.', s:[]},
    {l:'Uniforms', ic:'brief', d:'Measure, order, hand over. One year of validity per uniform.', s:[['Allotment lines (183)', [['Pending allotment',93],['Allotted',7]], '%'], ['Uniform sets by stage (100)', [['Raw',78],['Readymade ready',16],['Assigned',3]], '%']]},
    {l:'Location HR', ic:'building', d:'Per-property staffing, weekly and daily rosters, and position requests.', s:[]}];
  const bars = ([t, rows, u]) => { const max = Math.max(...rows.map(r => r[1])) || 1;
    return `<div class="ha-s"><p>${esc(t)}</p>${rows.map(([n, v]) => `<div class="ha-r"><span title="${esc(n)}">${esc(n)}</span><i><b style="width:${Math.max(4, Math.round(v / (u === '%' ? 100 : max) * 100))}%"></b></i><em class="num">${v}${u}</em></div>`).join('')}</div>`; };
  box.innerHTML = AREAS.map(a => { const pg = pagesOf(a.l); const first = pg[0];
    return `<article class="ha-c"><div class="ha-h"><svg class="i" aria-hidden="true"><use href="#${a.ic}"/></svg><div><h4>${first ? `<a href="${first[0]}">${esc(a.l)}</a>` : esc(a.l)}</h4><p>${esc(a.d)}</p></div></div>
      ${a.s.length ? `<div class="ha-ss">${a.s.map(bars).join('')}</div>` : a.note ? `<p class="ha-note">${esc(a.note)}</p>` : ''}
      <div class="ha-p"><small>${pg.length} page${pg.length === 1 ? '' : 's'}</small>${pg.map(([h, t]) => `<a href="${h}">${esc(t)}</a>`).join('')}</div></article>`; }).join('');
})();

