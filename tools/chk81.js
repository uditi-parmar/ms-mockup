// List every box inside a page that scrolls on its own (vertical or sideways), on every routed page.
// Usage: node tools/chk81.js [width]
const { chromium } = require('playwright'); const path = require('path');
const file = 'file://' + path.resolve(__dirname, '..', 'mms-home.html'); const W = +(process.argv[2] || 1600);
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: W, height: 900 } });
  await p.goto(file + '#home'); await p.waitForTimeout(300);
  const hs = await p.$$eval('a[data-fv]', a => [...new Set(a.map(x => x.dataset.fv))]); const out = [];
  for (const h of hs) { await p.evaluate(h => location.hash = h, h); await p.waitForTimeout(60);
    const r = await p.evaluate(() => { const root = [...document.querySelectorAll('main.view')].find(m => !m.hidden); if (!root) return [];
      const lb = e => e.id ? '#' + e.id : e.tagName.toLowerCase() + '.' + String(e.className).trim().split(/\s+/).join('.');
      return [...root.querySelectorAll('*')].filter(e => e.offsetParent && !e.closest('dialog')).map(e => { const s = getComputedStyle(e);
        const v = /auto|scroll/.test(s.overflowY) && e.scrollHeight > e.clientHeight + 2, x = /auto|scroll/.test(s.overflowX) && e.scrollWidth > e.clientWidth + 2;
        return v || x ? `${v ? 'V' : ''}${x ? 'X' : ''} ${lb(e)} ${e.scrollHeight}>${e.clientHeight}` : null; }).filter(Boolean); });
    if (r.length) out.push(h + ': ' + r.join(' | ')); }
  console.log(out.join('\n') || 'none'); console.log('pages', hs.length); await b.close(); })();
