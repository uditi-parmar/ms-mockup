// fix177 (user request 10 Dec 2026): Travel > New: each ticket row has a "By" dropdown next to Preference, listing the modes
// of transport picked above, so it is clear which leg is by flight and which by train.
const fs = require('fs');
const F = process.argv[2] || 'mms-home.html';
let h = fs.readFileSync(F, 'utf8');
if (h.includes('data-tvby')) { console.log('fix177 already applied'); process.exit(1); }
const must = (c, m) => { if (!c) { console.error('fix177: ' + m); process.exit(2); } };
const rep1 = (a, b) => { must(h.split(a).length === 2, a.slice(0, 80) + ' x' + (h.split(a).length - 1)); h = h.replace(a, () => b); };
rep1('<div class="trv-row r4"><input type="text" placeholder="From"><input type="text" placeholder="To"><input type="date"><input type="text" placeholder="Preference (optional)"></div>',
  '<div class="trv-row r5"><input type="text" placeholder="From"><input type="text" placeholder="To"><input type="date"><input type="text" placeholder="Preference (optional)"><label class="fld"><select data-tvby aria-label="Travel by"><option value="">Travel by</option></select></label></div>');
rep1('.trv-row.r3{grid-template-columns:1fr 160px 3fr 28px}', '.trv-row.r5{grid-template-columns:1fr 1fr 148px 1.6fr 112px 28px}\n.trv-row:has([data-tvdel][hidden]).r5{grid-template-columns:1fr 1fr 148px 1.6fr 112px}\n.trv-row .fld select{height:36px;min-width:0;padding-left:10px;padding-right:30px;border-radius:var(--r-8);background-position:right 10px center;text-overflow:ellipsis}\n.trv-row.r3{grid-template-columns:1fr 160px 3fr 28px}');
rep1("  const sync = () => {\n    $('#tvs-dept')", `  const byOpts = () => { const on = [...mode.querySelectorAll('.on')].map(b => { const n = 'tvother' in b.dataset ? 'Other' : b.textContent; return [n, n === 'Other' && val('tvn-other') || n]; });
    f.querySelectorAll('[data-tvby]').forEach(s => { const v = s.value; s.innerHTML = (on.length > 1 ? '<option value="">Travel by</option>' : '') + on.map(([n, t]) => \`<option value="\${n}">\${esc(t)}</option>\`).join(''); s.value = on.some(o => o[0] === v) ? v : on.length > 1 ? '' : on[0][0]; }); };
  const sync = () => {
    byOpts(); $('#tvs-dept')`);
rep1("const d = t === 'tick' ? [[v[0], v[1]]", "const by = row.querySelector('[data-tvby]'), d = t === 'tick' ? [by.value && by.selectedOptions[0].text, [v[0], v[1]]");
rep1("${k === 'tick' ? '<div>' + esc(modes()) + '</div>' : ''}${ds.map(", "${ds.map(");
rep1("    const items = booked();\n", `    const by = f.querySelector('[data-tvo="tick"]').checked && [...f.querySelectorAll('[data-tvb="tick"] .trv-row')].find(r => !r.querySelector('[data-tvby]').value && [...r.querySelectorAll('input')].some(i => i.value.trim()));
    if(by){ const s = by.querySelector('[data-tvby]'); say('Choose how you travel on this ticket: ' + modes().replace(/ \\+ /g, ' or ') + '.'); s.focus({preventScroll: true}); s.scrollIntoView({block: 'center'}); return; }
    const items = booked();
`);
fs.writeFileSync(F, h); console.log('fix177 ok', F);
