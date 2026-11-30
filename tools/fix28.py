p = '/tmp/claude-0/-home-user/f7db019a-fc06-5e38-ba68-be3fbdbacbb4/scratchpad/mms-home.html'
s = open(p).read()


def rep(a, b, cnt=1):
    global s
    assert s.count(a) >= cnt, a[:70]
    s = s.replace(a, b, cnt)


def f(id_, label, hint='', val='0', ph=''):
    inp = (f'<input type="text" id="{id_}" placeholder="{ph}" autocomplete="off">' if ph
           else f'<input type="number" min="0" step="1" inputmode="numeric" id="{id_}" value="{val}">')
    return f'<label class="fld tf"><span>{label}</span>{inp}{f"<small>{hint}</small>" if hint else ""}</label>'


def chk(id_, label, hint=''):
    return f'<label class="tchk"><input type="checkbox" id="{id_}"><span>{label}{f"<small>{hint}</small>" if hint else ""}</span></label>'


regime = lambda key, name: f'''<section class="card panel reg" id="reg-{key}">
          <div class="mod-h"><h3>{name}</h3><span class="chip nodot" id="reg-{key}-tag"></span></div>
          <dl class="reg-dl">
            <div><dt>Gross income</dt><dd id="{key}-gross">₹0</dd></div>
            <div><dt>Std. deduction</dt><dd class="neg" id="{key}-std"></dd></div>
            <div><dt>Other deductions</dt><dd class="neg" id="{key}-ded">-₹0</dd></div>
            <div class="sub"><dt>Taxable income</dt><dd id="{key}-taxable">₹0</dd></div>
            <div><dt>Tax on slabs</dt><dd id="{key}-slab">₹0</dd></div>
            <div><dt>Cess (4%)</dt><dd id="{key}-cess">₹0</dd></div>
          </dl>
          <div class="reg-tot"><div><small>ANNUAL TAX</small><b id="{key}-annual">₹0</b></div><div><small>MONTHLY TDS</small><b class="tds" id="{key}-monthly">₹0</b></div></div>
        </section>'''

