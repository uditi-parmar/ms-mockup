// fix123: Laundry Analytics Trend chart works like live MS (screen recording 7 Dec 2026).
// - Every property with laundry cost is a line in its own colour, drawn faint.
// - Pointing at the chart picks the nearest property point: that line comes forward (thick, with dots), a dashed
//   guide marks the month, the month label goes bold, and a card shows the property, month, the figure, laundry
//   cost, items given, room-nights (with source), cost per room-night, its rank among properties that month, and
//   the sum behind cost per room-night.
// - The legend names (with colour dots) follow one property on click; the 5 with no cost are listed muted.
// - The measure switch works: cost per room-night, total cost, items given.
// Figures are the live laundry-analytics data read on 7 Dec 2026 (look-only). December is still running on live,
// so its figures differ slightly from the Property x Month table captured earlier.
// Replaces the org-average / compare chart and the "Average by property" bars from fix121.
const fs = require('fs');
const F = 'mms-home.html';
let h = fs.readFileSync(F, 'utf8');
if (h.includes('bc-trend4')) { console.log('fix123 already applied'); process.exit(1); }
const must = (c, m) => { if (!c) { console.error('fix123: ' + m); process.exit(2); } };
const rep1 = (a, b, l) => { must(h.split(a).length === 2, 'expected once: ' + l); h = h.replace(a, b); };
const esc = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

