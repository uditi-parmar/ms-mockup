// fix106: Revenue Budget shows one month at a time. The 12 month tables and the FY Summary become
// panes behind a month tab strip (same data-fn-sw switch as Variance), instead of 13 stacked cards.
const fs = require('fs'); const F = 'mms-home.html'; let h = fs.readFileSync(F, 'utf8');
if (h.includes('aria-label="Revenue Budget months"')) { console.log('fix106 already applied'); process.exit(1); }
const s = h.indexOf('id="view-bp-rev"'); const e = h.indexOf('\n    </main>', s) + 1;
if (s < 0 || e < 0) { console.error('fix106: bp-rev missing'); process.exit(2); }
let v = h.slice(s, e);
const OPEN = '      <section class="card panel">\n', CLOSE = '      </section>\n';
const cards = []; let i = 0;
while ((i = v.indexOf(OPEN, i)) >= 0) { const j = v.indexOf(CLOSE, i) + CLOSE.length; cards.push([i, j]); i = j; }
if (cards.length !== 13) { console.error('fix106: expected 13 cards, got ' + cards.length); process.exit(2); }
const MON = ['Apr 26', 'May 26', 'Jun 26', 'Jul 26', 'Aug 26', 'Sept 26', 'Oct 26', 'Nov 26', 'Dec 26', 'Jan 27', 'Feb 27', 'Mar 27'];
const keys = [...MON.map((m, k) => 'm' + k), 'fy'];
const tabs = [...MON, 'FY Summary'];
const sw = `      <div class="pp-seg opx-seg fn-seg fn-wrap" role="group" aria-label="Revenue Budget months" data-fn-sw>${tabs.map((t, k) => `<button type="button" data-fn-k="${keys[k]}"${k ? '' : ' class="on"'} aria-pressed="${!k}">${t}</button>`).join('')}</div>\n`;
let out = v.slice(0, cards[0][0]) + sw;
cards.forEach(([a, b], k) => { out += `      <div class="fn-pane" data-fn-p="${keys[k]}"${k ? ' hidden' : ''}>\n${v.slice(a, b)}      </div>\n`; });
out += v.slice(cards[12][1]);
h = h.slice(0, s) + out + h.slice(e);
fs.writeFileSync(F, h); console.log('fix106 done');
