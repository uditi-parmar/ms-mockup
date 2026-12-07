// fix131: Risk Heat-map (fix130) department headings were set vertically; the user asked for them horizontal
// (7 Dec 2026). They now read left to right and wrap onto two lines, hyphenating long single words (the table is
// marked lang="en", and Engineering and Housekeeping carry soft hyphens), with narrow fixed widths for Overall, H and evidence so 16 columns
// still fit at 1280 with no sideways scroll.
const fs = require('fs');
const F = 'mms-home.html';
let h = fs.readFileSync(F, 'utf8');
if (h.includes('class="compact fn-t au-hm" lang="en"')) { console.log('fix131 already applied'); process.exit(1); }
const must = (c, m) => { if (!c) { console.error('fix131: ' + m); process.exit(2); } };
const rep1 = (a, b, l) => { must(h.split(a).length === 2, 'expected once: ' + l); h = h.replace(a, b); };

rep1(`.auv .au-hm thead th.au-hd{height:132px;padding:8px 0}
.auv .au-hm thead th.au-hd span{display:inline-block;writing-mode:vertical-rl;transform:rotate(180deg);white-space:nowrap;text-align:left}
`, `.auv .au-hm thead th.au-hd{padding-left:4px;padding-right:4px;hyphens:auto;overflow-wrap:break-word}
.auv .au-hm thead th.au-w1{width:64px}
.auv .au-hm thead th.au-w2{width:36px}
`, 'vertical css');
const n0 = (h.match(/<th class="fn-c au-hd"><span>/g) || []).length;
must(n0 === 12, 'twelve headings');
h = h.replace(/<th class="fn-c au-hd"><span>(.*?)<\/span><\/th>/g, '<th class="fn-c au-hd">$1</th>');
rep1('<th class="fn-c au-hd">Engineering</th>', '<th class="fn-c au-hd">Engi&shy;neering</th>', 'Engineering');
rep1('<th class="fn-c au-hd">Housekeeping</th>', '<th class="fn-c au-hd">House&shy;keeping</th>', 'Housekeeping');
rep1('<table class="compact fn-t au-hm">', '<table class="compact fn-t au-hm" lang="en">', 'table');
rep1('<th class="fn-c">Overall</th><th class="fn-c" title="High-risk departments">H</th><th class="fn-c"><span title="Evidence attached"',
  '<th class="fn-c au-w1">Overall</th><th class="fn-c au-w2" title="High-risk departments">H</th><th class="fn-c au-w2"><span title="Evidence attached"', 'last columns');
fs.writeFileSync(F, h);
console.log('fix131 done');