view = f'''
    <main class="content view" id="view-mp-tds" hidden>
      <section class="f-head"><div><div class="crumb">My Portal <span>/</span> Pay &amp; tax <span>/</span> TDS declaration</div><h1>TDS declaration <span class="muted-h">FY 2026-27</span></h1></div></section>
      <div class="note"><svg class="i"><use href="#info"/></svg><span>The monthly TDS shown here (chosen regime, else the recommended one) is what payroll deducts from the salary slip each month.</span></div>

      <section class="card panel tds-snap">
        <div class="mod-h"><h3>Salary snapshot <span class="muted">(annualised)</span></h3></div>
        <div class="idc-warn danger"><svg class="i"><use href="#info"/></svg>No salary components configured yet - ask HR to set up your salary structure before TDS estimates are meaningful.</div>
        <div class="reg-grid">
          {regime('old', 'Old regime')}
          {regime('new', 'New regime')}
        </div>
        <div class="reco">
          <div><small>RECOMMENDATION</small><b id="tds-reco">Both regimes yield the same tax.</b></div>
          <div class="reco-c"><span>Your choice</span><div class="seg sm" role="group" aria-label="Your regime"><button aria-pressed="false" data-reg="old">Old</button><button aria-pressed="false" data-reg="new">New</button></div></div>
        </div>
      </section>

      <div class="tds-cols">
        <section class="card panel"><div class="mod-h"><h3>80C investments <span class="muted">(combined cap ₹1,50,000)</span></h3><span class="tag" id="c80-sum">₹0 of ₹1,50,000</span></div>
          <div class="tgrid g4">
            {f('t-epf', 'EPF (employee PF)', 'No PF in your salary structure')}{f('t-vpf', 'VPF (voluntary PF)')}{f('t-ppf', 'PPF')}{f('t-elss', 'ELSS / mutual funds')}
            {f('t-lic', 'Life insurance (LIC etc.)')}{f('t-tuition', "Children's tuition fees")}{f('t-principal', 'Principal repayment - home loan')}{f('t-o80c', 'Other 80C')}
          </div></section>
      </div>

      <div class="tds-cols two">
        <section class="card panel"><div class="mod-h"><h3>80D - health insurance</h3></div>
          <div class="tgrid g2">
            {f('t-medself', 'Mediclaim - self + family', 'Cap ₹25K (₹50K if 60+)')}{f('t-medpar', 'Mediclaim - parents', 'Cap ₹25K (₹50K if 60+)')}
            {chk('t-senior', 'I am 60+ (senior)')}{chk('t-parsenior', 'Parents are 60+')}
          </div></section>
        <section class="card panel"><div class="mod-h"><h3>HRA - rent paid</h3></div>
          <div class="tgrid g2">
            {f('t-rent', 'Monthly rent paid')}{f('t-pan', 'Landlord PAN (if rent &gt; ₹1L/yr)', '', '', 'AAAPL1234C')}
            {chk('t-metro', 'I live in a metro city', 'Delhi / Mumbai / Kolkata / Chennai')}
          </div></section>
      </div>

      <section class="card panel"><div class="mod-h"><h3>Other deductions</h3></div>
        <div class="tgrid g3">
          {f('t-hli', 'Home loan interest 24(b)', 'Cap ₹2,00,000 self-occupied')}{f('t-nps', 'NPS 80CCD(1B)', 'Additional ₹50,000 over 80C')}{f('t-oded', 'Other deductions', '80E, 80G, etc. - total')}
        </div></section>

      <section class="card panel"><div class="mod-h"><div><h3>Mid-year &amp; previous employment</h3><p>For new joiners and the go-live catch-up. The full-year tax is computed, what's already been deducted is subtracted, and the balance is spread over the 5 months left in this financial year.</p></div></div>
        <div class="tgrid g3">
          {f('t-months', 'Months employed by us this FY', '12 for a full year; fewer for mid-year joiners', '12')}{f('t-pinc', 'Previous employer income (this FY)', 'Gross salary from prior employer this FY')}{f('t-pex', 'Previous employer exemptions', 'Std. deduction / HRA etc. already given there')}
          {f('t-ptds', 'Previous employer TDS deducted')}{f('t-paid', 'Salary already paid by us this FY', 'Go-live catch-up (e.g. Apr-Jun) - for record')}{f('t-otds', 'TDS already deducted by us this FY', 'Go-live catch-up - subtracted from the balance')}
        </div></section>

      <section class="card panel"><div class="mod-h"><h3>Other income</h3></div>
        <div class="tgrid g2">
          {f('t-oinc', 'Interest / other income', 'Savings interest, FD interest, etc.')}
          <label class="fld tf"><span>Notes</span><input type="text" id="t-notes" placeholder="Anything HR should know"></label>
        </div></section>

      <div class="card tds-save"><span id="tds-saved">Not saved yet</span><button class="btn-solid md" id="tds-save">Save declaration</button></div>
    </main>
'''
end_goals = s.index('</main>', s.index('id="view-mp-goals"')) + len('</main>')
s = s[:end_goals] + view + s[end_goals:]

# Pay & tax -> two pages in the sidebar
rep('<a href="#mp-pay" data-fv="mp-pay" class="has-dd">Pay &amp; tax<svg class="i dd"><use href="#chevd"/></svg></a>',
    '''<a href="#mp-pay" data-paygrp="1" class="has-dd">Pay &amp; tax<svg class="i dd"><use href="#chevd"/></svg></a>
        <div class="sub2" id="pay-sub" hidden>
          <a href="#mp-pay" data-fv="mp-pay">Salary slips</a>
          <a href="#mp-tds" data-fv="mp-tds">TDS declaration</a>
        </div>''')
rep('<div class="crumb">My Portal <span>/</span> Pay &amp; tax</div><h1>Pay &amp; tax</h1>',
    '<div class="crumb">My Portal <span>/</span> Pay &amp; tax <span>/</span> Salary slips</div><h1>Salary slips</h1>')
rep('<b>Pay &amp; tax</b><span>This page hasn', '<b>Salary slips</b><span>This page hasn')
rep("const MVIEWS = {", "const MVIEWS = {'mp-tds':'view-mp-tds', ")
rep("['prof-sub','[data-prof]',", "['pay-sub','[data-paygrp]',h => h==='mp-pay'||h==='mp-tds'], ['prof-sub','[data-prof]',")
rep("'mp-pay':'MMS Pay & tax'", "'mp-pay':'MMS Salary Slips', 'mp-tds':'MMS TDS Declaration'")

