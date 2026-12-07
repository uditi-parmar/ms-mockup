// fix132: Property Handover (user request 7 Dec 2026). The Overview page is removed, and since only one page is
// left the sidebar item is no longer a dropdown: "Property Handover" links straight to the Handovers page and stays
// highlighted on it and on the two handover detail pages. Links that pointed at the Overview (detail-page crumbs and
// "All handovers" buttons) now point at Handovers.
const fs = require('fs');
const F = 'mms-home.html';
let h = fs.readFileSync(F, 'utf8');
if (!h.includes('id="view-ph-ov"')) { console.log('fix132 already applied'); process.exit(1); }
const must = (c, m) => { if (!c) { console.error('fix132: ' + m); process.exit(2); } };
const rep1 = (a, b, l) => { must(h.split(a).length === 2, 'expected once: ' + l); h = h.replace(a, b); };

// sidebar: one plain link, no caret, no sub-list
rep1(`      <a href="#ph-ov" class="parent" data-view="ph" aria-expanded="false"><svg class="i"><use href="#handover"/></svg>Property Handover<svg class="i caret"><use href="#chev"/></svg></a>
      <div class="subnav" id="ph-sub" aria-label="Property Handover sections" hidden>
        <a href="#ph-ov" data-fv="ph-ov">Overview</a>
        <a href="#ph-list" data-fv="ph-list">Handovers</a>
      </div>
`, `      <a href="#ph-list" data-view="ph"><svg class="i"><use href="#handover"/></svg>Property Handover</a>
`, 'sidebar');

// Overview view
const v0 = h.indexOf('    <main class="content view mtv fnv bpv bcv phv" id="view-ph-ov" hidden>');
const v1 = h.indexOf('    </main>\n', v0) + '    </main>\n'.length;
must(v0 > 0 && v1 > v0 && !h.slice(v0, v1 - 12).includes('</main>'), 'overview view');
h = h.slice(0, v0) + h.slice(v1);

// links to the Overview
must((h.match(/<a href="#ph-ov">Overview<\/a>/g) || []).length === 2, 'crumbs');
h = h.replace(/<a href="#ph-ov">Overview<\/a>/g, '<a href="#ph-list">Handovers</a>');
must((h.match(/<a class="btn-ghost sm" href="#ph-ov">/g) || []).length === 2, 'back buttons');
h = h.replace(/<a class="btn-ghost sm" href="#ph-ov">/g, '<a class="btn-ghost sm" href="#ph-list">');

// routing: drop the view and the dropdown section; highlight the plain link on any handover page
rep1(`const PHVIEWS = {'ph-ov':'view-ph-ov', 'ph-list'`, `const PHVIEWS = {'ph-list'`, 'PHVIEWS');
rep1(`, ['au','au-sub',AUVIEWS], ['ph','ph-sub',PHVIEWS]];`, `, ['au','au-sub',AUVIEWS]];`, 'SECTIONS');
rep1(`  hl.classList.toggle('on', !inSec);\n`, `  hl.classList.toggle('on', !inSec);
  { const pl = $('.nav a[data-view="ph"]'), po = !!PHVIEWS[h]; pl.classList.toggle('on', po); po ? pl.setAttribute('aria-current','page') : pl.removeAttribute('aria-current'); }\n`, 'highlight');
rep1(`'ph-ov':"MMS Property Handover", `, '', 'title ph-ov');
must(!h.includes('ph-ov') && !h.includes('id="ph-sub"') && !h.includes("'ph-sub'"), 'leftover ph-ov');
fs.writeFileSync(F, h);
console.log('fix132 done');
