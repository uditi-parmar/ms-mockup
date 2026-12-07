// fix120: Business Control Team polish.
// 1. NC & Discount Settings: the remove control on each category row is a plain x icon, not an outlined button.
// 2. Laundry Analytics Trend chart is redrawn so it reads at a glance:
//    - every property is a thin grey line (no more 6 colours repeating over 16 lines, and no filled shapes);
//    - the org average is the one bold line, labelled at its end;
//    - hovering or clicking a property name (or its line) brings that property forward in blue with its points
//      and values, and a "Following" note with its average; click again or Clear to go back;
//    - the property list is sorted by average cost, shows each average, and the 5 properties with no laundry
//      cost are one muted line of text.
//    Same data as fix115 (read from that script so nothing is retyped).
const fs = require('fs');
const F = 'mms-home.html';
let h = fs.readFileSync(F, 'utf8');
if (h.includes('bc-trend2')) { console.log('fix120 already applied'); process.exit(1); }
const must = (c, m) => { if (!c) { console.error('fix120: ' + m); process.exit(2); } };
const rep1 = (a, b, l) => { must(h.split(a).length === 2, 'expected once: ' + l); h = h.replace(a, b); };
const esc = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

// ---- 1. remove icon
const oldX = '<button class="btn-ghost sm bc-x" type="button" data-rvm-x="Remove" aria-label="Remove">&#215;</button>';
const nX = h.split(oldX).length - 1;
must(nX === 18, 'remove buttons ' + nX);
h = h.split(oldX).join('<button class="bc-x" type="button" data-rvm-x="Remove" aria-label="Remove" title="Remove"><svg class="i"><use href="#x"/></svg></button>');
rep1('.bcv .bc-x{min-width:0;padding:0 10px}', '.bcv .bc-x{display:inline-grid;place-items:center;width:28px;height:28px;padding:0;border:0;border-radius:var(--r-8);background:none;color:var(--muted);cursor:pointer}\n.bcv .bc-x .i{width:16px;height:16px}\n.bcv .bc-x:hover,.bcv .bc-x:focus-visible{color:var(--act-fg);background:var(--act-bg);outline:none}', 'bc-x css');

// ---- 2. trend chart: data from fix115
const src = fs.readFileSync('tools/fix115.js', 'utf8');
const a0 = src.indexOf("const AM = ["), a1 = src.indexOf("must(ANA.length === 21");
must(a0 > 0 && a1 > a0, 'data in fix115');
const ctx = {};
new Function('ctx', "const TAP = 'Moustache Hostel Tapovan, Rishikesh', MLJC = 'Moustache Luxuria Jim Corbett';\n" + src.slice(a0, a1) + "\n" + src.slice(src.indexOf('const ORG = ['), src.indexOf('\n', src.indexOf('const ORG = ['))) + "\nctx.AM = AM; ctx.ANA = ANA; ctx.ORG = ORG;")(ctx);
const { AM, ANA, ORG } = ctx;
must(ANA.length === 21 && ORG.length === 12, 'data shape');
const drawn = ANA.filter(a => a[1].some(v => v)).sort((x, y) => (y[2] || 0) - (x[2] || 0));
const none = ANA.filter(a => !a[1].some(v => v)).map(a => a[0]);
must(drawn.length === 16 && none.length === 5, 'drawn ' + drawn.length);

