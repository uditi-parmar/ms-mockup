p = '/tmp/claude-0/-home-user/f7db019a-fc06-5e38-ba68-be3fbdbacbb4/scratchpad/mms-home.html'
s = open(p).read()
open(p.replace('.html', '.pre31.html'), 'w').write(s)


def rep(a, b, cnt=1):
    global s
    assert s.count(a) >= cnt, a[:70]
    s = s.replace(a, b, cnt)


# ---------- icons ----------
rep('  <symbol id="chart" viewBox="0 0 24 24">',
    '  <symbol id="drop" viewBox="0 0 24 24"><path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/></symbol>\n'
    '  <symbol id="fuel" viewBox="0 0 24 24"><path d="M4 21V5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v16M3 21h13M7 8h5M15 10h2a2 2 0 0 1 2 2v5a1.5 1.5 0 0 0 3 0V9l-3-3"/></symbol>\n'
    '  <symbol id="image" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5-9 9"/></symbol>\n'
    '  <symbol id="chart" viewBox="0 0 24 24">')

# ---------- sidebar ----------
rep('      <a href="#"><svg class="i"><use href="#wrench"/></svg>Maintenance</a>\n',
    '''      <a href="#mt-overview" class="parent" data-view="maint" aria-expanded="false"><svg class="i"><use href="#wrench"/></svg>Maintenance<svg class="i caret"><use href="#chev"/></svg></a>
      <div class="subnav" id="mt-sub" aria-label="Maintenance sections" hidden>
        <a href="#mt-overview" data-fv="mt-overview">Overview</a>
        <a href="#mt-requests" data-fv="mt-requests">Requests</a>
        <a href="#mt-hlp-read" data-hlpgrp="1" class="has-dd">Utilities (HLP)<svg class="i dd"><use href="#chevd"/></svg></a>
        <div class="sub2" id="hlp-sub" hidden>
          <a href="#mt-hlp" data-fv="mt-hlp">Dashboard</a>
          <a href="#mt-hlp-read" data-fv="mt-hlp-read">Daily readings</a>
          <a href="#mt-hlp-budget" data-fv="mt-hlp-budget">Budget</a>
        </div>
        <a href="#mt-prev" data-fv="mt-prev">Preventive &amp; compliance</a>
        <a href="#mt-spend" data-fv="mt-spend">Spend &amp; stock</a>
      </div>
''')

# ---------- views ----------
def ph(vid, crumb, title, icon):
    return f'''    <main class="content view" id="view-{vid}" hidden>
      <section class="f-head"><div><div class="crumb">{crumb}</div><h1>{title}</h1></div></section>
      <div class="empty"><svg class="i"><use href="#{icon}"/></svg><b>{title}</b><span>This page hasn't been designed yet.</span></div>
    </main>
'''

M = 'Maintenance <span>/</span> '
H = M + 'Utilities (HLP) <span>/</span> '
views = ph('mt-overview', M + 'Overview', 'Maintenance overview', 'wrench') + ph('mt-requests', M + 'Requests', 'Requests', 'tasklist') \
    + ph('mt-hlp', H + 'Dashboard', 'HLP dashboard', 'chart') + ph('mt-hlp-budget', H + 'Budget', 'HLP budget', 'wallet') \
    + ph('mt-prev', M + 'Preventive &amp; compliance', 'Preventive &amp; compliance', 'shield') + ph('mt-spend', M + 'Spend &amp; stock', 'Spend &amp; stock', 'cart')

