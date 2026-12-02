// fix65 check: Exit Report matches the live layout and data; filters, Notify and CSV work; tables fit with no sideways scroll.
const { chromium } = require('playwright');
const path = require('path');
const file = 'file://' + path.resolve(__dirname, '..', 'mms-home.html');
const out = process.argv[2];
(async () => {
  const b = await chromium.launch(); const R = {}; const errs = [];
  for (const W of [1600, 1440, 1280]) {
    const p = await b.newPage({ viewport: { width: W, height: 900 }, acceptDownloads: true });
    p.on('pageerror', e => errs.push(W + ' ' + e.message));
    const toast = async () => ((await p.$('#toast:not([hidden])')) ? (await p.textContent('#toast')).trim() : '');
    await p.goto(file + '#hr-exitrep'); await p.waitForTimeout(250);
    const r = R[W] = {};
    r.head = await p.textContent('#xr-je-h'); r.jcols = await p.$$eval('.xr-je thead th', x => x.map(t => t.textContent));
    r.jrows = await p.$$eval('#xr-jb tr', x => x.length); r.first = await p.$eval('#xr-jb tr', t => t.innerText.replace(/\s+/g, ' '));
    r.mcols = await p.$$eval('#xr-mh th', x => x.length); r.mrows = await p.$$eval('#xr-mb tr', x => x.length);
    r.total = await p.textContent('#xr-mt'); r.foot = await p.$eval('#xr-mf', t => t.innerText.replace(/\s+/g, ' '));
    r.depts = await p.$$eval('#hrx-dept option', o => o.length); r.months = await p.$$eval('#xr-mon option', o => o.length);
    await p.selectOption('#hrx-dept', 'Operations'); r.ops = await p.textContent('#xr-jc');
    await p.selectOption('#hrx-dept', 'All departments'); await p.selectOption('#xr-mon', 'November 2026'); r.nov = [await p.textContent('#xr-jc'), await p.$$eval('#xr-jb tr', x => x.length)];
    await p.selectOption('#xr-mon', 'December 2026');
    await p.click('#xr-notify'); r.notify = await toast();
    const [dl] = await Promise.all([p.waitForEvent('download'), p.click('#xr-csv')]); r.csv = dl.suggestedFilename();
    r.fit = await p.evaluate(() => [...document.querySelectorAll('#view-hr-exitrep .tbl-wrap')].map(w => w.scrollWidth - w.clientWidth));
    if (out) await p.screenshot({ path: path.join(out, `chk65-${W}.png`), fullPage: true });
    await p.close();
  }
  console.log(JSON.stringify({ R, errs }, null, 1));
  await b.close();
})();
