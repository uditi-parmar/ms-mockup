// fix93: remove "Spend vs Budget: full page" from Maintenance > Spend & stock (4 Dec 2026).
// Removes the sidebar tab, the view, its routing/title entries and the script lines that filled it.
// Usage: node tools/fix93.js mms-home.html   (refuses to run twice)
const fs = require('fs');
const file = process.argv[2] || 'mms-home.html';
let h = fs.readFileSync(file, 'utf8');
if (!h.includes('id="view-mt-spend-full"')) { console.error('fix93 already applied'); process.exit(1); }

const once = (from, to, label) => {
  const n = h.split(from).length - 1;
  if (n !== 1) throw new Error(`${label}: expected 1 match, found ${n}`);
  h = h.replace(from, () => to);
};

once(`          <a href="#mt-spend-full" data-fv="mt-spend-full">Spend vs Budget: full page</a>\n`, '', 'sidebar');
const a = h.indexOf('    <main class="content view mtv" id="view-mt-spend-full" hidden>');
const b = h.indexOf('</main>', a) + '</main>\n'.length;
h = h.slice(0, a) + h.slice(b);
once(` 'mt-spend-full':'view-mt-spend-full',`, '', 'TVIEWS');
once(`'mt-spend','mt-spend-full','mt-inv'`, `'mt-spend','mt-inv'`, 'SUBS');
once(`, 'mt-spend-full':'MMS Maintenance Spend vs Budget: full page'`, '', 'title');
once(`  /* Spend vs Budget: full page shows the same month tables as Spend vs Budget */
  const cp = (a, b) => { const x = $(a), y = $(b); if(x && y) y.innerHTML = x.innerHTML; };
  cp('#mts-mb', '#mtsf-mb'); cp('#mts-el', '#mtsf-el');
  const f = $('#mtsf-f'); if(f) f.addEventListener('submit', e => { e.preventDefault(); say('Showing Gokarna Luxuria, FY 26-27.'); });
`, '', 'js');
if (h.includes('mt-spend-full') || h.includes('mtsf-')) throw new Error('leftover reference');

fs.writeFileSync(file, h);
console.log('fix93 ok');
