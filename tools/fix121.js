// fix121: Business Control Team.
// 1. Laundry Analytics Trend is made simple:
//    - the chart shows one line by default, the org average cost per room-night, with its value on every month;
//    - "Compare with" picks one property, drawn in blue next to the org line; the scale fits what is shown;
//    - below it, "Average by property" is a ranked bar list (cost per room-night, highest first) with the org
//      average marked; clicking a bar compares that property in the chart;
//    - the 5 properties with no laundry cost are one muted sentence.
//    Replaces the grey-lines chart from fix120. Same data as fix115 (read from that script).
// 2. Sidebar: "Business Control Team" is too long for one line, so its row grows to two neat lines instead of
//    spilling out of its 29px box.
const fs = require('fs');
const F = 'mms-home.html';
let h = fs.readFileSync(F, 'utf8');
if (h.includes('bc-trend3')) { console.log('fix121 already applied'); process.exit(1); }
const must = (c, m) => { if (!c) { console.error('fix121: ' + m); process.exit(2); } };
const rep1 = (a, b, l) => { must(h.split(a).length === 2, 'expected once: ' + l); h = h.replace(a, b); };
const esc = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

// ---- data from fix115
const src = fs.readFileSync('tools/fix115.js', 'utf8');
const a0 = src.indexOf('const AM = ['), a1 = src.indexOf('must(ANA.length === 21'), o0 = src.indexOf('const ORG = [');
must(a0 > 0 && a1 > a0 && o0 > 0, 'data in fix115');
const ctx = {};
new Function('ctx', "const TAP = 'Moustache Hostel Tapovan, Rishikesh', MLJC = 'Moustache Luxuria Jim Corbett';\n" + src.slice(a0, a1) + '\n' + src.slice(o0, src.indexOf('\n', o0)) + '\nctx.AM = AM; ctx.ANA = ANA; ctx.ORG = ORG;')(ctx);
const { AM, ANA, ORG } = ctx;
const drawn = ANA.filter(a => a[1].some(v => v)).sort((x, y) => (y[2] || 0) - (x[2] || 0));
const none = ANA.filter(a => !a[1].some(v => v)).map(a => a[0]);
must(drawn.length === 16 && none.length === 5, 'drawn ' + drawn.length);
const ORGAVG = 41.13;

// ---- new trend block
const maxAvg = drawn[0][2];
const DATA = { m: AM, org: ORG, p: drawn.map(([p, v, avg]) => ({ n: p, v, a: avg })) };
const block = `        <div class="bc-cmp"><label class="fld bc-nolbl"><span>Compare with</span><select data-bc-cmp aria-label="Compare with a property"><option value="">Compare with a property</option>${drawn.map(([p, , avg], k) => `<option value="${k}">${p} (₹ ${avg})</option>`).join('')}</select></label><div class="bc-tkey"><span><i class="bc-k-org"></i>Org average</span><span class="bc-k-sel" hidden><i class="bc-k-p"></i><b></b></span></div></div>\n`
  + `        <div class="bp-chw"><svg class="bp-ch bc-trend3" viewBox="0 0 900 290" role="img" aria-label="Laundry cost per room-night by month" data-bc-data="${esc(JSON.stringify(DATA))}"></svg></div>\n`
  + `        <div class="bc-bars"><div class="bc-bh"><h4>Average by property</h4><span class="mt-note">Cost per room-night, Jan to Dec 2026. Blue bars are above the org average. Click a property to compare it above.</span></div>\n`
  + `          <div class="bc-bl" style="--org:${(ORGAVG / maxAvg * 100).toFixed(2)}%">${drawn.map(([p, , avg], k) => `<button type="button" data-bc-ln="${k}" aria-pressed="false"><span class="bc-bn">${p}</span><span class="bc-bt"><i style="width:${(avg / maxAvg * 100).toFixed(2)}%"${avg > ORGAVG ? ' class="hi"' : ''}></i></span><b class="num">₹ ${avg}</b></button>`).join('')}<div class="bc-orgm"><span>Org ₹ ${ORGAVG}</span></div></div>\n`
  + `          <p class="mt-note bc-nocost">No laundry cost in this range: ${none.join(', ')}.</p></div>\n`;

const s0 = h.indexOf('        <div class="bc-tkey">');
const s1 = h.indexOf('<p class="mt-note bc-nocost">', s0); const s1e = h.indexOf('</p>\n', s1) + '</p>\n'.length;
must(s0 > 0 && s1 > s0 && h.slice(s0, s1e).includes('bc-trend2'), 'old trend block');
h = h.slice(0, s0) + block + h.slice(s1e);
rep1('<h3>Trend</h3><p class="mt-note">Hover or tap a point for the figures behind it.</p>', '<h3>Trend</h3><p class="mt-note">Org laundry cost per room-night each month. Pick a property to compare it with the org.</p>', 'trend note');

