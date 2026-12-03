// HR: overview tiles without arrows or links; one-line chart tooltip; Open seats table without its link and arrows;
// "Employees & positions" becomes "Employees" and the Positions page is removed; Employee type is a Permanent/Probation
// dropdown; Employees table headings stay on one line. Usage: node tools/fix79.js mms-home.html
const fs = require('fs');
const file = process.argv[2]; let s = fs.readFileSync(file, 'utf8');
if (s.includes('/* fix79')) { console.error('already applied'); process.exit(1); }
const rep = (a, b, n = 1) => { const c = s.split(a).length - 1; if (c !== n) throw new Error(`expected ${n}x, got ${c}: ${a.slice(0, 80)}`); s = s.split(a).join(b); };

// 1. Overview KPI tiles: plain tiles, no chevrons, no links
const k0 = s.indexOf('<div class="hlp-kpis hr-k6 card hr2-lk">'), k1 = s.indexOf('</div>', k0);
if (k0 < 0) throw new Error('tiles');
let tiles = s.slice(k0, k1).replace(' hr2-lk', '').replace(/<a href="#[^"]+">/g, '<div>').replace(/<svg class="i hr2-cv"><use href="#chev"\/><\/svg><\/a>/g, '</div>');
if (/<a |hr2-cv/.test(tiles)) throw new Error('tile leftovers');
s = s.slice(0, k0) + tiles + s.slice(k1);

// 2. Open seats by property: drop the "Open positions" link, the arrow column and the row links
rep('<h3 id="hro-os-h">Open seats by property <span class="muted">151 across 18</span></h3><a class="link" href="#hr-openpos">Open positions <svg class="i"><use href="#arrow"/></svg></a></div>',
    '<h3 id="hro-os-h">Open seats by property <span class="muted">151 across 18</span></h3></div>');
rep('<th class="r">No date</th><th></th></tr></thead><tbody id="hro-seats">', '<th class="r">No date</th></tr></thead><tbody id="hro-seats">');
rep("fill('#hro-seats', SEATS.map(r => `<tr data-go=\"hr-openpos\">${td(`<a class=\"hr2-a\" href=\"#hr-openpos\">${r[0]}</a>`)}${n(r[1])}${n(r[2])}${n(r[3])}${n(r[4])}${n(r[5])}<td class=\"r\">${chev}</td></tr>`).join(''));",
    "fill('#hro-seats', SEATS.map(r => `<tr>${td(r[0])}${n(r[1])}${n(r[2])}${n(r[3])}${n(r[4])}${n(r[5])}</tr>`).join(''));");

// 3. Sidebar group renamed; Positions page removed (link, view, routes, title)
rep('<a href="#hr-emp" data-hrppl="1" class="has-dd">Employees &amp; positions<svg', '<a href="#hr-emp" data-hrppl="1" class="has-dd">Employees<svg');
rep('          <a href="#hr-pos" data-fv="hr-pos">Positions</a>\n', '');
const v0 = s.indexOf('    <main class="content view mtv hr2v" id="view-hr-pos" hidden>'), v1 = s.indexOf('</main>', v0) + 7;
if (v0 < 0) throw new Error('pos view');
s = s.slice(0, v0) + s.slice(v1).replace(/^\n+/, '\n');
rep("'hr-pos':'view-hr-pos', ", '');
rep("['hr-wf-emp','hr-emp','hr-pos','hr-import']", "['hr-wf-emp','hr-emp','hr-import']");
rep("'hr-pos':'MMS HR Positions', ", '');
if (s.includes('hr-pos\'') || s.includes('#hr-pos"')) throw new Error('hr-pos leftovers');

// 4. Employee type: editable dropdown
rep("${td((r[4] === 'Permanent' ? '<span class=\"chip good nodot\">Permanent</span>' : '<span class=\"chip act nodot\">Probation</span>') + (r[5] ? `<small class=\"hr-s\">${r[5]}</small>` : ''))}",
    "${td(`<select class=\"tbl-sel hrp-type\" aria-label=\"Employee type of ${r[1]}\">${['Permanent','Probation'].map(o => `<option${o === r[4] ? ' selected' : ''}>${o}</option>`).join('')}</select>` + (r[5] ? `<small class=\"hr-s\">${r[5]}</small>` : ''))}");
rep("  /* select-all boxes tick every row box of their own table */",
    "  /* fix79: employee type is edited in the row */\n  on('#hrp-emp', 'change', e => { const t = e.target.closest('.hrp-type'); if(!t) return; const tr = t.closest('tr'); say(`${tr.querySelector('.nm').textContent} set to ${t.value} (mockup only, not saved).`); });\n  /* select-all boxes tick every row box of their own table */");
rep('<div class="tbl-wrap"><table class="compact"><thead><tr><th><input type="checkbox" class="hr-cb hr2-all" aria-label="Select all"></th><th>Code</th><th>Name</th><th>Dept</th>',
    '<div class="tbl-wrap"><table class="compact hrp-emp-t"><thead><tr><th><input type="checkbox" class="hr-cb hr2-all" aria-label="Select all"></th><th>Code</th><th>Name</th><th>Dept</th>');

// CSS
rep('.chip.band-top{', `/* fix79: in-table select (shared), one-line chart tooltip and Employees headings */
.tbl-sel{height:28px;padding:0 6px;border:1px solid var(--control-line);border-radius:var(--r-8);background:var(--control-bg);font:var(--control-weight) var(--fs-12) var(--font);color:var(--control-fg);max-width:100%}
.tbl-sel:focus-visible{outline:2px solid var(--accent);outline-offset:1px}
#hro-wrap .tip>*{white-space:nowrap}
main#view-hr-emp table.hrp-emp-t th{white-space:nowrap!important}
.chip.band-top{`);
fs.writeFileSync(file, s); console.log('ok');
