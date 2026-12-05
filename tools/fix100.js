// fix100: Finance rebuilt as a simple flow. Every page is reachable from exactly one tab;
// buttons on a page open a form or a detail, never another tab. 24 pages in 8 sidebar items.
const fs = require('fs');
const F = 'mms-home.html';
let h = fs.readFileSync(F, 'utf8');
if (h.includes('id="view-fn-rgw"')) { console.log('fix100 already applied'); process.exit(1); }
fs.writeFileSync((process.env.TMPDIR || '/tmp') + '/mms-home.before100.html', h);

const must = (cond, msg) => { if (!cond) { console.error('fix100: ' + msg); process.exit(2); } };
const START = id => `    <main class="content view mtv fnv" id="view-${id}" hidden>`;
function viewRange(id) {
  let s = h.indexOf(`id="view-${id}" hidden>`); must(s > 0, 'no view ' + id);
  s = h.lastIndexOf('\n', s) + 1;
  const e = h.indexOf('\n    </main>', s); must(e > 0, 'no end ' + id);
  return [s, e + '\n    </main>'.length + 1]; // include trailing newline
}
function take(id) { const [s, e] = viewRange(id); const v = h.slice(s, e); h = h.slice(0, s) + h.slice(e); return v; }
function get(id) { const [s, e] = viewRange(id); return h.slice(s, e); }
function put(id, v) { const [s, e] = viewRange(id); h = h.slice(0, s) + v + h.slice(e); }
function rep(v, a, b, label) { must(v.includes(a), 'missing ' + label); return v.replace(a, b); }
const body = v => { // everything after the f-head section, up to </main>
  const i = v.indexOf('      </section>\n'); return v.slice(i + '      </section>\n'.length, v.lastIndexOf('    </main>'));
};
const headInfo = w => { const v = w.slice(0, w.indexOf('</section>') + 10);
  const p = (v.match(/<h1>[^<]*<\/h1>(<p class="mt-note">[^<]*<\/p>)?/) || [])[1] || '';
  const c = (v.match(/<\/div>\n?\s*(<div class="hlp-ctl">.*<\/div>)\n\s*<\/section>/) || [])[1] || '';
  return { p, c };
};
const setHead = (v, crumb, title) => v
  .replace(/<div class="crumb">.*?<\/div><h1>[^<]*<\/h1>/, `<div class="crumb">${crumb}</div><h1>${title}</h1>`);
const S = ' <span>/</span> ';

// ---- 1. remove views that duplicated another tab or that become in-page forms
const rec = take('fn-rec'), pend = take('fn-pend'), my = take('fn-my');
const ap = take('fn-rap'), pt = take('fn-rpt');
const ota = { mmt: take('fn-rmmt'), agd: take('fn-ragd'), exp: take('fn-rexp'), clt: take('fn-rclt'), abn: take('fn-rabn') };
const ponew = take('fn-ponew'), billnew = take('fn-billnew'), expnew = take('fn-expnew');

// ---- 2. Gateways and OTAs: one tab each, with a switch between providers
function switchView(id, crumb, title, note, list) {
  const seg = `      <div class="pp-seg opx-seg fn-seg" role="group" aria-label="${title}" data-fn-sw>` +
    list.map(([k, name], i) => `<button type="button" data-fn-k="${k}"${i ? ' aria-pressed="false"' : ' class="on" aria-pressed="true"'}>${name}</button>`).join('') + `</div>\n`;
  const panels = list.map(([k, name, v], i) => {
    const { p, c } = headInfo(v);
    return `      <div class="fn-pane" data-fn-p="${k}"${i ? ' hidden' : ''}>\n` +
      `      <div class="fn-phead"><div><h2>${name}</h2>${p}</div>${c}</div>\n` + body(v) + `      </div>\n`;
  }).join('');
  return `${START(id)}\n      <section class="f-head">\n        <div><div class="crumb">${crumb}</div><h1>${title}</h1><p class="mt-note">${note}</p></div>\n      </section>\n` + seg + panels + `    </main>\n`;
}
const gw = switchView('fn-rgw', 'Finance' + S + 'Reconciliation' + S + 'Gateways', 'Gateways',
  'Card and UPI gateway reconciliation by property. Pick a gateway.', [['ap', 'Airpay', ap], ['pt', 'Paytm', pt]]);
