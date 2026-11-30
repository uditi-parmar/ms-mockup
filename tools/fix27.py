p = '/tmp/claude-0/-home-user/f7db019a-fc06-5e38-ba68-be3fbdbacbb4/scratchpad/mms-home.html'
s = open(p).read()


def rep(a, b, cnt=1):
    global s
    assert s.count(a) >= cnt, a[:70]
    s = s.replace(a, b, cnt)


# take the shortcut cards back out of Overview
a = s.index('      <div class="mp-short">')
b = s.index('      </div>\n', s.index('Maintenance Request</b>', a)) + len('      </div>\n')
short = s[a:b]
s = s[:a] + s[b:]

# rename menu item + page
rep('<a href="#mp-goals" data-fv="mp-goals">My goals</a>', '<a href="#mp-goals" data-fv="mp-goals">My goal &amp; earlier page</a>')
rep('<div class="crumb">My Portal <span>/</span> Profile <span>/</span> My goals</div><h1>My goals</h1>',
    '<div class="crumb">My Portal <span>/</span> Profile <span>/</span> My goal &amp; earlier page</div><h1>My goal &amp; earlier page</h1>')
rep("'mp-goals':'MMS My goals'", "'mp-goals':'MMS My Goal'")

# page content: shortcuts, approvals pending, then goals
anchor = '<h1>My goal &amp; earlier page</h1></div></section>\n'
rep(anchor, anchor + short + '''      <section class="card panel">
        <div class="mod-h"><div><h3>Approvals pending <span class="chip act nodot">0</span></h3><p>Decide here without leaving the dashboard. Items disappear once approved or rejected.</p></div></div>
        <div class="caught"><svg class="i"><use href="#check"/></svg>You're all caught up. New approval requests will appear here automatically.</div>
      </section>
''')
css = '''.caught{display:flex;align-items:center;justify-content:center;gap:8px;padding:18px;border-radius:12px;background:var(--good-bg);color:var(--good-fg);font-size:13px;font-weight:500}
.caught svg{width:16px;height:16px;stroke-width:2.4}
.mod-h h3 .chip{margin-left:6px;vertical-align:2px}
'''
rep('.chip.band-top{', css + '.chip.band-top{')
open(p, 'w').write(s)
print('ok')
