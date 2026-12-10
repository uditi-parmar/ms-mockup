// fix168 (user report 10 Dec 2026): Travel > New: the Return date could not be typed. The form reset the field's earliest
// date on every keystroke, and the browser clears a half-typed date when that happens. It is now set only when it changes.
// Dates are also capped at 2099, so the year stops at four digits.
const fs = require('fs');
const F = process.argv[2] || 'mms-home.html';
let h = fs.readFileSync(F, 'utf8');
if (h.includes("if(rt.min !==")) { console.log('fix168 already applied'); process.exit(1); }
const rep1 = (a, b) => { if (h.split(a).length !== 2) { console.error('fix168: ' + a); process.exit(2); } h = h.replace(a, () => b); };
rep1("    $('#tvn-ret').min = val('tvn-dep'); ", "    const rt = $('#tvn-ret'); if(rt.min !== val('tvn-dep')) rt.min = val('tvn-dep');   /* only on a change: setting it again clears a half-typed date */\n    ");
rep1("$('#tvn-bud').max = 9999999;", "$('#tvn-bud').max = 9999999; f.querySelectorAll('input[type=date]').forEach(i => i.max = '2099-12-31');");
fs.writeFileSync(F, h); console.log('fix168 ok', F);
