// fix142 (user request 7 Dec 2026), both files: Access requests page drops its row of quick-link chips (Pending
// Asset Requests, Offboarding, Software Catalog, Manage Access Types, IT Ticket Issue Categories); those pages are
// already tabs and sidebar items.
const fs = require('fs');
const F = process.argv[2] || 'mms-home.html';
let h = fs.readFileSync(F, 'utf8');
const a = h.indexOf('id="view-it-access"'), b = h.indexOf('    </main>', a);
if (a < 0) { console.error('fix142: no Access requests page'); process.exit(2); }
const v = h.slice(a, b), n = v.replace(/      <div class="it-links"><a class="chip blue nodot" href="#it-req">[^\n]*<\/div>\n/, '');
if (n === v) { console.log('fix142 already applied'); process.exit(1); }
fs.writeFileSync(F, h.slice(0, a) + n + h.slice(b));
console.log('fix142 done on ' + F);
