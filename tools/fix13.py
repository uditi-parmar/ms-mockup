d = '/tmp/claude-0/-home-user/f7db019a-fc06-5e38-ba68-be3fbdbacbb4/scratchpad/'
p = d + 'mms-home.html'
s = open(p).read()


def rep(a, b, cnt=1):
    global s
    assert s.count(a) >= cnt, a[:70]
    s = s.replace(a, b, cnt)


rep('family=Poppins:wght@400;500;600;700;800&display=swap',
    'family=Poppins:wght@400;500;600;700;800&family=Inter:wght@400;600;700&family=IBM+Plex+Sans:wght@400;600;700&family=Roboto:wght@400;500;700&family=DM+Sans:wght@400;600;700&display=swap')
rep('        <a href="#founder">Control</a>', '''        <a href="#audit-log" data-ctl="1" class="has-dd">Control<svg class="i dd"><use href="#chevd"/></svg></a>
        <div class="sub2" id="ctl-sub" hidden>
          <a href="#audit-log" data-fv="audit-log">Audit log</a>
          <a href="#typography" data-fv="typography">Typography</a>
        </div>''')
end_ez = s.index('</main>', s.index('id="view-ezee"')) + len('</main>')
s = s[:end_ez] + open(d + 'ctl_html.txt').read() + s[end_ez:]

rep("ezee:'view-ezee'};", "ezee:'view-ezee', 'audit-log':'view-audit-log', typography:'view-typography'};")
rep("ezee:'MMS eZee Data'}[h]", "ezee:'MMS eZee Data', 'audit-log':'MMS Audit Log', typography:'MMS Typography'}[h]")
rep("$('[data-pg]').classList.toggle('pg-open', h==='perf'||h==='goals');",
    "$('[data-pg]').classList.toggle('pg-open', h==='perf'||h==='goals');\n  const ctl = h==='audit-log'||h==='typography'; $('#ctl-sub').hidden = !ctl; $('[data-ctl]').classList.toggle('pg-open', ctl);")
rep("/* ---------- Founder area tabs ---------- */", open(d + 'ctl_js.txt').read() + "/* ---------- Founder area tabs ---------- */")
rep('.chip.band-top{', open(d + 'ctl_css.txt').read() + '.chip.band-top{')
s = s.replace(' — ', ' - ').replace('—', '-')
open(p, 'w').write(s)
print('ok')
