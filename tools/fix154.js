// fix154 (user request 8 Dec 2026): Operations › Laundry loses its "Laundry hub" tab (and the hub page).
// The Laundry group now opens on Daily tracker; the Operations overview "Open Laundry" button goes there too.
// Runs on the file given (default mms-home.html).
const fs = require('fs');
const F = process.argv[2] || 'mms-home.html';
let h = fs.readFileSync(F, 'utf8');
if (!h.includes('data-fv="op-ld">Laundry hub</a>')) { console.log('fix154 already applied'); process.exit(1); }
const must = (c, m) => { if (!c) { console.error('fix154: ' + m); process.exit(2); } };
const rep1 = (a, b, l) => { must(h.split(a).length === 2, 'expected once: ' + l); h = h.replace(a, b); };
rep1('          <a href="#op-ld" data-fv="op-ld">Laundry hub</a>\n', '', 'hub tab');
rep1('<a href="#op-ld" data-opld="1" class="has-dd">Laundry', '<a href="#op-ldtrk" data-opld="1" class="has-dd">Laundry', 'group link');
rep1('<a class="btn-ghost sm" href="#op-ld">Open Laundry</a>', '<a class="btn-ghost sm" href="#op-ldtrk">Open Laundry</a>', 'overview link');
rep1("'op-ld':'view-op-ld', ", '', 'views map');
rep1('h => ["op-ld","op-ldtrk",', 'h => ["op-ldtrk",', 'sections');
rep1(`'op-ld':"MMS Laundry Laundry hub", `, '', 'title');
// the hub page itself
const s = h.indexOf('        <main class="content view mtv opv ldv" id="view-op-ld" hidden>'); must(s > 0, 'view');
const e = h.indexOf('</main>\n', s) + '</main>\n'.length;
must(h.slice(s + 10, e).indexOf('<main') < 0, 'nested main');
h = h.slice(0, s) + h.slice(e).replace(/^\n/, '');
must(!/["'#]op-ld["']/.test(h) && !h.includes('view-op-ld"'), 'leftover op-ld');
fs.writeFileSync(F, h);
console.log('fix154 done on ' + F);