js = r'''
/* ---------- My Portal: TDS declaration (estimate) ---------- */
(function(){
  const v = id => Math.max(0, +($('#'+id).value || 0));
  const ck = id => $('#'+id).checked;
  const inr = n => (n < 0 ? '-' : '') + '₹' + Math.abs(Math.round(n)).toLocaleString('en-IN');
  const slabs = (t, bands) => { let tax = 0, prev = 0; for(const [upto, r] of bands){ if(t > prev) tax += (Math.min(t, upto) - prev) * r; prev = upto; } return tax; };
  const OLD = [[250000,0],[500000,.05],[1000000,.2],[Infinity,.3]];
  const NEW = [[400000,0],[800000,.05],[1200000,.1],[1600000,.15],[2000000,.2],[2400000,.25],[Infinity,.3]];
  let choice = null;
  function calc(){
    const gross = v('t-pinc') + v('t-oinc');            /* salary components are not configured yet, so payroll income is 0 */
    const exempt = v('t-pex');
    const c80 = Math.min(150000, ['t-epf','t-vpf','t-ppf','t-elss','t-lic','t-tuition','t-principal','t-o80c'].reduce((a,id) => a + v(id), 0));
    const d80 = Math.min(v('t-medself'), ck('t-senior') ? 50000 : 25000) + Math.min(v('t-medpar'), ck('t-parsenior') ? 50000 : 25000);
    const oldDed = c80 + d80 + Math.min(v('t-hli'), 200000) + Math.min(v('t-nps'), 50000) + v('t-oded');
    const left = 5, already = v('t-ptds') + v('t-otds');
    const res = {};
    [['old', 50000, oldDed, OLD, 500000], ['new', 75000, 0, NEW, 1200000]].forEach(([k, std, ded, bands, rebateUpto]) => {
      const taxable = Math.max(0, gross - exempt - std - ded);
      const slab = taxable <= rebateUpto ? 0 : slabs(taxable, bands);
      const cess = slab * .04, annual = slab + cess, monthly = Math.max(0, annual - already) / left;
      res[k] = annual;
      $(`#${k}-gross`).textContent = inr(gross); $(`#${k}-std`).textContent = inr(-std); $(`#${k}-ded`).textContent = inr(-ded);
      $(`#${k}-taxable`).textContent = inr(taxable); $(`#${k}-slab`).textContent = inr(slab); $(`#${k}-cess`).textContent = inr(cess);
      $(`#${k}-annual`).textContent = inr(annual); $(`#${k}-monthly`).textContent = inr(monthly);
    });
    const diff = res.old - res.new, rec = diff > 0 ? 'new' : diff < 0 ? 'old' : null;
    $('#tds-reco').textContent = rec ? `${rec === 'new' ? 'New' : 'Old'} regime saves ${inr(Math.abs(diff))} a year.` : 'Both regimes yield the same tax.';
    const used = choice || rec;
    ['old','new'].forEach(k => { const t = $(`#reg-${k}-tag`);
      t.textContent = choice === k ? 'Your choice' : (!choice && rec === k) ? 'Recommended' : '';
      t.className = 'chip nodot ' + (t.textContent ? 'good' : ''); $(`#reg-${k}`).classList.toggle('picked', used === k); });
    document.querySelectorAll('[data-reg]').forEach(b => b.setAttribute('aria-pressed', b.dataset.reg === choice));
    $('#c80-sum').textContent = `${inr(c80)} of ₹1,50,000`;
  }
  $('#view-mp-tds').addEventListener('input', calc);
  $('#view-mp-tds').addEventListener('change', calc);
  document.querySelectorAll('[data-reg]').forEach(b => b.addEventListener('click', () => { choice = b.dataset.reg; calc(); }));
  $('#tds-save').addEventListener('click', () => { const pan = $('#t-pan').value.trim().toUpperCase();
    if(v('t-rent') * 12 > 100000 && !/^[A-Z]{5}[0-9]{4}[A-Z]$/.test(pan)){ $('#t-pan').focus(); $('#tds-saved').textContent = 'Add your landlord PAN - rent is over ₹1L a year.'; $('#tds-saved').className = 'bad'; return; }
    const d = new Date(); $('#tds-saved').textContent = `Saved ${d.toLocaleDateString('en-IN',{day:'numeric',month:'short'})}, ${d.toLocaleTimeString('en-IN',{hour:'numeric',minute:'2-digit'})}`; $('#tds-saved').className = 'ok'; });
  calc();
})();

'''
rep("/* ---------- Founder area tabs ---------- */", js + "/* ---------- Founder area tabs ---------- */")