// given,cost,room-nights,source(e=eZee,n=none),cost per room-night (N = none), Jan..Dec 2026
const NAMES = ['Goa Luxuria', 'Gokarna Luxuria', 'Head Office', 'Jaipur Hostel', 'Jawai Luxuria', 'Kings Abode Ranakpur', 'Koksar Luxuria', 'Mcleodganj Select', 'Moustache Hostel Tapovan, Rishikesh', 'Moustache Luxuria Jim Corbett', 'Mussoorie Select', 'Nainital Select', 'Ranthambore', 'Rishikesh Luxuria', 'Rishikesh Riverside', 'Rishikesh Select', 'Rishikesh Select Mohanchatti', 'Sisodia Bagh', 'Udaipur Luxuria', 'Udaipur Select Haridasji', 'Udaipur Verandah'];
const LIVE = `0,0,0,n,N;0,0,44,e,0;0,0,1462,e,0;0,0,1666,e,0;147,1734,1731,e,1;4182,49866,1582,e,31.52;3785,45179,1469,e,30.75;3811,45819,1417,e,32.34;3627,43052,1323,e,32.54;3879,45852,1148,e,39.94;5050,56893,1405,e,40.49;1069,12059,1164,e,10.36
0,0,0,n,N;0,0,0,n,N;0,0,0,n,N;0,0,0,n,N;0,0,0,n,N;0,0,0,n,N;0,0,0,n,N;0,0,0,n,N;0,0,0,n,N;666,15668,82,e,191.07;2103,54957,203,e,270.72;327,8997,390,e,23.07
0,0,0,n,N;0,0,0,n,N;0,0,0,n,N;0,0,0,n,N;0,0,0,n,N;0,0,0,n,N;0,0,0,n,N;0,0,0,n,N;0,0,0,n,N;0,0,0,n,N;0,0,0,n,N;0,0,0,n,N
0,0,4,e,0;0,0,95,e,0;0,0,1516,e,0;0,0,1485,e,0;0,0,1442,e,0;5017,52822,1429,e,36.96;6494,67636,1346,e,50.25;5840,61287,1359,e,45.1;6563,68343,1378,e,49.6;6604,69151,1283,e,53.9;6021,62745,1244,e,50.44;210,2213,1122,e,1.97
0,0,0,n,N;0,0,1,e,0;0,0,215,e,0;0,0,169,e,0;0,0,150,e,0;95,2475,178,e,13.9;1937,52850,219,e,241.32;1947,55420,219,e,253.06;2396,69980,240,e,291.58;1869,53780,178,e,302.13;2008,56125,221,e,253.96;301,8100,83,e,97.59
0,0,0,n,N;0,0,0,n,N;0,0,0,n,N;0,0,0,n,N;0,0,0,n,N;0,0,0,n,N;0,0,0,n,N;0,0,0,n,N;0,0,166,e,0;0,0,184,e,0;384,3063,446,e,6.87;226,1919,84,e,22.85
0,0,0,n,N;0,0,0,n,N;0,0,99,e,0;0,0,498,e,0;0,0,722,e,0;0,0,685,e,0;0,0,318,e,0;0,0,193,e,0;0,0,360,e,0;0,0,494,e,0;0,0,400,e,0;0,0,189,e,0
0,0,0,n,N;0,0,4,e,0;0,0,251,e,0;0,0,356,e,0;0,0,503,e,0;2890,43384,473,e,91.72;2004,29748,333,e,89.33;1819,27834,252,e,110.45;1694,23941,326,e,73.44;2193,32258,328,e,98.35;1800,29122,353,e,82.5;428,6634,187,e,35.48
0,0,0,n,N;0,0,0,n,N;0,0,0,n,N;0,0,0,n,N;0,0,0,n,N;0,0,0,n,N;0,0,0,n,N;0,0,0,n,N;0,0,0,n,N;0,0,0,n,N;0,0,0,n,N;0,0,0,n,N
0,0,0,n,N;0,0,0,n,N;0,0,0,n,N;0,0,0,n,N;0,0,0,n,N;0,0,0,n,N;0,0,0,n,N;0,0,0,n,N;0,0,0,n,N;0,0,0,n,N;0,0,0,n,N;0,0,24,e,0
0,0,0,n,N;0,0,6,e,0;0,0,694,e,0;0,0,674,e,0;193,2354,798,e,2.95;7660,92335,708,e,130.42;4905,56551,433,e,130.6;4298,51383,392,e,131.08;3843,48601,286,e,169.93;4001,47611,322,e,147.86;4117,51207,447,e,114.56;1071,12554,163,e,77.02
0,0,0,n,N;0,0,6,e,0;0,0,420,e,0;0,0,476,e,0;119,1748,527,e,3.32;4007,62523,531,e,117.75;3462,54196,482,e,112.44;2946,46846,368,e,127.3;2829,46326,424,e,109.26;2939,48945,470,e,104.14;2716,42795,534,e,80.14;589,9073,406,e,22.35
0,0,0,n,N;0,0,3,e,0;0,0,132,e,0;0,0,160,e,0;29,337,109,e,3.09;647,6704,110,e,60.95;662,7888,85,e,92.8;887,9803,142,e,69.04;766,8897,112,e,79.44;862,10513,122,e,86.17;974,11383,134,e,84.95;234,2968,85,e,34.92
0,0,0,n,N;0,0,0,n,N;0,0,0,n,N;0,0,20,e,0;0,0,225,e,0;4491,48246,554,e,87.09;0,0,43,e,0;0,0,13,e,0;0,0,0,n,N;0,0,2,e,0;0,0,0,n,N;0,0,0,n,N
0,0,0,n,N;0,0,7,e,0;0,0,372,e,0;0,0,404,e,0;0,0,424,e,0;1912,35075,400,e,87.69;1966,35780,349,e,102.52;1574,30467,287,e,106.16;1991,38414,353,e,108.82;1891,38066,371,e,102.6;1681,31520,377,e,83.61;285,5397,235,e,22.97
0,0,0,n,N;0,0,2,e,0;0,0,405,e,0;0,0,452,e,0;0,0,683,e,0;2542,25536,594,e,42.99;1799,25380,297,e,85.45;789,8554,152,e,56.28;1356,13757,250,e,55.03;2025,20532,424,e,48.42;2138,21659,471,e,45.99;338,3491,149,e,23.43
0,0,0,n,N;0,0,0,n,N;0,0,0,n,N;0,0,0,n,N;0,0,91,e,0;0,0,249,e,0;0,0,199,e,0;0,0,120,e,0;0,0,203,e,0;0,0,258,e,0;0,0,319,e,0;0,0,84,e,0
0,0,0,n,N;0,0,0,n,N;0,0,0,n,N;0,0,0,n,N;0,0,0,n,N;0,0,0,n,N;0,0,0,n,N;0,0,0,n,N;708,22109,40,e,552.73;945,24502,102,e,240.22;1702,35365,251,e,140.9;360,7666,172,e,44.57
0,0,0,n,N;0,0,3,e,0;0,0,234,e,0;0,0,215,e,0;0,0,184,e,0;1934,22947,191,e,120.14;1774,21641,195,e,110.98;1766,21280,200,e,106.4;1800,19854,203,e,97.8;2187,24608,213,e,115.53;2029,22575,217,e,104.03;601,6436,178,e,36.16
0,0,0,n,N;0,0,37,e,0;0,0,678,e,0;0,0,378,e,0;221,2046,510,e,4.01;2850,25588,383,e,66.81;2614,22750,362,e,62.85;2901,24366,450,e,54.15;2768,22843,450,e,50.76;2421,20832,435,e,47.89;3012,26287,615,e,42.74;328,2720,412,e,6.6
0,0,0,n,N;0,0,16,e,0;0,0,546,e,0;0,0,392,e,0;0,0,382,e,0;3154,29163,365,e,79.9;3300,28954,424,e,68.29;2625,25207,374,e,67.4;2608,23683,376,e,62.99;2723,23598,400,e,59;2861,25221,478,e,52.76;643,5563,396,e,14.05`;
const rows = LIVE.split('\n');
must(rows.length === 21, 'rows');
const P = rows.map((line, i) => ({ n: NAMES[i], r: line.split(';').map(c => { const [g, co, rn, s, cpr] = c.split(','); return [+g, +co, +rn, s, cpr === 'N' ? null : +cpr]; }) }));
P.forEach(p => must(p.r.length === 12, 'months ' + p.n));
const drawn = P.filter(p => p.r.some(r => r[1] > 0));
const none = P.filter(p => !p.r.some(r => r[1] > 0)).map(p => p.n);
must(drawn.length === 16 && none.length === 5, `drawn ${drawn.length} none ${none.length}`);
const DATA = { m: ['Jan 26', 'Feb 26', 'Mar 26', 'Apr 26', 'May 26', 'Jun 26', 'Jul 26', 'Aug 26', 'Sept 26', 'Oct 26', 'Nov 26', 'Dec 26'], p: drawn.map(p => ({ n: p.n, r: p.r })) };

