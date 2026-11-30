d = '/tmp/claude-0/-home-user/f7db019a-fc06-5e38-ba68-be3fbdbacbb4/scratchpad/'
p = d + 'mms-home.html'
s = open(p).read()


def rep(a, b, cnt=1):
    global s
    assert s.count(a) >= cnt, a[:70]
    s = s.replace(a, b, cnt)


rep('<symbol id="chart" viewBox="0 0 24 24">', '''<symbol id="broom" viewBox="0 0 24 24"><path d="M19 3 11 11M8 10l6 6-2 5-9-9 5-2zM6 15l-2 2M9 18l-1.5 1.5"/></symbol>
  <symbol id="cart" viewBox="0 0 24 24"><path d="M3 4h2l2.5 11h10L20 7H6.2"/><circle cx="9" cy="19.5" r="1.3"/><circle cx="17" cy="19.5" r="1.3"/></symbol>
  <symbol id="chart" viewBox="0 0 24 24">''')

a = s.index('<main class="content view" id="view-db-depts" hidden>')
b = s.index('</main>', a) + len('</main>')
s = s[:a] + open(d + 'dh_html.txt').read().strip() + s[b:]
rep("/* ---------- Founder area tabs ---------- */", open(d + 'dh_js.txt').read() + "/* ---------- Founder area tabs ---------- */")

css = '''
/* Department homes */
.dh-grid{display:grid;grid-template-columns:220px minmax(0,1fr);gap:16px;align-items:start}
.dh-depts{padding:16px;gap:10px;position:sticky;top:16px}
.dh-depts .sec-h{margin:0}
.dh-dlist{display:flex;flex-direction:column;gap:4px}
.dh-dlist button{display:flex;align-items:center;justify-content:space-between;height:40px;padding:0 14px;border-radius:10px;background:var(--surface-2);font-size:13px;font-weight:600;color:var(--text);text-align:left}
.dh-dlist button:hover{background:var(--pale)}
.dh-dlist button[aria-selected="true"]{background:var(--accent);color:#fff}
.live-dot{width:8px;height:8px;border-radius:50%;background:var(--ok)}
.dh-main{display:flex;flex-direction:column;gap:12px;min-width:0}
.dh-bar{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;padding:12px 18px}
.dh-title{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
.dh-title h3{margin:0;font-size:15px;font-weight:600;color:var(--ink)}
.dh-tools{display:flex;gap:6px;flex-wrap:wrap}
.dh-tools button:disabled{opacity:.4;cursor:not-allowed}
.dh-steps{display:grid;grid-template-columns:1fr 1fr;width:100%}
.dh-steps button{display:flex;align-items:center;justify-content:center;gap:8px;height:38px}
.dh-steps b{display:grid;place-items:center;width:20px;height:20px;border-radius:50%;background:var(--line);font-size:11px}
.dh-steps button[aria-selected="true"] b{background:var(--accent);color:#fff}
.dh-design{display:grid;grid-template-columns:minmax(0,1fr) 340px;gap:12px;align-items:start}
.dh-design[hidden],.dh-preview[hidden]{display:none}
.dh-layout{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
.dh-card{display:grid;grid-template-columns:auto auto minmax(0,1fr);grid-template-areas:"g i n" "c c c";gap:8px 10px;align-items:center;padding:12px 14px;border:1px solid var(--border);border-radius:12px;background:var(--surface);cursor:grab}
.grip-s{grid-area:g;color:var(--faint)}.grip-s svg{width:16px;height:16px}
.dh-card .ib{grid-area:i}
.dh-card .dh-n{grid-area:n;min-width:0}
.dh-n b{display:block;font-size:13px;font-weight:600;color:var(--ink)}
.dh-n small{display:block;font-size:12px;color:var(--muted)}
.dh-ctl{grid-area:c;display:flex;align-items:center;gap:6px;padding-left:26px}
.mv{width:30px;height:30px;border-radius:8px;display:grid;place-items:center;color:var(--text)}
.mv:hover:not(:disabled){background:var(--surface-2)}
.mv:disabled{opacity:.3;cursor:not-allowed}
.mv svg{width:15px;height:15px}
.mv[data-mv="-1"] svg{transform:rotate(180deg)}
.link-danger{font-size:12.5px;font-weight:600;color:var(--act-fg);padding:0 8px}
.dh-rename{width:100%;height:32px;padding:0 10px;border:1px solid var(--icon-blue);border-radius:8px;font:600 13px var(--font);color:var(--ink);background:var(--surface)}
.btn-solid.sm{height:30px;padding:0 12px;border-radius:8px}
.dh-foot{display:flex;justify-content:flex-end;align-items:center;gap:10px;padding-top:12px;border-top:1px solid var(--line);font-size:12.5px;color:var(--muted)}
.dh-foot .btn-solid[disabled]{opacity:.45;cursor:not-allowed}
.dh-add{gap:10px;position:sticky;top:16px;max-height:calc(100vh - 32px);overflow:auto}
.dh-search{width:100%;height:38px}
.dh-search input{font-size:12.5px}
.dh-groups details{border:1px solid var(--line);border-radius:10px;margin-bottom:8px}
.dh-groups summary{padding:10px 12px;font-size:13px;font-weight:600;color:var(--ink);cursor:pointer}
.dh-groups summary span{font-weight:500;color:var(--muted)}
.dh-scr{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:10px;align-items:center;padding:8px 12px;border-top:1px solid var(--line)}
.dh-scr .btn-ghost.sm{height:28px;padding:0 12px}
.dh-scr .added{font-size:12px;font-weight:600;color:var(--faint);padding:0 6px}
.dh-more{padding:8px 12px;border-top:1px solid var(--line);font-size:12px;color:var(--muted)}
.dh-lead{margin:0;font-size:13px;color:var(--text)}
.dh-home{border:1px dashed var(--border);border-radius:12px;padding:14px}
.dh-home-h{display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;font-size:13px;color:var(--ink)}
.seg.sm button{height:28px;font-size:12px}
.seg button[aria-pressed="true"]{background:var(--surface);color:var(--accent-ink);box-shadow:0 1px 2px rgba(15,23,42,.08)}
.dh-tiles{display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:10px}
.dh-tile{display:flex;align-items:center;gap:10px;padding:14px;border:1px solid var(--border);border-radius:12px;background:var(--surface);font-size:13px}
.dh-tile b{font-weight:600;color:var(--ink);line-height:1.35}
@media (max-width:1360px){.dh-design{grid-template-columns:minmax(0,1fr)}.dh-add{position:static;max-height:none}}
@media (max-width:1100px){.dh-grid{grid-template-columns:minmax(0,1fr)}.dh-depts{position:static}.dh-layout{grid-template-columns:minmax(0,1fr)}}
'''
rep('.chip.band-top{', css + '.chip.band-top{')
open(p, 'w').write(s)
print('ok')
