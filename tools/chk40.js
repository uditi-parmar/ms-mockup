// Check the six Maintenance views at 1600px: no horizontal page scroll, no console errors, screenshots.
const { chromium } = require('playwright');
const path = require('path');
const file = 'file://' + path.resolve(__dirname, '..', 'mms-home.html');
const out = process.argv[2] || __dirname;
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
  const errs = [];
  p.on('pageerror', e => errs.push(e.message));
  p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  const res = {};
  for (const v of ['mt-overview', 'mt-requests', 'mt-hlp', 'mt-hlp-budget', 'mt-prev', 'mt-spend', 'mt-hlp-read', 'home']) {
    await p.goto(file + '#' + v); await p.waitForTimeout(400);
    res[v] = await p.evaluate(id => ({
      sw: document.documentElement.scrollWidth,
      shown: !!document.querySelector('#view-' + id) && !document.querySelector('#view-' + id).hidden,
      title: document.title,
    }), v);
    await p.screenshot({ path: path.join(out, 'chk40-' + v + '.png'), fullPage: true });
  }
  // interactions
  await p.goto(file + '#mt-hlp-budget'); await p.waitForTimeout(300);
  await p.fill('#mtb-body tr:first-child .mtb-all', '10');
  const months = await p.$$eval('#mtb-body tr:first-child .cell input', a => a.map(i => i.value));
  await p.click('#mtb-body tr:first-child .mtb-save'); await p.waitForTimeout(100);
  const t1 = await p.textContent('#toast');
  const rowsB = await p.$$eval('#mtb-body tr', r => r.length);
  await p.goto(file + '#mt-overview'); await p.waitForTimeout(300);
  await p.click('#view-mt-overview .mt-hlpnew'); await p.waitForTimeout(400);
  const dlg = await p.evaluate(() => [location.hash, document.querySelector('#dre').open]);
  await p.keyboard.press('Escape'); await p.waitForTimeout(100);
  await p.goto(file + '#mt-hlp'); await p.waitForTimeout(300);
  await p.hover('#mth-chart rect.rbar[data-i="2"]'); await p.waitForTimeout(100);
  const tip = await p.textContent('#mth-wrap .tip');
  console.log(JSON.stringify({ res, months: [...new Set(months)], t1, rowsB, dlg, tip, errs }, null, 1));
  await b.close();
})();