const W = 900, H = 300, L = 54, Rr = 820, T = 14, B = 250, hi = 600;
const X = i => L + (Rr - L) * i / 11, Y = v => T + (hi - v) / hi * (B - T);
const path = v => { let d = '', pen = false; v.forEach((x, i) => { if (x == null) { pen = false; return; } d += `${pen ? 'L' : 'M'}${X(i).toFixed(1)} ${Y(x).toFixed(1)}`; pen = true; }); return d; };
let g = '';
for (let t = 0; t <= hi; t += 100) g += `<line class="grid${t ? '' : ' zero'}" x1="${L}" x2="${Rr}" y1="${Y(t).toFixed(1)}" y2="${Y(t).toFixed(1)}"/><text class="ax" x="${L - 8}" y="${(Y(t) + 4).toFixed(1)}" text-anchor="end">₹${t}</text>`;
AM.forEach((m, i) => g += `<text class="ax" x="${X(i).toFixed(1)}" y="${B + 22}" text-anchor="middle">${m}</text>`);
drawn.forEach(([p, v], k) => {
  g += `<g class="bc-p" data-bc-i="${k}"><path class="bc-pl" d="${path(v)}"/><path class="bc-phit" d="${path(v)}"/>`
    + v.map((x, i) => x == null ? '' : `<circle class="bc-dot" cx="${X(i).toFixed(1)}" cy="${Y(x).toFixed(1)}" r="3.5"/><text class="bc-val" x="${X(i).toFixed(1)}" y="${(Y(x) - 9).toFixed(1)}" text-anchor="middle">₹${Math.round(x)}</text>`).join('')
    + '</g>';
});
g += `<path class="bc-org" d="${path(ORG)}"/><text class="bc-orgl" x="${(X(11) + 10).toFixed(1)}" y="${(Y(ORG[11]) + 4).toFixed(1)}">Org average</text>`;
AM.forEach((m, i) => {
  const ls = [`Org average: ₹ ${ORG[i]}`, ...drawn.filter(a => a[1][i] != null).sort((x, y) => y[1][i] - x[1][i]).map(a => `${a[0]}: ₹ ${a[1][i]}`)];
  g += `<rect class="hit" x="${(X(i) - 30).toFixed(1)}" y="${T}" width="60" height="${B - T}" data-tip="${esc([m, ...ls].join('|'))}" tabindex="0"/>`;
});
const chart = `        <div class="bc-tkey"><span><i class="bc-k-org"></i>Org average</span><span><i class="bc-k-p"></i>Each property</span><span class="bc-follow" hidden>Following <b></b> · average <b></b> <button type="button" class="link" data-bc-clear>Clear</button></span></div>\n`
  + `        <div class="bp-chw"><svg class="bp-ch bc-trend bc-trend2" viewBox="0 0 ${W} ${H}" role="img" aria-label="Laundry cost per room-night by property, with the org average">${g}</svg></div>\n`
  + `        <p class="mt-note">Point at a property, or click it to keep it highlighted. Sorted by average cost per room-night.</p>\n`
  + `        <div class="bc-plist">${drawn.map(([p, , avg], k) => `<button type="button" data-bc-ln="${k}" data-avg="₹ ${avg}" aria-pressed="false"><span>${p}</span><b class="num">₹ ${avg}</b></button>`).join('')}</div>\n`
  + `        <p class="mt-note bc-nocost">No laundry cost in this range: ${none.join(', ')}.</p>\n`;

const s0 = h.indexOf('        <div class="bp-chw"><svg class="bp-ch bc-trend"');
const s1e = h.indexOf('</div>\n', h.indexOf('<div class="bp-lg bc-lg">', s0)) + '</div>\n'.length;
must(s0 > 0 && s1e > s0, 'old chart block');
const oldBlock = h.slice(s0, s1e);
must(oldBlock.includes('16 of 21 properties drawn') && (oldBlock.match(/<div/g) || []).length === 2, 'old block shape');
h = h.slice(0, s0) + chart + h.slice(s1e);

// ---- behaviour: hover previews, click keeps, Clear resets
const oldJs = `  if (a) a.addEventListener('click', e => { const b = e.target.closest('[data-bc-ln]'); if (!b) return; const svg = a.querySelector('.bc-trend'), on = b.getAttribute('aria-pressed') !== 'true';
    a.querySelectorAll('[data-bc-ln]').forEach(x => x.setAttribute('aria-pressed', String(on && x === b)));
    svg.classList.toggle('bc-focus', on); svg.querySelectorAll('.ln').forEach(p => p.classList.toggle('on', on && p.dataset.bcI === b.dataset.bcLn)); });
`;
const newJs = `  if (a) { const svg = a.querySelector('.bc-trend2'), fol = a.querySelector('.bc-follow'); let kept = null;
    const show = k => { svg.classList.toggle('bc-focus', k != null); svg.querySelectorAll('.bc-p').forEach(p => p.classList.toggle('on', p.dataset.bcI === k));
      a.querySelectorAll('[data-bc-ln]').forEach(x => x.classList.toggle('on', x.dataset.bcLn === k)); };
    const keep = k => { kept = k; a.querySelectorAll('[data-bc-ln]').forEach(x => x.setAttribute('aria-pressed', String(x.dataset.bcLn === k)));
      const b = k == null ? null : a.querySelector('[data-bc-ln="' + k + '"]'); fol.hidden = !b; if (b) { const t = fol.querySelectorAll('b'); t[0].textContent = b.firstElementChild.textContent; t[1].textContent = b.dataset.avg; } show(k); };
    a.addEventListener('click', e => { if (e.target.closest('[data-bc-clear]')) return keep(null);
      const b = e.target.closest('[data-bc-ln]'), p = e.target.closest('.bc-p'); const k = b ? b.dataset.bcLn : p ? p.dataset.bcI : undefined; if (k === undefined) return; keep(kept === k ? null : k); });
    a.addEventListener('mouseover', e => { const b = e.target.closest('[data-bc-ln]'), p = e.target.closest('.bc-p'); if (b || p) show(b ? b.dataset.bcLn : p.dataset.bcI); });
    a.addEventListener('mouseout', e => { const b = e.target.closest('[data-bc-ln], .bc-p'); if (b && !b.contains(e.relatedTarget)) show(kept); }); }
`;
rep1(oldJs, newJs, 'legend js');