// ---- behaviour
const j0 = h.indexOf("  if (a) { const svg = a.querySelector('.bc-trend2')");
const j1 = h.indexOf('\n', h.indexOf("show(kept); }); }", j0)) + 1;
must(j0 > 0 && j1 > j0, 'old trend js');
const js = `  if (a) { const svg = a.querySelector('.bc-trend3'), D = JSON.parse(svg.dataset.bcData), sel = a.querySelector('[data-bc-cmp]'), key = a.querySelector('.bc-k-sel');
    const W = 900, L = 56, R = 870, T = 30, B = 250, X = i => L + (R - L) * i / 11;
    const nice = v => { const s = v <= 100 ? 25 : v <= 300 ? 50 : 100; return Math.max(s * 4, Math.ceil(v / s) * s); };
    const draw = k => { const p = k === '' ? null : D.p[+k], hi = nice(Math.max(...D.org, ...(p ? p.v.filter(x => x != null) : [0]))), Y = v => T + (hi - v) / hi * (B - T);
      let g = ''; for (let i = 0; i <= 4; i++) { const t = hi * i / 4; g += '<line class="grid' + (i ? '' : ' zero') + '" x1="' + L + '" x2="' + R + '" y1="' + Y(t).toFixed(1) + '" y2="' + Y(t).toFixed(1) + '"/><text class="ax" x="' + (L - 8) + '" y="' + (Y(t) + 4).toFixed(1) + '" text-anchor="end">₹' + Math.round(t) + '</text>'; }
      D.m.forEach((m, i) => g += '<text class="ax" x="' + X(i).toFixed(1) + '" y="' + (B + 22) + '" text-anchor="middle">' + m + '</text>');
      const line = (v, c, up) => { let d = '', pen = false, pts = ''; v.forEach((x, i) => { if (x == null) { pen = false; return; } d += (pen ? 'L' : 'M') + X(i).toFixed(1) + ' ' + Y(x).toFixed(1); pen = true;
        pts += '<circle class="bc-dot ' + c + '" cx="' + X(i).toFixed(1) + '" cy="' + Y(x).toFixed(1) + '" r="3.5"/><text class="bc-val ' + c + '" x="' + X(i).toFixed(1) + '" y="' + (Y(x) + (up ? -10 : 18)).toFixed(1) + '" text-anchor="middle">₹' + Math.round(x) + '</text>'; });
        return '<path class="bc-line ' + c + '" d="' + d + '"/>' + pts; };
      if (p) g += line(p.v, 'p', true);
      g += line(D.org, 'o', true);
      D.m.forEach((m, i) => { const t = [m, 'Org average: ₹ ' + D.org[i]]; if (p) t.push(p.n + ': ' + (p.v[i] == null ? 'no data' : '₹ ' + p.v[i])); g += '<rect class="hit" x="' + (X(i) - 30).toFixed(1) + '" y="' + T + '" width="60" height="' + (B - T) + '" tabindex="0" data-tip="' + t.join('|').replace(/&/g, '&amp;').replace(/"/g, '&quot;') + '"/>'; });
      svg.innerHTML = g;
      if (p) { const ol = svg.querySelectorAll('.bc-val.o'), pl = svg.querySelectorAll('.bc-val.p'); let j = 0;
        p.v.forEach((pv, i) => { if (pv == null) return; const ot = ol[i], pt = pl[j++], ov = D.org[i];
          if (Math.round(pv) === Math.round(ov)) { ot.remove(); return; }
          if (pv > ov) { if (Y(ov) + 18 <= B - 6) ot.setAttribute('y', (Y(ov) + 18).toFixed(1)); else ot.remove(); }
          else { pt.setAttribute('y', (Y(pv) + 18 <= B - 6 ? Y(pv) + 18 : Y(pv) - 10).toFixed(1)); } }); }
      key.hidden = !p; if (p) key.querySelector('b').textContent = p.n;
      a.querySelectorAll('[data-bc-ln]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.bcLn === k))); };
    sel.addEventListener('change', () => draw(sel.value));
    a.addEventListener('click', e => { const b = e.target.closest('[data-bc-ln]'); if (!b) return; const k = b.getAttribute('aria-pressed') === 'true' ? '' : b.dataset.bcLn; sel.value = k; draw(k); svg.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); });
    draw(''); }
`;
h = h.slice(0, j0) + js + h.slice(j1);

