// fix189 (user request 11 Dec 2026): smaller text in the Travel fields on phones, and the Clear button as tall as the filters.
const fs = require('fs'), F = 'mms-travel.html';
let h = fs.readFileSync(F, 'utf8');
const rep = (a, b) => { if (h.split(a).length !== 2) { console.error('fix189: ' + a); process.exit(2); } h = h.replace(a, () => b); };
rep("/* 16px text stops iPhones zooming in when a field is tapped */\n.search input,.fld input,.fld select,.pp-form textarea,.trv-row input,.trv-row .fld select,.trv-any textarea,.pgr-size select{font-size:var(--fs-16)}\n", '');
rep('.mtv .trv-tools>.btn-ghost{justify-content:center;min-height:44px}', '.mtv .trv-tools>.btn-ghost{justify-content:center}');
rep('/* phone */\n@media (max-width:720px){', '.mtv .trv-tools>.btn-ghost{height:var(--control-h);min-height:0}\n}\n/* phone */\n@media (max-width:720px){');
h = h.replace('.trv-it.pp-chk{padding:6px 0}\n}\n.mtv .trv-tools>', '.trv-it.pp-chk{padding:6px 0}\n.mtv .trv-tools>');
/* iPhones zoom in on fields with small text; this stops that without turning off pinch zoom there */
rep("  const lab = () => { const b", "  if(/iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)) document.querySelector('meta[name=viewport]').content += ', maximum-scale=1';   /* iPhones zoom in on fields with small text; pinch zoom still works */\n  const lab = () => { const b");
fs.writeFileSync(F, h); console.log('fix189 ok');
