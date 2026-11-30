p = '/tmp/claude-0/-home-user/f7db019a-fc06-5e38-ba68-be3fbdbacbb4/scratchpad/mms-home.html'
s = open(p).read()


def rep(a, b, cnt=1):
    global s
    assert s.count(a) >= cnt, a[:70]
    s = s.replace(a, b, cnt)


v0 = s.index('<main class="content view" id="view-mp-tds"')
v1 = s.index('</main>', v0)
view = s[v0:v1]

# put "Other deductions" and "Other income" side by side
od0 = view.index('      <section class="card panel"><div class="mod-h"><h3>Other deductions</h3></div>')
od1 = view.index('</section>', od0) + len('</section>')
od = view[od0:od1]
oi0 = view.index('      <section class="card panel"><div class="mod-h"><h3>Other income</h3></div>')
oi1 = view.index('</section>', oi0) + len('</section>')
oi = view[oi0:oi1]
view = view[:oi0] + view[oi1:]          # remove other income (it comes after)
view = view.replace(od, '      <div class="tds-cols two">\n' + od + '\n' + oi.replace('<div class="tgrid g2">', '<div class="tgrid g2">', 1) + '\n      </div>', 1)
# other deductions fields: 3 across still fits in half width at 1600, keep g3
s = s[:v0] + view + s[v1:]

css = '''
/* TDS page: compact */
#view-mp-tds{gap:10px}
#view-mp-tds .panel{padding:14px 16px;gap:10px;border-radius:14px}
#view-mp-tds .mod-h h3{font-size:14px}
#view-mp-tds .mod-h p{font-size:11.5px}
#view-mp-tds .note{padding:8px 12px}
#view-mp-tds .idc-warn{padding:8px 12px;margin:0}
#view-mp-tds .tds-snap{gap:10px}
#view-mp-tds .reg-grid{gap:10px}
#view-mp-tds .reg{padding:12px 14px;gap:4px}
#view-mp-tds .reg-dl div{padding:2px 0;font-size:12px}
#view-mp-tds .reg-dl div.sub{margin-top:2px;padding-top:5px}
#view-mp-tds .reg-tot{padding-top:6px}
#view-mp-tds .reg-tot b{font-size:16px}
#view-mp-tds .reco{padding:8px 12px}
#view-mp-tds .tds-cols{gap:10px}
#view-mp-tds .tgrid{gap:8px 12px}
#view-mp-tds .tf{gap:4px}
#view-mp-tds .tf input{height:34px;border-radius:8px;font-size:12.5px}
#view-mp-tds .tf small{font-size:11px;line-height:1.3}
#view-mp-tds .tchk{padding-top:0;font-size:12.5px}
#view-mp-tds .tds-save{padding:8px 14px}
/* white checkboxes with a blue tick */
.tchk input{appearance:none;-webkit-appearance:none;width:18px;height:18px;margin:0;flex:none;border:1.5px solid #cbd5e1;border-radius:5px;background:var(--surface) center/12px no-repeat;cursor:pointer}
.tchk input:checked{border-color:var(--icon-blue);background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%232563eb' stroke-width='3.2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m5 12.5 4.5 4.5L19 7.5'/%3E%3C/svg%3E")}
.tchk input:focus-visible{outline:2px solid var(--icon-blue);outline-offset:2px}
'''
rep('.chip.band-top{', css + '.chip.band-top{')
open(p, 'w').write(s)
print('ok')
