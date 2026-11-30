p = '/tmp/claude-0/-home-user/f7db019a-fc06-5e38-ba68-be3fbdbacbb4/scratchpad/mms-home.html'
s = open(p).read()


def rep(a, b, cnt=1):
    global s
    assert s.count(a) >= cnt, a[:70]
    s = s.replace(a, b, cnt)


# sidebar: dropdown icons + eZee link
rep('<a href="#founder">Approvals</a>',
    '<a href="#founder" class="has-dd">Approvals<svg class="i dd"><use href="#chevd"/></svg></a>')
rep('<a href="#perf" data-pg="1">People &amp; goals</a>',
    '<a href="#perf" data-pg="1" class="has-dd">People &amp; goals<svg class="i dd"><use href="#chevd"/></svg></a>')
rep('''        </div>
        <a href="#founder">eZee</a>''', '''        </div>
        <a href="#ezee" data-fv="ezee">eZee</a>''')

view = '''
    <main class="content view" id="view-ezee" hidden>
      <section class="f-head">
        <div>
          <div class="crumb">Founder <span>/</span> eZee</div>
          <h1>eZee data explorer</h1>
        </div>
      </section>

      <div class="ez-top">
        <section class="card panel" aria-labelledby="ez-prop-h">
          <div class="mod-h"><div><h3 id="ez-prop-h">Property</h3><p>Choose a property to load its live eZee data</p></div></div>
          <div class="ez-form">
            <label class="fld grow"><span>Property</span>
              <select id="ez-prop"><option>Bhimtal Select</option></select></label>
            <button class="btn-solid md" id="ez-pull"><svg class="i"><use href="#down"/></svg>Pull all data</button>
          </div>
          <p class="ez-status" id="ez-status" hidden></p>
        </section>

        <section class="card panel" aria-labelledby="ez-fin-h">
          <div class="mod-h"><div><h3 id="ez-fin-h">Finance / Folio - <span id="ez-fin-prop">Bhimtal Select</span></h3>
            <p>Itemized money data from eZee (charges, receipts, payments, journals). Read-only. Date range must be 31 days or fewer.</p></div></div>
          <form class="ez-form" id="ez-fin" novalidate>
            <label class="fld grow"><span>Report</span>
              <select id="ez-report"><option>Charges / Transactions</option><option>Receipts</option><option>Payments</option><option>Journals</option></select></label>
            <label class="fld"><span>From</span><input type="date" id="ez-from" value="2026-10-28"></label>
            <label class="fld"><span>To</span><input type="date" id="ez-to" value="2026-11-27"></label>
            <button class="btn-solid md" type="submit">Fetch</button>
          </form>
          <p class="ez-status" id="ez-fin-msg" hidden></p>
        </section>
      </div>

      <section class="card panel" aria-labelledby="ez-cat-h">
        <div class="mod-h"><div><h3 id="ez-cat-h">What eZee can give us</h3>
          <p>Pick a property and press "Pull all data" to load live values. These are everything the eZee API exposes for a property.</p></div></div>
        <div class="tbl-wrap">
          <table class="compact">
            <thead><tr><th style="width:240px">Data category</th><th>Fields included</th></tr></thead>
            <tbody id="ez-cats"></tbody>
          </table>
        </div>
      </section>
    </main>
'''
end_goals = s.index('</main>', s.index('id="view-goals"')) + len('</main>')
s = s[:end_goals] + view + s[end_goals:]

