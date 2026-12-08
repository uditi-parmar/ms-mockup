// fix160 (user request 8 Dec 2026): Revenue › Pricing & inventory › Rate Shopper. Clicking a property in the
// "By property" table opens its competitor list, as on live MS (Competitor, Set, Booking.com page, Today, Next 14,
// Next 30, Last captured, In pricing). Table, KPIs and lists refreshed from live on 8 Dec 2026 (tools/fix160-data.txt).
// Runs on the file given (default mms-home.html).
const fs = require('fs');
const path = require('path');
const F = process.argv[2] || 'mms-home.html';
let h = fs.readFileSync(F, 'utf8');
if (h.includes('rvsh-sub')) { console.log('fix160 already applied'); process.exit(1); }
const must = (c, m) => { if (!c) { console.error('fix160: ' + m); process.exit(2); } };
const rep1 = (a, b, l) => { must(h.split(a).length === 2, 'expected once: ' + l); h = h.replace(a, b); };

// ---------- parse live data ----------
const raw = fs.readFileSync(path.join(__dirname, 'fix160-data.txt'), 'utf8').trim().split('\n');
const P = []; const dash = v => (v === '—' ? '' : v);
for (const l of raw) {
  const f = l.split('|');
  if (f[0] === 'P') { const [nm, city] = f[1].split(' · '); P.push({ p: [nm, city, f[2], f[3], f[4], f[5], dash(f[6]), dash(f[7]).replace(/^✓ /, '')], c: [] }); continue; }
  const t = f.slice(-7), name = f.slice(0, -7).join('|').replace(/¦/g, '|');
  P[P.length - 1].c.push([name, t[0], t[1], dash(t[2]), t[3], t[4], dash(t[5]), t[6].replace(/^· /, '')]);
}
must(P.length === 38, 'props ' + P.length);
P.forEach(x => must(x.c.length === +x.p[2], 'count ' + x.p[0] + ' ' + x.c.length + '/' + x.p[2]));

// ---------- view: KPIs, worker line, subtitle, footnote ----------
const vs = h.indexOf('id="view-rv-shopper"'); must(vs > 0, 'view');
const ve = h.indexOf('</main>', vs);
let v = h.slice(vs, ve);
const r1 = (a, b, l) => { must(v.split(a).length === 2, 'view once: ' + l); v = v.replace(a, b); };
r1('Last check-in 30 Nov, 02:26 pm IST', 'Last check-in 08 Dec, 05:30 pm IST', 'worker');
r1('<div><small>Competitors tracked</small><b class="num">246</b></div>', '<div><small>Competitors tracked</small><b class="num">283</b></div>', 'k1');
r1('<div><small>Matched on Booking.com</small><b class="num">191 / 246</b></div>', '<div><small>Matched on Booking.com</small><b class="num">229 / 283</b></div>', 'k2');
r1('<div><small>Not found / wrong country</small><b class="num">55 / 0</b></div>', '<div><small>Not found / wrong country</small><b class="num neg">54 / 0</b></div>', 'k3');
r1('<div><small>Next 14 nights priced</small><b class="num">68%</b></div>', '<div><small>Next 14 nights priced</small><b class="num">67%</b></div>', 'k4');
r1('<p>Prices for 2026-11-30 onward · Run now prices the nights picked here</p>', '<p>Prices for 2026-12-08 onward · click a property to see its competitors · Run now prices the nights picked here</p>', 'sub');
r1(`<p class="mt-note">"Needs attention only" here keeps properties with competitors not found; the live rule was not shown. Property rows expand to their competitors on the live page; those rows were not captured.</p>`,
  `<p class="mt-note">No competitors set: Gokarna Luxuria, Moustache Camps Jaisalmer, Moustache Hostel Palolem, Moustache Luxuria Jim Corbett, Rishikesh Hostel Tapovan, Sisodia Bagh.</p>`, 'note');
h = h.slice(0, vs) + v + h.slice(ve);

