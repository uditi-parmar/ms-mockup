const { chromium } = require('playwright'); const path = require('path');
const PROPS = ['font-family','font-size','font-weight','line-height','letter-spacing','color','background-color','border-top-color','border-top-width','border-bottom-color','border-bottom-width','border-left-color','border-left-width','border-top-left-radius','border-bottom-right-radius','box-shadow','fill','stroke','opacity','padding-top','padding-right','padding-bottom','padding-left','margin-top','margin-bottom','height','width','display','gap','text-transform'];
(async () => { const b = await chromium.launch(); const [A, B, ...views] = process.argv.slice(2);
  for (const v of views) { const sig = [];
    for (const f of [A, B]) { const p = await b.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' }); await p.goto('file://' + path.resolve(f) + '#home'); await p.waitForTimeout(500); await p.evaluate(v => location.hash = v, v); await p.waitForTimeout(200);
      sig.push(await p.evaluate(P => { const o = []; for (const e of document.body.querySelectorAll('*')) { if (!e.getClientRects().length || e.id === 'toast') continue; const s = getComputedStyle(e); o.push([e.tagName + '.' + (e.getAttribute('class') || '') + '#' + e.id, ...P.map(k => s.getPropertyValue(k))]); } return o; }, PROPS)); await p.close(); }
    const [x, y] = sig; const seen = new Set(); let n = 0; console.log('==', v, x.length, y.length);
    for (let i = 0; i < Math.min(x.length, y.length); i++) for (let k = 1; k < x[i].length; k++) if (x[i][k] !== y[i][k]) { n++; const key = x[i][0].slice(0, 40) + PROPS[k - 1]; if (!seen.has(key) && seen.size < 6) { seen.add(key); console.log(' ', x[i][0].slice(0, 60), PROPS[k - 1], ':', x[i][k].slice(0, 60), '->', y[i][k].slice(0, 60)); } }
    console.log('  diffs', n); }
  await b.close(); })();
