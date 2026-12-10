// fix167 (user report 10 Dec 2026): Travel > New: submitting with a ticked but empty "What should Admin book?" box put the
// cursor in Destination city. It now goes to the first field of the first empty box, and every ticked box is checked.
const fs = require('fs');
const F = process.argv[2] || 'mms-home.html';
let h = fs.readFileSync(F, 'utf8');
if (h.includes('const gap =')) { console.log('fix167 already applied'); process.exit(1); }
const a = "const t = tasks(), items = booked(); if(t.length && !items.length) return bad('tvn-dest', 'Fill in what Admin should book, or untick it.');";
if (h.split(a).length !== 2) { console.error('fix167: anchor'); process.exit(2); }
h = h.replace(a, () => `const gap = [...f.querySelectorAll('[data-tvo]:checked')].find(o => ![...f.querySelectorAll(\`[data-tvb="\${o.dataset.tvo}"] .trv-row input\`)].some(i => i.value.trim()));
    if(gap){ const i = f.querySelector(\`[data-tvb="\${gap.dataset.tvo}"] .trv-row input\`); say('Fill in ' + NAMES[gap.dataset.tvo] + ', or untick it.'); i.focus({preventScroll: true}); i.scrollIntoView({block: 'center'}); return; }
    const items = booked();`);
fs.writeFileSync(F, h); console.log('fix167 ok', F);
