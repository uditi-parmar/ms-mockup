// fix68 check: Assets page has Assignments / Inventory tabs with data; KPIs, filters and Return work; tables fit.
const { chromium } = require('playwright');
const path = require('path');
const file = 'file://' + path.resolve(__dirname, '..', 'mms-home.html');
const out = process.argv[2];
(async () => {
  const b = await chromium.launch(); const errs = [];
  for (const W of [1600, 1366, 1280]) {
    const p = await b.newPage({ viewport: { width: W, height: 900 } });
    p.on('pageerror', e => errs.push(W + ' ' + e.message));
    const toast = async () => ((await p.$('#toast:not([hidden])')) ? (await p.textContent('#toast')).trim() : '');
    await p.goto(file + '#hr-assets'); await p.waitForTimeout(250);
    const r = {};
    const k = () => p.$$eval('.hlp-kpis b', x => x.map(b => b.textContent).join('/'));
    r.kpi = await k(); r.tabs = await p.$$eval('[data-astab]', x => x.map(b => b.textContent.trim() + (b.classList.contains('on') ? '*' : '')));
    r.invHidden = await p.$eval('#as-p-inv', x => x.hidden); r.asg = await p.$$eval('#as-ab tr', x => x.length);
    if (out) await p.screenshot({ path: path.join(out, `chk68-${W}-asg.png`), fullPage: true });
    await p.selectOption('#as-show', 'All'); r.all = await p.$$eval('#as-ab tr', x => x.length);
    await p.selectOption('#as-emp', 'Kiran Naik'); r.kiran = await p.$$eval('#as-ab tr', x => x.length);
    await p.selectOption('#as-emp', 'All employees'); await p.selectOption('#as-cat', 'Laptop'); r.lap = await p.$$eval('#as-ab tr', x => x.length);
    await p.selectOption('#as-cat', 'All categories'); await p.selectOption('#as-show', 'Currently issued');
    await p.click('[data-asret]'); r.ret = await toast(); r.kpiAfter = await k(); r.asgAfter = await p.$$eval('#as-ab tr', x => x.length);
    await p.click('[data-astab="inv"]'); r.asgHidden = await p.$eval('#as-p-asg', x => x.hidden); r.inv = await p.$$eval('#as-ib tr', x => x.length); r.ic = await p.textContent('#as-ic');
    r.firstInv = await p.$eval('#as-ib tr', t => t.innerText.replace(/\s+/g, ' '));
    await p.selectOption('#as-icat', 'Walkie-talkie'); r.radio = await p.$$eval('#as-ib tr', x => x.length);
    await p.selectOption('#as-icat', 'All categories');
    if (out) await p.screenshot({ path: path.join(out, `chk68-${W}-inv.png`), fullPage: true });
    await p.click('#as-ib .hr2-ico'); r.menu = await toast();
    await p.focus('[data-astab="inv"]'); await p.keyboard.press('ArrowLeft'); r.key = await p.$eval('[data-astab].on', x => x.dataset.astab);
    r.fit = await p.evaluate(() => [...document.querySelectorAll('#view-hr-assets .tbl-wrap')].filter(w => w.offsetParent).map(w => w.scrollWidth - w.clientWidth));
    console.log(W, JSON.stringify(r));
    await p.close();
  }
  console.log('errs', errs); await b.close();
})();
