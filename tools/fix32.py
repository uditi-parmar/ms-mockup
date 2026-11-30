p = '/tmp/claude-0/-home-user/f7db019a-fc06-5e38-ba68-be3fbdbacbb4/scratchpad/mms-home.html'
s = open(p).read()
def rep(a, b):
    global s
    assert a in s, a[:70]
    s = s.replace(a, b, 1)
rep('<th rowspan="2" class="r">Opening (kWh)</th><th rowspan="2" class="r">Closing (kWh)</th><th rowspan="2" class="r">kWh used</th><th rowspan="2" class="r">Allowance</th><th rowspan="2" class="r">Over / (under)</th>',
    '<th rowspan="2" class="r">Opening<small>kWh</small></th><th rowspan="2" class="r">Closing<small>kWh</small></th><th rowspan="2" class="r">Used<small>kWh</small></th><th rowspan="2" class="r">Allowance<small>kWh</small></th><th rowspan="2" class="r">Over / (under)<small>kWh</small></th>')
rep('<th class="r">Solar (kWh)</th>', '<th class="r">Solar<small>kWh</small></th>')
# electricity header: name + button on one row, stats strip below
rep('''              <button class="btn-solid" id="hlp-complete">Complete reading</button>
            </div>''', '''            </div>''')
rep('''<span class="chip good nodot">Reading captured</span></div>''',
    '''<span class="chip good nodot">Reading captured</span><button class="btn-solid" id="hlp-complete">Complete reading</button></div>''')
css = '''.hu-head{flex-direction:column;align-items:stretch;gap:12px}
.hu-name .btn-solid{margin-left:auto;height:34px}
.hu-dl{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));border:1px solid var(--border);border-radius:12px}
.hu-dl div{padding:8px 14px;border-left:1px solid var(--border)}
.hu-dl div:first-child{border-left:0}
.hlp-tbl th,.hlp-tbl td{padding-left:10px;padding-right:10px}
.hlp-tbl th:first-child,.hlp-tbl td:first-child{padding-left:16px}
.hlp-tbl th.grp{height:32px;box-sizing:border-box;padding-top:8px;padding-bottom:6px}
.hlp-tbl tr.h2 th{top:32px}
.hlp-tbl th small{text-align:inherit}
@media (max-width:1280px){.hu-dl{grid-template-columns:repeat(3,minmax(0,1fr))}}
'''
rep('@media (max-width:1280px){.hlp-grid', css + '@media (max-width:1280px){.hlp-grid')
open(p, 'w').write(s); print('ok')
