// fix129: Audit Overview (fix128) left a gap under "Audit scores" because each row of two cards took the height of
// the taller card ("Pass, fail and NA by audit"). The six cards now sit in two independent columns, so "Needs
// attention" starts right under "Audit scores". Left: Audit scores, Needs attention, Risk points by bank.
// Right: Pass, fail and NA by audit, Action points, Risk assessment. Content is unchanged.
const fs = require('fs');
const F = 'mms-home.html';
let h = fs.readFileSync(F, 'utf8');
if (h.includes('class="au-col"')) { console.log('fix129 already applied'); process.exit(1); }
const must = (c, m) => { if (!c) { console.error('fix129: ' + m); process.exit(2); } };

const v0 = h.indexOf('id="view-au-ov"');
const d0 = h.indexOf('      <div class="au-2">\n', v0);
const end = '      </div>\n      </div>\n    </main>';
const d1 = h.indexOf(end, v0);
must(v0 > 0 && d0 > v0 && d1 > d0, 'overview rows');
const rows = h.slice(d0, d1 + '      </div>\n'.length);
const cards = rows.match(/        <section class="card panel">[\s\S]*?        <\/section>\n/g);
must(cards && cards.length === 6, 'six cards');
must(rows === cards.reduce((a, c, i) => a + (i % 2 ? '' : '      <div class="au-2">\n') + c + (i % 2 ? '      </div>\n' : ''), ''), 'row layout');
const col = list => `        <div class="au-col">\n${list.map(c => c.replace(/^(?=.)/gm, '  ')).join('')}        </div>\n`;
const out = `      <div class="au-2">\n${col([cards[0], cards[2], cards[4]])}${col([cards[1], cards[3], cards[5]])}      </div>\n`;
h = h.slice(0, d0) + out + h.slice(d0 + rows.length);

const anchor = '.auv .au-dash{display:flex;flex-direction:column;gap:16px}\n';
must(h.split(anchor).length === 2, 'css anchor');
h = h.replace(anchor, anchor + '.auv .au-col{display:flex;flex-direction:column;gap:16px;min-width:0}\n');
fs.writeFileSync(F, h);
console.log('fix129 done');
