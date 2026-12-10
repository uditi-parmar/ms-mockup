// fix176 (user request 10 Dec 2026): Travel > New. Purpose ends level with the destination description (word count moves to
// the label line); picking "Other" transport opens a box to type it; "What should Admin book?" lists what has been selected.
const fs = require('fs');
const F = process.argv[2] || 'mms-home.html';
let h = fs.readFileSync(F, 'utf8');
if (h.includes('id="tvn-sel"')) { console.log('fix176 already applied'); process.exit(1); }
const must = (c, m) => { if (!c) { console.error('fix176: ' + m); process.exit(2); } };
const rep1 = (a, b) => { must(h.split(a).length === 2, a.slice(0, 80) + ' x' + (h.split(a).length - 1)); h = h.replace(a, () => b); };
rep1('<small id="tvn-purp-n">0 of 100 words</small>', '');
rep1('<label class="fld"><span>Purpose <em class="trv-rq">Required</em></span><textarea id="tvn-purp"', '<label class="fld trv-purp"><span>Purpose <em class="trv-rq">Required</em><small id="tvn-purp-n">0 of 100 words</small></span><textarea id="tvn-purp"');
rep1('.trv-new #tvn-purp{resize:none;height:64px;min-height:0;overflow-y:auto}\n', `.trv-new .trv-purp{align-self:stretch}
.trv-new #tvn-purp{resize:none;flex:1 1 40px;height:0;min-height:40px;overflow-y:auto}
.trv-purp>span{display:flex;align-items:baseline}
.trv-purp>span small{margin-left:auto;font-weight:var(--fw-medium)}
.trv-sel{display:flex;flex-direction:column;gap:6px;padding:12px 14px;border:1px solid var(--border);border-radius:var(--r-12)}
.trv-sel[hidden]{display:none}
.trv-sel-r{display:grid;grid-template-columns:16px 110px minmax(0,1fr);gap:8px;align-items:start;font-size:var(--fs-12-5);color:var(--text)}
.trv-sel-r .i{width:16px;height:16px;color:var(--icon-blue)}
.trv-sel-r b{font-weight:var(--fw-semibold);color:var(--ink)}
.trv-sel-r div{overflow-wrap:anywhere}
.trv-sel-r .na{color:var(--faint)}
`);
rep1('<button type="button">Other</button></div></div>\n', '<button type="button" data-tvother>Other</button></div><input id="tvn-other" type="text" maxlength="40" placeholder="Type the mode of transport" aria-label="Other mode of transport" hidden></div>\n');
rep1('            <div class="trv-blk" data-tvb="tick" hidden>', '            <div class="trv-sel" id="tvn-sel" aria-live="polite" hidden></div>\n            <div class="trv-blk" data-tvb="tick" hidden>');
rep1("map(b => b.textContent).join(' + ');", "map(b => 'tvother' in b.dataset && val('tvn-other') || b.textContent).join(' + ');");
rep1("b.classList.toggle('on'); sync(); });", "b.classList.toggle('on'); if('tvother' in b.dataset){ const o = $('#tvn-other'), on = b.classList.contains('on'); o.hidden = !on; if(on) o.focus(); else o.value = ''; } sync(); });");
rep1("x.classList.toggle('on', i === 0));\n    f.querySelectorAll('[data-tvb]')", "x.classList.toggle('on', i === 0)); $('#tvn-other').hidden = true;\n    f.querySelectorAll('[data-tvb]')");
rep1("    const t = tasks(); $('#tvs-tasks').textContent", `    const KINDS = {tick:'Ticket', stay:'Property stay', cab:'Cab', meal:'Other'}, all = booked(), ticked = [...f.querySelectorAll('[data-tvo]:checked')];
    $('#tvn-sel').hidden = !ticked.length; $('#tvn-sel').innerHTML = !ticked.length ? '' : '<small class="trv-bh">You have selected</small>' + ticked.map(o => { const k = o.dataset.tvo, ds = all.filter(i => i.k === KINDS[k]).map(i => i.d.replace(/\\d{4}-\\d{2}-\\d{2}/g, dmy));
      return \`<div class="trv-sel-r"><svg class="i"><use href="\${o.parentElement.querySelector('use').getAttribute('href')}"/></svg><b>\${NAMES[k]}</b><div>\${k === 'tick' ? '<div>' + esc(modes()) + '</div>' : ''}\${ds.map(d => '<div>' + esc(d) + '</div>').join('') || '<div class="na">Add the details below</div>'}</div></div>\`; }).join('');
    const t = tasks(); $('#tvs-tasks').textContent`);
fs.writeFileSync(F, h); console.log('fix176 ok', F);
