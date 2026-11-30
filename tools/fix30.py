d = '/tmp/claude-0/-home-user/f7db019a-fc06-5e38-ba68-be3fbdbacbb4/scratchpad/'
p = d + 'mms-home.html'
s = open(p).read()


def rep(a, b, cnt=1):
    global s
    assert s.count(a) >= cnt, a[:70]
    s = s.replace(a, b, cnt)


# tokens for "punch missing"
rep("--top-fg:#065f46; --top-bg:#d1fae5;", "--top-fg:#065f46; --top-bg:#d1fae5; --miss-fg:#c2410c; --miss-bg:#ffedd5;")
rep("--top-fg:#86efac; --top-bg:rgba(34,197,94,.22);", "--top-fg:#86efac; --top-bg:rgba(34,197,94,.22); --miss-fg:#fdba74; --miss-bg:rgba(249,115,22,.16);", 2)

# sidebar: Attendance & leave -> five pages
rep('<a href="#mp-att" data-fv="mp-att" class="has-dd">Attendance &amp; leave<svg class="i dd"><use href="#chevd"/></svg></a>',
    '''<a href="#mp-att" data-attgrp="1" class="has-dd">Attendance &amp; leave<svg class="i dd"><use href="#chevd"/></svg></a>
        <div class="sub2" id="att-sub" hidden>
          <a href="#mp-att" data-fv="mp-att">My attendance</a>
          <a href="#mp-leave" data-fv="mp-leave">Leave statement</a>
          <a href="#mp-holidays" data-fv="mp-holidays">Holidays</a>
          <a href="#mp-shifts" data-fv="mp-shifts">My shifts</a>
          <a href="#mp-reg" data-fv="mp-reg">Regularization</a>
        </div>''')

# My attendance view (replace placeholder content)
a = s.index('<main class="content view" id="view-mp-att" hidden>') + len('<main class="content view" id="view-mp-att" hidden>')
b = s.index('</main>', a)
s = s[:a] + '\n' + open(d + 'att_html.txt').read() + '    ' + s[b:]

# placeholder pages for the other four
ph = ''
for h, t, ic in [('mp-leave', 'Leave statement', 'chart'), ('mp-holidays', 'Holidays', 'cal'), ('mp-shifts', 'My shifts', 'clock'), ('mp-reg', 'Regularization', 'calcheck')]:
    ph += f'''    <main class="content view" id="view-{h}" hidden>
      <section class="f-head"><div><div class="crumb">My Portal <span>/</span> Attendance &amp; leave <span>/</span> {t}</div><h1>{t}</h1></div></section>
      <div class="empty"><svg class="i"><use href="#{ic}"/></svg><b>{t}</b><span>This page hasn't been designed yet.</span></div>
    </main>
'''
end_att = s.index('</main>', s.index('id="view-mp-att"')) + len('</main>')
s = s[:end_att] + '\n' + ph + s[end_att:]

rep("const MVIEWS = {", "const MVIEWS = {'mp-leave':'view-mp-leave', 'mp-holidays':'view-mp-holidays', 'mp-shifts':'view-mp-shifts', 'mp-reg':'view-mp-reg', ")
rep("['pay-sub','[data-paygrp]',", "['att-sub','[data-attgrp]',h => ['mp-att','mp-leave','mp-holidays','mp-shifts','mp-reg'].includes(h)], ['pay-sub','[data-paygrp]',")
rep("'mp-att':'MMS Attendance & leave'", "'mp-att':'MMS My Attendance', 'mp-leave':'MMS Leave Statement', 'mp-holidays':'MMS Holidays', 'mp-shifts':'MMS My Shifts', 'mp-reg':'MMS Regularization'")
rep('<div class="crumb">My Portal <span>/</span> Pay &amp; tax <span>/</span> Salary slips</div>', '<div class="crumb">My Portal <span>/</span> Pay &amp; tax <span>/</span> Salary slips</div>')

