// fix172 (user request 10 Dec 2026): Travel > New: Departure and Return use the shared date field (.dp, design system), so
// the calendar icon shows in both themes instead of relying on the browser's own icon.
const fs = require('fs');
const F = process.argv[2] || 'mms-home.html';
let h = fs.readFileSync(F, 'utf8');
if (/class="dp"><input id="tvn-dep"/.test(h)) { console.log('fix172 already applied'); process.exit(1); }
for (const [id, name] of [['tvn-dep', 'departure'], ['tvn-ret', 'return']]) {
  const re = new RegExp('<input id="' + id + '"[^>]*type="date"[^>]*>');
  if (!re.test(h)) { console.error('fix172: ' + id); process.exit(2); }
  h = h.replace(re, m => `<span class="dp">${m}<button class="dp-btn" type="button" aria-label="Open ${name} calendar"><svg class="i"><use href="#cal"/></svg></button></span>`);
}
fs.writeFileSync(F, h); console.log('fix172 ok', F);
