p = '/tmp/claude-0/-home-user/f7db019a-fc06-5e38-ba68-be3fbdbacbb4/scratchpad/mms-home.html'
s = open(p).read()
def rep(a, b):
    global s
    assert s.count(a) == 1, a[:70]
    s = s.replace(a, b, 1)

# electricity header: edit column
rep('<th class="c">Meter photo</th></tr></thead>', '<th class="c">Meter photo</th><th class="c ed">Edit</th></tr></thead>')

# diesel section before photo dialog
rep('      <dialog class="hlp-photo" id="hlp-photo"', '''      <section class="card panel hlp-util" aria-labelledby="hlp-ds-h">
        <div class="hu-head">
          <div class="hu-name"><span class="hu-ic ds"><svg class="i"><use href="#fuel"/></svg></span><h3 id="hlp-ds-h">Diesel</h3><span class="chip good nodot">Standard active</span>
            <button class="btn-ghost" id="ds-config">Configure standard</button><button class="btn-solid" id="ds-log">Log diesel reading</button></div>
          <dl class="hu-dl six">
            <div><dt>Monthly budget</dt><dd class="num">₹26,494</dd></div>
            <div><dt>Tariff</dt><dd class="num">₹90.12 / L</dd></div>
            <div><dt>Purchases (this month)</dt><dd class="num">0.0 L</dd></div>
            <div><dt>Closing balance</dt><dd class="num">70.0 L</dd></div>
            <div><dt>Consumed (this month)</dt><dd class="num">8.0 L</dd></div>
            <div><dt>Cumulative excess</dt><dd class="num">₹0</dd></div>
          </dl>
        </div>
        <div class="tbl-wrap">
          <table class="compact hlp-tbl">
            <thead><tr><th>Date</th><th class="r">Opening<small>litres in tank</small></th><th class="r">Purchases<small>L</small></th><th class="r">Closing<small>litres in tank</small></th><th class="r">Consumed<small>L</small></th><th class="r">Allowance<small>L</small></th><th class="r">Over / (under)<small>L</small></th><th class="c ed">Edit</th></tr></thead>
            <tbody id="ds-body"></tbody>
          </table>
        </div>
      </section>

      <dialog class="hlp-photo hlp-edit" id="hlp-edit" aria-labelledby="hlp-edit-t">
        <form method="dialog" id="hlp-edit-f">
          <div class="hp-h"><b id="hlp-edit-t">Edit reading</b><button type="button" id="hlp-edit-x" aria-label="Close"><svg class="i"><use href="#x"/></svg></button></div>
          <div class="he-body">
            <div class="he-grid" id="hlp-edit-fields"></div>
            <p class="he-res" id="hlp-edit-res"></p>
          </div>
          <div class="he-foot"><button type="button" class="btn-ghost" id="hlp-edit-c">Cancel</button><button class="btn-solid" value="save">Save changes</button></div>
        </form>
      </dialog>

      <dialog class="hlp-photo" id="hlp-photo"''')

