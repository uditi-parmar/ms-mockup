d = '/tmp/claude-0/-home-user/f7db019a-fc06-5e38-ba68-be3fbdbacbb4/scratchpad/'
p = d + 'mms-home.html'
s = open(p).read()


def rep(a, b, cnt=1):
    global s
    assert s.count(a) >= cnt, a[:70]
    s = s.replace(a, b, cnt)


PLACE = [  # hash, crumb, title, icon
    ('mp-idcard', 'Profile', 'ID card', 'user'),
    ('mp-password', 'Profile', 'Change password', 'lock'),
    ('mp-policy', 'Profile', 'HR policy', 'file'),
    ('mp-docs', 'Profile', 'Documents', 'file'),
    ('mp-goals', 'Profile', 'My goals', 'target'),
    ('mp-pay', None, 'Pay & tax', 'wallet'),
    ('mp-att', None, 'Attendance & leave', 'cal'),
    ('mp-exp', None, 'Expenses & travel', 'plane'),
    ('mp-assets', None, 'Assets & IT', 'brief'),
    ('mp-ref', None, 'Referrals & exit', 'users'),
]

# sidebar
rep('      <a href="#"><svg class="i"><use href="#user"/></svg>My Portal</a>',
    '''      <a href="#mp-overview" class="parent" data-view="portal" aria-expanded="false"><svg class="i"><use href="#user"/></svg>My Portal<svg class="i caret"><use href="#chev"/></svg></a>
      <div class="subnav" id="mp-sub" aria-label="My Portal sections" hidden>
        <a href="#mp-overview" data-fv="mp-overview">Overview</a>
        <a href="#mp-profile" data-prof="1" class="has-dd">Profile<svg class="i dd"><use href="#chevd"/></svg></a>
        <div class="sub2" id="prof-sub" hidden>
          <a href="#mp-profile" data-fv="mp-profile">My profile</a>
          <a href="#mp-idcard" data-fv="mp-idcard">ID card</a>
          <a href="#mp-password" data-fv="mp-password">Change password</a>
          <a href="#mp-policy" data-fv="mp-policy">HR policy</a>
          <a href="#mp-docs" data-fv="mp-docs">Documents</a>
          <a href="#mp-goals" data-fv="mp-goals">My goals</a>
        </div>
        <a href="#mp-pay" data-fv="mp-pay" class="has-dd">Pay &amp; tax<svg class="i dd"><use href="#chevd"/></svg></a>
        <a href="#mp-att" data-fv="mp-att" class="has-dd">Attendance &amp; leave<svg class="i dd"><use href="#chevd"/></svg></a>
        <a href="#mp-exp" data-fv="mp-exp" class="has-dd">Expenses &amp; travel<svg class="i dd"><use href="#chevd"/></svg></a>
        <a href="#mp-assets" data-fv="mp-assets" class="has-dd">Assets &amp; IT<svg class="i dd"><use href="#chevd"/></svg></a>
        <a href="#mp-ref" data-fv="mp-ref" class="has-dd">Referrals &amp; exit<svg class="i dd"><use href="#chevd"/></svg></a>
      </div>''')

views = open(d + 'mp_html.txt').read()
for h, crumb, title, ic in PLACE:
    c = f'My Portal <span>/</span> {crumb} <span>/</span> {title}' if crumb else f'My Portal <span>/</span> {title.replace("&", "&amp;")}'
    t = title.replace('&', '&amp;')
    views += f'''    <main class="content view" id="view-{h}" hidden>
      <section class="f-head"><div><div class="crumb">{c}</div><h1>{t}</h1></div></section>
      <div class="empty"><svg class="i"><use href="#{ic}"/></svg><b>{t}</b><span>This page hasn't been designed yet.</span></div>
    </main>
'''
end_last = s.index('</main>', s.index('id="view-db-depts"')) + len('</main>')
s = s[:end_last] + views + s[end_last:]

