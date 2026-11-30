p = '/tmp/claude-0/-home-user/f7db019a-fc06-5e38-ba68-be3fbdbacbb4/scratchpad/mms-home.html'
s = open(p).read()


def rep(a, b, cnt=1):
    global s
    assert s.count(a) >= cnt, a[:70]
    s = s.replace(a, b, cnt)


# simple line icons instead of emoji / glyphs
rep('<symbol id="chart" viewBox="0 0 24 24">', '''<symbol id="lock" viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></symbol>
  <symbol id="unlock" viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 7.5-2"/></symbol>
  <symbol id="x" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></symbol>
  <symbol id="chart" viewBox="0 0 24 24">''')
rep('<div class="s up-t">✓ achieved</div>', '<div class="s up-t"><svg class="i ic-s"><use href="#check"/></svg>achieved</div>')
rep('<div class="s down-t">✗ missed</div>', '<div class="s down-t"><svg class="i ic-s"><use href="#x"/></svg>missed</div>')
rep('<span class="chip good nodot">\U0001F513 Open</span>', '<span class="chip good nodot lockchip"><svg class="i ic-s"><use href="#unlock"/></svg>Open</span>')
rep("h.className = 'chip nodot ' + (locked ? 'act' : 'good'); h.textContent = locked ? '\U0001F512 Locked' : '\U0001F513 Open';",
    "h.className = 'chip nodot lockchip ' + (locked ? 'act' : 'good'); h.innerHTML = locked ? '<svg class=\"i ic-s\"><use href=\"#lock\"/></svg>Locked' : '<svg class=\"i ic-s\"><use href=\"#unlock\"/></svg>Open';")
rep('<button class="dr-x" id="dr-close" aria-label="Close">✕</button>',
    '<button class="dr-x" id="dr-close" aria-label="Close"><svg class="i" style="width:16px;height:16px"><use href="#x"/></svg></button>')

# chart: band layout so month labels never collide
rep("const L=44, R=16, T=10, B=26, pw=W-L-R, ph=H-T-B, MAX=360, n=D.length, step=pw/(n-1);\n    const x = i => L + step*i, y = v => T + ph - v/MAX*ph;",
    "const L=44, R=12, T=10, B=28, pw=W-L-R, ph=H-T-B, MAX=360, n=D.length, step=pw/n;\n    const x = i => L + step*(i+0.5), y = v => T + ph - v/MAX*ph;")
rep("text-anchor=\"${i===0?'start':i===n-1?'end':'middle'}\" class=\"mx\">${d[0]}</text>",
    "text-anchor=\"middle\" class=\"mx\">${d[0]}</text>")

# replace "How to read this" with the help line
a = s.index('<div class="legend"><b>How to read this</b>')
b = s.index('</div>', a) + 6
s = s[:a] + '<p class="fine">Ticking a manager also ticks their team. Hold Shift while ticking to select just one person.</p>' + s[b:]

# Shift-click selects one person only
rep("""$('#emp-body').addEventListener('change', e => { const c = e.target.closest('[data-sel]'); if(!c) return;
  const n = byId(c.dataset.sel); subtree(n).forEach(x => c.checked ? selected.add(x.id) : selected.delete(x.id)); rows(); });""",
    """$('#emp-body').addEventListener('click', e => { const c = e.target.closest('[data-sel]'); if(!c) return;
  const n = byId(c.dataset.sel), group = e.shiftKey ? [n] : subtree(n);
  group.forEach(x => c.checked ? selected.add(x.id) : selected.delete(x.id)); rows(); });""")

css = '''
.ic-s{width:13px!important;height:13px!important;margin-right:4px;vertical-align:-2px;stroke-width:2.2}
.lockchip{gap:2px}
.subnav a.pg-open{background:rgba(255,255,255,.07);color:#fff;font-weight:600}
.nav a.parent[aria-expanded="true"]{background:rgba(255,255,255,.07)}
#view-goals{gap:12px}
#view-goals .f-grid2{gap:12px}
.emp-tbl input[type=checkbox]{appearance:none;-webkit-appearance:none;width:18px;height:18px;margin:0;border:1.5px solid #cbd5e1;border-radius:5px;background:var(--surface) center/12px no-repeat;cursor:pointer;vertical-align:middle}
.emp-tbl input[type=checkbox]:checked{border-color:var(--icon-blue);background-color:var(--surface);background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%232563eb' stroke-width='3.2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m5 12.5 4.5 4.5L19 7.5'/%3E%3C/svg%3E")}
.emp-tbl input[type=checkbox]:focus-visible{outline:2px solid var(--icon-blue);outline-offset:2px}
'''
rep('.chip.band-top{', css + '.chip.band-top{')
open(p, 'w').write(s)
print('ok')