js = r'''
/* ---------- My Portal: My attendance ---------- */
(function(){
  /* November 2026 punches, as shown on the current page (joined 23 Nov) */
  const PUNCH = [
    ['28 Nov','09:19',null],['27 Nov','09:27','18:28'],['26 Nov','09:25','18:28'],['25 Nov','09:17','18:19'],['24 Nov','09:13','18:05'],['23 Nov','11:24','18:29']];
  const LOC = 'Jaipur Municipal Corporation, Sanganer Tehsil, Jaipur, Rajasthan, 302029, India';
  const DAY = {23:['half','½','Half day · 11:24 - 18:29'],24:['early','-8m','Early checkout · 09:13 - 18:05'],25:['present','','Present · 09:17 - 18:19'],
    26:['present','','Present · 09:25 - 18:28'],27:['present','','Present · 09:27 - 18:28'],28:['miss','','Punch missing · in 09:19, no check-out yet']};
  const JOIN = 23, TODAY = 28, HOL = {9:'Diwali',10:'Diwali'};
  let ym = [2026, 10]; /* month index 10 = November */
  function drawCal(){
    const [y, m] = ym, first = new Date(y, m, 1), days = new Date(y, m + 1, 0).getDate();
    const lead = (first.getDay() + 6) % 7, nov = y === 2026 && m === 10;
    $('#cal-month').textContent = first.toLocaleDateString('en-IN', {month:'long', year:'numeric'});
    let h = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map(d => `<span class="cal-dow">${d}</span>`).join('');
    for(let i = 0; i < lead; i++) h += '<span class="cal-d blank"></span>';
    for(let d = 1; d <= days; d++){
      const before = (y < 2026) || (y === 2026 && (m < 10 || (nov && d < JOIN)));
      const future = (y > 2026) || (y === 2026 && (m > 10 || (nov && d > TODAY)));
      const st = nov ? DAY[d] : null, hol = nov && HOL[d];
      const cls = st ? st[0] : before ? 'pre' : future ? 'fut' : '';
      const title = st ? st[2] : hol ? `Holiday · ${hol}` : before ? 'Before your joining date' : future ? 'Upcoming' : '';
      h += `<span class="cal-d ${cls} ${hol?'holi':''} ${nov && d===TODAY?'today':''}" title="${title}" role="gridcell"><b>${d}</b>${st && st[1] ? `<small>${st[1]}</small>` : hol ? '<small>Holiday</small>' : ''}</span>`;
    }
    $('#cal').innerHTML = h;
    $('#cal-note').hidden = !nov; $('#cal-count').style.visibility = nov ? '' : 'hidden';
    $('.hol-list').hidden = !nov;
    $('#cal-next').disabled = y === 2026 && m >= 11;
  }
  $('#cal-prev').addEventListener('click', () => { ym = ym[1] ? [ym[0], ym[1]-1] : [ym[0]-1, 11]; drawCal(); });
  $('#cal-next').addEventListener('click', () => { ym = ym[1] < 11 ? [ym[0], ym[1]+1] : [ym[0]+1, 0]; drawCal(); });
  drawCal();
  $('#punch-body').innerHTML = PUNCH.map(([d,i,o]) => `<tr><td class="n">${d}</td><td class="n in-t">${i}</td><td class="n ${o?'out-t':'zero'}">${o||'-'}</td>
    <td><span class="selfies"><span class="selfie"><svg class="i"><use href="#user"/></svg></span>${o?'<span class="selfie"><svg class="i"><use href="#user"/></svg></span>':''}</span></td>
    <td class="loc-c" title="${LOC}">${LOC} · <a class="link" href="#mp-att">Map</a></td><td><span class="chip good nodot"><svg class="i ic-s"><use href="#check"/></svg>In fence</span></td></tr>`).join('');
  const toastMsg = m => { let t = $('#toast'); if(!t){ t = document.createElement('div'); t.id='toast'; t.className='toast'; t.setAttribute('role','status'); document.body.appendChild(t); }
    t.innerHTML = `<span>${m}</span>`; t.hidden = false; clearTimeout(t._h); t._h = setTimeout(() => t.hidden = true, 3500); };
  $('#loc-try').addEventListener('click', () => toastMsg("Still can't read your location. Allow location for this site, then try again."));
  $('#loc-refresh').addEventListener('click', () => toastMsg('Checking your location…'));
  $('#co-claim').addEventListener('click', () => toastMsg('The comp-off claim form opens here.'));
  $('#lv-new').addEventListener('click', () => toastMsg('The leave request form opens here.'));
})();

'''
rep("/* ---------- Founder area tabs ---------- */", js + "/* ---------- Founder area tabs ---------- */")

