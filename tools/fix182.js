// fix182 (user request 11 Dec 2026): even spacing around the back button. It was tight under the tab strip and loose above the title.
const fs = require('fs');
const F = process.argv[2] || 'mms-home.html';
let h = fs.readFileSync(F, 'utf8');
if (h.includes('fix182:')) { console.log('fix182 already applied'); process.exit(1); }
const rep1 = (a, b) => { if (h.split(a).length !== 2) { console.error('fix182: ' + a); process.exit(2); } h = h.replace(a, () => b); };
rep1('width:max-content;height:28px;margin-bottom:8px;padding:0 12px 0 10px;', 'width:max-content;height:28px;margin-bottom:4px;padding:0 12px 0 10px;line-height:1;');
rep1('.pg-back:hover{', '/* fix182: room between the tab strip and the button */\n.content:has(> .v2-top > .v2-tabs) .pg-back{margin-top:8px}\n.pg-back:hover{');
fs.writeFileSync(F, h); console.log('fix182 ok', F);
