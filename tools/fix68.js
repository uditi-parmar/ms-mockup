/* ---------- fix68: HR / Assets / Assets: Assignments and Inventory as two tabs, with sample data ---------- */
(() => {
  const V = document.getElementById('view-hr-assets'); if(!V) return;
  const $ = s => V.querySelector(s), $$ = s => [...V.querySelectorAll(s)];
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const say = m => { let t = document.getElementById('toast'); if(!t){ t = document.createElement('div'); t.id='toast'; t.className='toast'; t.setAttribute('role','status'); document.body.appendChild(t); }
    t.innerHTML = `<span>${esc(m)}</span>`; t.hidden = false; clearTimeout(t._h); t._h = setTimeout(() => t.hidden = true, 3500); };
  const dash = '<span class="na">-</span>';
  const P = 'Gokarna Luxuria';
  // Inventory: [tag, category, brand / model, serial, property, status, value]. The first two rows are the live items; the rest are sample items.
  const INV = [
    ['IHPL-MOB-24','Mobile Smartphone','Samsung Galaxy M07 5G SM-M075F/DS','R9ZL60GVHDD','','Issued',16999],
    ['IHPL-SIM-42','SIM Card','Airtel (number hidden)','Postpaid','','Issued',0],
    ['IHPL-LAP-31','Laptop','Lenovo ThinkPad E14 Gen 5','PF4KX2ZT',P,'Issued',58400],
    ['IHPL-LAP-36','Laptop','HP 250 G9','5CD3301QWE',P,'Available',38990],
    ['IHPL-TAB-07','Tablet','Samsung Galaxy Tab A9','R83WA0K7TBN',P,'Issued',14999],
    ['IHPL-MOB-29','Mobile Smartphone','Redmi 13C 5G','86131307284551',P,'Issued',10499],
    ['IHPL-SIM-47','SIM Card','Jio (number hidden)','Prepaid',P,'Available',0],
    ['IHPL-BDG-112','ID Badge','RFID access card','BDG-0112',P,'Issued',150],
    ['IHPL-BDG-118','ID Badge','RFID access card','BDG-0118',P,'Lost',150],
    ['IHPL-RAD-03','Walkie-talkie','Motorola TLKR T82','1H0234567',P,'Issued',6200],
    ['IHPL-RAD-04','Walkie-talkie','Motorola TLKR T82','1H0234568',P,'Damaged',6200],
    ['IHPL-PRN-02','Printer','Epson EcoTank L3250','X8NV004512',P,'Available',13499],
    ['IHPL-POS-01','POS terminal','Pine Labs Plutus Smart','PL24A0981',P,'Issued',22000]];
  // Assignments: [employee, employee ID, tag, issued, returned ('' = still with them), returned as]. Made-up names and IDs.
  const ASG = [
    ['Rahul Desai','IHPL9501','IHPL-MOB-24','12 Sep 2026',''],
    ['Rahul Desai','IHPL9501','IHPL-SIM-42','12 Sep 2026',''],
    ['Meghna Kulkarni','IHPL9502','IHPL-LAP-31','03 Jul 2026',''],
    ['Suresh Gowda','IHPL9503','IHPL-TAB-07','18 Oct 2026',''],
    ['Anil Hegde','IHPL9504','IHPL-MOB-29','02 Aug 2026',''],
    ['Pooja Shetty','IHPL9505','IHPL-BDG-112','01 Nov 2026',''],
    ['Kiran Naik','IHPL9506','IHPL-RAD-03','21 Oct 2026',''],
    ['Divya Bhat','IHPL9507','IHPL-POS-01','05 Jun 2026',''],
    ['Kiran Naik','IHPL9506','IHPL-RAD-04','21 Oct 2026','14 Nov 2026','Damaged'],
    ['Manjunath Rao','IHPL9508','IHPL-BDG-118','10 Aug 2026','28 Oct 2026','Lost'],
    ['Sneha Pai','IHPL9509','IHPL-LAP-36','04 Apr 2026','30 Sep 2026','Returned'],
    ['Vinay Kamath','IHPL9510','IHPL-SIM-47','15 May 2026','31 Aug 2026','Returned']];
  const item = tag => INV.find(i => i[0] === tag);
  const ST = {Issued:'blue', Available:'good', Lost:'act', Damaged:'watch'};
  const st = {tab:'asg', cat:'All categories', emp:'All employees', show:'Currently issued', icat:'All categories'};
  const cats = ['All categories', ...new Set(INV.map(i => i[1]))];
  const opt = (a, v) => a.map(o => `<option${o === v ? ' selected' : ''}>${esc(o)}</option>`).join('');
  $('#as-cat').innerHTML = opt(cats, st.cat); $('#as-icat').innerHTML = opt(cats, st.icat);
  $('#as-emp').innerHTML = opt(['All employees', ...new Set(ASG.map(a => a[0]))], st.emp);
  const kpis = () => { const c = s => INV.filter(i => i[5] === s).length;
    $('#as-k-inv').textContent = INV.length; $('#as-k-av').textContent = c('Available'); $('#as-k-is').textContent = c('Issued');
    $('#as-k-ld').textContent = c('Lost') + c('Damaged'); $('#as-k-open').textContent = ASG.filter(a => !a[4]).length; };
  const render = () => {
    $$('[data-astab]').forEach(b => { const on = b.dataset.astab === st.tab; b.classList.toggle('on', on); b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1; });
    $('#as-p-asg').hidden = st.tab !== 'asg'; $('#as-p-inv').hidden = st.tab !== 'inv';
    $('#as-n-asg').textContent = ASG.length; $('#as-n-inv').textContent = INV.length;
    const rows = ASG.map((a, i) => [a, i]).filter(([a]) => { const it = item(a[2]);
      return (st.cat === 'All categories' || it[1] === st.cat) && (st.emp === 'All employees' || a[0] === st.emp) && (st.show === 'All' || (st.show === 'Currently issued' ? !a[4] : !!a[4])); });
    $('#as-ab').innerHTML = rows.length ? rows.map(([a, i]) => { const it = item(a[2]);
      return `<tr><td><span class="nm">${esc(a[0])}</span></td><td class="num">${a[1]}</td><td>${P}</td><td>${esc(it[1])}</td><td>${esc(it[2])}<small class="hr-s">${it[0]}</small></td><td class="r num">1</td><td class="num">${a[3]}</td>
        <td>${a[4] ? `<span class="num">${a[4]}</span>${a[5] && a[5] !== 'Returned' ? ` <span class="chip ${ST[a[5]]} nodot">${a[5]}</span>` : ''}` : dash}</td>
        <td>${a[4] ? dash : `<button class="btn-ghost sm" type="button" data-asret="${i}">Return</button>`}</td></tr>`; }).join('')
      : `<tr><td colspan="9"><div class="mt-empty">No assignments match these filters.</div></td></tr>`;
    const inv = INV.filter(i => st.icat === 'All categories' || i[1] === st.icat);
    $('#as-ib').innerHTML = inv.map(i => `<tr><td class="num">${i[0]}</td><td>${esc(i[1])}</td><td>${esc(i[2])}</td><td class="num">${esc(i[3])}</td><td>${i[4] ? esc(i[4]) : dash}</td><td><span class="chip ${ST[i[5]]} nodot">${i[5]}</span></td><td class="r num">${i[6] ? '₹' + i[6].toLocaleString('en-IN') : dash}</td>
      <td class="hr2-ic"><button class="hr2-ico" type="button" data-nd="Item menu" aria-label="More actions for ${i[0]}" title="More">⋯</button></td></tr>`).join('');
    $('#as-ic').textContent = `${inv.length} item${inv.length === 1 ? '' : 's'} · ₹${inv.reduce((s, i) => s + i[6], 0).toLocaleString('en-IN')} total value`;
    kpis(); };
  V.addEventListener('click', e => {
    const t = e.target.closest('[data-astab]'); if(t){ st.tab = t.dataset.astab; render(); t.focus(); return; }
    const r = e.target.closest('[data-asret]'); if(r){ const a = ASG[+r.dataset.asret], it = item(a[2]); a[4] = '02 Dec 2026'; a[5] = 'Returned'; it[5] = 'Available'; render(); say(`${it[0]} (${it[2]}) returned by ${a[0]}. It is back in inventory as Available.`); }
  });
  V.addEventListener('keydown', e => { const t = e.target.closest('[data-astab]'); if(!t || !/Arrow(Left|Right)/.test(e.key)) return; e.preventDefault(); st.tab = st.tab === 'asg' ? 'inv' : 'asg'; render(); $(`[data-astab="${st.tab}"]`).focus(); });
  V.addEventListener('change', e => { const id = e.target.id; if(id === 'as-cat') st.cat = e.target.value; else if(id === 'as-emp') st.emp = e.target.value; else if(id === 'as-show') st.show = e.target.value; else if(id === 'as-icat') st.icat = e.target.value; else return; render(); });
  render();
})();

