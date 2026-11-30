d = '/tmp/claude-0/-home-user/f7db019a-fc06-5e38-ba68-be3fbdbacbb4/scratchpad/'
p = d + 'mms-home.html'
s = open(p).read()


def rep(a, b, cnt=1):
    global s
    assert s.count(a) >= cnt, a[:70]
    s = s.replace(a, b, cnt)


rep('<symbol id="chart" viewBox="0 0 24 24">', '''<symbol id="expand" viewBox="0 0 24 24"><path d="M14 4h6v6M20 4l-7 7M10 20H4v-6M4 20l7-7"/></symbol>
  <symbol id="chart" viewBox="0 0 24 24">''')

# settings panel next to the canvas
rep('''          <p class="fine" id="w-more">Showing 5 of 13 widgets on this template.</p>
        </section>
      </div>''', '''          <p class="fine" id="w-more">Showing 5 of 13 widgets on this template.</p>
        </section>

        <aside class="card panel ws" id="ws" aria-label="Widget settings" hidden>
          <div class="lib-h"><h3>Widget settings <span class="muted">· Revenue</span></h3><button class="dr-x" id="ws-close" aria-label="Close widget settings"><svg class="i" style="width:15px;height:15px"><use href="#x"/></svg></button></div>
          <label class="fld"><span>Title</span><input id="ws-title" type="text"></label>
          <label class="fld"><span>Data source (module)</span><select id="ws-src"><option>Revenue</option></select></label>
          <label class="fld"><span>Metric / field</span><select id="ws-metric"><option>Total Accommodation Revenue</option><option>F&amp;B Revenue</option><option>Total Revenue (GMV)</option></select></label>
          <div class="fld"><span>Visualisation</span><div class="segg viz" id="ws-viz"></div></div>
          <label class="fld"><span>Time range</span><select id="ws-time"><option>This month</option><option>Next month</option></select></label>
          <label class="fld"><span>Location filter</span><select id="ws-loc"><option>All properties</option></select></label>
          <div class="fld"><span>Size on grid</span><div class="segg size" id="ws-size"></div></div>
          <button class="btn-remove" id="ws-remove"><svg class="i"><use href="#x"/></svg>Remove widget</button>
        </aside>
      </div>''')

a = s.index('/* ---------- Dashboards: builder ---------- */')
b = s.index('/* ---------- Founder area tabs ---------- */')
s = s[:a] + open(d + 'db2_js.txt').read() + s[b:]

css = '''
/* widget tools + settings + drill-in */
.w-tools{gap:2px}
.w-btn{width:28px;height:28px;border-radius:8px;display:grid;place-items:center;color:var(--muted)}
.w-btn:hover{background:var(--surface-2);color:var(--ink)}
.w-btn svg{width:15px;height:15px}
.w-btn[data-act="remove"]:hover{background:var(--act-bg);color:var(--act-fg)}
.w-drill{align-self:flex-end;display:inline-flex;align-items:center;gap:4px;font-size:12px;color:var(--muted)}
.w-drill svg{width:12px;height:12px}
.widget:hover .w-drill{color:var(--accent-ink)}
.widget{cursor:pointer}
.widget.editing{outline:2px solid var(--icon-blue);outline-offset:-1px}
.db-grid.with-ws{grid-template-columns:280px minmax(0,1fr) 320px}
.db-grid.nolib.with-ws{grid-template-columns:minmax(0,1fr) 320px}
.wgrid{grid-template-columns:repeat(auto-fill,minmax(260px,1fr))!important}
.ws{padding:16px;gap:12px;position:sticky;top:16px}
.ws[hidden]{display:none}
.ws .lib-h h3 .muted{font-weight:500;color:var(--muted)}
.ws .fld input{height:40px;padding:0 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface);font:500 13px var(--font);color:var(--ink)}
.segg{display:grid;gap:6px}
.segg.viz{grid-template-columns:repeat(3,minmax(0,1fr))}
.segg.size{grid-template-columns:repeat(5,minmax(0,1fr))}
.segg button{height:34px;border:1px solid var(--border);border-radius:8px;background:var(--surface);font-size:12.5px;font-weight:600;color:var(--text)}
.segg button[aria-pressed="true"]{background:var(--accent);border-color:var(--accent);color:#fff}
.btn-remove{display:flex;align-items:center;justify-content:center;gap:6px;height:40px;border:1px solid var(--act-fg);border-radius:10px;color:var(--act-fg);font-weight:600;font-size:13px}
.btn-remove svg{width:15px;height:15px}
.btn-remove:hover{background:var(--act-bg)}
.dr-crumb{display:block;font-size:12px;font-weight:500;color:var(--muted);margin-bottom:2px}
.dr-crumb b{color:var(--ink);font-weight:600}
.dr-lead{margin:0;padding:12px 16px;font-size:12.5px;color:var(--muted);line-height:1.5;border-bottom:1px solid var(--line)}
.drill-tbl{width:100%}
.drill-row{cursor:pointer}
.drill-row:focus-visible td{background:var(--pale)}
'''
rep('.chip.band-top{', css + '.chip.band-top{')
open(p, 'w').write(s)
print('ok')
