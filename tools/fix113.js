// fix113: Transformation has one page, so its sidebar item is a plain link (no dropdown, no caret) that
// opens Projects. It is highlighted through the shared [data-fv] / .nav a.on rule.
const fs = require('fs');
const F = 'mms-home.html';
let h = fs.readFileSync(F, 'utf8');
if (!h.includes('id="tf-sub"')) { console.log('fix113 already applied'); process.exit(1); }
const must = (c, m) => { if (!c) { console.error('fix113: ' + m); process.exit(2); } };
const rep1 = (a, b, l) => { must(h.split(a).length === 2, 'expected once: ' + l); h = h.replace(a, b); };
rep1(`      <a href="#tf-proj" class="parent" data-view="tf" aria-expanded="false"><svg class="i"><use href="#building"/></svg>Transformation<svg class="i caret"><use href="#chev"/></svg></a>
      <div class="subnav" id="tf-sub" aria-label="Transformation sections" hidden>
        <a href="#tf-proj" data-fv="tf-proj">Projects</a>
      </div>
`, `      <a href="#tf-proj" data-fv="tf-proj"><svg class="i"><use href="#building"/></svg>Transformation</a>
`, 'sidebar');
rep1(", ['tf','tf-sub',TFVIEWS]]", ']', 'sections');
must(!h.includes('id="tf-sub"') && !h.includes("'tf-sub'"), 'tf-sub left');
fs.writeFileSync(F, h);
console.log('fix113 done');
