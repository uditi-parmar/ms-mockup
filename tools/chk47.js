// Check the OKR pages at 1600px: no horizontal page scroll, right view shown, sidebar item highlighted, no console/page errors, full-page screenshots, main interactions.
const { chromium } = require('playwright');
const path = require('path');
const file = 'file://' + path.resolve(__dirname, '..', 'mms-home.html');
const out = process.argv[2] || '/private/tmp/claude-501/-Users-pc-Desktop/73bbaed5-c86b-4b7a-a38d-7a52282cbc36/scratchpad/shots';
const OK = ['ok-overview','ok-team','ok-corp','ok-loc','ok-ws'];
const V = [...OK, 'tk-overview', 'tv-overview', 'home'];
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
    await p.screenshot({ path: path.join(out, 'chk47-' + v + '.png'), fullPage: true });
  }
  const toast = async () => (await p.textContent('#toast')).trim();
  // sidebar group
  await p.goto(file + '#ok-corp'); await p.waitForTimeout(200);
  const nav = await p.evaluate(() => ({ sub: !document.getElementById('okr-sub').hidden, parentOn: document.querySelector('[data-view="okr"]').getAttribute('aria-expanded'),
    items: [...document.querySelectorAll('#okr-sub a')].map(a => a.textContent.trim()) }));
  // overview: collapse / expand objectives
  await p.goto(file + '#ok-overview'); await p.waitForTimeout(200);
  const kr = await p.$$eval('#oko-objs li', l => l.length);
  await p.click('#oko-tog'); const col = await p.evaluate(() => [document.getElementById('oko-objs').hidden, document.getElementById('oko-tog').textContent.trim()]);
  await p.click('#oko-tog'); const exp = await p.evaluate(() => [document.getElementById('oko-objs').hidden, document.getElementById('oko-tog').textContent.trim()]);
  // my team: search, pills, expand, fill
  await p.goto(file + '#ok-team'); await p.waitForTimeout(200);
  await p.fill('#okt-q', 'zzz'); const sNone = await p.evaluate(() => [document.getElementById('okt-w').hidden, document.getElementById('okt-none').hidden]);
  await p.fill('#okt-q', 'you'); const sYou = await p.evaluate(() => [document.getElementById('okt-w').hidden, document.getElementById('okt-none').hidden]);
  await p.click('#okt-pills [data-p="ns"]'); const pills = await p.$$eval('#okt-pills .on', b => b.map(x => x.textContent));
  await p.click('#okt-exp'); const tExp = await toast(); const expLbl = (await p.textContent('#okt-exp')).trim();
  await p.click('#okt-nov'); const tNov = await toast();
  // corporate: period
  await p.goto(file + '#ok-corp'); await p.waitForTimeout(200);
  await p.selectOption('#okc-per', 'Nov 26'); const per = (await p.textContent('#okc-per-chip')).trim(); const tPer = await toast();
  await p.click('#okc-col'); const colLbl = (await p.textContent('#okc-col')).trim();
  // workspace
  await p.goto(file + '#ok-ws'); await p.waitForTimeout(200);
  await p.click('#okw-steps button:nth-child(3)'); const step = await p.evaluate(() => [document.querySelector('#okw-steps .on b').textContent, document.querySelector('.okm-how .on b').textContent]);
  await p.screenshot({ path: path.join(out, 'chk47-ok-ws-step3.png'), fullPage: true });
  await p.click('#okw-add'); const tAdd = await toast();
  await p.click('.okm-start [data-okw-imp]'); const tImp = await toast();
  const monDis = await p.$eval('#okw-mon', s => s.disabled);
  console.log(JSON.stringify({ res, nav, kr, col, exp, sNone, sYou, pills, tExp, expLbl, tNov, per, tPer, colLbl, step, tAdd, tImp, monDis, errs }, null, 1));
  await b.close();
})();
