// fix149 (user request 8 Dec 2026): remove the Overview page from Settings and from Properties.
// Sidebar: the Overview links go; Settings now opens on Master Data, Properties on All properties.
// The two views, their route entries and page titles go. Master Data's "Edit properties" link points to All properties.
// Runs on the file given (default mms-home.html).
const fs = require('fs');
const F = process.argv[2] || 'mms-home.html';
let h = fs.readFileSync(F, 'utf8');
if (!h.includes('id="view-set-ov"')) { console.log('fix149 already applied'); process.exit(1); }
const must = (c, m) => { if (!c) { console.error('fix149: ' + m); process.exit(2); } };
const rep1 = (a, b, l) => { must(h.split(a).length === 2, 'expected once: ' + l); h = h.replace(a, b); };
const dropView = id => { const a = h.indexOf(`id="view-${id}"`); must(a > 0, id); const s = h.lastIndexOf('    <main', a); const e = h.indexOf('    </main>\n', a) + '    </main>\n'.length; h = h.slice(0, s) + h.slice(e); };
rep1('<a href="#set-ov" class="parent" data-view="set"', '<a href="#set-md" class="parent" data-view="set"', 'settings parent');
rep1('        <a href="#set-ov" data-fv="set-ov">Overview</a>\n', '', 'settings overview link');
rep1('<a href="#pr-ov" class="parent" data-view="pr"', '<a href="#pr-all" class="parent" data-view="pr"', 'properties parent');
rep1('        <a href="#pr-ov" data-fv="pr-ov">Overview</a>\n', '', 'properties overview link');
rep1('<a class="link" href="#set-ov">Edit properties', '<a class="link" href="#pr-all">Edit properties', 'edit properties link');
dropView('set-ov'); dropView('pr-ov');
rep1("const SETVIEWS = {'set-ov':'view-set-ov', ", 'const SETVIEWS = {', 'SETVIEWS');
rep1("const PRVIEWS = {'pr-ov':'view-pr-ov', ", 'const PRVIEWS = {', 'PRVIEWS');
rep1(`'set-ov':"MMS Settings", `, '', 'title set');
rep1(`'pr-ov':"MMS Properties", `, '', 'title pr');
must(!/#set-ov\b|#pr-ov\b|'set-ov'|'pr-ov'/.test(h), 'leftover reference');
fs.writeFileSync(F, h);
console.log('fix149 done on ' + F);
