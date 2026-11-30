p = '/tmp/claude-0/-home-user/f7db019a-fc06-5e38-ba68-be3fbdbacbb4/scratchpad/mms-home.html'
s = open(p).read()
open(p.replace('.html', '.pre39.html'), 'w').write(s)
def rep(a, b):
    global s
    assert s.count(a) == 1, a[:70]
    s = s.replace(a, b, 1)

# ---------- html ----------
rep('<label class="fld"><span>Property</span><input id="dre-prop" value="Goa Luxuria" readonly></label>',
    '<label class="fld"><span>Property</span><select id="dre-prop"><option>Goa Luxuria</option></select></label>')
rep('<p>Both Opening and Closing are editable for an existing row - handy when you need to correct a historical reading where the chain rolled forward from a wrong number.</p>',
    '<p id="dre-el-note">Both Opening and Closing are editable for an existing row - handy when you need to correct a historical reading where the chain rolled forward from a wrong number.</p>')
rep('<div class="dre-row three">\n                <label class="fld"><span>Opening kWh</span>',
    '<div class="dre-row three" id="dre-el-r1">\n                <label class="fld" id="dre-open-w"><span>Opening kWh</span>')
rep('<div class="dre-cur">', '<div class="dre-cur" id="dre-cur">')
rep('<div class="dre-photo">', '<div class="dre-photo" id="dre-photo">')
rep('<button class="btn-solid" value="save">Save changes</button></div>\n        </form>\n      </dialog>\n\n      <dialog class="hlp-photo hlp-edit"',
    '<button class="btn-solid" value="save" id="dre-save">Save changes</button></div>\n        </form>\n      </dialog>\n\n      <dialog class="hlp-photo hlp-edit"')

# ---------- js ----------
a = s.index('  /* full daily reading form (electricity edit) */')
b = s.index("drawEl(); drawDs(); drawWt(); toast(`Readings for ${e.d} saved.`); });", a) + len("drawEl(); drawDs(); drawWt(); toast(`Readings for ${e.d} saved.`); });")
s = s[:a] + r'''  /* full daily reading form: edit (pencil in electricity) and new (+ HLP Reading) */
  const dre = $('#dre'); let di = -1, mode = 'edit', newPhoto = null;
  const MON = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  const iso = d => '2026-11-' + String(parseInt(d)).padStart(2,'0');
  const label = v => { const [y,m,dd] = v.split('-'); return `${+dd} ${MON[+m-1]}`; };
  const nice = v => new Date(v + 'T00:00').toLocaleDateString('en-GB',{day:'numeric', month:'short', year:'numeric'});
  const setTitle = () => { const v = $('#dre-date').value; $('#dre-t').textContent = mode === 'new' ? 'New daily reading' : `Edit reading - ${v ? nice(v) : ''}`; };
  const EL_NOTE = {edit:'Both Opening and Closing are editable for an existing row - handy when you need to correct a historical reading where the chain rolled forward from a wrong number.',
                   new:"Today's closing kWh from the meter. Opening auto-rolls from yesterday's reading. kVAh, kVA, power factor and solar are all optional."};
  function setMode(m){ mode = m; const isNew = m === 'new';
    $('#dre-open-w').hidden = isNew; $('#dre-el-r1').classList.toggle('two-up', isNew); $('#dre-cur').hidden = isNew; $('#dre-photo').classList.toggle('one', isNew);
    $('#dre-el-note').textContent = EL_NOTE[m]; $('#dre-prop').disabled = !isNew; $('#dre-save').textContent = isNew ? 'Save reading' : 'Save changes';
    $('#dre-close').placeholder = isNew ? 'e.g. 191.75' : ''; $('#dre-buy').placeholder = '0'; $('#dre-dclose').placeholder = isNew ? 'e.g. 70.0' : ''; $('#dre-tank').placeholder = isNew ? 'e.g. 2' : '';
    $('#dre-file').value = ''; newPhoto = null; }
  function openDre(i){ setMode('edit'); di = i; const e = ED[i], d = DS[i], w = WT[i];
    $('#dre-date').value = iso(e.d); setTitle();
    $('#dre-open').value = e.open; $('#dre-close').value = e.close;
    ['kvah','kva','pf','solar','mnote','gnote'].forEach(k => $('#dre-'+k).value = e[k] ?? '');
    $('#dre-img').src = e.photo || METER; $('#dre-img-t').textContent = 'Existing photo'; $('#dre-img-s').textContent = 'Kept on save unless you replace it below.';
    $('#dre-buy').value = d ? d.buy : ''; $('#dre-dclose').value = d ? d.close : ''; $('#dre-tank').value = w ? w.n : '';
    dre.showModal(); dre.querySelector('.dre-body').scrollTop = 0; }
  function openNew(){ setMode('new'); di = -1;
    $('#dre-date').value = '2026-11-28'; setTitle();
    ['open','close','kvah','kva','pf','solar','mnote','gnote','buy','dclose','tank'].forEach(k => $('#dre-'+k).value = '');
    dre.showModal(); dre.querySelector('.dre-body').scrollTop = 0; }
  $('#dre-date').addEventListener('change', setTitle);
  $('#dre-file').addEventListener('change', e => { const f = e.target.files[0]; if(!f) return; newPhoto = URL.createObjectURL(f);
    $('#dre-img').src = newPhoto; $('#dre-img-t').textContent = 'New photo'; $('#dre-img-s').textContent = mode === 'new' ? 'Saved with this reading.' : 'Replaces the existing photo when you save.';
    $('#dre-cur').hidden = false; $('#dre-photo').classList.remove('one'); });
  $('#dre-orig').addEventListener('click', () => { $('#hlp-photo-t').textContent = `Meter photo - ${label($('#dre-date').value)} 2026`; $('#hlp-photo img').src = $('#dre-img').src; dlg.showModal(); });
  dre.querySelectorAll('.dre-x').forEach(b => b.addEventListener('click', () => dre.close()));
  dre.addEventListener('click', e => { if(e.target === dre) dre.close(); });
  const byDay = (a, b) => parseInt(a.d) - parseInt(b.d);
  const nowT = () => new Date().toLocaleTimeString('en-GB',{hour:'2-digit', minute:'2-digit', hour12:true}).replace(/\s?([ap])m/i, ' $1m').toLowerCase();
  $('#dre-f').addEventListener('submit', ev => { const num = id => $(id).value === '' ? null : +$(id).value;
    const v = $('#dre-date').value; if(!v){ ev.preventDefault(); toast('Pick a reading date.'); return; }
    const day = label(v), find = arr => arr.find(r => r.d === day);
    if(mode === 'new'){
      const any = ['#dre-close','#dre-buy','#dre-dclose','#dre-tank'].some(id => num(id) !== null);
      if(!any){ ev.preventDefault(); toast('Nothing to save - fill at least one section.'); return; }
    }
    /* electricity */
    let e = find(ED);
    if(!e && num('#dre-close') !== null){ const last = ED[ED.length-1]; e = {d:day, t:nowT(), open:last ? last.close : 0, close:0, used:null, photo:null}; ED.push(e); ED.sort(byDay); }
    if(e){ if(mode === 'edit' && num('#dre-open') !== null) e.open = num('#dre-open'); if(num('#dre-close') !== null) e.close = num('#dre-close');
      ['kvah','kva','pf','solar'].forEach(k => e[k] = num('#dre-'+k) ?? ''); e.mnote = $('#dre-mnote').value; e.gnote = $('#dre-gnote').value;
      if(newPhoto) e.photo = newPhoto; }
    /* diesel */
    let d = find(DS);
    if(!d && (num('#dre-buy') !== null || num('#dre-dclose') !== null)){ const last = DS[DS.length-1], op = last ? last.close : 0;
      d = {d:day, open:op, buy:0, close:op}; DS.push(d); DS.sort(byDay); }
    if(d){ if(num('#dre-buy') !== null) d.buy = num('#dre-buy'); if(num('#dre-dclose') !== null) d.close = num('#dre-dclose'); else if(mode === 'new') d.close = d.open + d.buy; }
    /* water */
    let w = find(WT);
    if(!w && num('#dre-tank') !== null){ w = {d:day, n:0}; WT.push(w); WT.sort(byDay); }
    if(w && num('#dre-tank') !== null) w.n = num('#dre-tank');
    drawEl(); drawDs(); drawWt();
    if(mode === 'new') ['#hlp-body','#ds-body','#wt-body'].forEach(id => { const tw = $(id).closest('.tbl-wrap'); tw.scrollTop = tw.scrollHeight; });
    toast(mode === 'new' ? `Reading for ${day} saved.` : `Readings for ${day} saved.`); });''' + s[b:]

