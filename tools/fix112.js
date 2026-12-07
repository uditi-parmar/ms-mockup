// fix112: Transformation keeps one page, Projects. The Excel Import tab is removed; Excel Import opens as a
// panel inside Projects from its header button and the Quick links button (like New project), with Cancel
// to go back to the list.
const fs = require('fs');
const F = 'mms-home.html';
let h = fs.readFileSync(F, 'utf8');
if (!h.includes('id="view-tf-imp"')) { console.log('fix112 already applied'); process.exit(1); }
const must = (c, m) => { if (!c) { console.error('fix112: ' + m); process.exit(2); } };
const rep1 = (a, b, l) => { must(h.split(a).length === 2, 'expected once: ' + l); h = h.replace(a, b); };

// 1. take the Excel Import view out
const s = h.indexOf('    <main class="content view mtv fnv bpv tfv" id="view-tf-imp" hidden>\n');
const e = h.indexOf('    </main>\n', s) + '    </main>\n'.length;
must(s > 0 && e > s, 'import view');
let inner = h.slice(s, e).split('\n').slice(1, -2).join('\n') + '\n';
h = h.slice(0, s) + h.slice(e);

// 2. rebuild it as a pane: title card, the three paste cards, footer with Cancel
const headRe = /      <section class="f-head">[\s\S]*?<\/section>\n/;
must(headRe.test(inner), 'import head'); inner = inner.replace(headRe, '');
const introRe = /      <p class="mt-note tf-intro">([\s\S]*?)<\/p>\n/;
const intro = inner.match(introRe); must(intro, 'intro'); inner = inner.replace(introRe, '');
must(inner.includes('<section class="card panel tf-foot"><button class="btn-ghost sm" type="button" data-rvm-x="Dry-run">'), 'import footer');
inner = inner.replace('<section class="card panel tf-foot">', '<section class="card panel tf-foot"><button type="button" class="btn-ghost sm" data-tf-go="list">Cancel</button>');
const pane = `        <div class="fn-pane" data-fn-p="imp" hidden>
      <section class="card panel"><div class="mod-h"><div><h3>Import from legacy Sheet</h3><p class="mt-note">${intro[1]}</p></div></div></section>
${inner}        </div>
`;
const pEnd = h.indexOf('    </main>\n', h.indexOf('id="view-tf-proj"'));
must(pEnd > 0, 'projects view end');
h = h.slice(0, pEnd) + pane + h.slice(pEnd);

// 3. the two Excel Import links open the pane
rep1('<a class="btn-ghost sm" href="#tf-imp">Excel Import</a>', '<button class="btn-ghost sm" type="button" data-tf-go="imp">Excel Import</button>', 'head button');
rep1('<a class="btn-ghost sm" href="#tf-imp">Excel import</a>', '<button class="btn-ghost sm" type="button" data-tf-go="imp">Excel import</button>', 'quick link');

// 4. sidebar, routing, titles
rep1('        <a href="#tf-imp" data-fv="tf-imp">Excel Import</a>\n', '', 'sidebar link');
rep1("const TFVIEWS = {'tf-proj':'view-tf-proj', 'tf-imp':'view-tf-imp'};", "const TFVIEWS = {'tf-proj':'view-tf-proj'};", 'views');
rep1(` 'tf-imp':"MMS Transformation Excel Import",`, '', 'title');
must(!h.includes('view-tf-imp') && !h.includes('#tf-imp') && !h.includes("'tf-imp'"), 'tf-imp left');

fs.writeFileSync(F, h);
console.log('fix112 done');
