// Check the Travel module pages at 1600px: no horizontal page scroll, right view shown, sidebar item highlighted, no console/page errors, full-page screenshots, light interactions.
const { chromium } = require('playwright');
const path = require('path');
const file = 'file://' + path.resolve(__dirname, '..', 'mms-home.html');
const out = process.argv[2] || '/private/tmp/claude-501/-Users-pc-Desktop/73bbaed5-c86b-4b7a-a38d-7a52282cbc36/scratchpad/shots';
const TV = ['tv-overview','tv-my','tv-on','tv-hist','tv-new','tv-admin'];
const V = [...TV, 'tm-overview', 'hr-overview', 'home'];
(async () => {
  require('fs').mkdirSync(out, { recursive: true });
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
  const errs = [];
  p.on('pageerror', e => errs.push(e.message));
  p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  const res = {};
  for (const v of V) {
    await p.goto(file + '#' + v); await p.waitForTimeout(350);
    res[v] = await p.evaluate(id => {
      const shown = [...document.querySelectorAll('main.view')].filter(m => !m.hidden).map(m => m.id);
      const want = id === 'home' ? 'view-home' : 'view-' + id;
      const on = document.querySelector('.nav a.on');
      return { sw: document.documentElement.scrollWidth, ok: shown.length === 1 && shown[0] === want, shown: shown.join(','), nav: on ? on.textContent.trim() : '', title: document.title };
    }, v);
    await p.screenshot({ path: path.join(out, 'chk45-' + v + '.png'), fullPage: true });
  }
  const toast = async () => (await p.textContent('#toast')).trim();
  // sidebar groups
  await p.goto(file + '#tv-hist'); await p.waitForTimeout(200);
  const nav = await p.evaluate(() => ({ sub: !document.getElementById('travel-sub').hidden, req: !document.getElementById('trvreq-sub').hidden,
    reqOpen: document.querySelector('[data-trvreq]').classList.contains('pg-open') }));
  await p.selectOption('#tvh-per', '12'); const perLbl = (await p.textContent('#tvh-tl')).trim();
  await p.click('#tvh-x'); const tX = await toast();
  // admin: tick an item
  await p.goto(file + '#tv-admin'); await p.waitForTimeout(200);
  const before = await p.evaluate(() => [...document.querySelectorAll('#view-tv-admin [data-tvq]')].map(b => b.textContent).join('/'));
  await p.click('#tva-body input[data-r="13"][data-k="0"]'); await p.waitForTimeout(100);
  const tA = await toast();
  const after = await p.evaluate(() => [...document.querySelectorAll('#view-tv-admin [data-tvq]')].map(b => b.textContent).join('/') + ' ' + document.querySelector('#tva-body [data-p="13"]').textContent.trim());
  const cb = await p.$eval('#tva-body input[data-r="0"], #tva-body input', c => getComputedStyle(c).backgroundColor);
  await p.click('#tva-body [data-nd]'); const tO = await toast();
  // new request: validation, toggles, summary, submit
  await p.goto(file + '#tv-new'); await p.waitForTimeout(200);
  await p.click('#view-tv-new button[type=submit]'); const tV = await toast();
  await p.fill('#tvn-dest', 'Goa'); await p.fill('#tvn-dep', '2026-12-10'); await p.fill('#tvn-ret', '2026-12-14'); await p.fill('#tvn-bud', '25000');
  await p.fill('#tvn-purp', 'Property visit');
  await p.click('#tvn-mode button:nth-child(2)');
  await p.click('.trv-opt:has([data-tvo="tick"])'); await p.click('.trv-opt:has([data-tvo="stay"])');
  await p.click('[data-tvb="tick"] [data-tvadd]');
  const legs = await p.$$eval('[data-tvb="tick"] .trv-row', r => r.length);
  const sum = await p.evaluate(() => [...document.querySelectorAll('.trv-dl dd')].map(d => d.textContent).join(' | ') + ' | ' + document.getElementById('tvs-last').textContent);
  await p.screenshot({ path: path.join(out, 'chk45-tv-new-filled.png'), fullPage: true });
  const swNew = await p.evaluate(() => document.documentElement.scrollWidth);
  await p.click('#view-tv-new button[type=submit]'); await p.waitForTimeout(200); const tS = await toast();
  const my = await p.evaluate(() => ({ hash: location.hash, rows: document.querySelectorAll('#tvm-body tr').length, row: document.querySelector('#tvm-body tr').textContent, active: document.querySelector('#view-tv-my [data-tvk="active"]').textContent }));
  await p.screenshot({ path: path.join(out, 'chk45-tv-my-row.png'), fullPage: true });
  console.log(JSON.stringify({ res, nav, perLbl, tX, before, tA, after, cb, tO, tV, legs, sum, swNew, tS, my, errs }, null, 1));
  await b.close();
})();