// ---- markup
const block = `        <div class="bc-tw"><svg class="bp-ch bc-trend4" viewBox="0 0 900 290" role="img" aria-label="Laundry trend by property and month" data-bc-data="${esc(JSON.stringify(DATA))}"></svg><div class="bc-tip" hidden></div></div>\n`
  + `        <p class="mt-note">16 of 21 properties drawn · 5 have no laundry cost in this range. Click a name to follow one property.</p>\n`
  + `        <div class="bc-lg4">${drawn.map((p, k) => `<button type="button" data-bc-ln="${k}" aria-pressed="false" style="--c:var(--series-${k + 1})"><i></i>${p.n}</button>`).join('')}${none.map(n => `<span class="bc-nocost">${n} · no cost</span>`).join('')}</div>\n`;
const v0 = h.indexOf('id="view-bc-lana"');
const s0 = h.indexOf('        <div class="bc-cmp">', v0);
const sN = h.indexOf('<p class="mt-note bc-nocost">', s0); const s1 = h.indexOf('</p></div>\n', sN) + '</p></div>\n'.length;
must(v0 > 0 && s0 > v0 && sN > s0 && s1 > sN && h.slice(s0, s1).includes('bc-trend3'), 'old trend block');
h = h.slice(0, s0) + block + h.slice(s1);
rep1('<h3>Trend</h3><p class="mt-note">Org laundry cost per room-night each month. Pick a property to compare it with the org.</p></div><div class="hlp-ctl"><div class="pp-seg opx-seg fn-seg bc-seg" role="group" aria-label="Trend measure"><button type="button" class="on" aria-pressed="true">₹ / room-night</button><button type="button" aria-pressed="false" data-say="Only the ₹ / room-night trend was captured from live.">Total cost</button><button type="button" aria-pressed="false" data-say="Only the ₹ / room-night trend was captured from live.">Items given</button></div>',
  '<h3>Trend</h3><p class="mt-note">Hover or tap a point for the figures behind it.</p></div><div class="hlp-ctl"><div class="pp-seg opx-seg fn-seg bc-seg" role="group" aria-label="Trend measure" data-bc-meas><button type="button" class="on" aria-pressed="true" data-m="cpr">₹ / room-night</button><button type="button" aria-pressed="false" data-m="cost">Total cost</button><button type="button" aria-pressed="false" data-m="given">Items given</button></div>', 'trend header');

