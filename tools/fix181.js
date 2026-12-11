// fix181 (user request 11 Dec 2026): Travel table headings no longer use the plane icon. Request lists get a document icon,
// the "on travel now" lists a location pin. The plane stays on the Travel sidebar item.
const fs = require('fs');
const F = process.argv[2] || 'mms-home.html';
let h = fs.readFileSync(F, 'utf8');
if (h.includes('symbol id="pin"')) { console.log('fix181 already applied'); process.exit(1); }
const rep1 = (a, b) => { if (h.split(a).length !== 2) { console.error('fix181: ' + a); process.exit(2); } h = h.replace(a, () => b); };
rep1('  <symbol id="chev" ', '  <symbol id="pin" viewBox="0 0 24 24"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/></symbol>\n  <symbol id="chev" ');
for (const [id, i] of [['tvm-h', 'file'], ['tva-h', 'file'], ['tvo-n-h', 'pin'], ['tvn-now-h', 'pin']]) rep1(`<h3 id="${id}"><svg class="i"><use href="#plane"/>`, `<h3 id="${id}"><svg class="i"><use href="#${i}"/>`);
fs.writeFileSync(F, h); console.log('fix181 ok', F);
