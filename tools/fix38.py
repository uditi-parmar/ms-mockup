p = '/tmp/claude-0/-home-user/f7db019a-fc06-5e38-ba68-be3fbdbacbb4/scratchpad/mms-home.html'
s = open(p).read()
open(p.replace('.html', '.pre38.html'), 'w').write(s)
def rep(a, b):
    global s
    assert s.count(a) == 1, a[:70]
    s = s.replace(a, b, 1)

# ---------- dialog html ----------
rep('      <dialog class="hlp-photo hlp-edit" id="hlp-edit"', '''      <dialog class="hlp-photo dre" id="dre" aria-labelledby="dre-t">
        <form method="dialog" id="dre-f" novalidate>
          <div class="hp-h"><b id="dre-t">Edit reading</b><button type="button" class="dre-x" aria-label="Close"><svg class="i"><use href="#x"/></svg></button></div>
          <div class="dre-body">
            <p class="dre-intro">Log Electricity, Diesel and/or Water for the day. Each section is optional - fill only what you have, save once.</p>
            <div class="dre-row two">
              <label class="fld"><span>Property</span><input id="dre-prop" value="Goa Luxuria" readonly></label>
              <label class="fld"><span>Reading date</span><input type="date" id="dre-date"></label>
            </div>

            <fieldset class="dre-sec el">
              <legend><span class="dre-ic"><svg class="i"><use href="#zap"/></svg></span>Electricity</legend>
              <p>Both Opening and Closing are editable for an existing row - handy when you need to correct a historical reading where the chain rolled forward from a wrong number.</p>
              <div class="dre-row three">
                <label class="fld"><span>Opening kWh</span><input type="number" step="0.01" min="0" id="dre-open"></label>
                <label class="fld"><span>Closing kWh</span><input type="number" step="0.01" min="0" id="dre-close"></label>
                <label class="fld"><span>kVAh closing <small>(optional)</small></span><input type="number" step="0.01" min="0" id="dre-kvah" placeholder="apparent-energy meter"></label>
              </div>
              <div class="dre-row three">
                <label class="fld"><span>kVA max demand <small>(optional)</small></span><input type="number" step="0.1" min="0" id="dre-kva" placeholder="e.g. 145.5"></label>
                <label class="fld"><span>Power factor <small>(optional)</small></span><input type="number" step="0.001" min="0" max="1" id="dre-pf" placeholder="e.g. 0.985"></label>
                <label class="fld"><span>Solar kWh today <small>(optional)</small></span><input type="number" step="0.1" min="0" id="dre-solar" placeholder="e.g. 240"></label>
              </div>
              <div class="fld"><span>Photo of the kWh meter <small>(optional)</small></span></div>
              <div class="dre-photo">
                <div class="dre-cur"><img id="dre-img" alt="Current meter photo"><div><b id="dre-img-t">Existing photo</b><span id="dre-img-s">Kept on save unless you replace it below.</span><button type="button" class="link" id="dre-orig">Open original <svg class="i"><use href="#ext"/></svg></button></div></div>
                <label class="dre-up"><input type="file" accept="image/*" capture="environment" id="dre-file"><span class="dre-cam"><svg class="i"><use href="#image"/></svg></span><span><b>Click meter photo</b><small>On phone it opens the camera; on desktop, pick from files.</small></span></label>
              </div>
            </fieldset>

            <fieldset class="dre-sec ds">
              <legend><span class="dre-ic"><svg class="i"><use href="#fuel"/></svg></span>Diesel</legend>
              <p>Consumption = (opening + purchases) - closing (litres). Opening auto-rolls from yesterday's closing.</p>
              <div class="dre-row two">
                <label class="fld"><span>Purchases today (L)</span><input type="number" step="0.1" min="0" id="dre-buy"></label>
                <label class="fld"><span>Closing (L)</span><input type="number" step="0.1" min="0" id="dre-dclose"></label>
              </div>
            </fieldset>

            <fieldset class="dre-sec wt">
              <legend><span class="dre-ic"><svg class="i"><use href="#drop"/></svg></span>Water</legend>
              <p>Number of tankers received today - treated as the day's consumption.</p>
              <label class="fld"><span>Tankers today</span><input type="number" step="1" min="0" id="dre-tank"></label>
            </fieldset>

            <div class="dre-row two">
              <label class="fld"><span>Maintenance notes <small>(operational - genset hours, outages...)</small></span><textarea id="dre-mnote" rows="2" placeholder="e.g. genset ran 2h"></textarea></label>
              <label class="fld"><span>GM notes <small>(optional)</small></span><textarea id="dre-gnote" rows="2" placeholder="GM action items / observations"></textarea></label>
            </div>
          </div>
          <div class="he-foot"><button type="button" class="btn-ghost dre-x">Cancel</button><button class="btn-solid" value="save">Save changes</button></div>
        </form>
      </dialog>

      <dialog class="hlp-photo hlp-edit" id="hlp-edit"''')