# routing: generic sections
a = s.index('/* ---------- Page routing (sidebar) ---------- */')
b = s.index('\n}\n', a) + 3
fv_line = s[s.index('const FVIEWS', a):s.index('\n', s.index('const FVIEWS', a))]
dv_line = s[s.index('const DVIEWS', a):s.index('\n', s.index('const DVIEWS', a))]
t0 = s.index("document.title = (", a)
titles = s[t0 + len("document.title = ("):s.index(")[h] || 'MMS Home Redesign'", t0)]
mv = "const MVIEWS = {'mp-overview':'view-mp-overview', 'mp-profile':'view-mp-profile', " + ", ".join(f"'{h}':'view-{h}'" for h, *_ in PLACE) + "};"
mtitles = "{'mp-overview':'MMS My Portal', 'mp-profile':'MMS My Profile', " + ", ".join(f"'{h}':'MMS {t}'" for h, _, t, _ in PLACE) + "}"
s = s[:a] + '/* ---------- Page routing (sidebar) ---------- */\n' + fv_line + '\n' + dv_line + '\n' + mv + r'''
const SECTIONS = [['founder','founder-sub',FVIEWS], ['dash','dash-sub',DVIEWS], ['portal','mp-sub',MVIEWS]];
const SUBS = [['pg-sub','[data-pg]',h => h==='perf'||h==='goals'], ['ap-sub','[data-apr]',h => h.startsWith('ap-')],
  ['ctl-sub','[data-ctl]',h => h==='audit-log'||h==='typography'], ['bld-sub','[data-bld]',h => h==='db-feeds'||h==='db-feedbuilder'],
  ['prof-sub','[data-prof]',h => ['mp-profile','mp-idcard','mp-password','mp-policy','mp-docs','mp-goals'].includes(h)]];
function route(){
  const h = location.hash.slice(1);
  const all = Object.assign({}, FVIEWS, DVIEWS, MVIEWS), inSec = !!all[h];
  $('#view-home').hidden = inSec;
  Object.entries(all).forEach(([k,id]) => $('#'+id).hidden = k !== h);
  SECTIONS.forEach(([v,sub,map]) => { const on = !!map[h]; $('#'+sub).hidden = !on;
    const l = $(`.nav a[data-view="${v}"]`); l.setAttribute('aria-expanded', on); l.querySelector('.caret use').setAttribute('href', on ? '#chevd' : '#chev'); });
  SUBS.forEach(([sub,sel,test]) => { const on = test(h); $('#'+sub).hidden = !on; $(sel).classList.toggle('pg-open', on); });
  document.querySelectorAll('[data-fv]').forEach(a => { const on = a.dataset.fv === h; a.classList.toggle('on', on); on ? a.setAttribute('aria-current','page') : a.removeAttribute('aria-current'); });
  const hl = $('.nav a[data-view="home"]');
  hl.classList.toggle('on', !inSec);
  if(!inSec){ hl.setAttribute('aria-current','page'); show(h); } else hl.removeAttribute('aria-current');
  document.title = Object.assign({}, ''' + titles + ', ' + mtitles + r''')[h] || 'MMS Home Redesign';
  window.scrollTo(0,0);
}
''' + s[b:]

js = r'''
/* ---------- My Portal ---------- */
(function(){
  const toastMsg = m => { let t = $('#toast'); if(!t){ t = document.createElement('div'); t.id='toast'; t.className='toast'; t.setAttribute('role','status'); document.body.appendChild(t); }
    t.innerHTML = `<span>${m}</span>`; t.hidden = false; clearTimeout(t._h); t._h = setTimeout(() => t.hidden = true, 3500); };
  let inn = true;
  $('#mp-punch').addEventListener('click', e => { inn = !inn;
    $('#mp-punch-s').innerHTML = inn ? 'Punched in <span>since 09:19 am</span>' : 'Punched out <span>just now</span>';
    e.currentTarget.innerHTML = (inn ? 'Punch Out' : 'Punch In') + ' <svg class="i"><use href="#arrow"/></svg>';
    e.currentTarget.classList.toggle('in', !inn); toastMsg(inn ? 'Punched in' : 'Punched out'); });
  $('#mp-edit').addEventListener('click', () => toastMsg('Your details open for editing here. HR can see every change.'));
  $('#mp-photo').addEventListener('change', e => { const f = e.target.files[0]; if(!f) return;
    if(f.size > 5*1024*1024){ toastMsg('That photo is over 5 MB. Choose a smaller JPG or PNG.'); return; }
    const r = new FileReader(); r.onload = () => { $('#mp-av').innerHTML = `<img src="${r.result}" alt="Your photo">`; toastMsg('Photo updated'); }; r.readAsDataURL(f); });
})();

'''
rep("/* ---------- Founder area tabs ---------- */", js + "/* ---------- Founder area tabs ---------- */")