css = '''
/* My goal page: tighter spacing */
#view-mp-goals{gap:12px}
/* TDS declaration */
.muted-h{font-size:15px;font-weight:600;color:var(--muted);margin-left:6px}
.idc-warn.danger{background:var(--act-bg);color:var(--act-fg)}
.tds-snap{gap:12px}
.reg-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
.reg{padding:16px 18px;gap:8px;box-shadow:none}
.reg.picked{border-color:var(--icon-blue);box-shadow:0 0 0 1px var(--icon-blue)}
.reg .chip:empty{display:none}
.reg-dl{margin:0}
.reg-dl div{display:flex;justify-content:space-between;padding:4px 0;font-size:12.5px;color:var(--text)}
.reg-dl div.sub{border-top:1px solid var(--line);margin-top:4px;padding-top:8px;font-weight:600;color:var(--ink)}
.reg-dl dd{margin:0;font-variant-numeric:tabular-nums;font-weight:600;color:var(--ink)}
.reg-dl dd.neg{color:var(--act-fg)}
.reg-tot{display:flex;justify-content:space-between;align-items:flex-end;padding-top:10px;border-top:1px solid var(--border)}
.reg-tot small{display:block;font-size:10px;font-weight:600;letter-spacing:.08em;color:var(--muted)}
.reg-tot b{font-size:18px;font-weight:700;color:var(--heading);font-variant-numeric:tabular-nums}
.reg-tot div:last-child{text-align:right}
.reg-tot b.tds{color:var(--icon-blue)}
.reco{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;padding:12px 14px;border-radius:10px;background:var(--surface-2)}
.reco small{display:block;font-size:10px;font-weight:600;letter-spacing:.08em;color:var(--muted)}
.reco b{font-size:13.5px;font-weight:600;color:var(--ink)}
.reco-c{display:flex;align-items:center;gap:10px;font-size:12.5px;color:var(--muted)}
.seg button[data-reg][aria-pressed="true"]{background:var(--accent);color:#fff}
.tds-cols{display:grid;gap:12px}
.tds-cols.two{grid-template-columns:repeat(2,minmax(0,1fr))}
.tgrid{display:grid;gap:12px 14px;align-items:start}
.tgrid.g4{grid-template-columns:repeat(4,minmax(0,1fr))}
.tgrid.g3{grid-template-columns:repeat(3,minmax(0,1fr))}
.tgrid.g2{grid-template-columns:repeat(2,minmax(0,1fr))}
.tf input{height:38px;padding:0 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface);font:500 13px var(--font);color:var(--ink);font-variant-numeric:tabular-nums}
.tf input:focus{outline:2px solid var(--icon-blue);outline-offset:1px}
.tf small{font-size:11.5px;color:var(--muted)}
.tf > span{font-size:10.5px;font-weight:600;letter-spacing:.06em;text-transform:uppercase}
.tchk{display:flex;gap:8px;align-items:flex-start;font-size:13px;color:var(--ink);cursor:pointer;padding-top:4px}
.tchk input{width:16px;height:16px;margin-top:1px;accent-color:var(--accent)}
.tchk small{display:block;font-size:11.5px;color:var(--muted)}
.tds-save{position:sticky;bottom:12px;display:flex;justify-content:flex-end;align-items:center;gap:14px;padding:12px 16px;z-index:5;font-size:12.5px;color:var(--muted)}
.tds-save .ok{color:var(--good-fg);font-weight:500}.tds-save .bad{color:var(--act-fg);font-weight:500}
@media (max-width:1360px){.tgrid.g4{grid-template-columns:repeat(2,minmax(0,1fr))}.tds-cols.two{grid-template-columns:minmax(0,1fr)}}
@media (max-width:720px){.reg-grid,.tgrid.g3,.tgrid.g2,.tgrid.g4{grid-template-columns:minmax(0,1fr)}}
'''
rep('.chip.band-top{', css + '.chip.band-top{')
open(p, 'w').write(s)
print('ok')
