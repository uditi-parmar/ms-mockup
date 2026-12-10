// fix169 (user request 10 Dec 2026): Travel > New, "What should Admin book?": new checkbox. Ticked = solid accent box with a
// white tick; not ticked = empty outline. Replaces the white box with a blue tick, which stood out in the dark theme.
const fs = require('fs');
const F = process.argv[2] || 'mms-home.html';
let h = fs.readFileSync(F, 'utf8');
if (h.includes('/* fix169 */')) { console.log('fix169 already applied'); process.exit(1); }
const s = h.indexOf('.trv-opt input{position:absolute'), b = h.indexOf('.trv-opt input:checked{', s), e = h.indexOf('\n', b);
if (s < 0 || b < 0) { console.error('fix169: anchor'); process.exit(2); }
h = h.slice(0, s) + `.trv-opt input{position:absolute;top:12px;right:12px;appearance:none;-webkit-appearance:none;width:20px;height:20px;margin:0;border:1.5px solid var(--border-strong);border-radius:var(--r-5);background:transparent center/13px no-repeat;cursor:pointer} /* fix169 */
.trv-opt:hover input:not(:checked){border-color:var(--icon-blue)}
.trv-opt input:checked{border-color:var(--accent);background-color:var(--accent);background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='3.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M4.5 12.5 9.5 17.5 19.5 7'/%3E%3C/svg%3E")}` + h.slice(e);
fs.writeFileSync(F, h); console.log('fix169 ok', F);