const ot = switchView('fn-rota', 'Finance' + S + 'Reconciliation' + S + 'OTAs', 'OTAs',
  'Booking site reconciliation. Pick a booking site.',
  [['mmt', 'MakeMyTrip', ota.mmt], ['agd', 'Agoda', ota.agd], ['exp', 'Expedia', ota.exp], ['clt', 'Cleartrip', ota.clt], ['abn', 'Airbnb', ota.abn]]);
{ const [s] = viewRange('fn-rmat'); h = h.slice(0, s) + gw + ot + h.slice(s); }

// ---- 3. New PO / bill / expense open a form inside the list page
function embedForm(listId, formView, title, btnOld) {
  let v = get(listId);
  const { p } = headInfo(formView);
  let f = body(formView).replace(/<section class="card panel"/g, '<section class="card panel" data-fn-form hidden');
  f = f.replace(/<a class="btn-ghost sm" href="#fn-[a-z]+">Cancel<\/a>/, '<button class="btn-ghost sm" type="button" data-fn-cancel>Cancel</button>');
  if (!f.includes('data-fn-cancel')) f = f.replace(/(data-rvm-x="Save draft">Save draft<\/button>)(<\/div>\s*<\/section>\s*)$/, '$1<button class="btn-ghost sm" type="button" data-fn-cancel>Cancel</button>$2');
  must(f.includes('data-fn-cancel'), 'cancel in ' + listId);
  f = f.replace('<section class="card panel" data-fn-form hidden>', `<section class="card panel" data-fn-form hidden>\n        <div class="mod-h"><div><h3>${title}</h3>${p}</div></div>`);
  v = v.replace(/      <section class="card panel"(?! data-fn-form)/g, '      <section class="card panel" data-fn-list');
  v = rep(v, btnOld[0], `<button class="btn-solid" type="button" data-fn-new>${btnOld[1]}</button>`, 'new btn ' + listId);
  v = v.replace('    </main>\n', f + '    </main>\n');
  put(listId, v);
}
embedForm('fn-po', ponew, 'New purchase order', ['<a class="btn-solid" href="#fn-ponew"><svg class="i"><use href="#plus"/></svg>New PO</a>', '<svg class="i"><use href="#plus"/></svg>New PO']);
embedForm('fn-bills', billnew, 'New bill', ['<a class="btn-solid" href="#fn-billnew"><svg class="i"><use href="#plus"/></svg>New Bill</a>', '<svg class="i"><use href="#plus"/></svg>New bill']);
embedForm('fn-exp', expnew, 'New expense', ['<a class="btn-solid" href="#fn-expnew"><svg class="i"><use href="#plus"/></svg>New Expense</a>', '<svg class="i"><use href="#plus"/></svg>New expense']);
put('fn-exp', get('fn-exp').replace('Click New Expense to record one.', 'Use New expense to record one.'));