css = '''
/* My attendance */
.who-tag{display:inline-flex;align-items:center;gap:6px;padding:6px 12px;border:1px solid var(--border);border-radius:999px;font-size:12.5px;font-weight:500;color:var(--text)}
.who-tag svg{width:14px;height:14px;color:var(--icon-blue)}
#view-mp-att{gap:12px}
#view-mp-att .panel{padding:16px 18px;gap:10px}
.att-grid{display:grid;grid-template-columns:minmax(0,1.55fr) minmax(0,1fr);gap:12px;align-items:start}
.att-side{display:flex;flex-direction:column;gap:12px;min-width:0}
.mnav{display:flex;align-items:center;gap:8px}
.mnav b{min-width:120px;text-align:center;font-size:13px;font-weight:600;color:var(--ink)}
.mnav .mv{border:1px solid var(--border)}
.cal{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:5px}
.cal-dow{font-size:10.5px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;color:var(--muted);text-align:center;padding-bottom:2px}
.cal-d{height:46px;border-radius:9px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;background:var(--surface-2);font-size:13px;color:var(--ink)}
.cal-d b{font-weight:600}
.cal-d small{font-size:10px;font-weight:600}
.cal-d.blank{background:none}
.cal-d.pre{background:none;color:var(--faint)}
.cal-d.fut{background:var(--surface);border:1px dashed var(--border);color:var(--muted)}
.cal-d.present{background:var(--good-bg);color:var(--good-fg)}
.cal-d.early{background:var(--good-bg);color:var(--good-fg);box-shadow:inset 0 -3px 0 #14b8a6}
.cal-d.half{background:var(--watch-bg);color:var(--watch-fg)}
.cal-d.miss{background:var(--miss-bg);color:var(--miss-fg)}
.cal-d.holi small{color:#d97706}
.cal-d.today{outline:2px solid var(--icon-blue);outline-offset:1px}
.att-warn{margin:0}
.att-warn b{font-weight:600}
.cal-foot{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap}
.cal-count{font-size:12.5px;color:var(--muted)}
.cal-count b{color:var(--ink)}
.cal-legend{display:flex;flex-wrap:wrap;gap:4px 12px;font-size:11.5px;color:var(--muted)}
.cal-legend span{display:flex;align-items:center;gap:5px}
.k{width:9px;height:9px;border-radius:3px;display:inline-block}
.k.present{background:var(--good-fg)}.k.early{background:#14b8a6}.k.half{background:var(--watch-fg)}.k.miss{background:var(--miss-fg)}
.k.leave{background:var(--ink)}.k.hol{background:#fdba74}.k.off{background:var(--icon-blue)}.k.abs{background:var(--act-fg)}.k.pen{background:#e11d48}
.hol-list{display:flex;flex-wrap:wrap;align-items:center;gap:6px 16px;padding-top:8px;border-top:1px solid var(--line);font-size:12.5px;color:var(--ink)}
.hol-list[hidden]{display:none}
.hol-list > b{font-weight:600;margin-right:4px}
.hol-list > span{display:flex;align-items:center;gap:6px}
.hol-list em{font-style:normal;color:var(--muted);font-variant-numeric:tabular-nums}
.today-h{display:flex;justify-content:space-between;align-items:flex-start;gap:10px}
.today-h small{display:block;font-size:10px;font-weight:600;letter-spacing:.08em;color:var(--muted)}
.today-h b{display:block;font-size:17px;font-weight:700;color:var(--heading)}
.today-h .up-t{font-size:12.5px}
.loc-warn{display:flex;flex-direction:column;gap:4px;padding:10px 12px;border-radius:10px;background:var(--act-bg);font-size:12.5px;color:var(--act-fg)}
.loc-warn > b{font-weight:600}
.loc-warn details{margin-top:2px;color:var(--text)}
.loc-warn summary{cursor:pointer;font-weight:600;color:var(--act-fg)}
.loc-warn ol{margin:6px 0 4px;padding-left:18px;line-height:1.6}
.loc-warn p{margin:0;font-size:11.5px;line-height:1.5;color:var(--muted)}
.loc-btns{display:flex;gap:6px;flex-wrap:wrap;margin-top:6px}
.loc-btns a{display:inline-flex;align-items:center;text-decoration:none}
.punch-row{display:grid;grid-template-columns:auto auto auto minmax(0,1fr);gap:10px;align-items:center;font-size:12.5px;color:var(--text)}
.punch-row > b{font-size:14px;color:var(--ink)}
.punch-row small{display:block;font-size:11.5px;color:var(--muted)}
.selfie{width:28px;height:28px;border-radius:50%;background:var(--pale);color:var(--icon-blue);display:inline-grid;place-items:center;border:2px solid var(--surface)}
.selfie svg{width:14px;height:14px}
.selfies{display:flex}.selfies .selfie + .selfie{margin-left:-8px}
.pl-row{display:flex;align-items:center;gap:18px;flex-wrap:wrap}
.pl-big{display:flex;align-items:flex-end;gap:6px}
.pl-big b{font-size:34px;font-weight:800;line-height:1;color:var(--icon-blue)}
.pl-big span{font-size:11.5px;color:var(--muted);line-height:1.3}
.pl-eq{display:flex;align-items:center;gap:6px}
.pl-eq > span{display:flex;flex-direction:column;align-items:center;min-width:52px;padding:5px 8px;border-radius:8px;background:var(--surface-2)}
.pl-eq > span.res{background:var(--pale)}
.pl-eq small{font-size:9px;font-weight:600;letter-spacing:.06em;color:var(--muted)}
.pl-eq b{font-size:14px;font-weight:700;color:var(--ink)}
.pl-eq i{font-style:normal;color:var(--faint);font-weight:600}
.att-side .mp-none b{font-weight:600}
.att-side .panel .fine{margin:0}
.att-side .chip{align-self:flex-start}
.punch-tbl .in-t{color:var(--good-fg)}.punch-tbl .out-t{color:var(--act-fg)}
.loc-c{font-size:12.5px;color:var(--text);max-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
@media (max-width:1280px){.att-grid{grid-template-columns:minmax(0,1fr)}}
'''
rep('.chip.band-top{', css + '.chip.band-top{')
open(p, 'w').write(s)
print('ok')
