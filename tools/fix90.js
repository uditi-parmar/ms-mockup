// fix90: remove the "Month view · whole team" table from the B2C CRM overview. Refuses to run twice.
const fs = require('fs'); const file = process.argv[2] || 'mms-home.html';
let h = fs.readFileSync(file, 'utf8');
const re = /\n      <section class="card panel" aria-labelledby="crm-mv-h">[\s\S]*?\n      <\/section>/;
const m = h.match(re); if (!m) { console.error('fix90 already applied (crm-mv section not found)'); process.exit(1); }
if ((h.match(/aria-labelledby="crm-mv-h"/g) || []).length !== 1) throw new Error('expected one crm-mv section');
h = h.replace(re, () => ''); fs.writeFileSync(file, h); console.log('fix90 ok', file);
