import re
p = '/tmp/claude-0/-home-user/f7db019a-fc06-5e38-ba68-be3fbdbacbb4/scratchpad/mms-home.html'
s = open(p).read()


def rep(a, b, cnt=1):
    global s
    assert s.count(a) >= cnt, a[:70]
    s = s.replace(a, b, cnt)


logo = re.search(r'class="brand-logo" src="(data:image/[^"]+)"', s).group(1)

# 1. Profile sub-menu: drop ID card and Change password (both live on My profile now)
rep('          <a href="#mp-idcard" data-fv="mp-idcard">ID card</a>\n', '')
rep('          <a href="#mp-password" data-fv="mp-password">Change password</a>\n', '')
rep('<a class="card mp-ql" href="#mp-idcard">', '<a class="card mp-ql" href="#mp-profile" data-jump="idc-h">')

# 2. HR policy page
rep('''      <div class="empty"><svg class="i"><use href="#file"/></svg><b>HR policy</b><span>This page hasn't been designed yet.</span></div>''',
    f'''      <section class="card hrp">
        <span class="hrp-logo"><img src="{logo}" alt="Moustache"></span>
        <span class="hrp-ok"><svg class="i"><use href="#check"/></svg></span>
        <h2>You're all set</h2>
        <button class="btn-solid md" id="hrp-pdf"><svg class="i"><use href="#file"/></svg>View signed PDF</button>
      </section>''')

# 3. My goals page
rep('''      <div class="empty"><svg class="i"><use href="#target"/></svg><b>My goals</b><span>This page hasn't been designed yet.</span></div>''',
    '''      <div class="kpi-row">
        <div class="card kpi"><div class="k">FY2627 achievement</div><div class="v num">0%</div><div class="s">No scored goals</div></div>
        <div class="card kpi"><div class="k">Goals set</div><div class="v num">0</div><div class="s">this FY</div></div>
        <div class="card kpi"><div class="k">Achieved</div><div class="v num">0</div><div class="s up-t"><svg class="i ic-s"><use href="#check"/></svg>achieved</div></div>
        <div class="card kpi"><div class="k">Missed</div><div class="v num">0</div><div class="s down-t"><svg class="i ic-s"><use href="#x"/></svg>missed</div></div>
        <div class="card kpi"><div class="k">Pending</div><div class="v num">0</div><div class="s">not yet scored</div></div>
        <div class="card kpi"><div class="k">Annual OKRs</div><div class="v num">0</div><div class="s">FY2627</div></div>
      </div>
      <div class="mp-cols">
        <section class="card panel"><div class="mod-h"><h3>Annual objectives <span class="muted">(FY2627)</span></h3></div>
          <div class="mp-none"><svg class="i"><use href="#target"/></svg><span>No OKRs set yet.</span></div></section>
        <section class="card panel"><div class="mod-h"><h3>Monthly breakdown</h3></div>
          <div class="mp-none"><svg class="i"><use href="#cal"/></svg><span>No goals yet this FY.</span></div></section>
      </div>''')

# 4. Earlier (classic) My Portal shortcuts on Overview
rep('''      <section class="f-head"><div><div class="crumb">My Portal <span>/</span> Overview</div><h1>My Portal</h1></div></section>
      <div class="mp-top">''',
    '''      <section class="f-head"><div><div class="crumb">My Portal <span>/</span> Overview</div><h1>My Portal</h1></div></section>
      <div class="mp-short">
        <a class="card mp-sc" href="#mp-att"><span class="ib"><svg class="i"><use href="#clock"/></svg></span><span><b>Daily Attendance</b><small>Punch in / out, leave, balance.</small></span><svg class="i go-i"><use href="#arrow"/></svg></a>
        <a class="card mp-sc" href="#mp-exp"><span class="ib"><svg class="i"><use href="#plane"/></svg></span><span><b>Travel</b><small>Raise + track travel requests.</small></span><svg class="i go-i"><use href="#arrow"/></svg></a>
        <a class="card mp-sc" href="#mp-overview"><span class="ib"><svg class="i"><use href="#task"/></svg></span><span><b>Tasks</b><small>My tickets + property queue.</small></span><svg class="i go-i"><use href="#arrow"/></svg></a>
        <a class="card mp-sc" href="#mp-overview"><span class="ib"><svg class="i"><use href="#wrench"/></svg></span><span><b>Maintenance Request</b><small>Report an issue at your property.</small></span><svg class="i go-i"><use href="#arrow"/></svg></a>
      </div>
      <div class="mp-top">''')

js = r'''
/* ---------- My Portal: jumps + HR policy ---------- */
document.addEventListener('click', e => { const a = e.target.closest('[data-jump]'); if(!a) return;
  if(location.hash === '#mp-profile'){ e.preventDefault(); document.getElementById(a.dataset.jump)?.scrollIntoView({behavior:'smooth', block:'start'}); }
  else setTimeout(() => document.getElementById(a.dataset.jump)?.scrollIntoView({block:'start'}), 60); });
$('#hrp-pdf').addEventListener('click', () => { let t = $('#toast'); if(!t){ t = document.createElement('div'); t.id='toast'; t.className='toast'; t.setAttribute('role','status'); document.body.appendChild(t); }
  t.innerHTML = '<span>Your signed HR policy PDF opens from the live app.</span>'; t.hidden = false; clearTimeout(t._h); t._h = setTimeout(() => t.hidden = true, 3500); });

'''
rep("/* ---------- Founder area tabs ---------- */", js + "/* ---------- Founder area tabs ---------- */")

css = '''
/* HR policy + My Portal shortcuts */
.hrp{display:flex;flex-direction:column;align-items:center;gap:14px;max-width:560px;width:100%;margin:8px auto 0;padding:40px 24px;text-align:center}
.hrp-logo{width:72px;height:72px;border-radius:18px;background:var(--side);display:grid;place-items:center}
.hrp-logo img{width:56px;height:auto}
.hrp-ok{width:44px;height:44px;border-radius:50%;background:var(--good-bg);color:var(--good-fg);display:grid;place-items:center}
.hrp-ok svg{width:22px;height:22px;stroke-width:2.4}
.hrp h2{margin:0;font-size:18px;font-weight:700;color:var(--heading)}
.hrp .btn-solid svg{width:16px;height:16px}
.mp-short{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}
.mp-sc{display:flex;align-items:center;gap:12px;padding:14px 16px;text-decoration:none}
.mp-sc:hover{border-color:#bfd0ea}
.mp-sc > span:nth-child(2){flex:1;min-width:0}
.mp-sc b{display:block;font-size:13.5px;font-weight:600;color:var(--ink)}
.mp-sc small{display:block;font-size:12px;color:var(--muted)}
.go-i{width:16px!important;height:16px!important;color:var(--faint)}
.mp-sc:hover .go-i{color:var(--accent-ink)}
@media (max-width:1100px){.mp-short{grid-template-columns:repeat(2,minmax(0,1fr))}}
'''
rep('.chip.band-top{', css + '.chip.band-top{')
open(p, 'w').write(s)
print('ok')
