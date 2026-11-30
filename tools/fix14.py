p = '/tmp/claude-0/-home-user/f7db019a-fc06-5e38-ba68-be3fbdbacbb4/scratchpad/mms-home.html'
s = open(p).read()


def rep(a, b, cnt=1):
    global s
    assert s.count(a) >= cnt, a[:70]
    s = s.replace(a, b, cnt)


a = s.index('/* ---------- Control: Typography ---------- */')
b = s.index('/* ---------- Founder area tabs ---------- */')
s = s[:a] + r'''/* ---------- Control: Typography ---------- */
(function(){
  const DEF = {page:18, sect:14, sub:12, body:12, meta:12, label:10, stat:16, large:18, hero:25, xl:34, xxl:44};
  const FDEF = {headF:'Inter', bodyF:'Inter', numF:'Inter'};
  const SIZES = [['page','Page title'],['sect','Section heading'],['sub','Sub heading'],['body','Body'],['meta','Meta'],['label','Label']];
  const STATS = [['stat','Stat value'],['large','Large stat'],['hero','Hero number'],['xl','Extra large'],['xxl','Largest']];
  const NUMF = ['Inter','IBM Plex Sans','Roboto','DM Sans','Same as the body font'];
  let st = {...DEF, ...FDEF};
  const ff = f => `"${f}", system-ui, sans-serif`;
  const numFont = () => st.numF === 'Same as the body font' ? st.bodyF : st.numF;
  const row = ([k,l]) => `<label class="sz"><span>${l}</span><input type="number" min="8" max="64" data-k="${k}" value="${st[k]}" aria-label="${l} size in pixels"><em>px</em></label>`;
  function paint(){
    $('#ty-sizes').innerHTML = SIZES.map(row).join(''); $('#ty-stats').innerHTML = STATS.map(row).join('');
    $('#ty-num').innerHTML = NUMF.map(f => `<button role="radio" aria-checked="${st.numF===f}" data-f="${f}" class="nf"><span>${f}</span><b style="font-family:${ff(f==='Same as the body font'?st.bodyF:f)}">₹1,37,380 · 78%</b></button>`).join('');
    $('#ty-head').value = st.headF; $('#ty-body').value = st.bodyF; apply();
  }
  function apply(){
    const pv = $('#pv');
    pv.style.setProperty('--f-head', ff(st.headF)); pv.style.setProperty('--f-body', ff(st.bodyF)); pv.style.setProperty('--f-num', ff(numFont()));
    Object.keys(DEF).forEach(k => pv.style.setProperty('--sz-'+k, st[k]+'px'));
    pv.querySelectorAll('.pv-tag[data-for]').forEach(t => { const k = t.dataset.for; t.textContent = k==='stat' ? `stat value ${st.stat}px` : `${k} ${st[k]}`; });
    $('#pv-pair').textContent = `${st.headF} + ${st.bodyF}`;
  }
  $('#view-typography').addEventListener('input', e => { const k = e.target.dataset.k; if(k && e.target.value !== ''){ st[k] = Math.max(8, Math.min(64, +e.target.value)); apply(); } });
  $('#ty-head').addEventListener('change', e => { st.headF = e.target.value; apply(); });
  $('#ty-body').addEventListener('change', e => { st.bodyF = e.target.value; paint(); });
  $('#ty-num').addEventListener('click', e => { const b = e.target.closest('[data-f]'); if(!b) return; st.numF = b.dataset.f; paint(); });
  const reset = () => { st = {...DEF, ...FDEF}; paint(); };
  $('#ty-discard').addEventListener('click', reset); $('#ty-default').addEventListener('click', reset);
  paint();
})();

''' + s[b:]

# preview tag labels in markup
for k in ['page 18', 'sect 14', 'sub 12', 'body 12', 'meta 12', 'label 10']:
    pass

css_old_start = s.index('.pv{--pv-head')
css_old_end = s.index('.pv-digits{', css_old_start)
css_old_end = s.index('\n', css_old_end) + 1
s = s[:css_old_start] + '''.pv{--f-head:"Inter",system-ui,sans-serif;--f-body:"Inter",system-ui,sans-serif;--f-num:"Inter",system-ui,sans-serif;display:flex;flex-direction:column;gap:8px;color:var(--ink)}
.pv-line{display:flex;align-items:baseline;gap:10px}
.pv-page{font-family:var(--f-head);font-size:var(--sz-page);font-weight:700;line-height:1.3}
.pv-sect{font-family:var(--f-head);font-size:var(--sz-sect);font-weight:600;line-height:1.3}
.pv-sub{font-family:var(--f-head);font-size:var(--sz-sub);font-weight:600;line-height:1.3}
.pv-body{font-family:var(--f-body);font-size:var(--sz-body);line-height:1.5}
.pv-meta{font-family:var(--f-body);font-size:var(--sz-meta);line-height:1.5;color:var(--muted)}
.pv-label{font-family:var(--f-body);font-size:var(--sz-label);font-weight:600;letter-spacing:.06em;color:var(--muted)}
.pv-tag{font:600 11px var(--font);color:var(--accent-ink);background:var(--pale);padding:1px 8px;border-radius:999px}
.pv-tag.right{align-self:flex-end}
.pv-stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin-top:6px}
.pv-card{display:flex;flex-direction:column;gap:2px;padding:12px 14px;border:1px solid var(--border);border-radius:12px}
.pv-stat{font-family:var(--f-num);font-size:var(--sz-stat);font-weight:700;line-height:1.3;font-variant-numeric:tabular-nums}
.pv-num{font-family:var(--f-num);font-variant-numeric:tabular-nums}
td.pv-num{font-size:var(--sz-body);font-weight:600}
td.pv-num.neg{color:var(--act-fg)}
.pv-digits{font-size:var(--sz-body);color:var(--text)}
''' + s[css_old_end:]

rep('.chip.blue{', '''.chips{display:flex;gap:6px;flex-wrap:wrap}
.fchip{display:flex;gap:6px;align-items:baseline;height:30px;align-items:center;padding:0 12px;border-radius:999px;background:var(--pale);color:var(--text);font-size:12px;font-weight:600}
.fchip i{font-style:normal;font-weight:500;font-size:11px;color:var(--muted)}
.fchip[aria-pressed="true"]{background:var(--accent);color:var(--on-accent)}
.fchip[aria-pressed="true"] i{color:rgba(255,255,255,.75)}
.chip.blue{''')
open(p, 'w').write(s)
print('ok')