// ---- 4. Payments: four stage tabs, "Raised by" filter, New request is a button
const raised = `<div class="pp-seg opx-seg fn-seg" role="group" aria-label="Raised by" data-opx-seg><button type="button" class="on" aria-pressed="true">Anyone</button><button type="button" aria-pressed="false" data-say="Raised by me: requests raised by the signed-in user. None were captured from live.">Raised by me</button></div>`;
const newReq = `<button class="btn-solid" type="button" data-rvm-x="New request"><svg class="i"><use href="#plus"/></svg>New request</button>`;
for (const [id, title, note] of [
  ['fn-fa', 'Waiting for Finance', null],
  ['fn-bch', 'Waiting for BC Head', 'Finance approved, waiting for the Business Control Head'],
  ['fn-tbp', 'To be paid', null],
  ['fn-paid', 'Paid', null]]) {
  let v = setHead(get(id), 'Finance' + S + 'Payments' + S + title, title);
  if (note) v = v.replace(/(<h1>[^<]*<\/h1><p class="mt-note">)[^<]*/, '$1' + note);
  if (/<\/div>\n\s*<div class="hlp-ctl">/.test(v.slice(0, v.indexOf('</section>'))))
    v = v.replace(/(<section class="f-head">[\s\S]*?<div class="hlp-ctl">)/, '$1' + raised + newReq);
  else v = v.replace(/(<section class="f-head">\n\s*<div>.*<\/div>)\n(\s*<\/section>)/, `$1\n        <div class="hlp-ctl">${raised}${newReq}</div>\n$2`);
  must(v.includes('aria-label="Raised by"'), 'raised by in ' + id);
  put(id, v);
}

// ---- 5. Receipts & banking
{ let v = setHead(get('fn-gr'), 'Finance' + S + 'Receipts &amp; banking' + S + 'Guest receipts', 'Guest receipts');
  v = rep(v, '<button type="button" aria-pressed="false">Unpaid bookings · 26</button>', '', 'unpaid seg'); put('fn-gr', v); }
put('fn-unp', setHead(get('fn-unp'), 'Finance' + S + 'Receipts &amp; banking' + S + 'Unpaid bookings', 'Unpaid bookings'));
put('fn-dr', setHead(get('fn-dr'), 'Finance' + S + 'Receipts &amp; banking' + S + 'Zoho posting', 'Zoho posting'));
put('fn-bank', setHead(get('fn-bank'), 'Finance' + S + 'Receipts &amp; banking' + S + 'Bank statements', 'Bank statements'));

// ---- 6. Reconciliation, Purchasing, Bills, Setup crumbs
put('fn-rmat', setHead(get('fn-rmat'), 'Finance' + S + 'Reconciliation' + S + 'Exceptions', 'Exceptions'));
put('fn-rset', setHead(get('fn-rset'), 'Finance' + S + 'Reconciliation' + S + 'Settlements', 'Settlements'));
put('fn-rana', setHead(get('fn-rana'), 'Finance' + S + 'Reconciliation' + S + 'Analytics', 'Analytics'));
put('fn-po', setHead(get('fn-po'), 'Finance' + S + 'Purchasing' + S + 'Purchase orders', 'Purchase orders'));
put('fn-ven', setHead(get('fn-ven'), 'Finance' + S + 'Purchasing' + S + 'Vendors', 'Vendors'));
put('fn-bills', setHead(get('fn-bills'), 'Finance' + S + 'Bills &amp; expenses' + S + 'Bills', 'Bills'));
put('fn-exp', setHead(get('fn-exp'), 'Finance' + S + 'Bills &amp; expenses' + S + 'Expenses', 'Expenses'));
put('fn-setup', setHead(get('fn-setup'), 'Finance' + S + 'Setup' + S + 'Zoho &amp; Drive', 'Zoho &amp; Drive'));
put('fn-potype', setHead(get('fn-potype'), 'Finance' + S + 'Setup' + S + 'PO types', 'PO types'));
put('fn-porule', setHead(get('fn-porule'), 'Finance' + S + 'Setup' + S + 'Approval rules', 'PO approval rules'));
put('fn-rmer', setHead(get('fn-rmer'), 'Finance' + S + 'Setup' + S + 'Merchant mapping', 'Merchant mapping'));
put('fn-rimp', setHead(get('fn-rimp'), 'Finance' + S + 'Setup' + S + 'Import', 'Import settlement report'));