// ---- CSS (old focus rules replaced)
rep1('.bcv .bc-trend.bc-focus .ln{opacity:.12}\n', '', 'old focus css');
rep1('.bcv .bc-trend.bc-focus .ln.on{opacity:1;stroke-width:3.5}\n', `.bcv .bc-trend2 .bc-pl{fill:none;stroke:var(--chart-guide);stroke-width:1.25;opacity:.55;transition:opacity .15s}
.bcv .bc-trend2 .bc-phit{fill:none;stroke:transparent;stroke-width:10;cursor:pointer}
.bcv .bc-trend2 .bc-dot,.bcv .bc-trend2 .bc-val{display:none}
.bcv .bc-trend2 .bc-org{fill:none;stroke:var(--ink);stroke-width:2.5}
.bcv .bc-trend2 .bc-orgl{font-size:var(--fs-11);font-weight:var(--fw-semibold);fill:var(--ink)}
.bcv .bc-trend2.bc-focus .bc-pl{opacity:.18}
.bcv .bc-trend2.bc-focus .bc-org{opacity:.35}
.bcv .bc-trend2.bc-focus .bc-orgl{display:none}
.bcv .bc-trend2 .bc-p.on .bc-pl{stroke:var(--icon-blue);stroke-width:3;opacity:1}
.bcv .bc-trend2 .bc-p.on .bc-dot{display:block;fill:var(--surface);stroke:var(--icon-blue);stroke-width:2}
.bcv .bc-trend2 .bc-p.on .bc-val{display:block;font-size:var(--fs-11);font-weight:var(--fw-semibold);fill:var(--icon-blue)}
.bcv .bc-tkey{display:flex;align-items:center;flex-wrap:wrap;gap:16px;font-size:var(--fs-12);color:var(--muted)}
.bcv .bc-tkey>span{display:inline-flex;align-items:center;gap:6px}
.bcv .bc-tkey i{display:inline-block;width:18px;height:0;border-top:2.5px solid var(--ink)}
.bcv .bc-tkey i.bc-k-p{border-top:1.5px solid var(--chart-guide)}
.bcv .bc-follow{color:var(--icon-blue)}
.bcv .bc-tkey>.bc-follow[hidden]{display:none}
.bcv .bc-follow b{font-weight:var(--fw-semibold)}
.bcv .bc-plist{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:4px 12px}
.bcv .bc-plist button{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:6px 10px;border:1px solid transparent;border-radius:var(--r-8);background:none;color:var(--text);font:var(--fw-medium) var(--fs-12-5) var(--font);text-align:left;cursor:pointer}
.bcv .bc-plist button span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.bcv .bc-plist button b{font-weight:var(--fw-semibold);color:var(--muted)}
.bcv .bc-plist button:hover,.bcv .bc-plist button.on{background:var(--surface-2)}
.bcv .bc-plist button[aria-pressed="true"]{border-color:var(--icon-blue);color:var(--icon-blue)}
.bcv .bc-plist button[aria-pressed="true"] b{color:var(--icon-blue)}
`, 'new trend css');

fs.writeFileSync(F, h);
console.log('fix120 done: ' + nX + ' remove icons, trend redrawn');
