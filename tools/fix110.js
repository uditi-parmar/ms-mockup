// fix110:
// - P&L Sheet and Variance sheet tabs go back to the portal's standard segmented tab style (.pp-seg, the
//   same as the month switch under them), in one row. The underlined .as-tabs look from fix108/fix109 is
//   removed from these pages.
// - File fields (.fld input[type=file]): the "Choose file" button and the file name sit centred in the field,
//   and the button uses the field tokens instead of the browser's grey button. Global field rule.
const fs = require('fs'); const F = 'mms-home.html'; let h = fs.readFileSync(F, 'utf8');
if (h.includes('bp-sheets')) { console.log('fix110 already applied'); process.exit(1); }
const must = (c, m) => { if (!c) { console.error('fix110: ' + m); process.exit(2); } };

let n = 0;
h = h.replace(/      <section class="card panel bp-tabcard">\n        <div class="as-tabs bp-tabs" role="tablist" aria-label="P&amp;L sections">([\s\S]*?)<\/div>\n([\s\S]*?)      <\/section>\n/g, (m, btns, rest) => {
  n++;
  const b = btns.replace(/ role="tab" class="on" aria-selected="true"/g, ' class="on" aria-pressed="true"').replace(/ role="tab" aria-selected="false"/g, ' aria-pressed="false"');
  must(!/role="tab"|aria-selected/.test(b), 'tab attrs left');
  const extra = rest.trim();
  return `      <div class="bp-sheetrow"><div class="pp-seg opx-seg fn-seg bp-sheets" role="group" aria-label="P&amp;L sections">${b}</div>${extra}</div>\n`;
});
must(n === 2, 'tab cards ' + n);

const css = `/* fix110: sheet tabs in the standard segmented style (page-scoped .bpv) */
.bpv .bp-sheetrow{display:flex;align-items:center;justify-content:space-between;gap:12px}
.bpv .bp-sheets{flex-wrap:wrap;height:auto;width:auto;max-width:100%}
.bpv .bp-sheets>button{flex:none;padding:0 10px;font-size:var(--fs-12-5)}
.bpv .bp-sheetrow .bp-btn{flex:none}
/* fix110: file fields, global (.fld) */
.fld input[type=file]{padding:0 6px;line-height:calc(var(--control-h) - 2px);color:var(--muted);cursor:pointer}
.fld input[type=file]::file-selector-button{height:28px;margin:0 10px 0 0;padding:0 12px;border:1px solid var(--border);border-radius:var(--r-8);background:var(--surface-2);color:var(--ink);font:var(--fw-semibold) var(--fs-12) var(--font);vertical-align:middle;cursor:pointer}
.fld input[type=file]::file-selector-button:hover{background:var(--line);border-color:var(--border-strong)}
`;
const ci = h.indexOf('</style>'); h = h.slice(0, ci) + css + h.slice(ci);
fs.writeFileSync(F, h); console.log('fix110 done');
