d = '/tmp/claude-0/-home-user/f7db019a-fc06-5e38-ba68-be3fbdbacbb4/scratchpad/'
p = d + 'mms-home.html'
s = open(p).read()


def rep(a, b, cnt=1):
    global s
    assert s.count(a) >= cnt, a[:70]
    s = s.replace(a, b, cnt)


# icons
rep('<symbol id="chart" viewBox="0 0 24 24">', '''<symbol id="eye" viewBox="0 0 24 24"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></symbol>
  <symbol id="pen" viewBox="0 0 24 24"><path d="M4 20h4L19 9l-4-4L4 16zM14 6l4 4"/></symbol>
  <symbol id="plus" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></symbol>
  <symbol id="grip" viewBox="0 0 24 24"><circle cx="9" cy="6" r="1"/><circle cx="15" cy="6" r="1"/><circle cx="9" cy="12" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="9" cy="18" r="1"/><circle cx="15" cy="18" r="1"/></symbol>
  <symbol id="chart" viewBox="0 0 24 24">''')

# sidebar: Dashboards becomes an expandable section
rep('      <a href="#" class="big"><svg class="i"><use href="#grid"/></svg>Dashboards</a>',
    '''      <a href="#db-overview" class="big parent" data-view="dash" aria-expanded="false"><svg class="i"><use href="#grid"/></svg>Dashboards<svg class="i caret"><use href="#chev"/></svg></a>
      <div class="subnav" id="dash-sub" aria-label="Dashboard sections" hidden>
        <a href="#db-overview" data-fv="db-overview">Overview</a>
        <a href="#db-mine" data-fv="db-mine">My dashboards</a>
        <a href="#db-feeds" data-bld="1" class="has-dd">Build<svg class="i dd"><use href="#chevd"/></svg></a>
        <div class="sub2" id="bld-sub" hidden>
          <a href="#db-feeds" data-fv="db-feeds">Feeds</a>
          <a href="#db-feedbuilder" data-fv="db-feedbuilder">Feed builder</a>
        </div>
        <a href="#db-depts" data-fv="db-depts">Department homes</a>
      </div>''')

end_last = s.index('</main>', s.index('id="view-ap-expense"')) + len('</main>')
s = s[:end_last] + open(d + 'db_html.txt').read() + s[end_last:]

# routing
a = s.index('/* ---------- Page routing (sidebar) ---------- */')
b = s.index('\n}\n', a) + 3
fv_line = s[s.index('const FVIEWS', a):s.index('\n', s.index('const FVIEWS', a))]
titles_start = s.index("document.title = {", a)
titles = s[titles_start + len("document.title = "):s.index("}[h]", titles_start) + 1]
s = s[:a] + '/* ---------- Page routing (sidebar) ---------- */\n' + fv_line + r'''
const DVIEWS = {'db-overview':'view-db-overview', 'db-mine':'view-db-mine', 'db-feeds':'view-db-feeds', 'db-feedbuilder':'view-db-feedbuilder', 'db-depts':'view-db-depts'};
function route(){
  const h = location.hash.slice(1), founder = !!FVIEWS[h], dash = !!DVIEWS[h];
  $('#view-home').hidden = founder || dash;
  Object.entries({...FVIEWS, ...DVIEWS}).forEach(([k,id]) => $('#'+id).hidden = k !== h);
  $('#founder-sub').hidden = !founder; $('#dash-sub').hidden = !dash;
  $('#pg-sub').hidden = !(h==='perf'||h==='goals');
  document.querySelectorAll('[data-fv]').forEach(a => { const on = a.dataset.fv === h; a.classList.toggle('on', on); on ? a.setAttribute('aria-current','page') : a.removeAttribute('aria-current'); });
  $('[data-pg]').classList.toggle('pg-open', h==='perf'||h==='goals');
  const apr = h.startsWith('ap-'); $('#ap-sub').hidden = !apr; $('[data-apr]').classList.toggle('pg-open', apr);
  const ctl = h==='audit-log'||h==='typography'; $('#ctl-sub').hidden = !ctl; $('[data-ctl]').classList.toggle('pg-open', ctl);
  const bld = h==='db-feeds'||h==='db-feedbuilder'; $('#bld-sub').hidden = !bld; $('[data-bld]').classList.toggle('pg-open', bld);
  [['founder',founder],['dash',dash]].forEach(([v,on]) => { const l = $(`.nav a[data-view="${v}"]`); l.setAttribute('aria-expanded', on); l.querySelector('.caret use').setAttribute('href', on ? '#chevd' : '#chev'); });
  const hl = $('.nav a[data-view="home"]'), home = !founder && !dash;
  hl.classList.toggle('on', home);
  if(home){ hl.setAttribute('aria-current','page'); show(h); } else hl.removeAttribute('aria-current');
  document.title = ({...''' + titles + r''', 'db-overview':'MMS Dashboard Builder', 'db-mine':'MMS My Dashboards', 'db-feeds':'MMS Feeds', 'db-feedbuilder':'MMS Feed Builder', 'db-depts':'MMS Department Homes'})[h] || 'MMS Home Redesign';
  window.scrollTo(0,0);
}
''' + s[b:]

rep("/* ---------- Founder area tabs ---------- */", open(d + 'db_js.txt').read() + "/* ---------- Founder area tabs ---------- */")