# ---------- js ----------
# precise first-row readings from the edit form screenshot
rep("const ED = R.map(r => ({d:r[0], t:r[1].split(', ')[1], open:+r[2], close:+r[3], used:+r[4]}));",
    "const ED = R.map(r => ({d:r[0], t:r[1].split(', ')[1], open:+r[2], close:+r[3], used:+r[4]}));\n  ED[0].open = 164.89; ED[0].close = 166.58;")
rep('<img src="${METER}" alt=""></button></td>${pen(\'el\',i,r.d)}',
    '<img src="${r.photo || METER}" alt=""></button></td>${pen(\'el\',i,r.d)}')
rep("    $('#hlp-photo-t').textContent = `Meter photo - ${b.dataset.d} 2026`; dlg.showModal(); });",
    "    $('#hlp-photo-t').textContent = `Meter photo - ${b.dataset.d} 2026`; $('#hlp-photo img').src = b.querySelector('img').src; dlg.showModal(); });")
rep("  document.addEventListener('click', e => { const b = e.target.closest('.hlp-ed'); if(!b) return;",
    '''  /* full daily reading form (electricity edit) */
  const dre = $('#dre'); let di = -1, newPhoto = null;
  const iso = d => '2026-11-' + String(parseInt(d)).padStart(2,'0');
  const nice = v => new Date(v + 'T00:00').toLocaleDateString('en-GB',{day:'numeric', month:'short', year:'numeric'});
  function openDre(i){ di = i; newPhoto = null; const e = ED[i], d = DS[i], w = WT[i];
    $('#dre-date').value = iso(e.d); $('#dre-t').textContent = `Edit reading - ${nice(iso(e.d))}`;
    $('#dre-open').value = e.open; $('#dre-close').value = e.close;
    ['kvah','kva','pf','solar','mnote','gnote'].forEach(k => $('#dre-'+k).value = e[k] ?? '');
    $('#dre-img').src = e.photo || METER; $('#dre-img-t').textContent = 'Existing photo'; $('#dre-img-s').textContent = 'Kept on save unless you replace it below.';
    $('#dre-file').value = ''; $('#dre-buy').value = d.buy; $('#dre-dclose').value = d.close; $('#dre-tank').value = w.n;
    dre.showModal(); dre.querySelector('.dre-body').scrollTop = 0; }
  $('#dre-date').addEventListener('change', e => { if(e.target.value) $('#dre-t').textContent = `Edit reading - ${nice(e.target.value)}`; });
  $('#dre-file').addEventListener('change', e => { const f = e.target.files[0]; if(!f) return; newPhoto = URL.createObjectURL(f);
    $('#dre-img').src = newPhoto; $('#dre-img-t').textContent = 'New photo'; $('#dre-img-s').textContent = 'Replaces the existing photo when you save.'; });
  $('#dre-orig').addEventListener('click', () => { $('#hlp-photo-t').textContent = `Meter photo - ${ED[di].d} 2026`; $('#hlp-photo img').src = $('#dre-img').src; dlg.showModal(); });
  dre.querySelectorAll('.dre-x').forEach(b => b.addEventListener('click', () => dre.close()));
  dre.addEventListener('click', e => { if(e.target === dre) dre.close(); });
  $('#dre-f').addEventListener('submit', () => { const e = ED[di], d = DS[di], w = WT[di], num = id => $(id).value === '' ? null : +$(id).value;
    if(num('#dre-open') !== null) e.open = num('#dre-open'); if(num('#dre-close') !== null) e.close = num('#dre-close');
    ['kvah','kva','pf','solar'].forEach(k => e[k] = num('#dre-'+k) ?? ''); e.mnote = $('#dre-mnote').value; e.gnote = $('#dre-gnote').value;
    if(newPhoto) e.photo = newPhoto;
    if(num('#dre-buy') !== null) d.buy = num('#dre-buy'); if(num('#dre-dclose') !== null) d.close = num('#dre-dclose');
    if(num('#dre-tank') !== null) w.n = num('#dre-tank');
    drawEl(); drawDs(); drawWt(); toast(`Readings for ${e.d} saved.`); });

  document.addEventListener('click', e => { const b = e.target.closest('.hlp-ed'); if(!b) return;
    if(b.dataset.k === 'el'){ openDre(+b.dataset.i); return; }''')

