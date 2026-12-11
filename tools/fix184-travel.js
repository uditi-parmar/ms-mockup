// fix184 (11 Dec 2026): mms-travel.html was blank in the Claude preview, where history.replaceState is not allowed. The first page is now chosen without it.
const fs = require('fs'), F = 'mms-travel.html';
let h = fs.readFileSync(F, 'utf8');
if (!h.includes('history.replaceState')) { console.log('fix184 already applied'); process.exit(1); }
const rep = (a, b) => { if (h.split(a).length !== 2) { console.error('fix184: ' + a); process.exit(2); } h = h.replace(a, () => b); };
rep("const pageOf = () => location.hash.slice(1).replace(/^tv-req-.+/, 'tv-req');\nif(!VIEWS.includes(pageOf())) history.replaceState(null, '', '#tv-overview');",
  "const pageOf = () => { const h = location.hash.slice(1).replace(/^tv-req-.+/, 'tv-req'); return VIEWS.includes(h) ? h : ''; };\nif(!pageOf()) location.hash = 'tv-overview';");
rep("const h = pageOf(); if(!VIEWS.includes(h)){ location.replace('#tv-overview'); return; }", "const h = pageOf() || 'tv-overview';");
/* in that preview a #page link would load the outer page, so the page is changed from here */
rep("window.addEventListener('hashchange', route);", `window.addEventListener('hashchange', route);
document.addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'); if(!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return; e.preventDefault(); location.hash = a.getAttribute('href').slice(1); });`);
fs.writeFileSync(F, h); console.log('fix184 ok');
