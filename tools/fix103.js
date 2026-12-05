// fix103: one taller height for every segmented tab bar (.pp-seg and its variants, .seg), via tokens.
const fs = require('fs');
const F = 'mms-home.html';
let h = fs.readFileSync(F, 'utf8');
if (h.includes('--seg-h:')) { console.log('fix103 already applied'); process.exit(1); }
const a = '--control-h:40px;';
if (!h.includes(a)) { console.error('fix103: no control-h token'); process.exit(2); }
h = h.replace(a, a + ' --seg-h:44px; --seg-btn-h:36px;');
const css = `/* fix103: segmented tab bars share one height (tokens --seg-h, --seg-btn-h) */
.pp-seg{height:auto !important;min-height:var(--seg-h);align-items:center}
.pp-seg>button,.pp-seg>a{height:var(--seg-btn-h) !important;min-height:0 !important}
.seg:not(.sm){padding:3px;align-items:center}
.seg:not(.sm)>button{height:var(--seg-btn-h)}
`;
const k = h.indexOf('</style>');
h = h.slice(0, k) + css + h.slice(k);
fs.writeFileSync(F, h);
console.log('fix103 done');
