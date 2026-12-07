// fix139-build: turns the read-only capture of live MS IT pages (7 Dec 2026) into tools/fix139-data.json for fix139.js.
// Everything personal is masked here, so the JSON holds no real data: people become Person A, B, ... (employee codes
// dropped), phone numbers and serial numbers keep only their last four characters, emails become placeholders.
// Usage: node tools/fix139-build.js <capture dir>
const fs = require('fs'), path = require('path');
const D = process.argv[2]; if (!D) { console.error('usage: fix139-build <capture dir>'); process.exit(2); }
const rd = f => fs.readFileSync(path.join(D, f), 'utf8');
const tsv = f => rd(f).split('\n').filter(l => l && !l.startsWith('#')).slice(1).map(l => l.split('\t'));
const lab = i => (i >= 26 ? String.fromCharCode(65 + Math.floor(i / 26) - 1) : '') + String.fromCharCode(65 + i % 26);
const people = new Map();
const P = n => { n = n.trim(); if (!people.has(n)) people.set(n, 'Person ' + lab(people.size)); return people.get(n); };
const holder = s => { s = s.trim(); if (!s || s === '—' || s === 'Unassigned') return s; const m = s.match(/^(.*?)\s*\([A-Z]*\d+\)$/); return P(m ? m[1] : s); };
const mk = x => x.length > 4 && /\d/.test(x) ? '••••' + x.slice(-4) : x;
const phone = t => t.replace(/\b\d{6}(\d{4})\b/g, '••••$1');
const sn = t => phone(t.replace(/\bSN\s+(\S+)/g, (a, x) => 'SN ' + mk(x)).replace(/(Serial No\.?\s*[:-]?\s*|SN - )([A-Z0-9-]+)/gi, (a, p, x) => p + mk(x)));
const serial = s => (!s || s === '—' || /\s/.test(s)) ? s : mk(s);
const out = {};

out.register = tsv('it-assets.tables.tsv').map(r => [r[1], sn(r[2]), r[3], r[4], r[5], r[6], holder(r[7]), r[8]]);
out.bulk = tsv('it-assets-bulk.tables.tsv').map(r => [...r.slice(0, 9), sn(r[9]), (r[10].match(/Manage(?: \(\d+\))?/) || ['Manage'])[0]]);
out.locations = tsv('it-assets-locations.tables.tsv').map(r => [r[0].replace(/^▸\s*/, ''), ...r.slice(1, 7)]);
out.reports = tsv('it-assets-reports.tables.tsv').map(r => r.slice(0, 7));
out.audits = tsv('it-assets-audits.tables.tsv').map(r => r.slice(0, 7));
out.acats = tsv('it-assets-categories.tables.tsv').map(r => r.slice(0, 6));
out.issues = tsv('it-issue-categories.tables.tsv').map(r => r.slice(0, 4));
const nm = s => s.replace('Rashi', P('Rashi')).replace('(Ajaz)', '(' + P('Ajaz') + ')');
out.catalog = tsv('it-catalog.tables.tsv').map(r => [nm(r[0]), ...r.slice(1, 11)]);
out.acatalog = tsv('it-categories.tables.tsv').map(r => [r[0], nm(r[1]), r[2], r[3], r[4]]);
out.labels = tsv('it-assets-labels.tables.tsv').map(r => [r[0], sn(r[1]), r[2]]);
out.moves = tsv('it-assets-movements.tables.tsv').map(r => [r[0], r[1], sn(r[2]), r[3].replace(/([→←]) (.+?) \(/, (a, ar, n) => ar + ' ' + P(n) + ' ('), P(r[4])]);

// inventory: property > sub-group > rows, from the page text
const L = rd('it-assets-inventory.txt').split('\n'); const inv = []; let pr = null, sg = null;
for (let i = L.indexOf('⬇ Export Excel') + 1; i < L.length; i++) {
  const l = L[i];
  if (/^\d+ assets · \d+ assigned/.test(L[i + 1] || '')) { pr = { name: l, sum: L[i + 1].replace(/\s*▾$/, ''), groups: [] }; inv.push(pr); i++; continue; }
  if ((L[i + 1] || '').startsWith('TAG\tCATEGORY')) { const m = l.match(/^(.*) · (\d+)$/); sg = { name: m[1], n: +m[2], rows: [] }; pr.groups.push(sg); i++; continue; }
  if (l.includes('\t') && sg) { const r = l.split('\t'); sg.rows.push([r[0], r[1], sn(r[2]), serial(r[3]), r[4], holder(r[5]), r[6]]); }
}
out.inventory = inv;
out.people = people.size;
const s = JSON.stringify(out);
if (/IHPL\d|@moustache|\b\d{10}\b/.test(s)) { console.error('fix139-build: unmasked data left'); process.exit(3); }
fs.writeFileSync(path.join(__dirname, 'fix139-data.json'), s);
console.log('people', people.size, 'register', out.register.length, 'inventory rows', inv.reduce((a, p) => a + p.groups.reduce((b, g) => b + g.rows.length, 0), 0), 'groups', inv.reduce((a, p) => a + p.groups.length, 0), 'props', inv.length, 'moves', out.moves.length, 'labels', out.labels.length, 'bulk', out.bulk.length, 'catalog', out.catalog.length, 'bytes', s.length);