views += '''    <main class="content view" id="view-mt-hlp-read" hidden>
      <section class="f-head">
        <div><div class="crumb">Maintenance <span>/</span> Utilities (HLP) <span>/</span> Daily readings</div><h1>Daily readings</h1></div>
        <form class="hlp-ctl" id="hlp-ctl" novalidate>
          <label class="fld"><span>Property</span><select id="hlp-prop"><option>Goa Luxuria</option></select></label>
          <label class="fld"><span>Month</span><input type="month" id="hlp-month" value="2026-11"></label>
          <button class="btn-ghost" type="submit">Apply</button>
          <button class="btn-solid" type="button" id="hlp-new"><svg class="i ic-s"><use href="#plus"/></svg>HLP Reading</button>
        </form>
      </section>

      <div class="hlp-grid">
        <div class="hlp-main">
          <section class="card panel" aria-labelledby="hlp-sum-h">
            <div class="mod-h"><h3 id="hlp-sum-h">Monthly summary</h3><span class="hlp-period">Period: 01 Nov 2026 - 30 Nov 2026</span></div>
            <div class="hlp-kpis">
              <div><small>Monthly budget</small><b class="num">₹1,95,244</b></div>
              <div><small>Used this month</small><b class="num bad">₹1,92,825</b></div>
              <div><small>Projected month-end</small><b class="num">₹2,14,250</b></div>
              <div><small>Current excess</small><b class="num bad">₹63,011</b></div>
              <div><small>Readings captured</small><b class="num ok">27 / 30 days</b></div>
            </div>
            <div class="hlp-bar" role="progressbar" aria-valuenow="99" aria-valuemin="0" aria-valuemax="100" aria-label="Monthly budget used"><i style="width:99%"></i></div>
            <span class="hlp-bar-l"><b>99%</b> of monthly budget used</span>
          </section>

          <div class="hlp-status">
            <div class="card hs info"><span class="ib"><svg class="i"><use href="#zap"/></svg></span><div><b>Electricity readings captured</b><span>27 of 30 days</span></div></div>
            <div class="card hs warn"><span class="ib"><svg class="i"><use href="#fuel"/></svg></span><div><b>Diesel standard active</b><span>Standard configured</span></div></div>
            <div class="card hs good"><span class="ib"><svg class="i"><use href="#drop"/></svg></span><div><b>Water within expected range</b><span>No excess recorded</span></div></div>
            <div class="card hs good"><span class="ib"><svg class="i"><use href="#check"/></svg></span><div><b>Excess cost recorded</b><span>Review today</span></div></div>
          </div>

          <section class="card panel hlp-util" aria-labelledby="hlp-el-h">
            <div class="hu-head">
              <div class="hu-name"><span class="hu-ic"><svg class="i"><use href="#zap"/></svg></span><h3 id="hlp-el-h">Electricity</h3><span class="chip good nodot">Reading captured</span></div>
              <dl class="hu-dl">
                <div><dt>Monthly budget</dt><dd class="num">₹1,43,438</dd></div>
                <div><dt>Allowance</dt><dd class="num">531.3 kWh/day</dd></div>
                <div><dt>Used this month</dt><dd class="num">21,345.0 kWh</dd></div>
                <div><dt>Tariff</dt><dd class="num">₹9 / kWh</dd></div>
                <div><dt>Cumulative excess</dt><dd class="num bad">₹63,011</dd></div>
              </dl>
              <button class="btn-solid" id="hlp-complete">Complete reading</button>
            </div>
            <div class="tbl-wrap">
              <table class="compact hlp-tbl">
                <thead>
                  <tr><th rowspan="2">Date</th><th rowspan="2">Submitted</th><th rowspan="2">Photo</th><th rowspan="2" class="r">Opening (kWh)</th><th rowspan="2" class="r">Closing (kWh)</th><th rowspan="2" class="r">kWh used</th><th rowspan="2" class="r">Allowance</th><th rowspan="2" class="r">Over / (under)</th><th colspan="4" class="grp">More metrics</th></tr>
                  <tr class="h2"><th class="r gl">kVAh</th><th class="r">kVA</th><th class="r">PF</th><th class="r">Solar (kWh)</th></tr>
                </thead>
                <tbody id="hlp-body"></tbody>
              </table>
            </div>
          </section>
        </div>

        <aside class="card panel hlp-health" aria-labelledby="hlp-hh">
          <div class="mod-h"><h3 id="hlp-hh"><svg class="i"><use href="#shield"/></svg>HLP health</h3></div>
          <div class="hh act"><small>Excess recorded</small><p><b>₹63,011</b> over the allowance so far this month.</p></div>
          <div class="hh good"><small>Missing data</small><b>None flagged</b><p>No missing utility data.</p></div>
          <div class="hh info"><small>Next step</small><b>Review standards</b><p>Keep standards updated for variance tracking.</p></div>
          <a class="btn-ghost hh-all" href="#mt-hlp">View all alerts<svg class="i"><use href="#arrow"/></svg></a>
        </aside>
      </div>
    </main>
'''

i = s.index('<main class="content view" id="view-mp-holidays"')
# append after the last view: find the final </main> of all views
last = s.rindex('</main>')
last = last + len('</main>\n')
s = s[:last] + views + s[last:]

