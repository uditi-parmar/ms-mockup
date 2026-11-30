d = '/tmp/claude-0/-home-user/f7db019a-fc06-5e38-ba68-be3fbdbacbb4/scratchpad/'
p = d + 'mms-home.html'
s = open(p).read()


def rep(a, b, cnt=1):
    global s
    assert s.count(a) >= cnt, a[:70]
    s = s.replace(a, b, cnt)


rep('<a href="#founder" class="has-dd">Approvals<svg class="i dd"><use href="#chevd"/></svg></a>',
    '''<a href="#ap-all" data-apr="1" class="has-dd">Approvals<svg class="i dd"><use href="#chevd"/></svg></a>
        <div class="sub2" id="ap-sub" hidden>
          <a href="#ap-salary" data-fv="ap-salary">Salary approval</a>
          <a href="#ap-incentive" data-fv="ap-incentive">Incentive approval</a>
          <a href="#ap-expense" data-fv="ap-expense">Expense approval</a>
          <a href="#ap-all" data-fv="ap-all">All approvals</a>
        </div>''')
end_ty = s.index('</main>', s.index('id="view-typography"')) + len('</main>')
s = s[:end_ty] + open(d + 'ap_html.txt').read() + s[end_ty:]

rep("typography:'view-typography'};",
    "typography:'view-typography', 'ap-all':'view-ap-all', 'ap-salary':'view-ap-salary', 'ap-incentive':'view-ap-incentive', 'ap-expense':'view-ap-expense'};")
rep("typography:'MMS Typography'}[h]",
    "typography:'MMS Typography', 'ap-all':'MMS All Approvals', 'ap-salary':'MMS Salary Approval', 'ap-incentive':'MMS Incentive Approval', 'ap-expense':'MMS Expense Approval'}[h]")
rep("const ctl = h==='audit-log'||h==='typography';",
    "const apr = h.startsWith('ap-'); $('#ap-sub').hidden = !apr; $('[data-apr]').classList.toggle('pg-open', apr);\n  const ctl = h==='audit-log'||h==='typography';")
rep("/* ---------- Founder area tabs ---------- */", open(d + 'ap_js.txt').read() + "/* ---------- Founder area tabs ---------- */")

css = '''
.big-chip{font-size:13px;padding:6px 14px}
.ap-filters{display:flex;gap:12px;align-items:flex-end;flex-wrap:wrap}
.ap-filters .fld{min-width:240px}
.ap-filters .ap-sort{margin-left:auto;min-width:180px}
.ap-tbl td{vertical-align:top;padding-top:12px;padding-bottom:12px}
.ap-tbl .chip.sm{margin-top:4px;font-size:10.5px;padding:1px 8px}
.ap-det{font-size:13px;font-weight:500;color:var(--ink)}
.ap-why{font-size:13px;color:var(--text);display:table-cell}
.ap-why{max-width:0}
.ap-why{overflow:hidden;text-overflow:ellipsis}
.ap-act{display:flex;gap:6px}
.btn-reject,.btn-approve{height:32px;padding:0 14px;border-radius:8px;font-size:12.5px;font-weight:600}
.btn-reject{background:var(--act-bg);color:var(--act-fg)}
.btn-approve{background:var(--icon-blue);color:#fff}
.btn-reject:hover{filter:brightness(.97)}.btn-approve:hover{filter:brightness(1.08)}
.ap-full{display:inline-flex;align-items:center;gap:4px;margin-top:8px;font-size:12px}
.dl-full{margin:0;padding:6px 16px}
.dl-full div{display:grid;grid-template-columns:130px minmax(0,1fr);gap:12px;padding:10px 0;border-top:1px solid var(--line);font-size:13px}
.dl-full div:first-child{border-top:0}
.dl-full dt{color:var(--muted);font-weight:500}
.dl-full dd{margin:0;color:var(--ink);font-weight:600;word-break:break-word}
.dl-act{display:flex;gap:8px;padding:12px 16px;border-top:1px solid var(--border)}
.dr-search[hidden]{display:none}
.toast{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(24px + env(safe-area-inset-bottom,0px));z-index:60;display:flex;gap:16px;align-items:center;padding:12px 18px;border-radius:12px;background:#0f172a;color:#fff;font-size:13px;box-shadow:0 10px 30px rgba(15,23,42,.3)}
.toast[hidden]{display:none}
.toast .link{color:#93c5fd}
'''
rep('.chip.band-top{', css + '.chip.band-top{')
s = s.replace(' — ', ' - ').replace('—', '-')
open(p, 'w').write(s)
print('ok')