// ---- behaviour
const j0 = h.indexOf("  if (a) { const svg = a.querySelector('.bc-trend3')");
const j1 = h.indexOf("draw(''); }\n", j0) + "draw(''); }\n".length;
must(j0 > 0 && j1 > j0, 'old trend js');
const js = `  if (a) { const box = a.querySelector('.bc-tw'), svg = box.querySelector('svg'), tip = box.querySelector('.bc-tip'), D = JSON.parse(svg.dataset.bcData);
    const L = 58, R = 880, T = 16, B = 252, X = i => L + (R - L) * i / 11, NS = 'http://www.w3.org/2000/svg';
    const inr = n => Number(n).toLocaleString('en-IN'), ord = n => n + (n % 100 > 10 && n % 100 < 14 ? 'th' : ({ 1: 'st', 2: 'nd', 3: 'rd' })[n % 10] || 'th');
    let meas = 'cpr', kept = null, hi = 1, Y = v => B;
    const val = (p, i) => { const r = p.r[i]; if (meas === 'cpr') return r[4]; if (r[3] === 'n' && !r[1]) return null; return meas === 'cost' ? r[1] : r[0]; };
    const fmt = v => meas === 'given' ? inr(Math.round(v)) : '₹' + inr(Math.round(v));
    let step = 1, nt = 4; const nice = v => { const raw = v / 4, mag = Math.pow(10, Math.floor(Math.log10(raw || 1))); step = [1, 2, 2.5, 5, 10].map(x => x * mag).find(x => x >= raw); nt = Math.max(1, Math.ceil(v / step)); return step * nt; };
    const draw = () => { hi = nice(Math.max(1, ...D.p.flatMap((p, k) => p.r.map((r, i) => val(p, i) || 0)))); Y = v => T + (hi - v) / hi * (B - T);
      let g = ''; for (let i = 0; i <= nt; i++) { const t = step * i; g += '<line class="grid' + (i ? '' : ' zero') + '" x1="' + L + '" x2="' + R + '" y1="' + Y(t).toFixed(1) + '" y2="' + Y(t).toFixed(1) + '"/><text class="ax" x="' + (L - 8) + '" y="' + (Y(t) + 4).toFixed(1) + '" text-anchor="end">' + fmt(t) + '</text>'; }
      D.m.forEach((m, i) => g += '<line class="bc-vg" x1="' + X(i).toFixed(1) + '" x2="' + X(i).toFixed(1) + '" y1="' + T + '" y2="' + B + '"/><text class="ax bc-mx" data-i="' + i + '" x="' + X(i).toFixed(1) + '" y="' + (B + 22) + '" text-anchor="middle">' + m + '</text>');
      g += '<line class="bc-guide" y1="' + T + '" y2="' + B + '" x1="0" x2="0" visibility="hidden"/>';
      D.p.forEach((p, k) => { let d = '', pen = false, dots = ''; p.r.forEach((r, i) => { const v = val(p, i); if (v == null) { pen = false; return; } d += (pen ? 'L' : 'M') + X(i).toFixed(1) + ' ' + Y(v).toFixed(1); pen = true; dots += '<circle class="bc-sd" cx="' + X(i).toFixed(1) + '" cy="' + Y(v).toFixed(1) + '" r="3"/>'; });
        g += '<g class="bc-s" data-k="' + k + '" style="--c:var(--series-' + (k + 1) + ')"><path class="bc-sl" d="' + d + '"/>' + dots + '</g>'; });
      g += '<circle class="bc-ring" r="7" visibility="hidden"/>';
      svg.innerHTML = g; light(kept, null); };
    const light = (k, i) => { svg.classList.toggle('bc-hov', k != null); svg.querySelectorAll('.bc-s').forEach(s => { const on = s.dataset.k === String(k); s.classList.toggle('on', on); if (on) svg.insertBefore(s, svg.querySelector('.bc-ring')); });
      const gd = svg.querySelector('.bc-guide'), rg = svg.querySelector('.bc-ring'); svg.querySelectorAll('.bc-mx').forEach(t => t.classList.toggle('on', i != null && t.dataset.i === String(i)));
      if (k == null || i == null || val(D.p[k], i) == null) { gd.setAttribute('visibility', 'hidden'); rg.setAttribute('visibility', 'hidden'); tip.hidden = true; return; }
      const p = D.p[k], v = val(p, i), x = X(i), y = Y(v); gd.setAttribute('x1', x); gd.setAttribute('x2', x); gd.setAttribute('visibility', 'visible');
      rg.setAttribute('cx', x); rg.setAttribute('cy', y); rg.style.stroke = 'var(--series-' + (k + 1) + ')'; rg.setAttribute('visibility', 'visible');
      const r = p.r[i], vals = D.p.map(q => val(q, i)).filter(z => z != null && z > 0), rank = v > 0 ? vals.filter(z => z > v).length + 1 : 0;
      const head = meas === 'cpr' ? '<b>' + (r[4] == null ? '-' : '₹ ' + r[4]) + '</b> per room-night' : meas === 'cost' ? '<b>₹ ' + inr(r[1]) + '</b> laundry cost' : '<b>' + inr(r[0]) + '</b> items given';
      tip.innerHTML = '<div class="bc-th"><i style="background:var(--series-' + (k + 1) + ')"></i><b>' + p.n + '</b></div><small>' + D.m[i] + '</small><div class="bc-tv">' + head + '</div>'
        + '<dl><dt>Laundry cost</dt><dd>₹ ' + inr(r[1]) + '</dd><dt>Items given</dt><dd>' + inr(r[0]) + '</dd><dt>Room-nights</dt><dd>' + (r[3] === 'n' ? '-' : inr(r[2]) + ' <span>(eZee)</span>') + '</dd><dt>₹ / room-night</dt><dd>' + (r[4] == null ? '-' : '₹ ' + r[4]) + '</dd></dl>'
        + (rank ? '<p>' + ord(rank) + ' highest of ' + vals.length + ' properties this month' + (rank === 1 && meas !== 'given' ? ' · most expensive' : '') + '</p>' : '')
        + (r[4] != null && r[2] ? '<p>= ₹ ' + inr(r[1]) + ' ÷ ' + inr(r[2]) + ' room-nights</p>' : '');
      tip.hidden = false; const bw = box.clientWidth, bh = box.clientHeight, sc = svg.clientWidth / 900, tw = tip.offsetWidth, th = tip.offsetHeight;
      let lx = x * sc + 16; if (lx + tw > bw) lx = x * sc - 16 - tw; tip.style.left = Math.max(0, lx) + 'px'; tip.style.top = Math.min(Math.max(0, y * sc - th / 2), Math.max(0, bh - th)) + 'px'; };
    const pick = e => { const pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY; const q = pt.matrixTransform(svg.getScreenCTM().inverse());
      const i = Math.max(0, Math.min(11, Math.round((q.x - L) / (R - L) * 11))); let best = null, bd = 1e9;
      D.p.forEach((p, k) => { if (kept != null && k !== kept) return; const v = val(p, i); if (v == null) return; const dd = Math.abs(Y(v) - q.y); if (dd < bd) { bd = dd; best = k; } });
      light(best, best == null ? null : i); };
    svg.addEventListener('pointermove', pick); svg.addEventListener('pointerdown', pick);
    box.addEventListener('pointerleave', () => light(kept, null));
    a.addEventListener('click', e => { const m = e.target.closest('[data-bc-meas] > button'); if (m) { meas = m.dataset.m; m.parentElement.querySelectorAll('button').forEach(b => { b.classList.toggle('on', b === m); b.setAttribute('aria-pressed', String(b === m)); }); draw(); return; }
      const b = e.target.closest('[data-bc-ln]'); if (!b) return; const k = +b.dataset.bcLn; kept = kept === k ? null : k;
      a.querySelectorAll('[data-bc-ln]').forEach(x => x.setAttribute('aria-pressed', String(+x.dataset.bcLn === kept))); light(kept, null); });
    a.addEventListener('mouseover', e => { const b = e.target.closest('[data-bc-ln]'); if (b) light(+b.dataset.bcLn, null); });
    a.addEventListener('mouseout', e => { const b = e.target.closest('[data-bc-ln]'); if (b && !b.contains(e.relatedTarget)) light(kept, null); });
    draw(); }
`;
h = h.slice(0, j0) + js + h.slice(j1);