# JS: replace render + photo handler
a = s.index("  $('#hlp-body').innerHTML = R.map(r =>")
b = s.index("  $('#hlp-photo-x').addEventListener")
js_head = s[a:b]
toast_start = js_head.index('  const toast = m =>')
toast_end = js_head.index('\n', js_head.index('t._h = setTimeout')) + 1
toast = js_head[toast_start:toast_end]
new = toast + r'''  const ED = R.map(r => ({d:r[0], t:r[1].split(', ')[1], open:+r[2], close:+r[3], used:+r[4]}));
  const EL_ALLOW = 531.3, DS_ALLOW = 9.8;
  const DS = []; { let tank = 78; for(let d = 1; d <= 20; d++){ const use = d === 16 ? 3 : d === 18 ? 5 : 0; DS.push({d:d+' Nov', open:tank, buy:0, close:tank-use}); tank -= use; } }
  const f1 = n => n.toFixed(1);
  const ovr = v => v > 0 ? `<td class="r num over">+${f1(v)} <small>over</small></td>` : v < 0 ? `<td class="r num under">(${f1(-v)}) <small>under</small></td>` : `<td class="r num">0.0</td>`;
  const pen = (k,i,d) => `<td class="c ed"><button class="hlp-ed" data-k="${k}" data-i="${i}" aria-label="Edit reading for ${d}"><svg class="i"><use href="#pen"/></svg></button></td>`;
  function drawEl(){ $('#hlp-body').innerHTML = ED.map((r,i) => `<tr><td><b class="hd">${r.d}</b><small class="hsub">Submitted ${r.t}</small></td>
    <td class="r num">${f1(r.open)}</td><td class="r num">${f1(r.close)}</td><td class="r n">${f1(r.used)}</td>
    <td class="r num">${EL_ALLOW}</td>${ovr(r.used - EL_ALLOW)}
    <td class="c"><button class="hlp-ph" data-d="${r.d}" aria-label="Open meter photo for ${r.d}"><img src="${METER}" alt=""></button></td>${pen('el',i,r.d)}</tr>`).join(''); }
  function drawDs(){ $('#ds-body').innerHTML = DS.map((r,i) => { const used = r.open + r.buy - r.close;
    return `<tr><td><b class="hd">${r.d}</b></td><td class="r num">${f1(r.open)}</td><td class="r num">${f1(r.buy)}</td><td class="r num">${f1(r.close)}</td>
    <td class="r n">${f1(used)}</td><td class="r num">${DS_ALLOW}</td>${ovr(used - DS_ALLOW)}${pen('ds',i,r.d)}</tr>`; }).join(''); }
  drawEl(); drawDs();
  const dlg = $('#hlp-photo');
  $('#hlp-body').addEventListener('click', e => { const b = e.target.closest('.hlp-ph'); if(!b) return;
    $('#hlp-photo-t').textContent = `Meter photo - ${b.dataset.d} 2026`; dlg.showModal(); });
  /* edit a reading */
  const ed = $('#hlp-edit'); let cur = null;
  const FIELDS = {el:[['open','Opening','meter reading'],['close','Closing','meter reading'],['used','Units used','kWh']],
                  ds:[['open','Opening','litres in tank'],['buy','Purchases','L'],['close','Closing','litres in tank']]};
  const preview = () => { const v = k => +$('#he-'+k).value || 0;
    const used = cur.k === 'el' ? v('used') : v('open') + v('buy') - v('close'), allow = cur.k === 'el' ? EL_ALLOW : DS_ALLOW, unit = cur.k === 'el' ? 'kWh' : 'L', d = used - allow;
    $('#hlp-edit-res').innerHTML = (cur.k === 'ds' ? `Consumed <b>${f1(used)} L</b> · ` : '') + `Allowance ${allow} ${unit} · ` +
      (d > 0 ? `<b class="bad">+${f1(d)} ${unit} over</b>` : d < 0 ? `<b class="ok">(${f1(-d)}) ${unit} under</b>` : '<b>On allowance</b>'); };
  document.addEventListener('click', e => { const b = e.target.closest('.hlp-ed'); if(!b) return;
    const k = b.dataset.k, row = (k === 'el' ? ED : DS)[+b.dataset.i]; cur = {k, row};
    $('#hlp-edit-t').textContent = `Edit ${k === 'el' ? 'electricity' : 'diesel'} reading - ${row.d}`;
    $('#hlp-edit-fields').innerHTML = FIELDS[k].map(([f,l,u]) => `<label class="fld"><span>${l} <small>(${u})</small></span><input id="he-${f}" type="number" step="0.1" min="0" value="${f1(row[f])}" required></label>`).join('');
    preview(); ed.showModal(); });
  $('#hlp-edit-fields').addEventListener('input', preview);
  $('#hlp-edit-f').addEventListener('submit', e => { if(!cur) return;
    FIELDS[cur.k].forEach(([f]) => cur.row[f] = +$('#he-'+f).value || 0);
    cur.k === 'el' ? drawEl() : drawDs(); toast(`${cur.k === 'el' ? 'Electricity' : 'Diesel'} reading for ${cur.row.d} updated.`); });
  ['#hlp-edit-x','#hlp-edit-c'].forEach(id => $(id).addEventListener('click', () => ed.close()));
  ed.addEventListener('click', e => { if(e.target === ed) ed.close(); });
  $('#ds-log').addEventListener('click', () => toast('The diesel reading form opens here.'));
  $('#ds-config').addEventListener('click', () => toast('The diesel standard settings open here.'));
'''
s = s[:a] + new + s[b:]

css = '''.hlp-tbl th.ed,.hlp-tbl td.ed{width:64px}
.hlp-ed{width:32px;height:32px;border-radius:8px;display:inline-grid;place-items:center;color:var(--muted);border:1px solid var(--border);background:var(--surface)}
.hlp-ed:hover{color:var(--icon-blue);border-color:var(--icon-blue)}
.hlp-ed .i{width:15px;height:15px}
.hu-ic.ds{background:var(--miss-fg)}
.hu-name .btn-ghost{margin-left:auto;height:34px}
.hu-name .btn-ghost + .btn-solid{margin-left:0}
.hu-dl.six{grid-template-columns:repeat(6,minmax(0,1fr))}
.hlp-edit{width:min(520px,92vw)}
.he-body{padding:4px 16px 8px;display:flex;flex-direction:column;gap:12px}
.he-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
.he-grid .fld{min-width:0}
.he-grid .fld small{font-weight:400;color:var(--faint)}
.he-grid input{width:100%;box-sizing:border-box}
.he-res{margin:0;padding:10px 12px;border-radius:10px;background:var(--surface-2);font-size:12.5px;color:var(--muted)}
.he-res b{color:var(--ink);font-weight:600}.he-res b.bad{color:var(--act-fg)}.he-res b.ok{color:var(--good-fg)}
.he-foot{display:flex;justify-content:flex-end;gap:8px;padding:12px 16px;border-top:1px solid var(--border)}
'''
rep('@media (max-width:1280px){.hlp-grid', css + '@media (max-width:1280px){.hlp-grid')
open(p, 'w').write(s); print('ok')