// ---- CSS: drop fix120 trend rules, add the new ones
const before = h.length;
h = h.replace(/^\.bcv (\.bc-trend2|\.bc-tkey|\.bc-follow|\.bc-plist)[^\n]*\n/gm, '');
must(before - h.length > 500, 'old trend css');
const css = `.bcv .bc-cmp{display:flex;align-items:center;flex-wrap:wrap;gap:16px}
.bcv .bc-cmp select{min-width:300px}
.bcv .bc-tkey{display:flex;align-items:center;flex-wrap:wrap;gap:16px;font-size:var(--fs-12-5);color:var(--text)}
.bcv .bc-tkey>span{display:inline-flex;align-items:center;gap:6px}
.bcv .bc-tkey>span[hidden]{display:none}
.bcv .bc-tkey b{font-weight:var(--fw-semibold);color:var(--icon-blue)}
.bcv .bc-tkey i{display:inline-block;width:18px;height:0;border-top:3px solid var(--ink);border-radius:var(--r-2)}
.bcv .bc-tkey i.bc-k-p{border-top-color:var(--icon-blue)}
.bcv .bc-trend3 .bc-line{fill:none;stroke-width:3;stroke-linejoin:round;stroke-linecap:round}
.bcv .bc-trend3 .bc-line.o{stroke:var(--ink)}
.bcv .bc-trend3 .bc-line.p{stroke:var(--icon-blue)}
.bcv .bc-trend3 .bc-dot{fill:var(--surface);stroke-width:2}
.bcv .bc-trend3 .bc-dot.o{stroke:var(--ink)}
.bcv .bc-trend3 .bc-dot.p{stroke:var(--icon-blue)}
.bcv .bc-trend3 .bc-val{font-size:var(--fs-11);font-weight:var(--fw-semibold)}
.bcv .bc-trend3 .bc-val.o{fill:var(--ink)}
.bcv .bc-trend3 .bc-val.p{fill:var(--icon-blue)}
.bcv .bc-bars{display:flex;flex-direction:column;gap:10px;padding-top:14px;border-top:1px solid var(--border)}
.bcv .bc-bh{display:flex;align-items:baseline;flex-wrap:wrap;gap:4px 12px}
.bcv .bc-bh h4{margin:0;font-size:var(--fs-13-5);font-weight:var(--fw-semibold);color:var(--ink)}
.bcv .bc-bh .mt-note{margin:0}
.bcv .bc-bl{position:relative;display:flex;flex-direction:column;gap:2px;padding-top:16px;--name:210px;--val:76px}
.bcv .bc-bl button{display:grid;grid-template-columns:var(--name) minmax(0,1fr) var(--val);align-items:center;gap:12px;padding:5px 8px;border:1px solid transparent;border-radius:var(--r-8);background:none;color:var(--text);font:var(--fw-medium) var(--fs-12-5) var(--font);text-align:left;cursor:pointer}
.bcv .bc-bl button:hover{background:var(--surface-2)}
.bcv .bc-bl button[aria-pressed="true"]{border-color:var(--icon-blue);background:var(--pale)}
.bcv .bc-bn{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.bcv .bc-bt{position:relative;height:10px;border-radius:var(--r-4);background:var(--surface-2)}
.bcv .bc-bt i{position:absolute;left:0;top:0;bottom:0;border-radius:var(--r-4);background:var(--chart-guide)}
.bcv .bc-bt i.hi{background:var(--icon-blue)}
.bcv .bc-bl button[aria-pressed="true"] .bc-bt i{background:var(--icon-blue)}
.bcv .bc-bl b{text-align:right;font-weight:var(--fw-semibold);color:var(--ink)}
.bcv .bc-orgm{position:absolute;top:0;bottom:0;left:calc(8px + var(--name) + 12px + (100% - 16px - var(--name) - var(--val) - 24px) * var(--org-f, 0));pointer-events:none}
`;
// the org marker: position from the --org percentage of the bar track
const css2 = css.replace("left:calc(8px + var(--name) + 12px + (100% - 16px - var(--name) - var(--val) - 24px) * var(--org-f, 0));pointer-events:none}", "left:calc(8px + var(--name) + 12px);right:calc(8px + var(--val) + 12px);pointer-events:none}\n.bcv .bc-orgm span{position:absolute;left:var(--org);top:0;bottom:0;line-height:1;border-left:2px dashed var(--ink);padding-left:4px;font-size:var(--fs-11);font-weight:var(--fw-semibold);color:var(--ink);white-space:nowrap}");
const anchor = '.bcv .bc-ncez{';
must(h.split(anchor).length === 2, 'css anchor');
h = h.replace(anchor, css2 + anchor);

// ---- 2. sidebar row for the long name
rep1('.bcv .bc-cmp{display:flex', `.nav a.parent[data-view="bc"]{height:auto;min-height:32px;padding-top:6px;padding-bottom:6px;line-height:1.25}
.nav a.parent[data-view="bc"] svg{flex:none}
.bcv .bc-cmp{display:flex`, 'nav css');

fs.writeFileSync(F, h);
console.log('fix121 done');
