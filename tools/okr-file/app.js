/* ---------- OKR (fix193): Overview, My team, Corporate team, Location team, Workspace ---------- */
(() => {
  const say = MS.toast, icon = n => `<svg class="i ic-s"><use href="#${n}"/></svg>`;

  /* ---- Overview: sample figures for the 14 company key results (FY 2026-27, scored up to Nov 26) ---- */
  const OBJ = ['Maximize Revenue and Profitability', 'Enhance Guest Experience and Brand Value', 'Identify and Create Leaders in the Organization and Streamline Operations'];
  const EXPECT = 67, MON = 'Nov 26';
  const KR = [
    [0, 'Achieve March 2027 monthly revenue run rate of INR 10 Cr', 'Revenue', 72, 'Nov 26'],
    [0, 'Achieve EBITDA of INR 8 Cr for FY27', 'Finance', 55, 'Oct 26'],
    [0, '7.5% increase in the revenue from properties that operated for 12 months during FY26', 'Revenue', 64, 'Nov 26'],
    [0, 'Generate a total of INR 2.5 Cr of other income for FY27', 'Finance', 38, 'Oct 26'],
    [0, '25% of the total revenue generated should be from A La Carte and Bar', 'Operations', 61, 'Nov 26'],
    [1, 'Guest Review Ratings above 4.5 for all locations', 'Operations', 80, 'Nov 26'],
    [1, 'Reduce negative reviews to below 5% of total reviews', 'Operations', 52, 'Oct 26'],
    [1, 'Introduce 5 new guest initiatives at company level', 'Marketing', 60, 'Nov 26'],
    [1, 'Create a unique USP statement for all sub-brands', 'Marketing', 25, 'Sep 26'],
    [1, '90% implementation of clearly defined Brand Standards in all properties', 'Operations', 58, 'Nov 26'],
    [2, 'Reduce attrition rate to half of that for FY26', 'HR', 66, 'Nov 26'],
    [2, 'Promotion of at least 40 people', 'HR', 45, 'Nov 26'],
    [2, 'Assign at least 12 people with new work profiles that would otherwise have been fulfilled from external recruitment', 'HR', 33, 'Oct 26'],
    [2, 'Automate at least 12 processes during the year using technology', 'IT', 75, 'Nov 26']
  ].map(([o, t, own, p, last]) => ({o, t, own, p, last, st: p >= 60 ? 'on' : p >= 40 ? 'risk' : 'behind', due: last !== MON}));
  const ST = {on: ['On track', 'good'], risk: ['At risk', 'watch'], behind: ['Behind', 'act']};
  const avg = a => a.length ? Math.round(a.reduce((s, k) => s + k.p, 0) / a.length) : 0, cnt = (a, s) => a.filter(k => k.st === s).length;
  const chip = s => `<span class="chip ${ST[s][1]}">${ST[s][0]}</span>`;
  const bar = (p, s) => `<span class="oko-bar ${s}" role="img" aria-label="${p}% of target"><s style="width:${p}%"></s><i style="left:${EXPECT}%"></i></span>`;
  const due = KR.filter(k => k.due);

  if($('#oko-k')){
    $('#oko-k').innerHTML = [
      ['Overall progress', `<b class="num okm-blue">${avg(KR)}%</b>`, `average of ${KR.length} key results`],
      ['On track', `<b class="num oko-good">${cnt(KR, 'on')}</b>`, '60% or more'],
      ['At risk', `<b class="num oko-watch">${cnt(KR, 'risk')}</b>`, '40 to 59%'],
      ['Behind', `<b class="num oko-act">${cnt(KR, 'behind')}</b>`, 'under 40%'],
      ['Check-ins due', `<b class="num">${due.length + 1}</b>`, `${due.length} key results and your own goals`]
    ].map(([l, b, s]) => `<div><small>${l}</small>${b}<span>${s}</span></div>`).join('');

    $('#oko-obj-n').textContent = OBJ.length;
    $('#oko-objs').innerHTML = OBJ.map((t, i) => { const ks = KR.filter(k => k.o === i), p = avg(ks), s = p >= 60 ? 'on' : p >= 40 ? 'risk' : 'behind';
      return `<article class="oko-obj"><header><span class="chip blue nodot">OBJ ${i + 1}</span><b>${t}</b>${chip(s)}</header>
        <div class="oko-pr">${bar(p, s)}<b class="num">${p}%</b></div>
        <small>${ks.length} key results · ${cnt(ks, 'on')} on track · ${cnt(ks, 'risk')} at risk · ${cnt(ks, 'behind')} behind</small></article>`; }).join('');

    $('#oko-due-n').textContent = due.length + 1;
    $('#oko-due').innerHTML = `<a href="#ok-team"><span><b>Your monthly goals</b><small>${MON} is not filled yet</small></span><svg class="i"><use href="#chev"/></svg></a>`
      + due.map(k => `<a href="#oko-kr-h" data-due><span><b>${k.t}</b><small>${k.own} · last score ${k.last}</small></span><svg class="i"><use href="#chev"/></svg></a>`).join('');

    /* key result list: paged, filtered by status */
    const F = [['all', 'All'], ['on', 'On track'], ['risk', 'At risk'], ['behind', 'Behind'], ['due', 'Check-in due']];
    const pg = {f: 'all', page: 1, size: 10};
    const pager = (total, page, size) => { const last = Math.max(1, Math.ceil(total / size)), b = (p, t, o = {}) => `<button type="button" data-pg="${p}"${o.on ? ' class="on" aria-current="page"' : ''}${o.off ? ' disabled' : ''}${o.l ? ` aria-label="${o.l}"` : ''}>${t}</button>`;
      const nums = []; for(let p = 1; p <= last; p++) nums.push(b(p, p, {on: p === page}));
      return `<span class="num">${total ? (page - 1) * size + 1 + ' to ' + Math.min(total, page * size) : 0} of ${total}</span><label class="pgr-size"><span>Rows</span><select data-pgs>${[10, 25, 50].map(n => `<option${n === size ? ' selected' : ''}>${n}</option>`).join('')}</select></label>`
        + `<nav aria-label="Pages">${b(page - 1, '<svg class="i"><use href="#chev"/></svg>', {off: page === 1, l: 'Previous page'})}${nums.join('')}${b(page + 1, '<svg class="i"><use href="#chev"/></svg>', {off: page === last, l: 'Next page'})}</nav>`; };
    const draw = () => {
      const rows = KR.filter(k => pg.f === 'all' || (pg.f === 'due' ? k.due : k.st === pg.f)), last = Math.max(1, Math.ceil(rows.length / pg.size)); pg.page = Math.min(pg.page, last);
      $('#oko-pills').innerHTML = F.map(([k, l]) => { const n = k === 'all' ? KR.length : k === 'due' ? due.length : cnt(KR, k); return `<button type="button" data-f="${k}"${pg.f === k ? ' class="on" aria-pressed="true"' : ' aria-pressed="false"'}>${l} · ${n}</button>`; }).join('');
      $('#oko-kr-n').textContent = KR.length;
      $('#oko-body').innerHTML = rows.slice((pg.page - 1) * pg.size, pg.page * pg.size).map(k => `<tr><td class="oko-kt">${k.t}</td><td class="oko-ko"><span class="chip blue nodot">OBJ ${k.o + 1}</span></td><td>${k.own}</td><td><div class="oko-pr">${bar(k.p, k.st)}<b class="num">${k.p}%</b></div></td><td>${chip(k.st)}</td><td class="num">${k.due ? `<span class="oko-late">${k.last}</span><small class="oko-dn">Check-in due</small>` : k.last}</td></tr>`).join('');
      $('#oko-tw').hidden = !rows.length; $('#oko-none').hidden = !!rows.length; $('#oko-pgr').innerHTML = rows.length ? pager(rows.length, pg.page, pg.size) : '';
    };
    $('#oko-pills').addEventListener('click', e => { const b = e.target.closest('[data-f]'); if(b){ pg.f = b.dataset.f; pg.page = 1; draw(); } });
    $('#oko-pgr').addEventListener('click', e => { const b = e.target.closest('[data-pg]'); if(b && !b.disabled){ pg.page = +b.dataset.pg; draw(); } });
    $('#oko-pgr').addEventListener('change', e => { if(e.target.matches('[data-pgs]')){ pg.size = +e.target.value; pg.page = 1; draw(); } });
    $('#oko-due').addEventListener('click', e => { if(e.target.closest('[data-due]')){ e.preventDefault(); pg.f = 'due'; pg.page = 1; draw(); $('#oko-kr-h').scrollIntoView({behavior: 'smooth', block: 'start'}); } });
    draw();
  }

  /* ---- My team and Corporate team: column names on each cell, shown when rows become cards on phones ---- */
  [['#okt-body', ''], ['#okc-all', ' okc-t']].forEach(([sel, extra]) => { const t = $(sel).closest('table'); t.className += ' okm-ph' + extra;
    const hs = [...t.tHead.rows[0].cells].map(c => c.textContent.trim()); [...t.tBodies[0].rows].forEach(r => [...r.cells].forEach((c, i) => { if(i && hs[i]) c.dataset.l = hs[i]; })); });

  /* ---- My team: company objectives open and close ---- */
  $('#okt-tog').addEventListener('click', e => { const b = e.currentTarget, open = b.getAttribute('aria-expanded') !== 'true';
    $('#okt-objs').hidden = !open; b.setAttribute('aria-expanded', open); b.innerHTML = `${icon(open ? 'chevd' : 'chev')}${open ? 'Collapse' : 'Expand'}`; });

  /* ---- My team: search, show pills, expand all, fill this month ---- */
  const filt = () => { const q = $('#okt-q').value.trim().toLowerCase();
    const rows = [...$('#okt-body').querySelectorAll('tr[data-who]')]; let n = 0;
    rows.forEach(r => { const on = !q || r.dataset.who.includes(q); r.hidden = !on; n += on; });
    $('#okt-w').hidden = !n; $('#okt-none').hidden = !!n; };
  $('#okt-f').addEventListener('submit', e => e.preventDefault());
  $('#okt-q').addEventListener('input', filt);
  $('#okt-pills').addEventListener('click', e => { const b = e.target.closest('button'); if(!b) return;
    const on = !b.classList.contains('on'); b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); filt(); });
  $('#okt-exp').addEventListener('click', e => { const b = e.currentTarget, ex = b.textContent.includes('Expand');
    b.innerHTML = `${icon('expand')}${ex ? 'Collapse all' : 'Expand all'}`;
    say('No one reports to you yet, so there are no rows to ' + (ex ? 'expand.' : 'collapse.')); });
  $('#okt-nov').addEventListener('click', () => say('The Nov 26 month editor is not designed yet.'));

  /* ---- Corporate team: period chip, collapse all ---- */
  $('#okc-f').addEventListener('submit', e => e.preventDefault());
  $('#okc-per').addEventListener('change', e => { $('#okc-per-chip').textContent = e.target.value; say('Showing ' + e.target.value + '. No one reports to you yet, so the figures stay empty.'); });
  $('#okc-col').addEventListener('click', e => { const b = e.currentTarget, col = b.textContent.includes('Collapse');
    b.innerHTML = `${icon('expand')}${col ? 'Expand all' : 'Collapse all'}`; });

  /* ---- Workspace: pick a level, each with its own empty state ---- */
  const LV = [['Your objectives', 'You have no objectives yet', 'Start with one thing you want to achieve this year. You add key results and monthly goals under it next.'],
    ['Your key results', 'You have no key results yet', 'Key results sit under an objective. Add an objective first, then add key results to measure it.'],
    ['Your monthly goals', 'You have no monthly goals yet', 'Monthly goals sit under a key result. Once you have one, plan what you will do each month and score it at month end.']];
  const steps = [...document.querySelectorAll('#okw-steps > button')];
  $('#okw-steps').addEventListener('click', e => { const b = e.target.closest('button'); if(!b) return; const i = steps.indexOf(b);
    steps.forEach((s, k) => { s.classList.toggle('on', k === i); s.setAttribute('aria-pressed', k === i); });
    [$('#okw-t').textContent, $('#okw-et').textContent, $('#okw-es').textContent] = LV[i]; });
  $('#okw-add').addEventListener('click', () => say('The Add objective form is not designed yet.'));
  document.querySelectorAll('[data-okw-imp]').forEach(b => b.addEventListener('click', () => say('The Import from Excel dialog is not designed yet.')));
  $('#okw-done').addEventListener('click', () => say('You have nothing to edit yet.'));
})();
