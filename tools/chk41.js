// Check the Dashboards views at 1600px: no horizontal page scroll, no console errors, screenshots, interactions.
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
  for (const v of ['db-overview', 'db-mine', 'db-feeds', 'db-feedbuilder', 'db-depts']) {
    await p.goto(file + '#' + v); await p.waitForTimeout(400);
    res[v] = await p.evaluate(id => ({ sw: document.documentElement.scrollWidth, shown: !document.querySelector('#view-' + id).hidden, title: document.title }), v);
    await p.screenshot({ path: path.join(out, 'chk41-' + v + '-empty.png'), fullPage: true });
  }
  // feed builder: switch on 4 feeds, move one up, check feeds page
  await p.goto(file + '#db-feedbuilder'); await p.waitForTimeout(300);
  for (const s of ['[data-m="0"][data-w="0"]', '[data-m="0"][data-w="2"]', '[data-m="4"][data-w="2"]', '[data-m="6"][data-w="0"]'])
    await p.click('#fb-grid input' + s);
  await p.click('#fb-grid button.up[data-m="0"][data-w="2"]');
  const order = await p.$$eval('#fb-grid section:first-child .fb-row span:not(.chip):not(.fb-mv)', a => a.map(x => x.textContent));
  const n = await p.textContent('#fb-n');
  await p.screenshot({ path: path.join(out, 'chk41-db-feedbuilder.png'), fullPage: true });
  await p.goto(file + '#db-feeds'); await p.waitForTimeout(300);
  const cards = await p.$$eval('#fd-grid .fd-card h3', a => a.map(x => x.textContent));
  const emptyShown = await p.$eval('#fd-empty', e => getComputedStyle(e).display !== 'none');
  await p.screenshot({ path: path.join(out, 'chk41-db-feeds.png'), fullPage: true });
  // my dashboards: personalize a copy + new blank
  await p.goto(file + '#db-mine'); await p.waitForTimeout(300);
  await p.click('#dbm-org .dbm-copy >> nth=1'); await p.click('#dbm-new');
  const mine = await p.$$eval('#dbm-my tr', r => r.map(x => x.innerText.replace(/\s+/g, ' ').trim()));
  await p.screenshot({ path: path.join(out, 'chk41-db-mine.png'), fullPage: true });
  await p.click('#dbm-org .dbm-open >> nth=0'); await p.waitForTimeout(200);
  const hash = await p.evaluate(() => location.hash);
  const mtSw = await (async () => { await p.goto(file + '#mt-hlp'); await p.waitForTimeout(300); return p.evaluate(() => document.documentElement.scrollWidth); })();
  console.log(JSON.stringify({ res, order, n, cards, emptyShown, mine, hash, mtSw, errs }, null, 1));
  await b.close();
})();
