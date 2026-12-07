// fix126: the Laundry Analytics chart card (fix123) used the class .bc-tip, which the Laundry Daily tracker's
// "Tip: how the balance works" box (fix115) already used. The chart card's rules made that box float over the page
// tabs (flagged by the 1600 and 1536 overlap checks). The chart card is now .bc-ctip; the Tip box is untouched.
const fs = require('fs');
const F = 'mms-home.html';
let h = fs.readFileSync(F, 'utf8');
if (h.includes('bc-ctip')) { console.log('fix126 already applied'); process.exit(1); }
const must = (c, m) => { if (!c) { console.error('fix126: ' + m); process.exit(2); } };
const rep1 = (a, b, l) => { must(h.split(a).length === 2, 'expected once: ' + l); h = h.replace(a, b); };
// chart card rules (fix123 only; the summary and ul rules belong to the Tip box)
['.bcv .bc-tip{position:absolute;', '.bcv .bc-tip[hidden]{', '.bcv .bc-tip>small{', '.bcv .bc-tip dl{', '.bcv .bc-tip dt{', '.bcv .bc-tip dd{', '.bcv .bc-tip dd span{', '.bcv .bc-tip p{']
  .forEach(a => rep1(a, a.replace('.bc-tip', '.bc-ctip'), a));
rep1('</svg><div class="bc-tip" hidden></div></div>', '</svg><div class="bc-ctip" hidden></div></div>', 'chart markup');
rep1("tip = box.querySelector('.bc-tip')", "tip = box.querySelector('.bc-ctip')", 'chart js');
must((h.match(/bc-tip/g) || []).length === 3, 'Tip box should keep 3 uses');
fs.writeFileSync(F, h);
console.log('fix126 done');
