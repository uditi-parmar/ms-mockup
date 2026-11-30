p = '/tmp/claude-0/-home-user/f7db019a-fc06-5e38-ba68-be3fbdbacbb4/scratchpad/mms-home.html'
s = open(p).read()
def rep(a, b):
    global s
    assert s.count(a) == 1, a[:70]
    s = s.replace(a, b, 1)
v0 = s.index('<main class="content view" id="view-mt-hlp-read"'); v1 = s.index('</main>', v0)
view = s[v0:v1]
e0 = view.index('          <section class="card panel hlp-util"'); e1 = view.index('</section>', view.index('<div class="tbl-wrap">', e0)) + len('</section>\n')
el = view[e0:e1]
view = view[:e0] + view[e1:]
# dedent electricity by 2 and place after grid
el = '\n'.join(l[2:] if l.startswith('  ') else l for l in el.split('\n'))
old_thead = el[el.index('<thead>'):el.index('</thead>') + len('</thead>')]
el = el.replace(old_thead, '<thead><tr><th>Date</th><th class="r">Opening<small>meter reading</small></th><th class="r">Closing<small>meter reading</small></th><th class="r">Units used<small>kWh</small></th><th class="r">Vs allowance<small>531.3 kWh/day</small></th><th class="c">Meter photo</th></tr></thead>')
end = view.rindex('      </div>\n')
view = view[:end] + '      </div>\n\n' + el + view[end + len('      </div>\n'):]
# health card: link in header, tighter
view = view.replace('<div class="mod-h"><h3 id="hlp-hh"><svg class="i"><use href="#shield"/></svg>HLP health</h3></div>',
  '<div class="mod-h"><h3 id="hlp-hh"><svg class="i"><use href="#shield"/></svg>HLP health</h3><a class="link" href="#mt-hlp">View all alerts <svg class="i"><use href="#arrow"/></svg></a></div>')
view = view.replace('          <a class="btn-ghost hh-all" href="#mt-hlp">View all alerts<svg class="i"><use href="#arrow"/></svg></a>\n', '')
s = s[:v0] + view + s[v1:]

rep('''    <td><button class="hlp-ph" data-d="${r[0]}" aria-label="Meter photo for ${r[0]}"><svg class="i"><use href="#image"/></svg></button></td>
    <td class="r num">${r[2]}</td><td class="r num">${r[3]}</td><td class="r n">${r[4]}</td><td class="r num">${r[5]}</td><td class="r num over">${r[6]}</td>
    <td class="r dash gl">-</td><td class="r dash">-</td><td class="r dash">-</td><td class="r dash">-</td></tr>`).join('');''',
'''    <td class="r num">${r[2]}</td><td class="r num">${r[3]}</td><td class="r n">${r[4]}</td>
    <td class="r num over">+${r[6]} <small>over</small></td>
    <td class="c"><button class="hlp-ph" data-d="${r[0]}"><svg class="i"><use href="#image"/></svg>View</button></td></tr>`).join('');''')
rep('''$('#hlp-body').innerHTML = R.map(r => `<tr><td class="n">${r[0]}</td><td>${r[1]}</td>''',
    '''$('#hlp-body').innerHTML = R.map(r => `<tr><td><b class="hd">${r[0]}</b><small class="hsub">Submitted ${r[1].split(', ')[1]}</small></td>''')
css = '''.hlp-grid{align-items:stretch}
.hlp-health{gap:8px}
.hlp-health .hh{padding:10px 12px;flex:1}
.hlp-tbl{table-layout:fixed}
.hlp-tbl th.c,.hlp-tbl td.c{text-align:center;width:140px}
.hlp-tbl .hd{display:block;font-weight:600}
.hlp-tbl .hsub{display:block;font-size:11.5px;color:var(--muted)}
.hlp-tbl td.over small{font-size:11.5px;font-weight:500}
.hlp-tbl td{padding-top:9px;padding-bottom:9px}
.hlp-tbl th:last-child,.hlp-tbl td:last-child{padding-right:16px}
.hlp-ph{width:auto;height:30px;padding:0 12px;display:inline-flex;gap:6px;align-items:center;font-size:12px;font-weight:600;border-radius:999px}
.hlp-ph .i{width:14px;height:14px}
'''
rep('@media (max-width:1280px){.hlp-grid', css + '@media (max-width:1280px){.hlp-grid')
open(p, 'w').write(s); print('ok')
