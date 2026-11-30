// Check the Tasks & Projects pages at 1600px: no horizontal page scroll, right view shown, sidebar item highlighted, no console/page errors, full-page screenshots, main interactions.
const { chromium } = require('playwright');
const path = require('path');
const file = 'file://' + path.resolve(__dirname, '..', 'mms-home.html');
const out = process.argv[2] || '/private/tmp/claude-501/-Users-pc-Desktop/73bbaed5-c86b-4b7a-a38d-7a52282cbc36/scratchpad/shots';
const TK = ['tk-overview','tk-my','tk-raised','tk-itq','tk-prop','tk-all','tk-new','tk-its','tk-proj'];
const V = [...TK, 'tv-overview', 'tm-overview', 'home'];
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
    await p.screenshot({ path: path.join(out, 'chk46-' + v + '.png'), fullPage: true });
  }
  const toast = async () => (await p.textContent('#toast')).trim();
  const tiles = k => p.evaluate(k => ['late','today','open','done'].map(n => document.querySelector(`[data-tkk="${k}-${n}"]`).textContent).join('/'), k);
  // sidebar groups
  await p.goto(file + '#tk-prop'); await p.waitForTimeout(200);
  const nav = await p.evaluate(() => ({ sub: !document.getElementById('tasks-sub').hidden, tk: !document.getElementById('tktk-sub').hidden,
    open: document.querySelector('[data-tktk]').classList.contains('pg-open') }));
  const prop = { tiles: await tiles('prop'), rows: await p.$$eval('[data-tkb="prop"] tr[data-i]', r => r.length), grp: await p.$$eval('[data-tkb="prop"] tr.tk-grp', r => r.map(x => x.textContent.trim())) };
  // filters on My property
  await p.selectOption('[data-tkf="prop"] [data-f="dept"]', 'Engineering'); const fEng = await p.$$eval('[data-tkb="prop"] tr[data-i]', r => r.length);
  await p.fill('[data-tkf="prop"] [data-f="q"]', '22 Oct'); const fQ = await p.$$eval('[data-tkb="prop"] tr[data-i]', r => r.length);
  await p.selectOption('[data-tkf="prop"] [data-f="st"]', 'Done'); const fDone = await p.evaluate(() => !document.querySelector('[data-tke="prop"]').hidden);
  await p.selectOption('[data-tkf="prop"] [data-f="st"]', 'act'); await p.fill('[data-tkf="prop"] [data-f="q"]', ''); await p.selectOption('[data-tkf="prop"] [data-f="dept"]', '');
  await p.selectOption('[data-tkf="prop"] [data-f="sort"]', 'new'); const sNew = await p.$eval('[data-tkb="prop"] tr[data-i] code', c => c.textContent);
  await p.selectOption('[data-tkf="prop"] [data-f="sort"]', 'urg');
  await p.click('[data-tkb="prop"] tr[data-i]'); const tRow = await toast();
  // All view
  await p.goto(file + '#tk-all'); await p.waitForTimeout(200);
  const allV = { tiles: await tiles('all'), n: (await p.textContent('[data-tkn="all"]')).trim(), grp: await p.$$eval('[data-tkb="all"] tr.tk-grp', r => r.map(x => x.textContent.trim())) };
  // IT view
  await p.goto(file + '#tk-itq'); await p.waitForTimeout(200);
  const itV = { tiles: await tiles('itq'), rows: await p.$$eval('[data-tkb="itq"] tr[data-i]', r => r.length) };
  // New ticket: validation, lists, create
  await p.goto(file + '#tk-new'); await p.waitForTimeout(200);
  await p.click('#view-tk-new button[type=submit]'); const tV = await toast();
  await p.fill('#tkn-title', 'Replace lobby lights'); await p.fill('#tkn-obj', 'Lobby fully lit');
  await p.selectOption('#tkn-prop', 'Head Office'); await p.selectOption('#tkn-dept', 'Engineering'); await p.selectOption('#tkn-pri', 'High');
  const timeOff = await p.$eval('#tkn-time', i => i.disabled);
  await p.fill('#tkn-due', '2026-11-28'); const timeOn = await p.$eval('#tkn-time', i => !i.disabled);
  await p.fill('#tkn-crit', 'All lights working'); await p.click('#tkn-crit-add');
  await p.fill('#tkn-crit', 'Photo uploaded'); await p.press('#tkn-crit', 'Enter');
  await p.fill('#tkn-stage', 'Buy lights'); await p.selectOption('#tkn-sown', 'You'); await p.click('#tkn-stage-add');
  await p.fill('#tkn-person', 'Employee 76'); await p.click('#tkn-person-add');
  const cn = await p.textContent('#tkn-cn');
  await p.screenshot({ path: path.join(out, 'chk46-tk-new-filled.png'), fullPage: true });
  const swNew = await p.evaluate(() => document.documentElement.scrollWidth);
  await p.click('#view-tk-new button[type=submit]'); await p.waitForTimeout(200); const tS = await toast();
  const raised = { hash: await p.evaluate(() => location.hash), tiles: await tiles('raised'), row: (await p.textContent('[data-tkb="raised"] tr[data-i]')).replace(/\s+/g, ' ').trim() };
  await p.screenshot({ path: path.join(out, 'chk46-tk-raised-row.png'), fullPage: true });
  const propAfter = await tiles('prop');
  // IT Support: validation and submit
  await p.goto(file + '#tk-its'); await p.waitForTimeout(200);
  const itDef = await p.evaluate(() => [document.getElementById('tki-date').value, !!document.getElementById('tki-time').value, document.getElementById('tki-to').value, document.getElementById('tki-loc').value, document.getElementById('tki-dept').value].join(' | '));
  await p.click('#view-tk-its button[type=submit]'); const tI = await toast();
  await p.fill('#tki-name', 'Employee 64'); await p.fill('#tki-mob', '0000000000'); await p.fill('#tki-mail', 'name@company');
  await p.selectOption('#tki-cat', 'VPN Issue'); await p.fill('#tki-desc', 'VPN drops every hour');
  await p.click('#view-tk-its button[type=submit]'); await p.waitForTimeout(200); const tI2 = await toast();
  const itAfter = { raised: await tiles('raised'), itq: await tiles('itq'), ov: await p.evaluate(() => [...document.querySelectorAll('[data-tko]')].map(b => b.textContent).join('/')) };
  // Projects
  await p.goto(file + '#tk-proj'); await p.waitForTimeout(200);
  await p.click('#tkp-st button:nth-child(5)'); const pill = await p.$eval('#tkp-st .on', b => b.textContent);
  await p.click('#tkp-new'); const tP = await toast();
  await p.goto(file + '#tk-overview'); await p.waitForTimeout(200);
  await p.screenshot({ path: path.join(out, 'chk46-tk-overview-after.png'), fullPage: true });
  const ovRows = await p.$$eval('#tko-body tr', r => r.map(x => x.textContent.replace(/\s+/g, ' ').trim()));
  console.log(JSON.stringify({ res, nav, prop, fEng, fQ, fDone, sNew, tRow, allV, itV, tV, timeOff, timeOn, cn, swNew, tS, raised, propAfter, itDef, tI, tI2, itAfter, pill, tP, ovRows, errs }, null, 1));
  await b.close();
})();