css = '''/* daily reading form */
.dre{width:min(680px,94vw);max-height:92vh}
.dre[open]{display:flex;flex-direction:column}
.dre form{display:flex;flex-direction:column;min-height:0;flex:1}
.dre .hp-h{border-bottom:1px solid var(--border)}
.dre-body{overflow:auto;padding:12px 16px;display:flex;flex-direction:column;gap:10px}
.dre-intro{margin:0;font-size:12px;color:var(--muted)}
.dre-row{display:grid;gap:10px}
.dre-row.two{grid-template-columns:repeat(2,minmax(0,1fr))}
.dre-row.three{grid-template-columns:repeat(3,minmax(0,1fr))}
.dre .fld{min-width:0;gap:4px;font-size:11.5px}
.dre .fld span{font-weight:600;color:var(--ink)}
.dre .fld small{font-weight:400;color:var(--faint)}
.dre .fld input,.dre .fld textarea{height:36px;width:100%;box-sizing:border-box;padding:0 10px;border:1px solid var(--border);border-radius:8px;background:var(--surface);font:500 13px var(--font);color:var(--ink)}
.dre .fld textarea{height:auto;padding:8px 10px;resize:vertical}
.dre .fld input[readonly]{background:var(--surface-2);color:var(--muted)}
.dre .fld input::placeholder,.dre .fld textarea::placeholder{color:var(--faint);font-weight:400}
.dre .fld input:focus,.dre .fld textarea:focus{outline:2px solid var(--icon-blue);outline-offset:1px}
.dre-sec{margin:0;border:1px solid var(--border);border-radius:12px;padding:10px 12px 12px;display:flex;flex-direction:column;gap:8px;min-width:0}
.dre-sec legend{display:flex;align-items:center;gap:8px;padding:0 6px;margin-left:-6px;font-size:13px;font-weight:600;color:var(--ink)}
.dre-sec > p{margin:0;font-size:11.5px;line-height:1.45;color:var(--muted)}
.dre-ic{width:22px;height:22px;border-radius:50%;display:grid;place-items:center;color:#fff;background:var(--icon-blue)}
.dre-ic .i{width:12px;height:12px}
.dre-sec.ds{background:var(--surface-2)}.dre-sec.ds .dre-ic{background:var(--miss-fg)}
.dre-sec.wt{background:var(--good-bg)}.dre-sec.wt .dre-ic{background:#0e7490}
.dre-sec legend{background:inherit}
.dre-photo{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:10px}
.dre-cur{display:flex;gap:10px;align-items:center;padding:8px;border:1px solid var(--border);border-radius:10px}
.dre-cur img{width:56px;height:56px;border-radius:8px;object-fit:cover;flex:none}
.dre-cur div{display:flex;flex-direction:column;gap:1px;font-size:11.5px;color:var(--muted);min-width:0}
.dre-cur b{font-size:12.5px;color:var(--ink);font-weight:600}
.dre-cur .link{display:inline-flex;align-items:center;gap:4px;font-size:12px;align-self:flex-start}
.dre-cur .link .i{width:12px;height:12px}
.dre-up{display:flex;gap:10px;align-items:center;padding:8px 12px;border:1.5px dashed var(--border);border-radius:10px;background:var(--pale);cursor:pointer}
.dre-up:hover,.dre-up:focus-within{border-color:var(--icon-blue)}
.dre-up input{position:absolute;opacity:0;width:1px;height:1px}
.dre-cam{width:36px;height:36px;flex:none;border-radius:50%;display:grid;place-items:center;background:var(--surface);color:var(--icon-blue);border:1px solid var(--border)}
.dre-cam .i{width:16px;height:16px}
.dre-up > span:last-child{display:flex;flex-direction:column;font-size:11.5px;color:var(--muted)}
.dre-up b{font-size:12.5px;color:var(--icon-blue);font-weight:600}
@media (max-width:640px){.dre-row.three,.dre-row.two,.dre-photo{grid-template-columns:minmax(0,1fr)}}
'''
rep('@media (max-width:1280px){.hlp-grid', css + '@media (max-width:1280px){.hlp-grid')
open(p, 'w').write(s); print('ok')