// ---- 7. Overview: a real summary from captured figures, one link per card
const tr = (a, n, amt, cls = '') => `<tr><td>${a}</td><td class="r num${cls}">${n}</td><td class="r num">${amt}</td></tr>`;
const card = (title, note, head, rows, foot, href, link) =>
  `        <section class="card panel"><div class="mod-h"><div><h3>${title}</h3>${note ? `<p class="mt-note">${note}</p>` : ''}</div><a class="ld-go" href="#${href}">${link} &rarr;</a></div>\n` +
  `          <div class="tbl-wrap"><table class="compact fn-t"><thead><tr>${head.map((x, i) => `<th${i ? ' class="r"' : ''}>${x}</th>`).join('')}</tr></thead><tbody>${rows.join('')}</tbody><tfoot>${foot}</tfoot></table></div></section>\n`;
const ov = `${START('fn-overview')}
      <section class="f-head">
        <div><div class="crumb">Finance${S}Overview</div><h1>Finance</h1><p class="mt-note">What needs attention today, as captured from live on 05-Dec-2026. Each card opens the one tab that handles it.</p></div>
      </section>
      <div class="hlp-kpis card hr-k6"><div><small>Waiting for Finance</small><b class="num">3</b><em>₹72,847</em></div><div><small>To be paid</small><b class="num">1</b><em>₹7,075</em></div><div><small>Paid on 05-Dec</small><b class="num">15</b><em>₹9,49,826</em></div><div><small>Receipts to allocate</small><b class="num">₹1,50,970.61</b><em>11 receipts</em></div><div><small>Unpaid bookings due</small><b class="num">₹2,97,94,613</b><em>1,006 bookings</em></div><div><small>Open exceptions</small><b class="num bad">967</b><em>₹19,11,028</em></div></div>
      <div class="mt-g2">
` + card('Payment requests by stage', null, ['Stage', 'Requests', 'Amount'],
  [tr('Waiting for Finance', 3, '₹72,847'), tr('Waiting for BC Head', 0, '₹0'), tr('To be paid', 1, '₹7,075')],
  tr('Total open', 4, '₹79,922'), 'fn-fa', 'Open Payments')
+ card('Zoho posting · December 2026', 'Journals posted of journals due, by day', ['Day', 'Posted', 'Missing'],
  [tr('1 Tue', '23 / 26', '3'), tr('2 Wed', '22 / 28', '6'), tr('3 Thu', '17 / 29', '12'), tr('4 Fri', '0 / 34', '34')],
  tr('Total', '62 / 117', '55'), 'fn-dr', 'Open Zoho posting')
+ `        <section class="card panel"><div class="mod-h"><div><h3>Guest receipts · December 2026</h3><p class="mt-note">Receipts still to allocate to a booking</p></div><a class="ld-go" href="#fn-gr">Open Guest receipts &rarr;</a></div>
          <div class="tbl-wrap"><table class="compact fn-t"><thead><tr><th>Day</th><th class="r">Receipts</th><th class="r">To allocate</th><th class="r">Allocated</th></tr></thead><tbody><tr><td>05 Dec · Sat</td><td class="r num">4</td><td class="r num">₹ 3,476.61</td><td class="r num">89%</td></tr><tr><td>04 Dec · Fri</td><td class="r num">19</td><td class="r num">₹ 1,20,994.00</td><td class="r num">58%</td></tr><tr><td>03 Dec · Thu</td><td class="r num">17</td><td class="r num">₹ 1,000.00</td><td class="r num">99%</td></tr><tr><td>02 Dec · Wed</td><td class="r num">10</td><td class="r num">₹ 0.00</td><td class="r num">100%</td></tr><tr><td>01 Dec · Tue</td><td class="r num">14</td><td class="r num">₹ 25,500.00</td><td class="r num">83%</td></tr></tbody><tfoot><tr><td>Total</td><td class="r num">64</td><td class="r num">₹ 1,50,970.61</td><td class="r num">79%</td></tr></tfoot></table></div></section>
`
+ card('Unpaid bookings by stage', 'Non-OTA, stays from 1 Apr. Amounts are rounded.', ['Stage', 'Bookings', 'Due'],
  [tr('Stay over, not paid', 33, '₹3,56,481', ' bad'), tr('In house', 159, '₹7,68,822'), tr('Upcoming', 814, '₹2,86,69,311')],
  tr('Total', '1,006', '₹2,97,94,613'), 'fn-unp', 'Open Unpaid bookings')
