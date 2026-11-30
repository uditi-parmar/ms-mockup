p = '/tmp/claude-0/-home-user/f7db019a-fc06-5e38-ba68-be3fbdbacbb4/scratchpad/mms-home.html'
s = open(p).read()
open(p.replace('.html', '.pre37.html'), 'w').write(s)
def rep(a, b):
    global s
    assert s.count(a) == 1, a[:70]
    s = s.replace(a, b, 1)

# water card after diesel (before edit dialog)
rep('      <dialog class="hlp-photo hlp-edit" id="hlp-edit"', '''      <section class="card panel hlp-util" aria-labelledby="hlp-wt-h">
        <div class="hu-head">
          <div class="hu-name"><span class="hu-ic wt"><svg class="i"><use href="#drop"/></svg></span><h3 id="hlp-wt-h">Water</h3><span class="chip good nodot">Reading captured</span>
            <button class="btn-solid" id="wt-add">Add tanker receipt</button></div>
          <dl class="hu-dl four">
            <div><dt>Monthly budget</dt><dd class="num">₹25,313</dd></div>
            <div><dt>Tankers received</dt><dd class="num">64</dd></div>
            <div><dt>Allowance (tankers/day)</dt><dd class="na">Not set</dd></div>
            <div><dt>Cumulative excess</dt><dd class="na">-</dd></div>
          </dl>
        </div>
        <div class="tbl-wrap">
          <table class="compact hlp-tbl">
            <thead><tr><th>Date</th><th class="r">Tankers received<small>count</small></th><th class="r">Allowance<small>tankers</small></th><th class="r">Over / (under)<small>tankers</small></th><th class="c ed">Edit</th></tr></thead>
            <tbody id="wt-body"></tbody>
          </table>
        </div>
      </section>

      <dialog class="hlp-photo hlp-edit" id="hlp-edit"''')

rep("  drawEl(); drawDs();", '''  const WT = [3,1,2,2,2,2,2,4,2,2,3,1,3,2, 2,3,2,1,2,3].map((n,i) => ({d:(i+1)+' Nov', n}));
  function drawWt(){ $('#wt-body').innerHTML = WT.map((r,i) => `<tr><td><b class="hd">${r.d}</b></td><td class="r n">${r.n}</td>
    <td class="r dash" title="Allowance not set">-</td><td class="r dash" title="Needs an allowance">-</td>${pen('wt',i,r.d)}</tr>`).join(''); }
  drawEl(); drawDs(); drawWt();''')
rep("ds:[['open','Opening','litres in tank'],['buy','Purchases','L'],['close','Closing','litres in tank']]};",
    "ds:[['open','Opening','litres in tank'],['buy','Purchases','L'],['close','Closing','litres in tank']], wt:[['n','Tankers received','count']]};")
rep("  const preview = () => { const v = k => +$('#he-'+k).value || 0;",
    "  const preview = () => { const v = k => +$('#he-'+k).value || 0;\n    if(cur.k === 'wt'){ $('#hlp-edit-res').innerHTML = 'Daily tanker allowance is <b>not set</b>, so over / under is not calculated.'; return; }")
rep("const k = b.dataset.k, row = (k === 'el' ? ED : DS)[+b.dataset.i]; cur = {k, row};",
    "const k = b.dataset.k, row = ({el:ED, ds:DS, wt:WT})[k][+b.dataset.i]; cur = {k, row};")
rep("$('#hlp-edit-t').textContent = `Edit ${k === 'el' ? 'electricity' : 'diesel'} reading - ${row.d}`;",
    "$('#hlp-edit-t').textContent = `Edit ${({el:'electricity', ds:'diesel', wt:'water'})[k]} reading - ${row.d}`;")
rep('<input id="he-${f}" type="number" step="0.1" min="0" value="${f1(row[f])}" required>',
    '<input id="he-${f}" type="number" step="${k === \'wt\' ? 1 : 0.1}" min="0" value="${k === \'wt\' ? row[f] : f1(row[f])}" required>')
rep("cur.k === 'el' ? drawEl() : drawDs(); toast(`${cur.k === 'el' ? 'Electricity' : 'Diesel'} reading for ${cur.row.d} updated.`); });",
    "({el:drawEl, ds:drawDs, wt:drawWt})[cur.k](); toast(`${({el:'Electricity', ds:'Diesel', wt:'Water'})[cur.k]} reading for ${cur.row.d} updated.`); });")
rep("  $('#ds-config').addEventListener", "  $('#wt-add').addEventListener('click', () => toast('The tanker receipt form opens here.'));\n  $('#ds-config').addEventListener")

css = '''.hu-ic.wt{background:#0e7490}
.hu-dl.four{grid-template-columns:repeat(4,minmax(0,1fr))}
.hu-dl dd.na{color:var(--muted);font-weight:500}
.hu-name > .btn-solid:only-of-type{margin-left:auto}
'''
rep('@media (max-width:1280px){.hlp-grid', css + '@media (max-width:1280px){.hlp-grid')
open(p, 'w').write(s); print('ok')
