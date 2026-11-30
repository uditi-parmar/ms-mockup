// Retired fix43 check, updated for fix49: the HR module now has one view per live page. Checks each HR view at 1600px
// (no horizontal page scroll, right view shown, no console/page errors) and the light interactions fix43 used to test, on their new pages.
const { chromium } = require('playwright');
const path = require('path');
const file = 'file://' + path.resolve(__dirname, '..', 'mms-home.html');
const out = process.argv[2] || '/private/tmp/claude-501/-Users-pc-Desktop/73bbaed5-c86b-4b7a-a38d-7a52282cbc36/scratchpad/shots';
const HR = ['overview','emp','pos','onb','openpos','recruit','letters','exits','att','punchap','lbal','tds','assets','wf','head','perf','settings','hol','salc','doct'].map(v => 'hr-' + v);
const V = [...HR, 'mt-hlp', 'mp-reg', 'db-feedbuilder', 'home'];
(async () => {
  require('fs').mkdirSync(out, { recursive: true });
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
  const errs = [];
  p.on('pageerror', e => errs.push(e.message));
  p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  const res = {};
  for (const v of V) {
    await p.goto(file + '#' + v); await p.waitForTimeout(300);
    res[v] = await p.evaluate(id => {
      const shown = [...document.querySelectorAll('main.view')].filter(m => !m.hidden).map(m => m.id);
      const want = id === 'home' ? 'view-home' : 'view-' + id;
      const on = document.querySelector('.nav a.on');
      return { sw: document.documentElement.scrollWidth, ok: shown.length === 1 && shown[0] === want, shown: shown.join(','), nav: on ? on.textContent.trim() : '', title: document.title };
    }, v);
    await p.screenshot({ path: path.join(out, 'chk43-' + v + '.png'), fullPage: true });
  }
  const toast = async () => (await p.textContent('#toast')).trim();
  await p.goto(file + '#hr-onb'); await p.waitForTimeout(200);
  await p.selectOption('#hrh-obs', 'all'); const obRows = await p.$$eval('#hrh-ob tr', r => r.length);
  await p.goto(file + '#hr-recruit'); await p.waitForTimeout(200);
  const mine = await p.isVisible('#view-hr-recruit .hr2-ope');
  await p.goto(file + '#hr-letters'); await p.waitForTimeout(200);
  await p.click('#view-hr-letters [data-nd="Offer letter form"]'); const t1 = await toast();
  await p.goto(file + '#hr-emp'); await p.waitForTimeout(200);
  await p.click('#view-hr-emp form.hr-f button[type=submit]'); const t2 = await toast();
  await p.click('#view-hr-emp .hr2-all'); const checked = await p.$$eval('#hrp-emp .hr-cb', c => c.filter(x => x.checked).length);
  await p.goto(file + '#hr-pos'); await p.waitForTimeout(200);
  await p.selectOption('#hrp-prop', { label: 'Bhimtal Select (BHIM) - 0 positions' }); const pe = await p.isVisible('#hrp-pe');
  await p.goto(file + '#hr-settings'); await p.waitForTimeout(200);
  await p.fill('.hr-le[data-k="exit"] .hr-add input', 'Test reason'); await p.click('.hr-le[data-k="exit"] .hr-add button');
  const exitN = await p.textContent('.hr-le[data-k="exit"] .hr-n');
  await p.goto(file + '#hr-doct'); await p.waitForTimeout(200);
  await p.click('#hrv-body'); await p.click('#hrv-vars button >> nth=0'); const ins = (await p.inputValue('#hrv-body')).includes('{{full_name}}');
  const subs = await p.evaluate(() => ['hratt-sub','hran-sub','hrset-sub'].map(id => document.getElementById(id).hidden));
  console.log(JSON.stringify({ res, obRows, mine, t1, t2, checked, pe, exitN, ins, subsOnDoct: subs, errs }, null, 1));
  await b.close();
})();