// ---- CSS: drop fix121 trend rules, add the new ones and 16 series colours
const before = h.length;
h = h.replace(/^\.bcv \.bc-(cmp|tkey|trend3|bars|bh|bl|bn|bt|orgm)\b[^\n]*\n/gm, '');
must(before - h.length > 2000, 'old trend css');
const series = Array.from({ length: 16 }, (_, k) => `--series-${k + 1}:hsl(${Math.round((k * 137.508 + 250) % 360)} 68% 50%)`).join(';');
const css = `.bcv{${series}}
.bcv .bc-tw{position:relative}
.bcv .bc-trend4{touch-action:none}
.bcv .bc-trend4 .bc-vg{stroke:var(--chart-grid);stroke-width:1}
.bcv .bc-trend4 .bc-mx.on{fill:var(--ink);font-weight:var(--fw-bold)}
.bcv .bc-trend4 .bc-sl{fill:none;stroke:var(--c);stroke-width:2;stroke-linejoin:round;opacity:.55;transition:opacity .12s}
.bcv .bc-trend4 .bc-sd{fill:var(--c);opacity:.55}
.bcv .bc-trend4.bc-hov .bc-sl,.bcv .bc-trend4.bc-hov .bc-sd{opacity:.14}
.bcv .bc-trend4 .bc-s.on .bc-sl{opacity:1;stroke-width:3.5}
.bcv .bc-trend4 .bc-s.on .bc-sd{opacity:1;r:4}
.bcv .bc-trend4 .bc-guide{stroke:var(--chart-axis);stroke-width:1;stroke-dasharray:4 4}
.bcv .bc-trend4 .bc-ring{fill:var(--surface);stroke-width:3}
.bcv .bc-tip{position:absolute;z-index:3;width:270px;padding:12px 14px;border:1px solid var(--border);border-radius:var(--r-12);background:var(--surface);box-shadow:var(--shadow-pop);font-size:var(--fs-12-5);color:var(--text);pointer-events:none}
.bcv .bc-tip[hidden]{display:none}
.bcv .bc-th{display:flex;align-items:center;gap:8px}
.bcv .bc-th i{width:10px;height:10px;border-radius:var(--r-6)}
.bcv .bc-th b{font-weight:var(--fw-bold);color:var(--ink)}
.bcv .bc-tip>small{display:block;margin:2px 0 6px;color:var(--muted);font-size:var(--fs-12)}
.bcv .bc-tv{padding-bottom:8px;margin-bottom:8px;border-bottom:1px solid var(--border);color:var(--muted)}
.bcv .bc-tv b{font-size:var(--fs-15);font-weight:var(--fw-bold);color:var(--ink)}
.bcv .bc-tip dl{display:grid;grid-template-columns:1fr auto;gap:4px 12px;margin:0;padding-bottom:8px;border-bottom:1px solid var(--border)}
.bcv .bc-tip dt{color:var(--muted)}
.bcv .bc-tip dd{margin:0;text-align:right;color:var(--ink);font-variant-numeric:tabular-nums}
.bcv .bc-tip dd span{color:var(--muted)}
.bcv .bc-tip p{margin:6px 0 0;color:var(--muted);font-size:var(--fs-12)}
.bcv .bc-lg4{display:flex;flex-wrap:wrap;gap:4px 6px;font-size:var(--fs-12-5)}
.bcv .bc-lg4 button{display:inline-flex;align-items:center;gap:6px;padding:3px 8px;border:1px solid transparent;border-radius:var(--r-8);background:none;color:var(--text);font:inherit;cursor:pointer}
.bcv .bc-lg4 button i{width:9px;height:9px;border-radius:var(--r-6);background:var(--c)}
.bcv .bc-lg4 button:hover{background:var(--surface-2)}
.bcv .bc-lg4 button[aria-pressed="true"]{border-color:var(--c);color:var(--ink)}
.bcv .bc-lg4 .bc-nocost{padding:3px 8px}
`;
const anchor = '.bcv .bc-ncez{';
must(h.split(anchor).length === 2, 'css anchor');
h = h.replace(anchor, css + anchor);

fs.writeFileSync(F, h);
console.log('fix123 done: ' + drawn.length + ' lines');