# ---------- css ----------
css = '''
/* Maintenance - HLP daily readings */
.hlp-ctl{display:flex;align-items:flex-end;gap:8px;flex-wrap:wrap}
.hlp-ctl .fld{min-width:0}
.hlp-ctl .fld select,.hlp-ctl .fld input{height:36px;min-width:150px}
.hlp-ctl .btn-ghost,.hlp-ctl .btn-solid{height:36px;gap:6px}
.hlp-ctl .btn-solid .i{width:14px;height:14px}
.hlp-grid{display:grid;grid-template-columns:minmax(0,1fr) 300px;gap:10px;align-items:start}
.hlp-main{display:flex;flex-direction:column;gap:10px;min-width:0}
#view-mt-hlp-read{gap:12px}
#view-mt-hlp-read .panel{padding:16px 18px;gap:12px;border-radius:16px}
#view-mt-hlp-read .mod-h{min-height:0;align-items:center}
#view-mt-hlp-read h3{margin:0;font-size:15px;font-weight:600;color:var(--ink);display:flex;align-items:center;gap:8px}
.hlp-period{font-size:12px;font-weight:500;color:var(--muted)}
.hlp-kpis{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));border:1px solid var(--border);border-radius:12px}
.hlp-kpis div{display:flex;flex-direction:column;gap:2px;padding:10px 14px}
.hlp-kpis div+div{border-left:1px solid var(--border)}
.hlp-kpis small{font-size:10px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;color:var(--muted)}
.hlp-kpis b{font-size:18px;font-weight:600;color:var(--ink)}
#view-mt-hlp-read .bad{color:var(--act-fg)}
#view-mt-hlp-read .ok{color:var(--good-fg)}
.hlp-bar{height:8px;border-radius:99px;background:var(--surface-2);overflow:hidden}
.hlp-bar i{display:block;height:100%;border-radius:99px;background:#13806f}
.hlp-bar-l{font-size:12px;color:var(--muted);margin-top:-4px}
.hlp-bar-l b{color:var(--ink);font-weight:600}
.hlp-status{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}
.hs{display:flex;align-items:center;gap:12px;padding:12px 14px;border-radius:14px}
.hs .ib{width:34px;height:34px;flex:none;border-radius:10px;display:grid;place-items:center;background:var(--pale);color:var(--icon-blue)}
.hs .ib .i{width:17px;height:17px}
.hs div{display:flex;flex-direction:column;min-width:0}
.hs b{font-size:13px;font-weight:600;color:var(--ink)}
.hs span{font-size:12px;color:var(--muted)}
.hs.warn .ib{background:var(--watch-bg);color:var(--watch-fg)}
.hs.good .ib{background:var(--good-bg);color:var(--good-fg)}
.hu-head{display:flex;align-items:center;gap:20px;flex-wrap:wrap}
.hu-name{display:flex;align-items:center;gap:10px}
.hu-ic{width:38px;height:38px;border-radius:50%;display:grid;place-items:center;background:var(--icon-blue);color:#fff}
.hu-ic .i{width:18px;height:18px}
#view-mt-hlp-read .hu-name h3{font-size:18px;font-weight:600}
.hu-dl{display:flex;flex:1;margin:0;min-width:0}
.hu-dl div{padding:0 16px;border-left:1px solid var(--border);display:flex;flex-direction:column;gap:2px}
.hu-dl dt{font-size:11px;font-weight:500;color:var(--muted);white-space:nowrap}
.hu-dl dd{margin:0;font-size:13px;font-weight:600;color:var(--ink);white-space:nowrap}
.hlp-tbl th.r,.hlp-tbl td.r{text-align:right}
.hlp-tbl th{vertical-align:bottom;white-space:nowrap}
.hlp-tbl th.grp{text-align:center;border-left:1px solid var(--border);padding-bottom:6px}
.hlp-tbl tr.h2 th{top:31px}
.hlp-tbl th.gl,.hlp-tbl td.gl{border-left:1px solid var(--border)}
.hlp-tbl td{white-space:nowrap}
.hlp-tbl td.over{color:var(--act-fg);font-weight:600}
.hlp-tbl td.dash{color:var(--faint)}
.hlp-ph{width:44px;height:32px;border-radius:6px;display:grid;place-items:center;background:var(--surface-2);border:1px solid var(--border);color:var(--muted)}
.hlp-ph:hover{border-color:var(--icon-blue);color:var(--icon-blue)}
.hlp-ph .i{width:16px;height:16px}
.hlp-health{gap:10px}
.hh{display:flex;flex-direction:column;gap:2px;padding:12px 14px;border-radius:12px;background:var(--pale)}
.hh small{font-size:10px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;color:var(--muted)}
.hh b{font-size:13px;font-weight:600;color:var(--ink)}
.hh p{margin:0;font-size:12px;line-height:1.45;color:var(--muted)}
.hh.act{background:var(--act-bg)}.hh.act small,.hh.act p b{color:var(--act-fg)}
.hh.good{background:var(--good-bg)}.hh.good small{color:var(--good-fg)}
.hh.info small{color:var(--accent-ink)}
.hh-all{justify-content:center}
@media (max-width:1280px){.hlp-grid{grid-template-columns:minmax(0,1fr)}.hlp-status{grid-template-columns:repeat(2,minmax(0,1fr))}.hu-dl{flex-wrap:wrap;row-gap:8px}}
@media (max-width:720px){.hlp-kpis{grid-template-columns:repeat(2,minmax(0,1fr))}.hlp-kpis div+div{border-left:0}.hlp-status{grid-template-columns:minmax(0,1fr)}}
'''
rep('.chip.band-top{', css + '.chip.band-top{')