rep("$('#hlp-new').addEventListener('click', () => toast('The new HLP reading form opens here.'));",
    "$('#hlp-new').addEventListener('click', openNew);")

# drawEl: new rows without used / photo
rep('<td class="r n">${f1(r.used)}</td>\n    <td class="r num">${f1(EL_ALLOW)}</td>${ovr(r.used - EL_ALLOW)}',
    '<td class="r n">${r.used == null ? \'<span class="dash" title="Needs the meter multiplier">-</span>\' : f1(r.used)}</td>\n    <td class="r num">${f1(EL_ALLOW)}</td>${r.used == null ? \'<td class="r dash">-</td>\' : ovr(r.used - EL_ALLOW)}')
rep('<td class="c"><button class="hlp-ph" data-d="${r.d}" aria-label="Open meter photo for ${r.d}"><img src="${r.photo || METER}" alt=""></button></td>',
    '<td class="c">${r.photo === null ? \'<span class="dash">No photo</span>\' : `<button class="hlp-ph" data-d="${r.d}" aria-label="Open meter photo for ${r.d}"><img src="${r.photo || METER}" alt=""></button>`}</td>')

css = '''.dre-row.three.two-up{grid-template-columns:repeat(2,minmax(0,1fr))}
.dre-photo.one{grid-template-columns:minmax(0,1fr)}
.dre .fld select{height:36px;width:100%;padding:0 10px;border:1px solid var(--border);border-radius:8px;background:var(--surface);font:500 13px var(--font);color:var(--ink)}
.dre .fld select:disabled{background:var(--surface-2);color:var(--muted);opacity:1}
.dre [hidden]{display:none !important}
.hlp-tbl .dash{color:var(--faint)}
'''
rep('@media (max-width:640px){.dre-row.three', css + '@media (max-width:640px){.dre-row.three')
open(p, 'w').write(s); print('ok')