css = '''
/* My Portal */
.mp-top{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr) minmax(0,1fr);gap:12px;align-items:start}
.mp-att{display:flex;flex-direction:column;gap:8px}
.mp-punch{display:flex;align-items:center;gap:14px;padding:16px 18px}
.mp-punch-t{flex:1;display:flex;flex-direction:column;gap:2px}
.mp-punch-t small{font-size:10px;font-weight:600;letter-spacing:.08em;color:var(--muted)}
.mp-punch-t > b{font-size:16px;font-weight:600;color:var(--ink)}
.mp-punch-t > b span{font-weight:500;color:var(--sub)}
.mp-punch-t em{display:flex;align-items:center;gap:6px;font-style:normal;font-size:12px;color:var(--sub)}
.mp-punch-t em i{width:8px;height:8px;border-radius:50%;background:var(--ok)}
.mp-punch-t em b{color:var(--good-fg)}
.btn-out.in{background:var(--ok)}
.mp-month{margin:0;padding-left:4px;font-size:12.5px;color:var(--muted)}
.mp-l{margin-top:6px;font-size:12.5px}
.mp-id{display:flex;align-items:center;gap:18px;padding:16px 20px;flex-wrap:wrap}
.mp-av{width:56px;height:56px;border-radius:50%;background:var(--pale);color:var(--accent-ink);display:grid;place-items:center;font-size:18px;font-weight:700;overflow:hidden;flex:none}
.mp-av img{width:100%;height:100%;object-fit:cover}
.mp-up{display:flex;flex-direction:column;gap:4px}
.mp-up label{cursor:pointer;align-self:flex-start;display:inline-flex;align-items:center}
.mp-up small{font-size:11.5px;color:var(--muted)}
.mp-who{flex:1;display:flex;flex-direction:column;gap:1px;padding-left:18px;border-left:1px solid var(--line)}
.mp-who b{font-size:15px;font-weight:600;color:var(--ink)}
.mp-who span{font-size:12.5px;color:var(--sub)}
.mp-links{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:10px}
.mp-ql{display:flex;align-items:center;gap:12px;padding:12px 14px;text-decoration:none}
.mp-ql:hover{border-color:#bfd0ea}
.mp-ql b{display:block;font-size:13px;font-weight:600;color:var(--ink)}
.mp-ql small{display:block;font-size:12px;color:var(--accent-ink);font-weight:500}
.mp-cols{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;align-items:stretch}
.mp-dl{margin:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));column-gap:24px}
.mp-dl div{display:flex;flex-direction:column;gap:2px;padding:9px 0;border-bottom:1px solid var(--line);min-width:0}
.mp-dl dt{font-size:10.5px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;color:var(--muted)}
.mp-dl dd{margin:0;font-size:13px;font-weight:500;color:var(--ink);word-break:break-word}
.mp-dl dd.nul{color:var(--faint)}
.mp-none{display:flex;align-items:center;gap:10px;padding:14px;border-radius:10px;background:var(--surface-2);font-size:13px;color:var(--text)}
.mp-none svg{color:var(--muted)}
@media (max-width:1360px){.mp-links{grid-template-columns:repeat(3,minmax(0,1fr))}.mp-top{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}.mp-att{grid-column:1/-1}}
@media (max-width:1100px){.mp-cols{grid-template-columns:minmax(0,1fr)}}
@media (max-width:720px){.mp-top,.mp-dl{grid-template-columns:minmax(0,1fr)}.mp-links{grid-template-columns:repeat(2,minmax(0,1fr))}}
'''
rep('.chip.band-top{', css + '.chip.band-top{')
open(p, 'w').write(s)
print('ok')
