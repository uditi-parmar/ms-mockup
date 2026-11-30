import re
p = '/tmp/claude-0/-home-user/f7db019a-fc06-5e38-ba68-be3fbdbacbb4/scratchpad/mms-home.html'
s = open(p).read()


def rep(a, b, cnt=1):
    global s
    assert s.count(a) >= cnt, a[:70]
    s = s.replace(a, b, cnt)


# 1. Remove every "View all" button / link from table footers (tables now scroll inside their card)
s, n1 = re.subn(r'<button class="link" data-drawer="[^"]*"(?: data-total="\d+")?>View all <svg class="i"><use href="#arrow"/></svg></button>', '', s)
s, n2 = re.subn(r'<a class="link" href="#">View all properties <svg class="i"><use href="#arrow"/></svg></a>', '', s)
assert n1 == 6 and n2 == 1, (n1, n2)
rep('Showing 8 of 18 properties · Sorted by avg achieved', 'Showing 16 of 18 properties · Sorted by avg achieved')
rep("renderOkr($('#okr-loc-body'), LOC, 8);", "renderOkr($('#okr-loc-body'), LOC, LOC.length);")

# tables scroll vertically inside their card, header stays visible
rep('.tbl-wrap{border:1px solid var(--border);border-radius:12px;overflow:hidden}',
    '.tbl-wrap{border:1px solid var(--border);border-radius:12px;overflow:auto;max-height:440px}\n.tbl-wrap thead th{position:sticky;top:0;z-index:2}\n.tbl-wrap tfoot td{position:sticky;bottom:0;z-index:2}')

# 2. Audit log: remove filter tags, show details as key-value pairs exactly as recorded
rep('        <div class="chips" id="al-chips"></div>\n', '')
rep('<thead><tr><th style="width:150px">When</th><th style="width:190px">Action</th><th style="width:250px">Actor</th><th>Details</th><th style="width:44px"></th></tr></thead>',
    '<thead><tr><th style="width:150px">When</th><th style="width:190px">Action</th><th style="width:250px">Actor</th><th>Details</th></tr></thead>')
a = s.index("let alFilter = 'ALL';")
b = s.index('/* ---------- Control: Typography ---------- */')
s = s[:a] + r'''function renderAudit(){
  const q = $('#al-q').value.trim().toLowerCase();
  const rows = AUD.filter(([t,a,u,d]) => !q || (t+a+u+JSON.stringify(d)).toLowerCase().includes(q));
  $('#al-body').innerHTML = rows.map(([t,a,u,d]) => `<tr class="al-row">
      <td><div class="nm num">${t}</div><div class="loc">27 Nov 2026</div></td>
      <td><span class="chip ${ACT_CLS[actGroup(a)]} nodot">${actLabel(a)}</span></td>
      <td class="al-actor" title="${esc(u)}">${esc(u)}</td>
      <td><dl class="kvl">${Object.entries(d).map(([k,v]) => `<div><dt>${esc(k)}</dt><dd class="${v===null?'nul':''}">${esc(v===null?'null':String(v))}</dd></div>`).join('')}</dl></td></tr>`).join('')
    || `<tr><td colspan="4" class="empty-s">No events match.</td></tr>`;
  $('#al-count').textContent = `Showing ${rows.length} of 500 events`;
}
$('#al-q').addEventListener('input', renderAudit);
renderAudit();

''' + s[b:]

# 3. eZee: more right padding for the dropdown arrow; keep both forms on one row so no empty space
css = '''
.fld select{appearance:none;-webkit-appearance:none;padding-right:40px;background:var(--surface) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%2364748b' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E") right 14px center/16px no-repeat}
.ez-top{grid-template-columns:minmax(360px,1fr) minmax(0,2fr)}
.ez-top .ez-form{flex-wrap:nowrap}
.ez-top .fld.grow{min-width:0}
.ez-top .btn-solid.md{white-space:nowrap;flex:none}
/* audit log details as key : value pairs */
.kvl{margin:0;display:flex;flex-wrap:wrap;gap:4px 14px;font-size:12.5px;line-height:1.5}
.kvl div{display:flex;gap:6px;min-width:0}
.kvl dt{color:var(--muted);font-weight:500}
.kvl dt::after{content:":"}
.kvl dd{margin:0;color:var(--ink);font-weight:600;word-break:break-all}
.kvl dd.nul{color:var(--faint);font-weight:500}
/* Home portals: wider Hide / Show pill */
.ghead .tg{width:auto;height:auto;border:0;background:none;display:inline-block;white-space:nowrap;padding:4px 10px;border-radius:999px;font-size:11px}
.ghead[aria-expanded="false"] .tg{background:var(--pale)}
'''
rep('.chip.band-top{', css + '.chip.band-top{')
open(p, 'w').write(s)
print('ok')