js = r'''
/* ---------- eZee ---------- */
const EZ = [
  ['Room Catalog','room','Room number, room type, type code, floor, max occupancy, eZee room ID'],
  ['Room Types & Capacity','building','Room type name & code, base/max adults, base/max children, max occupancy'],
  ['Arrivals / Departures','plane','Guest name, mobile, email, country, check-in/out dates, room & room type, source, status, amount after tax, currency'],
  ['Recent Bookings','cal','New/modified/cancelled flag, current status, dates, guest, room type, source, amount, created/modified timestamps, channel flag'],
  ['In-house Guests','users','Guest name, room, room type, rate type, check-in/out, adults, children, business source, market, travel agent, company, status'],
  ['Housekeeping','tasklist','Room, room type, room status (occupied/available), housekeeping status (clean/dirty), HK remarks, blocked flag'],
  ['Sales Report','chart','Per room type: room nights, revenue, check-ins (last 30 days)'],
];
$('#ez-cats').innerHTML = EZ.map(([c,ic,f]) => `<tr><td><div class="ez-cat"><span class="ib sm"><svg class="i"><use href="#${ic==='room'?'grid':ic}"/></svg></span><span class="nm">${esc(c)}</span></div></td>
  <td class="fields">${f.split(', ').map(x => `<span class="fchip2">${esc(x)}</span>`).join('')}</td></tr>`).join('');
$('#ez-prop').addEventListener('change', e => $('#ez-fin-prop').textContent = e.target.value);
$('#ez-pull').addEventListener('click', () => { const st = $('#ez-status');
  st.textContent = `Live values for ${$('#ez-prop').value} appear here once the eZee connection is live.`; st.className = 'ez-status'; st.hidden = false; });
$('#ez-fin').addEventListener('submit', e => { e.preventDefault(); const m = $('#ez-fin-msg');
  const f = new Date($('#ez-from').value), t = new Date($('#ez-to').value), days = Math.round((t - f) / 864e5);
  if(isNaN(days) || days < 0){ m.textContent = 'Pick a "To" date on or after the "From" date.'; m.className = 'ez-status err'; }
  else if(days > 31){ m.textContent = `That range is ${days} days. eZee allows 31 days or fewer - move the dates closer together.`; m.className = 'ez-status err'; }
  else { m.textContent = `${$('#ez-report').value} for ${days} days will load here once the eZee connection is live.`; m.className = 'ez-status'; }
  m.hidden = false; });

'''
rep("/* ---------- Founder area tabs ---------- */", js + "/* ---------- Founder area tabs ---------- */")
rep("const FVIEWS = {founder:'view-founder', perf:'view-perf', goals:'view-goals'};",
    "const FVIEWS = {founder:'view-founder', perf:'view-perf', goals:'view-goals', ezee:'view-ezee'};")
rep("{founder:'MMS Founder Overview', perf:'MMS Performance Analytics', goals:'MMS Goal Window'}[h]",
    "{founder:'MMS Founder Overview', perf:'MMS Performance Analytics', goals:'MMS Goal Window', ezee:'MMS eZee Data'}[h]")

css = '''
.subnav a.has-dd .dd{margin-left:auto;width:14px;height:14px;color:#94a3b8;transition:transform .15s}
.subnav a.pg-open .dd{transform:rotate(180deg);color:#fff}
.ez-top{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,2fr);gap:16px;align-items:stretch}
.ez-form{display:flex;align-items:flex-end;gap:12px;flex-wrap:wrap}
.fld{display:flex;flex-direction:column;gap:6px;font-size:12px;font-weight:500;color:var(--muted)}
.fld.grow{flex:1;min-width:180px}
.fld select,.fld input{height:40px;padding:0 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface);font:500 13px var(--font);color:var(--ink)}
.fld select:focus,.fld input:focus{outline:2px solid var(--icon-blue);outline-offset:1px}
.btn-solid.md{height:40px;padding:0 18px;border-radius:10px;font-size:13px;gap:8px}
.btn-solid.md svg{width:16px;height:16px}
.ez-status{margin:0;padding:8px 12px;border-radius:8px;background:var(--pale);font-size:12px;color:var(--text)}
.ez-status.err{background:var(--act-bg);color:var(--act-fg);font-weight:500}
.ez-status[hidden]{display:none}
.ez-cat{display:flex;align-items:center;gap:10px}
.ib.sm{width:30px;height:30px;border-radius:8px}
.ib.sm svg{width:16px;height:16px}
td.fields{line-height:2}
.fchip2{display:inline-block;margin:2px 6px 2px 0;padding:0 8px;border-radius:6px;background:var(--surface-2);border:1px solid var(--line);font-size:12px;font-weight:500;color:var(--text);line-height:22px}
@media (max-width:1100px){.ez-top{grid-template-columns:minmax(0,1fr)}}
'''
rep('.chip.band-top{', css + '.chip.band-top{')
open(p, 'w').write(s)
print('ok')
