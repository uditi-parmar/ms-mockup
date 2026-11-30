// Check the Founder approvals + My Portal pages at 1600px: no horizontal page scroll, no console errors, screenshots, interactions.
const { chromium } = require('playwright');
const path = require('path');
const file = 'file://' + path.resolve(__dirname, '..', 'mms-home.html');
const out = process.argv[2] || __dirname;
const V = ['ap-salary','ap-incentive','ap-expense','mp-idcard','mp-password','mp-docs','mp-pay','mp-leave','mp-holidays','mp-shifts','mp-reg','mp-exp','mp-assets','mp-ref','mp-profile','mp-att','home'];
(async () => {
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
      return { sw: document.documentElement.scrollWidth, shown: shown.join(','), y: Math.round(scrollY) };
    }, v);
    if (!['mp-profile','mp-att','home'].includes(v)) await p.screenshot({ path: path.join(out, 'chk42-' + v + '.png'), fullPage: !['mp-idcard','mp-password'].includes(v) });
  }
  // interactions
  await p.goto(file + '#mp-holidays'); await p.waitForTimeout(250);
  await p.click('#hol-body .hol-req >> nth=0');
  const holReq = await p.$$eval('#hol-body .chip.watch', a => a.filter(x => x.textContent === 'Requested').length);
  await p.goto(file + '#mp-shifts'); await p.waitForTimeout(200);
  await p.click('#sh-next'); const range = await p.textContent('#sh-range');
  await p.goto(file + '#mp-reg'); await p.waitForTimeout(200);
  await p.click('#rg-f button[type=submit]'); const t0 = await p.textContent('#toast');
  await p.check('#rg-night'); const outd = await p.textContent('#rg-outd');
  await p.fill('#rg-reason', 'Forgot to punch out'); await p.fill('#rg-out', '18:30');
  await p.click('#rg-f button[type=submit]'); await p.waitForTimeout(100);
  const reg = [await p.textContent('#rg-used'), await p.$$eval('#rg-body tr', r => r.length)];
  await p.screenshot({ path: path.join(out, 'chk42-mp-reg-after.png'), fullPage: true });
  await p.goto(file + '#mp-trlimit'); await p.waitForTimeout(200);
  await p.fill('#tr-dest', 'Goa'); await p.fill('#tr-bud', '7000'); await p.fill('#tr-dep', '2026-12-10'); await p.fill('#tr-purp', 'Site visit');
  const who = await p.textContent('#tr-who');
  await p.click('#tr-f button[type=submit]'); await p.waitForTimeout(100);
  const trip = await p.$$eval('#tr-body tr', r => r.map(x => x.innerText.replace(/\s+/g, ' ').trim()));
  console.log(JSON.stringify({ res, holReq, range, t0, outd, reg, who, trip, errs }, null, 1));
  await b.close();
})();
