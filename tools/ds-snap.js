// Style regression snapshot: for every routed view, a hash of each visible element's computed look (type, colours, borders,
// radius, shadow, spacing, size). Exact and stable, unlike screenshots. Light theme for all views, dark for a sample.
// Usage: node tools/ds-snap.js <file.html> <out.json> [width]   then   node tools/ds-snap.js --diff a.json b.json
const fs = require('fs'), path = require('path'), crypto = require('crypto');
if (process.argv[2] === '--diff') { const a = JSON.parse(fs.readFileSync(process.argv[3])), b = JSON.parse(fs.readFileSync(process.argv[4]));
  const d = Object.keys({ ...a, ...b }).filter(k => a[k] !== b[k]); console.log(JSON.stringify({ views: Object.keys(a).length, changed: d.length, list: d.slice(0, 60) })); process.exit(0); }
const { chromium } = require('playwright');
const file = 'file://' + path.resolve(process.argv[2]), out = process.argv[3], W = +(process.argv[4] || 1440);
const PROPS = ['font-family', 'font-size', 'font-weight', 'line-height', 'letter-spacing', 'color', 'background-color', 'border-top-color', 'border-top-width', 'border-bottom-color', 'border-bottom-width', 'border-left-color', 'border-left-width',
  'border-top-left-radius', 'border-bottom-right-radius', 'box-shadow', 'fill', 'stroke', 'opacity', 'padding-top', 'padding-right', 'padding-bottom', 'padding-left', 'margin-top', 'margin-bottom', 'height', 'width', 'display', 'gap', 'text-transform'];
(async () => {
  const b = await chromium.launch(); const res = {};
  for (const theme of ['light', 'dark']) {
    const p = await b.newPage({ viewport: { width: W, height: 900 }, colorScheme: theme, reducedMotion: 'reduce' });
    await p.goto(file + '#home'); await p.waitForTimeout(600); await p.evaluate(() => document.fonts.ready);
    if (theme === 'dark') await p.evaluate(() => document.documentElement.setAttribute('data-theme', 'dark'));
    let V = await p.evaluate(() => [...new Set(['home', ...[...document.querySelectorAll('a[href^="#"]')].map(a => a.getAttribute('href').slice(1)).filter(h => /^[a-z][\w-]*$/.test(h))])]);
    if (theme === 'dark') V = V.filter((v, i) => i % 6 === 0);
    for (const v of V) { await p.evaluate(v => location.hash = v, v); await p.waitForTimeout(150);
      const sig = await p.evaluate(P => { const o = []; for (const e of document.body.querySelectorAll('*')) { if (!e.getClientRects().length || e.id === 'toast') continue; const s = getComputedStyle(e); o.push(P.map(k => s.getPropertyValue(k)).join('|')); } return o.length + '\n' + o.join('\n'); }, PROPS);
      res[theme + ':' + v] = crypto.createHash('sha1').update(sig).digest('hex'); }
    await p.close();
  }
  fs.writeFileSync(out, JSON.stringify(res)); console.log('views', Object.keys(res).length); await b.close();
})();
