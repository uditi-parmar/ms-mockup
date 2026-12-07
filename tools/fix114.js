// fix114: Excel Import (a panel inside Transformation > Projects) gets a "Back to Projects" link at the top,
// in the portal's existing back-link style (.link with a left arrow, as on the Uniforms steps).
const fs = require('fs');
const F = 'mms-home.html';
let h = fs.readFileSync(F, 'utf8');
if (h.includes('tf-back')) { console.log('fix114 already applied'); process.exit(1); }
const must = (c, m) => { if (!c) { console.error('fix114: ' + m); process.exit(2); } };
const a = '        <div class="fn-pane" data-fn-p="imp" hidden>\n';
must(h.split(a).length === 2, 'import pane');
h = h.replace(a, a + '      <button type="button" class="link tf-back" data-tf-go="list">&#8592; Back to Projects</button>\n');
const css = `/* fix114: back link on the Excel Import panel */
.tfv .tf-back{align-self:flex-start;font-size:var(--fs-13)}
`;
const k = h.indexOf('</style>'); h = h.slice(0, k) + css + h.slice(k);
fs.writeFileSync(F, h);
console.log('fix114 done');