+ card('Gateway settlements · 5 Nov to 5 Dec', 'Gateway payouts that do not match what reached the bank', ['Gateway', 'To review', 'Difference'],
  [tr('Paytm', 29, '₹1,42,17,138.53'), tr('Airpay', 25, '₹25,03,065.16')],
  tr('Total', 54, '₹1,67,20,203.69'), 'fn-rset', 'Open Settlements')
+ card('Purchase orders', 'Every purchase order on live is still a draft with no vendor', ['Status', 'POs', 'Amount'],
  [tr('Draft, vendor to be assigned', 16, '₹81,580')],
  tr('Total', 16, '₹81,580'), 'fn-po', 'Open Purchase orders')
+ `      </div>
    </main>
`;
take('fn-overview');
{ const [s] = viewRange('fn-fa'); h = h.slice(0, s) + ov + h.slice(s); }

// ---- 8. Sidebar subnav: one link per page
const grp = (key, sub, label, first, items) =>
  `        <a href="#${first}" data-${key}="1" class="has-dd">${label}<svg class="i dd"><use href="#chevd"/></svg></a>\n        <div class="sub2" id="${sub}" hidden>\n` +
  items.map(([id, t]) => `          <a href="#${id}" data-fv="${id}">${t}</a>\n`).join('') + `        </div>\n`;
const G = [
  ['fnpay', 'fnpay-sub', 'Payments', [['fn-fa', 'Waiting for Finance'], ['fn-bch', 'Waiting for BC Head'], ['fn-tbp', 'To be paid'], ['fn-paid', 'Paid']]],
  ['fnrb', 'fnrb-sub', 'Receipts &amp; banking', [['fn-gr', 'Guest receipts'], ['fn-unp', 'Unpaid bookings'], ['fn-dr', 'Zoho posting'], ['fn-bank', 'Bank statements']]],
  ['fnrec', 'fnrec-sub', 'Reconciliation', [['fn-rmat', 'Exceptions'], ['fn-rgw', 'Gateways'], ['fn-rota', 'OTAs'], ['fn-rset', 'Settlements'], ['fn-rana', 'Analytics']]],
  ['fnpur', 'fnpur-sub', 'Purchasing', [['fn-po', 'Purchase orders'], ['fn-ven', 'Vendors']]],
  ['fnbil', 'fnbil-sub', 'Bills &amp; expenses', [['fn-bills', 'Bills'], ['fn-exp', 'Expenses']]],
  ['fnset', 'fnset-sub', 'Setup', [['fn-setup', 'Zoho &amp; Drive'], ['fn-potype', 'PO types'], ['fn-porule', 'Approval rules'], ['fn-rmer', 'Merchant mapping'], ['fn-rimp', 'Import']]],
];
const g = k => { const x = G.find(y => y[0] === k); return grp(x[0], x[1], x[2], x[3][0][0], x[3]); };
const nav = `      <div class="subnav" id="fn-sub" aria-label="Finance sections" hidden>\n        <a href="#fn-overview" data-fv="fn-overview">Overview</a>\n` +
  g('fnpay') + g('fnrb') + g('fnrec') + g('fnpur') + g('fnbil') +
  `        <a href="#fn-fran" data-fv="fn-fran">Franchise billing</a>\n` + g('fnset') + `      </div>\n    </nav>`;
{ const s = h.indexOf('      <div class="subnav" id="fn-sub"'); const e = h.indexOf('    </nav>', s); must(s > 0 && e > s, 'fn-sub');
  h = h.slice(0, s) + nav + h.slice(e + '    </nav>'.length); }

