/* ---------- Dashboards: My dashboards, Feeds, Feed builder (names read from the live app, 30 Nov 2026) ---------- */
(() => {
  const say = m => { let t = $('#toast'); if(!t){ t = document.createElement('div'); t.id='toast'; t.className='toast'; t.setAttribute('role','status'); document.body.appendChild(t); }
    t.innerHTML = `<span>${esc(m)}</span>`; t.hidden = false; clearTimeout(t._h); t._h = setTimeout(() => t.hidden = true, 3500); };

  /* My dashboards */
  const ORG = [['Founder Overview',13],['GM - Daily Ops',15],['Finance & Recon',6],['My Workspace',3]];
  const mine = [];
  const row = (n, type, w, i, own) => `<tr><td><span class="nm">${esc(n)}</span></td><td><span class="chip ${own ? 'good' : 'blue'} nodot">${type}</span></td><td class="r num">${w}</td>
    <td><span class="acts">${own ? '' : `<button class="btn-ghost sm dbm-copy" type="button" data-i="${i}"><svg class="i ic-s"><use href="#pen"/></svg>Personalize a copy</button>`}<button class="btn-solid sm dbm-open" type="button" data-n="${esc(n)}">Open</button></span></td></tr>`;
  const drawMine = () => {
    $('#dbm-my').innerHTML = mine.map(m => row(m[0], 'My dashboard', m[1], 0, true)).join('');
    $('#dbm-my-w').hidden = !mine.length; $('#dbm-my-e').hidden = !!mine.length;
    $('#dbm-my-n').textContent = mine.length + (mine.length === 1 ? ' dashboard' : ' dashboards');
  };
  $('#dbm-org').innerHTML = ORG.map((o,i) => row(o[0], 'Org template', o[1], i, false)).join('');
  $('#dbm-org').addEventListener('click', e => { const b = e.target.closest('.dbm-copy'); if(!b) return;
    const o = ORG[+b.dataset.i]; mine.push([o[0] + ' (my copy)', o[1]]); drawMine(); say(`Copied ${o[0]} to My dashboards.`); });
  $('#dbm-new').addEventListener('click', () => { mine.push(['Untitled dashboard', 0]); drawMine(); say('Blank dashboard added to My dashboards.'); });
  $('#view-db-mine').addEventListener('click', e => { const b = e.target.closest('.dbm-open'); if(!b) return;
    if(b.dataset.n === 'Founder Overview') location.hash = 'db-overview'; else say('Only the Founder Overview canvas is in this mockup.'); });
  drawMine();

  /* Feed builder: modules and widgets as listed in the live widget library */
  const MODS = [
    ['Revenue','var(--good-fg)',[['Total Revenue (GMV) - Bgt vs Act','Bar'],['Accommodation revenue - Bgt vs Act','Bar'],['F&B revenue - Bgt vs Act','Bar']]],
    ['P&L / Budget','#7c3aed',[['Net profit (MTD)','KPI'],['Revenue vs target','Target'],['Budget vs actual','Bar'],['Net profit by property','Table']]],
    ['Reconciliation','var(--icon-blue)',[['Unmatched amount','KPI'],['Gateway status','Table']]],
    ['Human Resources','#f59e0b',[['Headcount','KPI'],['Staff by department','Bar'],['Late arrivals','KPI']]],
    ['Operations','var(--act-fg)',[['Check-ins today','KPI'],['Occupancy heatmap','Heatmap'],['Maintenance requests','Table'],['Maintenance aging','Bar'],['Diesel purchased','KPI'],['HLP electricity readings','Table'],['Maintenance by agent','Table']]],
    ['Audit','var(--act-fg)',[['Audit issues (raised / resolved / pending)','Table'],['Open audit issues','KPI']]],
    ['HLP (Utilities)','#eab308',[['HLP usage - day-wise','Line'],['HLP usage - month-wise','Line']]],
    ['B2B / B2C CRM','#14b8a6',[['Booking funnel','Funnel'],['Pipeline value','KPI']]],
    ['My Workspace','#6366f1',[['My Tasks','Table'],['Pending Requests','Table'],['Google Calendar','Table']]],
    ['Business Development','#f97316',[['BD Team performance','Table'],['BD Conversion by member','Table'],['Total leads worked','KPI']]],
  ].map(([m,c,ws]) => ({m, c, ws: ws.map(([t,k]) => ({t, k, on:false}))}));
  const TOTAL = MODS.reduce((a,x) => a + x.ws.length, 0);
  const drawBuilder = () => {
    $('#fb-grid').innerHTML = MODS.map((x,mi) => `<section class="card fb-mod" aria-label="${esc(x.m)} feeds"><div class="fb-mod-h"><i class="mod-dot" style="background:${x.c}"></i><h3>${esc(x.m)}</h3><span class="muted">${x.ws.filter(w => w.on).length} / ${x.ws.length} on</span></div>
      ${x.ws.map((w,wi) => `<div class="fb-row"><label><input type="checkbox" data-m="${mi}" data-w="${wi}"${w.on ? ' checked' : ''}><span>${esc(w.t)}</span></label><span class="chip na nodot">${w.k}</span>
        <span class="fb-mv"><button class="up" type="button" data-m="${mi}" data-w="${wi}" aria-label="Move ${esc(w.t)} up"${wi ? '' : ' disabled'}><svg class="i"><use href="#chev"/></svg></button><button class="dn" type="button" data-m="${mi}" data-w="${wi}" aria-label="Move ${esc(w.t)} down"${wi < x.ws.length-1 ? '' : ' disabled'}><svg class="i"><use href="#chev"/></svg></button></span></div>`).join('')}</section>`).join('');
    const on = MODS.reduce((a,x) => a + x.ws.filter(w => w.on).length, 0);
    $('#fb-n').textContent = `${on} of ${TOTAL} on`;
    $('#fd-n').textContent = on + (on === 1 ? ' feed on' : ' feeds on');
    $('#fd-grid').innerHTML = MODS.flatMap(x => x.ws.filter(w => w.on).map(w => `<section class="card fd-card"><h3>${esc(w.t)}</h3><span class="meta"><i class="mod-dot" style="background:${x.c}"></i>${esc(x.m)} - ${w.k}</span><div class="ph">Feed data is not part of this mockup</div></section>`)).join('');
    $('#fd-empty').hidden = on > 0;
  };
  $('#fb-grid').addEventListener('change', e => { const c = e.target; if(c.type !== 'checkbox') return;
    MODS[+c.dataset.m].ws[+c.dataset.w].on = c.checked; drawBuilder(); });
  $('#fb-grid').addEventListener('click', e => { const b = e.target.closest('.fb-mv button'); if(!b || b.disabled) return;
    const ws = MODS[+b.dataset.m].ws, i = +b.dataset.w, j = b.classList.contains('up') ? i-1 : i+1;
    [ws[i], ws[j]] = [ws[j], ws[i]]; drawBuilder(); });
  $('#fb-save').addEventListener('click', () => say('Feed layout saved.'));
  drawBuilder();
})();

