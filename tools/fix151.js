// fix151 (user request 8 Dec 2026): What's new cards use the full page width (no empty space on the right);
// the Log Out popup gets a cleaner confirm layout: logout icon, title, one-line note, Cancel and Logout side by side.
// Runs on the file given (default mms-home.html).
const fs = require('fs');
const F = process.argv[2] || 'mms-home.html';
let h = fs.readFileSync(F, 'utf8');
if (h.includes('class="lo-ic"')) { console.log('fix151 already applied'); process.exit(1); }
const must = (c, m) => { if (!c) { console.error('fix151: ' + m); process.exit(2); } };
const rep1 = (a, b, l) => { must(h.split(a).length === 2, 'expected once: ' + l); h = h.replace(a, b); };
rep1('.wnv .wn-list{max-width:960px}\n', '', 'list width');
rep1(`      <div class="hp-h"><b id="lo-d-t">Log out?</b><button type="button" data-ab-x aria-label="Close"><svg class="i"><use href="#x"/></svg></button></div>
      <div class="he-foot"><button type="button" class="btn-ghost" data-ab-x>Cancel</button><button type="button" class="btn-solid" data-ab-x data-say="This logs you out on live, so it is not done in the mockup.">Logout</button></div>`,
`      <div class="lo-body"><span class="lo-ic"><svg class="i"><use href="#logout"/></svg></span><b id="lo-d-t">Log out of MS?</b><p>You will need to sign in again to use MS.</p></div>
      <div class="lo-foot"><button type="button" class="btn-ghost" data-ab-x>Cancel</button><button type="button" class="btn-solid" data-ab-x data-say="This logs you out on live, so it is not done in the mockup.">Logout</button></div>`, 'dialog');
rep1('.lo-dlg .he-foot{display:flex;justify-content:flex-end;gap:8px}\n', `.lo-dlg .lo-body{display:flex;flex-direction:column;align-items:center;text-align:center;gap:6px;padding:24px 24px 16px}
.lo-dlg .lo-ic{display:grid;place-items:center;width:48px;height:48px;margin-bottom:6px;border-radius:var(--r-pill);background:var(--act-bg);color:var(--act-fg)}
.lo-dlg .lo-ic .i{width:22px;height:22px}
.lo-dlg .lo-body b{font-size:var(--fs-16);font-weight:var(--fw-semibold);color:var(--heading)}
.lo-dlg .lo-body p{margin:0;font-size:var(--fs-13);color:var(--muted)}
.lo-dlg .lo-foot{display:grid;grid-template-columns:1fr 1fr;gap:8px;padding:0 24px 24px}
.lo-dlg .lo-foot button{justify-content:center;width:100%}
`, 'css');
rep1('.hlp-photo.lo-dlg{width:min(400px,92vw);max-width:min(400px,92vw)}', '.hlp-photo.lo-dlg{width:min(360px,92vw);max-width:min(360px,92vw)}', 'width');
fs.writeFileSync(F, h);
console.log('fix151 done on ' + F);