// ---- 9. Routing: FNVIEWS, SUBS, titles
const ALL = ['fn-overview', ...G.flatMap(x => x[3].map(y => y[0])), 'fn-fran'];
must(ALL.length === 24, 'page count ' + ALL.length);
h = h.replace(/const FNVIEWS = \{[^}]*\};/, 'const FNVIEWS = {' + ALL.map(id => `'${id}':'view-${id}'`).join(', ') + '};');
{ const re = /\['fn[a-z]+-sub','\[data-fn[a-z]+\]',h => \[[^\]]*\]\.includes\(h\)\],\s*/g;
  const first = h.search(re); must(first > 0, 'SUBS'); h = h.replace(re, '');
  const subs = G.map(([k, sub, , it]) => `['${sub}','[data-${k}]',h => ${JSON.stringify(it.map(y => y[0]))}.includes(h)], `).join('');
  h = h.slice(0, first) + subs + h.slice(first); }
const TT = { 'fn-overview': 'Overview', 'fn-fran': 'Franchise billing' };
G.forEach(x => x[3].forEach(([id, t]) => TT[id] = (x[0] === 'fnpay' ? 'Payments ' : '') + t.replace('&amp;', '&')));
TT['fn-rgw'] = 'Gateway reconciliation'; TT['fn-rota'] = 'OTA reconciliation'; TT['fn-setup'] = 'Setup Zoho & Drive';
{ const re = /'fn-[a-z]+':"MMS Finance [^"]*",?\s*/g; const first = h.search(re); must(first > 0, 'titles');
  h = h.replace(re, ''); h = h.slice(0, first) + ALL.map(id => `'${id}':"MMS Finance ${TT[id]}", `).join('') + h.slice(first); }

// ---- 10. CSS and JS
h = rep(h, '.fnv .fn-t .btn-ghost.sm{height:28px;padding:0 10px}',
  '.fnv .fn-t .btn-ghost.sm{height:28px;padding:0 10px}\n.fnv .fn-pane{display:flex;flex-direction:column;gap:10px}\n.fnv .fn-pane[hidden],.fnv section.card[hidden],.fnv .btn-solid[hidden]{display:none}\n.fnv .fn-phead{display:flex;align-items:flex-end;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-top:6px}\n.fnv .fn-phead h2{font-size:var(--fs-18);font-weight:var(--fw-semibold);color:var(--ink);margin:0}', 'css anchor');
const js = `
document.addEventListener('click', e => {
  const b = e.target.closest('[data-fn-sw] button'); if (b) { const sw = b.parentElement, v = sw.closest('main');
    sw.querySelectorAll('button').forEach(x => { const on = x === b; x.classList.toggle('on', on); x.setAttribute('aria-pressed', on); });
    v.querySelectorAll('[data-fn-p]').forEach(p => p.hidden = p.dataset.fnP !== b.dataset.fnK); return; }
  const n = e.target.closest('[data-fn-new],[data-fn-cancel]'); if (!n) return; const v = n.closest('main'), open = n.matches('[data-fn-new]');
  v.querySelectorAll('[data-fn-form]').forEach(s => s.hidden = !open); v.querySelectorAll('[data-fn-list]').forEach(s => s.hidden = open);
  v.querySelectorAll('[data-fn-new]').forEach(x => x.hidden = open); if (open) v.querySelector('[data-fn-form]').scrollIntoView({block:'start'});
});
`;
{ const i = h.indexOf("document.addEventListener('change', e => { if(!e.target.matches('[data-fn-ck]'))"); must(i > 0, 'js anchor');
  const e = h.indexOf('\n', i); h = h.slice(0, e + 1) + js.slice(1) + h.slice(e + 1); }

// ---- 11. no link may point at a page that no longer exists
const dead = [...h.matchAll(/href="#(fn-[a-z]+)"/g)].map(m => m[1]).filter(id => !ALL.includes(id));
must(!dead.length, 'dead links: ' + [...new Set(dead)].join(','));
fs.writeFileSync(F, h);
console.log('fix100 ok:', ALL.length, 'pages');