// ---------- JS: rows with expandable competitor lists ----------
const js0 = h.indexOf('  const SH = lines(`'); must(js0 > 0, 'SH');
const js1 = h.indexOf("  fill('rvsh-log'", js0); must(js1 > js0, 'log');
const DATA = JSON.stringify(P);
h = h.slice(0, js0) + `  const SH = ${DATA};
  const shSub = cs => '<table class="compact rvsh-ct"><thead><tr><th>Competitor</th><th>Set</th><th>Booking.com page</th><th class="r">Today</th><th class="r">Next 14</th><th class="r">Next 30</th><th>Last captured</th><th>In pricing</th></tr></thead><tbody>' +
    cs.map(c => '<tr><td class="wrap"><b>' + esc(c[0]) + '</b></td><td>' + esc(c[1] || 'Private · per room') + '</td><td class="wrap rvsh-bk">' +
      (c[2] === 'NF' ? '<span class="chip act nodot">Not found, paste the Booking link</span>' : '<a href="https://www.booking.com/hotel/in/' + esc(c[2]) + '.en-gb.html" target="_blank" rel="noopener">booking.com/hotel/in/' + esc(c[2]) + ' ↗</a>') +
      '</td><td class="r num">' + (c[3] || '-') + '</td><td class="r num">' + c[4] + '</td><td class="r num">' + c[5] + '</td><td>' + (c[6] || '-') + '</td><td><span class="chip ' + (c[7] === 'On' ? 'good' : 'na') + ' nodot">' + c[7] + '</span></td></tr>').join('') + '</tbody></table>';
  fill('rvsh-body', SH.map(({ p: c, c: cs }, i) => { const p = parseInt(c[5]);
    return \`<tr class="rvsh-p" data-nf="\${c[4]}" data-i="\${i}"><td><button type="button" class="rvsh-tg" aria-expanded="false" aria-controls="rvsh-s\${i}"><svg class="i"><use href="#chev"/></svg><span class="nm-w"><b>\${esc(c[0])}</b><small>\${esc(c[1])}</small></span></button></td>\${tn(c[2])}\${tn(c[3])}\${tn(c[4], +c[4] ? ' neg' : '')}\${td(\`<span class="chip \${p >= 80 ? 'good' : p >= 50 ? 'watch' : 'act'}">\${c[5]}</span>\`, 'r')}\${td(c[6] || '-')}\${td(c[7] ? \`<span class="chip good nodot">\${c[7]}</span>\` : '-')}\${td('<button class="btn-ghost" type="button" data-rvm-sh="e">Edit competitors</button> <button class="btn-ghost" type="button" data-rvm-sh="r">Run now</button>')}</tr><tr class="rvsh-sub" id="rvsh-s\${i}" hidden><td colspan="8"></td></tr>\`; }).join(''));
  $('#rvsh-att').addEventListener('change', e => { let n = 0; $('#rvsh-body').querySelectorAll('tr.rvsh-p').forEach(r => { const on = !e.target.checked || r.dataset.nf !== '0'; r.hidden = !on; n += on; const s = r.nextElementSibling; if (!on) s.hidden = true; else s.hidden = r.querySelector('.rvsh-tg').getAttribute('aria-expanded') !== 'true'; }); $('#rvsh-n').textContent = n + ' properties'; });
  $('#rvsh-body').addEventListener('click', e => {
    const t = e.target.closest('.rvsh-tg');
    if (t) { const r = t.closest('tr'), s = r.nextElementSibling, open = t.getAttribute('aria-expanded') !== 'true';
      if (open && !s.firstElementChild.innerHTML) s.firstElementChild.innerHTML = shSub(SH[+r.dataset.i].c);
      t.setAttribute('aria-expanded', open); s.hidden = !open; r.classList.toggle('open', open); return; }
    const b = e.target.closest('[data-rvm-sh]'); if(!b) return;
    say(b.dataset.rvmSh === 'r' ? 'Run now was not run on the live app (it starts a live price check), so nothing happens here.' : 'The Edit competitors form opens on the Competitors page for the selected property.'); });
` + h.slice(js1);

// ---------- CSS ----------
rep1('.riv .ri-t th{white-space:normal;vertical-align:bottom}', `.riv .ri-t th{white-space:normal;vertical-align:bottom}
#view-rv-shopper .rvsh-tg{display:flex;align-items:center;gap:8px;padding:0;border:0;background:none;color:inherit;font:inherit;text-align:left;cursor:pointer}
#view-rv-shopper .rvsh-tg .i{width:14px;flex:none;color:var(--muted);transition:transform .15s}
#view-rv-shopper .rvsh-tg[aria-expanded="true"] .i{transform:rotate(90deg);color:var(--icon-blue)}
#view-rv-shopper .rvsh-tg:hover b{color:var(--icon-blue)}
#view-rv-shopper tr.rvsh-p.open>td{background:var(--surface-2)}
#view-rv-shopper tr.rvsh-sub>td{padding:6px 10px 14px 30px;background:var(--surface-2)}
#view-rv-shopper .rvsh-ct{width:100%;table-layout:fixed;background:var(--surface);border:1px solid var(--border);border-radius:var(--r-10)}
#view-rv-shopper .rvsh-ct th{white-space:normal}
#view-rv-shopper .rvsh-ct th:nth-child(1){width:22%}#view-rv-shopper .rvsh-ct th:nth-child(2){width:10%}#view-rv-shopper .rvsh-ct th:nth-child(3){width:25%}#view-rv-shopper .rvsh-ct th:nth-child(4){width:8%}#view-rv-shopper .rvsh-ct th:nth-child(5),#view-rv-shopper .rvsh-ct th:nth-child(6){width:7%}#view-rv-shopper .rvsh-ct th:nth-child(7){width:12%}#view-rv-shopper .rvsh-ct th:nth-child(8){width:9%}
#view-rv-shopper .rvsh-ct td{white-space:normal}
#view-rv-shopper .rvsh-bk a{color:var(--icon-blue);overflow-wrap:anywhere;font-size:var(--fs-12)}
#view-rv-shopper .rvsh-bk .chip{white-space:normal}`, 'css');
fs.writeFileSync(F, h);
console.log('fix160 done on ' + F);
