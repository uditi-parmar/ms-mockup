// Check the Team module pages at 1600px: no horizontal page scroll, right view shown, no console/page errors, full-page screenshots, light interactions.
const { chromium } = require('playwright');
const path = require('path');
const file = 'file://' + path.resolve(__dirname, '..', 'mms-home.html');
const out = process.argv[2] || '/private/tmp/claude-501/-Users-pc-Desktop/73bbaed5-c86b-4b7a-a38d-7a52282cbc36/scratchpad/shots';
const TM = ['tm-overview','tm-my','tm-tree','tm-org','tm-an','tm-att','tm-leaves','tm-punch','tm-reg','tm-req','tm-exit','tm-payadj','tm-itacc','tm-hire','tm-addemp'];
const V = [...TM, 'hr-overview', 'mt-hlp', 'mp-reg', 'home'];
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
    await p.screenshot({ path: path.join(out, 'chk44-' + v + '.png'), fullPage: true });
  }
  // interactions
  const toast = async () => (await p.textContent('#toast')).trim();
  await p.goto(file + '#tm-org'); await p.waitForTimeout(200);
  const subOpen = await p.evaluate(() => !document.getElementById('team-sub').hidden);
  await p.selectOption('#tmm-view', 'all'); const all = await p.isVisible('#tmm-sel'); const pick = (await p.textContent('#tmm-pick')).trim();
  await p.goto(file + '#tm-tree'); await p.waitForTimeout(200);
  await p.click('#view-tm-tree form.tm-f button[type=submit]'); const t1 = await toast();
  await p.goto(file + '#tm-reg'); await p.waitForTimeout(200);
  await p.selectOption('#tma-rgs', { label: 'Approved' }); const rg = (await p.textContent('#tma-rge')).trim();
  await p.goto(file + '#tm-payadj'); await p.waitForTimeout(200);
  await p.click('#view-tm-payadj [data-nd="Payroll adjustment request form"]'); const t2 = await toast();
  await p.goto(file + '#tm-exit'); await p.waitForTimeout(200);
  await p.click('#view-tm-exit form.pp-form button[type=submit]'); const t3 = await toast();
  await p.goto(file + '#tm-overview'); await p.waitForTimeout(200);
  await p.click('#view-tm-overview a[href="#tm-addemp"]'); await p.waitForTimeout(300);
  const jumped = await p.evaluate(() => location.hash + ' ' + !document.getElementById('view-tm-addemp').hidden + ' ' + !!document.getElementById('tmh-ob-h').offsetParent);
  const cb = await p.$eval('#view-tm-addemp .tm-chk input', c => getComputedStyle(c).backgroundColor);
  console.log(JSON.stringify({ res, subOpen, all, pick, t1, rg, t2, t3, jumped, cb, errs }, null, 1));
  await b.close();
})();
