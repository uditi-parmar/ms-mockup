// fix186 (user request 11 Dec 2026): no white gap around the edges of the Travel file. It was the browser's default page margin.
const fs = require('fs'), F = 'mms-travel.html';
let h = fs.readFileSync(F, 'utf8');
if (h.includes('/* fix186')) { console.log('fix186 already applied'); process.exit(1); }
const a = '/* ---------- fix183: Travel file ---------- */\n'; if (h.split(a).length !== 2) { console.error('fix186: anchor'); process.exit(2); }
h = h.replace(a, a + 'html,body{margin:0}   /* fix186 */\n');
fs.writeFileSync(F, h); console.log('fix186 ok');
