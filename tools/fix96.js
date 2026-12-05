// fix96: Operations sidebar reduced from 10 items to 8, in the brief's confirmed order (5 Dec 2026):
// Overview, Laundry, Room inventory (no pages yet: toast), Housekeeping, Deep cleaning, SOP & checklists, SOP setup,
// Stock and assets (Registers + Consumables + Non-Consumables + Fixed Assets).
// Page tabs are unchanged. Stock and assets shows a small area switch under the tabs to move between its four old groups.
// Usage: node tools/fix96.js mms-home.html   (refuses to run twice)
const fs = require('fs');
const file = process.argv[2] || 'mms-home.html';
let h = fs.readFileSync(file, 'utf8');
if (h.includes('/* fix96')) { console.error('fix96 already applied'); process.exit(1); }

const once = (from, to, label) => {
  const n = h.split(from).length - 1;
  if (n !== 1) throw new Error(`${label}: expected 1 match, found ${n}`);
  h = h.replace(from, () => to);
};

// 1. Cut the sidebar group blocks (head link + its sub2) and put them back in the new order.
const block = attr => {
  const s = h.indexOf(`data-${attr}="1"`);
  const start = h.lastIndexOf('<a href="', s);
  const end = h.indexOf('</div>', s) + '</div>'.length;
  if (s < 0 || start < 0) throw new Error('block ' + attr);
  const lineStart = h.lastIndexOf('\n', start) + 1;
  return [lineStart, end];
};
const order = ['opsop', 'opset', 'opdc', 'ophk', 'oprg', 'opcn', 'opnc', 'opfa'];
const spans = order.map(block);
const first = Math.min(...spans.map(x => x[0])), last = Math.max(...spans.map(x => x[1]));
const text = Object.fromEntries(order.map((k, i) => [k, h.slice(spans[i][0], spans[i][1])]));
const seg = h.slice(first, last);
if (order.map(k => text[k]).join('\n') !== seg) throw new Error('unexpected text between groups');

const hide = (t, k) => t.replace(`data-${k}="1" class="has-dd"`, `data-${k}="1" class="has-dd v2-in"`);
text.oprg = text.oprg.replace('>Registers<svg', '>Stock and assets<svg');
['opcn', 'opnc', 'opfa'].forEach(k => { text[k] = hide(text[k], k); });
const ri = `        <a href="#" data-say="The Room inventory pages have not been designed yet.">Room inventory</a>`;
const next = [ri, text.ophk, text.opdc, text.opsop, text.opset, text.oprg, text.opcn, text.opnc, text.opfa].join('\n');
h = h.slice(0, first) + next + h.slice(last);

// 2. The merged head stays highlighted for every page of the groups they absorbed.
const L = {
  hk: '"op-hkroom","op-hkdeep","op-hkrest","op-hkcom","op-hkguest"',
  dc: '"op-dc","op-dclist","op-dcpend","op-dcover","op-dcan","op-dcrep"',
  sop: '"op-sop","op-tracker","op-checklist","op-cdash","op-delays"',
  set: '"op-tpl","op-roles","op-users","op-import"',
  rg: '"op-rgcon","op-rgnon","op-rgfix","op-rgapp","op-inv","op-invit","op-invin","op-invtk","op-invbr","op-invrep"',
  cn: '"op-cnpr","op-cntk","op-cnrep","op-cnset"',
  nc: '"op-ncpr","op-nctk","op-ncis","op-ncrep","op-ncset"',
  fa: '"op-fapr","op-faho","op-faas","op-favr","op-farep","op-faset"',
};
const sub = (id, attr, own, merged) => {
  const sid = id + '-sub';
  // the head link of each group follows its own pages; the merged head also follows the absorbed pages
  once(`['${sid}','[data-${attr}]',h => [${own}].includes(h)]`, `['${sid}','[data-${attr}]',h => [${[own, ...merged].join(',')}].includes(h)]`, 'SUBS ' + id);
};
sub('oprg', 'oprg', L.rg, [L.cn, L.nc, L.fa]);

// 3. CSS
once('</style>', `/* fix96: merged Operations sidebar items; area switch under the page tabs */
.subnav a.v2-in{display:none !important}
.v2-areas{margin-top:16px;align-self:flex-start;width:max-content;max-width:100%}
</style>`, 'style end');

// 4. JS: area switch for merged items
once('/* ---------- Founder area tabs ---------- */', `/* ---------- fix96: area switch for merged Operations sidebar items ---------- */
(() => {
  const AREAS = [[['oprg-sub', 'Registers'], ['opcn-sub', 'Consumables'], ['opnc-sub', 'Non-Consumables'], ['opfa-sub', 'Fixed Assets']]];
  const run = () => { document.querySelectorAll('.v2-areas').forEach(n => n.remove());
    const h = location.hash.slice(1), a = h && document.querySelector(\`.subnav .sub2 a[data-fv="\${CSS.escape(h)}"]\`); if(!a) return;
    const id = a.closest('.sub2').id, set = AREAS.find(g => g.some(x => x[0] === id)); if(!set) return;
    const top = document.querySelector('main.view:not([hidden]) > .v2-top'); if(!top) return;
    const nav = document.createElement('nav'); nav.className = 'pp-seg v2-areas'; nav.setAttribute('aria-label', 'Areas');
    nav.innerHTML = set.map(([sid, name]) => { const f = document.querySelector('#' + sid + ' a'); return \`<a href="\${f.getAttribute('href')}"\${sid === id ? ' class="on" aria-current="true"' : ''}>\${MS.esc(name)}</a>\`; }).join('');
    top.after(nav); };
  addEventListener('hashchange', () => setTimeout(run, 0)); setTimeout(run, 0);
})();
/* ---------- Founder area tabs ---------- */`, 'js anchor');

fs.writeFileSync(file, h);
console.log('fix96 ok');
