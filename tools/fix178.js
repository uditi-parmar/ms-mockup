// fix178 (user request 10 Dec 2026): Travel > New: the "You have selected" list (fix176) is removed.
const fs = require('fs');
const F = process.argv[2] || 'mms-home.html';
let h = fs.readFileSync(F, 'utf8');
if (!h.includes('id="tvn-sel"')) { console.log('fix178 already applied'); process.exit(1); }
for (const re of [/ *<div class="trv-sel" id="tvn-sel"[^\n]*\n/, /    const KINDS = \{tick:'Ticket'[\s\S]*?\.join\(''\);\n(?=    const t = tasks\(\);)/, /^(\.trv-sel[^\n]*\n)+/m]) {
  if (!re.test(h)) { console.error('fix178: ' + re); process.exit(2); } h = h.replace(re, ''); }
if (/tvn-sel|trv-sel|You have selected/.test(h)) { console.error('fix178: left over'); process.exit(2); }
fs.writeFileSync(F, h); console.log('fix178 ok', F);
