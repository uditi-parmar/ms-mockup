// fix145: Settings > Item List (global): the count card (Item list, Missing SKU, Consumable, Non consumable,
// Fixed Asset) becomes tabs, each with its own list (user request 8 Dec 2026). Uses the standard .pp-seg tabs and the
// in-page tab switch from fix144 (data-st-tabs + .st-pane). The Inventory type select goes, the tabs do that job.
// Runs on the file given (default mms-home.html).
const fs = require('fs');
const F = process.argv[2] || 'mms-home.html';
let h = fs.readFileSync(F, 'utf8');
if (h.includes('id="set-items-all"')) { console.log('fix145 already applied'); process.exit(1); }
const must = (c, m) => { if (!c) { console.error('fix145: ' + m); process.exit(2); } };
const a = h.indexOf('<main class="content view mtv fnv bpv bcv abv itv setv" id="view-set-items"');
must(a > 0, 'view');
const b = h.indexOf('    </main>\n', a);
let v = h.slice(a, b);
const cut = (re, l) => { const m = v.match(re); must(m, l); v = v.replace(m[0], ''); return m[0]; };
cut(/      <div class="hlp-kpis mt-k5 card it-k">.*?<\/div><\/div>\n/, 'kpis');
cut(/<select class="opx-in" aria-label="Inventory type" data-it-f="t">.*?<\/select>/, 'type select');
const tbl = cut(/        <div class="tbl-wrap"><table class="compact fn-t it-t st-itemt">[\s\S]*?<\/table><\/div>\n/, 'table');
const foot = cut(/        <div class="ab-tools"><span class="mt-note">Showing 1-25 of 1794 items[\s\S]*?<\/div>\n/, 'footer');
const thead = tbl.match(/<thead>.*?<\/thead>/)[0];
const rows = [...tbl.matchAll(/<tr data-it-row data-t="([^"]+)">.*?<\/tr>/g)].map(m => [m[1], m[0]]);
must(rows.length === 25, 'rows ' + rows.length);
const none = '<tr class="it-none" hidden><td colspan="16" class="empty-s">Nothing matches the filters.</td></tr>';
const table = rs => `        <div class="tbl-wrap"><table class="compact fn-t it-t st-itemt">${thead}\n          <tbody>${rs.join('')}${none}</tbody></table></div>\n`;
const pager = (n, last) => `        <div class="ab-tools"><span class="mt-note">Showing 1-${n} of ${last[0]} items · click a row for the full detail view</span><span class="st-pg"><button type="button" class="btn-ghost sm" disabled>&#8249;</button><b>1</b><button type="button" class="btn-ghost sm">2</button><span>...</span><button type="button" class="btn-ghost sm">${last[1]}</button><button type="button" class="btn-ghost sm">&#8250;</button></span></div>\n`;
const TABS = [['all', 'Item list', '1794', null, 72], ['miss', 'Missing SKU', '0', '-', 0], ['con', 'Consumable', '896', 'Consumable', 36], ['nco', 'Non consumable', '431', 'Non Consumable', 18], ['fa', 'Fixed Asset', '467', 'Fixed assets', 19]];
const bar = `        <div class="st-tabbar"><div class="pp-seg opx-seg fn-seg bc-seg" role="group" aria-label="Item list views" data-st-tabs>${TABS.map(([k, t, n], i) => `<button type="button"${i ? ' aria-pressed="false"' : ' class="on" aria-pressed="true"'} data-st-p="set-items-${k}">${t} <b class="num">${n}</b></button>`).join('')}</div></div>\n`;
const panes = TABS.map(([k, , n, t, last], i) => {
  const rs = k === 'all' ? rows.map(r => r[1]) : rows.filter(r => r[0] === t).map(r => r[1]);
  const inner = k === 'all' ? table(rs) + foot : k === 'miss' ? `        <p class="empty-s">Every item has a SKU.</p>\n` : table(rs) + pager(rs.length, [n, last]);
  return `        <div class="st-pane" id="set-items-${k}"${i ? ' hidden' : ''}>\n${inner}        </div>\n`;
}).join('');
// tabs and lists go after the toolbar, inside the same card
const tEnd = v.indexOf('</div></div>\n', v.indexOf('<div class="ab-tools it-f">')) + '</div></div>\n'.length;
must(tEnd > 20, 'toolbar end');
v = v.slice(0, tEnd) + bar + panes + v.slice(tEnd);
must(!/[—–]/.test(bar + panes), 'dash');
h = h.slice(0, a) + v + h.slice(b);
fs.writeFileSync(F, h);
console.log('fix145 done on ' + F);