css = '''
/* Dashboard builder */
.db-actions{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
.fld.tpl select{height:36px;font-weight:600}
.db-actions .btn-ghost.sm{height:36px}
.db-actions .btn-ghost svg,.db-note .btn-ghost svg{width:15px;height:15px}
.db-note{align-items:center}
.db-note span{flex:1}
.db-grid{display:grid;grid-template-columns:280px minmax(0,1fr);gap:16px;align-items:start}
.db-grid.nolib{grid-template-columns:minmax(0,1fr)}
.lib{padding:16px;gap:10px;position:sticky;top:16px}
.lib[hidden]{display:none}
.lib-h{display:flex;justify-content:space-between;align-items:center}
.lib-h h3{margin:0;font-size:14px;font-weight:600;color:var(--ink)}
.lib-p{margin:0;font-size:12px;color:var(--muted);line-height:1.5}
.lib-list{display:flex;flex-direction:column;border-top:1px solid var(--line)}
.lib-cat{border-bottom:1px solid var(--line)}
.lib-row{display:flex;align-items:center;gap:10px;width:100%;padding:10px 2px;font-size:13px;font-weight:600;color:var(--ink);text-align:left}
.lib-row svg{margin-left:auto;width:14px;height:14px;color:var(--muted);transform:rotate(-90deg);transition:transform .15s}
.lib-row[aria-expanded="true"] svg{transform:none}
.dotc{display:inline-block;width:8px;height:8px;border-radius:50%;background:var(--good-fg);flex:none}
.lib-item{display:flex;align-items:center;gap:10px;width:100%;padding:8px;margin-bottom:4px;border-radius:10px;text-align:left}
.lib-item:hover{background:var(--surface-2)}
.lib-item b{display:block;font-size:12.5px;font-weight:600;color:var(--ink);line-height:1.35}
.lib-item small{display:block;font-size:11px;color:var(--muted)}
.lib-item .plus{margin-left:auto;width:16px;height:16px;color:var(--icon-blue)}
.lib-empty{padding:4px 2px 10px 18px;font-size:12px;color:var(--muted)}
.canvas{display:flex;flex-direction:column;gap:12px;min-width:0}
.canvas-h{display:flex;justify-content:space-between;align-items:flex-end;gap:12px}
.canvas-h h3{display:flex;align-items:center;gap:10px;margin:0;font-size:16px;font-weight:700;color:var(--heading)}
.canvas-h p{margin:2px 0 0;font-size:12px;color:var(--muted)}
.wgrid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}
.db-grid.nolib .wgrid{grid-template-columns:repeat(4,minmax(0,1fr))}
.widget{display:flex;flex-direction:column;gap:12px;padding:16px 18px;cursor:grab;min-height:260px}
.widget.dragging{opacity:.4}
.widget.over{outline:2px dashed var(--icon-blue);outline-offset:2px}
.db-grid.preview .widget{cursor:default}
.db-grid.preview .w-tools{display:none}
.w-h{display:flex;justify-content:space-between;gap:8px}
.w-h h4{margin:0;font-size:14px;font-weight:600;color:var(--ink);line-height:1.35}
.w-h p{display:flex;align-items:center;gap:6px;margin:4px 0 0;font-size:12px;color:var(--muted)}
.w-tools{display:flex;gap:2px;align-items:flex-start;color:var(--faint)}
.w-tools .grip svg{width:16px;height:16px}
.w-gear{width:28px;height:28px;border-radius:8px;display:grid;place-items:center;color:var(--muted)}
.w-gear:hover{background:var(--surface-2);color:var(--ink)}
.w-gear svg{width:16px;height:16px}
.bars2{flex:1;display:flex;justify-content:space-around;align-items:flex-end;gap:16px;min-height:160px;padding:0 10px}
.bcol{display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:4px;height:100%;flex:1;max-width:96px}
.bars2 .bcol{height:150px}
.bar{display:block;width:100%;border-radius:6px 6px 2px 2px}
.bar.act{background:var(--icon-blue)}
.bar.bud{background:var(--icon-blue);opacity:.28}
.bv{font-size:12px;font-weight:600;color:var(--ink);font-variant-numeric:tabular-nums}
.bl{font-size:11.5px;color:var(--muted)}
.gbars{flex:1;display:flex;justify-content:space-around;align-items:flex-end;gap:10px;min-height:150px}
.gb{display:flex;flex-direction:column;align-items:center;gap:6px;flex:1}
.gb-pair{display:flex;gap:4px;align-items:flex-end;height:130px;width:100%;justify-content:center}
.gb .bcol{max-width:44px;height:100%}
.gb .bv{font-size:10.5px}
.wkey{display:flex;gap:14px;font-size:11.5px;color:var(--muted)}
.wkey span{display:flex;align-items:center;gap:6px}
.wkey i{width:10px;height:10px;border-radius:3px;background:var(--icon-blue)}
.wkey i.bud{opacity:.28}
@media (max-width:1360px){.wgrid{grid-template-columns:repeat(2,minmax(0,1fr))}.db-grid.nolib .wgrid{grid-template-columns:repeat(3,minmax(0,1fr))}}
@media (max-width:1100px){.db-grid{grid-template-columns:minmax(0,1fr)}.lib{position:static}}
'''
rep('.chip.band-top{', css + '.chip.band-top{')
open(p, 'w').write(s)
print('ok')
