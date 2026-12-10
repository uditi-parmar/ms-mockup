// fix174 (user request 10 Dec 2026): Travel > New. Ticket icon on the Tickets card; the Department field goes (the request
// still carries the profile's department); "The trip" is 3 rows of 2: Destination + Purpose, Departure + Return, Mode + Budget.
const fs = require('fs');
const F = process.argv[2] || 'mms-home.html';
let h = fs.readFileSync(F, 'utf8');
if (h.includes('symbol id="ticket"')) { console.log('fix174 already applied'); process.exit(1); }
const must = (c, m) => { if (!c) { console.error('fix174: ' + m); process.exit(2); } };
const rep1 = (a, b) => { must(h.split(a).length === 2, a.slice(0, 70)); h = h.replace(a, () => b); };
rep1('  <symbol id="chev" ', '  <symbol id="ticket" viewBox="0 0 24 24"><path d="M3 9V7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2a3 3 0 0 0 0 6v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2a3 3 0 0 0 0-6Z"/><path d="M14 5v2.5M14 10.75v2.5M14 16.5V19"/></symbol>\n  <symbol id="chev" ');
rep1('data-tvo="tick"><svg class="i"><use href="#plane"/>', 'data-tvo="tick"><svg class="i"><use href="#ticket"/>');
const take = re => { const m = h.match(re); must(m, re); h = h.replace(m[0], ''); return m[0]; };
take(/ *<label class="fld"><span>Department<\/span><input id="tvn-dept".*\n/);
const purp = take(/ *<label class="fld"><span>Purpose <em class="trv-rq">Required<\/em><\/span><textarea id="tvn-purp".*\n/);
const dest = h.match(/ *<label class="fld"><span>Destination city <em.*id="tvn-dest".*\n/); must(dest, 'dest');
h = h.replace(dest[0], () => dest[0] + purp);
rep1('<form class="trv-new" id="tvn-f" novalidate>\n', '<form class="trv-new" id="tvn-f" novalidate>\n        <input id="tvn-dept" type="hidden">\n');
rep1('<div class="fld span3"><span>Mode of transport</span>', '<div class="fld"><span>Mode of transport</span>');
rep1('.trv-seg{width:max-content;max-width:100%}\n.trv-seg button{flex:none}', '.trv-seg{width:100%}\n.trv-seg button{flex:1 1 auto;padding-left:4px;padding-right:4px;white-space:nowrap}');
fs.writeFileSync(F, h); console.log('fix174 ok', F);