# ---------- js ----------
js = '''/* ---------- HLP daily readings ---------- */
(() => {
  const R = [['1 Nov','01 Nov, 10:07 am','164.9','166.6','845.0','531.3','313.8'],
             ['2 Nov','02 Nov, 10:06 am','166.6','168.3','850.0','531.3','318.8'],
             ['3 Nov','03 Nov, 10:06 am','168.3','169.8','735.0','531.3','203.8'],
             ['4 Nov','04 Nov, 10:15 am','169.8','171.1','655.0','531.3','123.8']];
  $('#hlp-body').innerHTML = R.map(r => `<tr><td class="n">${r[0]}</td><td>${r[1]}</td>
    <td><button class="hlp-ph" data-d="${r[0]}" aria-label="Meter photo for ${r[0]}"><svg class="i"><use href="#image"/></svg></button></td>
    <td class="r num">${r[2]}</td><td class="r num">${r[3]}</td><td class="r n">${r[4]}</td><td class="r num">${r[5]}</td><td class="r num over">${r[6]}</td>
    <td class="r dash gl">-</td><td class="r dash">-</td><td class="r dash">-</td><td class="r dash">-</td></tr>`).join('');
  const toast = m => { let t = $('#toast'); if(!t){ t = document.createElement('div'); t.id='toast'; t.className='toast'; t.setAttribute('role','status'); document.body.appendChild(t); }
    t.innerHTML = `<span>${m}</span>`; t.hidden = false; clearTimeout(t._h); t._h = setTimeout(() => t.hidden = true, 3500); };
  $('#hlp-body').addEventListener('click', e => { const b = e.target.closest('.hlp-ph'); if(b) toast(`Meter photo for ${b.dataset.d} opens here.`); });
  $('#hlp-ctl').addEventListener('submit', e => { e.preventDefault(); toast(`Showing ${$('#hlp-prop').value} for ${new Date($('#hlp-month').value+'-01').toLocaleString('en-GB',{month:'long',year:'numeric'})}.`); });
  $('#hlp-new').addEventListener('click', () => toast('The new HLP reading form opens here.'));
  $('#hlp-complete').addEventListener('click', () => toast('The electricity reading form opens here.'));
})();

'''
rep('/* ---------- Founder area tabs ---------- */', js + '/* ---------- Founder area tabs ---------- */')

# ---------- routing ----------
rep("const SECTIONS = [['founder','founder-sub',FVIEWS], ['dash','dash-sub',DVIEWS], ['portal','mp-sub',MVIEWS]];",
    "const TVIEWS = {'mt-overview':'view-mt-overview', 'mt-requests':'view-mt-requests', 'mt-hlp':'view-mt-hlp', 'mt-hlp-read':'view-mt-hlp-read', 'mt-hlp-budget':'view-mt-hlp-budget', 'mt-prev':'view-mt-prev', 'mt-spend':'view-mt-spend'};\n"
    "const SECTIONS = [['founder','founder-sub',FVIEWS], ['dash','dash-sub',DVIEWS], ['portal','mp-sub',MVIEWS], ['maint','mt-sub',TVIEWS]];")
rep("['prof-sub','[data-prof]',h => ['mp-profile','mp-idcard','mp-password','mp-policy','mp-docs','mp-goals'].includes(h)]];",
    "['prof-sub','[data-prof]',h => ['mp-profile','mp-idcard','mp-password','mp-policy','mp-docs','mp-goals'].includes(h)], ['hlp-sub','[data-hlpgrp]',h => h.startsWith('mt-hlp')]];")
rep("const all = Object.assign({}, FVIEWS, DVIEWS, MVIEWS)", "const all = Object.assign({}, FVIEWS, DVIEWS, MVIEWS, TVIEWS)")
rep("'mp-ref':'MMS Referrals & exit'})[h]",
    "'mp-ref':'MMS Referrals & exit', 'mt-overview':'MMS Maintenance', 'mt-requests':'MMS Maintenance Requests', 'mt-hlp':'MMS HLP Dashboard', 'mt-hlp-read':'MMS HLP Daily Readings', 'mt-hlp-budget':'MMS HLP Budget', 'mt-prev':'MMS Preventive & compliance', 'mt-spend':'MMS Spend & stock'})[h]")

open(p, 'w').write(s)
print('ok')
