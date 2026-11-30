// Check the Revenue pages at 1600px: no horizontal page scroll, right view shown, sidebar item highlighted, no console/page errors, full-page screenshots, main interactions.
const { chromium } = require('playwright');
const path = require('path');
const file = 'file://' + path.resolve(__dirname, '..', 'mms-home.html');
const out = process.argv[2] || '/private/tmp/claude-501/-Users-pc-Desktop/73bbaed5-c86b-4b7a-a38d-7a52282cbc36/scratchpad/shots';
const RV = ['overview','portfolio','gmv','mtd','monthly','qtr','year','chcomp','varch','contrib','extra','comp','compset','unsold','pricing','pr-month','pr-comp','pr-ready','pr-log','fpricing','shopper','fnb','units','fnbbud','items','rest','bkaudit','budget','actuals','sync','team','auditlog','settings'].map(v => 'rv-' + v);
const V = [...RV, 'ok-overview', 'tk-overview', 'home'];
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
      const navOk = id === 'home' ? !!on : !!(on && on.dataset.fv === id);
      const v = document.getElementById(want);
      const empty = v ? [...v.querySelectorAll('tbody[id]')].filter(t => !t.children.length).map(t => t.id) : [];
      return { sw: document.documentElement.scrollWidth, ok: shown.length === 1 && shown[0] === want && navOk, shown: shown.join(','), nav: on ? on.textContent.trim() : '', title: document.title, empty };
    }, v);
    await p.screenshot({ path: path.join(out, 'chk48-' + v + '.png'), fullPage: true });
  }
  const toast = async () => (await p.textContent('#toast')).trim();
  const I = {};
  // sidebar groups
  await p.goto(file + '#rv-pr-log'); await p.waitForTimeout(200);
  I.nav = await p.evaluate(() => ({ sub: !document.getElementById('revenue-sub').hidden, pri: !document.getElementById('rvpri-sub').hidden, rep: !document.getElementById('rvrep-sub').hidden,
    parent: document.querySelector('[data-view="revenue"]').getAttribute('aria-expanded'), items: document.querySelectorAll('#revenue-sub a[data-fv]').length }));
  // overview: search, status filter, bar tooltip
  await p.goto(file + '#rv-overview'); await p.waitForTimeout(200);
  await p.click('#rvo-seg [data-s="Behind"]'); I.behind = (await p.textContent('#rvo-n')).trim();
  await p.fill('#rvo-q', 'udaipur'); I.behindUdaipur = (await p.textContent('#rvo-n')).trim();
  await p.click('#rvo-seg [data-s=""]'); I.allUdaipur = (await p.textContent('#rvo-n')).trim();
  await p.fill('#rvo-q', 'zzz'); I.none = await p.evaluate(() => !document.getElementById('rvo-none').hidden);
  await p.fill('#rvo-q', '');
  await p.hover('#rvo-bars .row[data-i="3"]'); await p.waitForTimeout(100);
  I.barTip = await p.evaluate(() => { const t = document.querySelector('#view-rv-overview .rvm-ch .tip'); return t.hidden ? '' : t.textContent; });
  // portfolio sort
  await p.goto(file + '#rv-portfolio'); await p.waitForTimeout(200);
  await p.click('#rvp-tbl th[data-k="1"]'); I.sortHotel = await p.$eval('#rvp-body tr td', t => t.textContent);
  await p.click('#rvp-tbl th[data-k="0"]'); I.sortName = await p.$eval('#rvp-body tr td', t => t.textContent);
  // GMV totals only
  await p.goto(file + '#rv-gmv'); await p.waitForTimeout(200);
  await p.click('#rvg-seg [data-s="tot"]'); I.gmvTot = await p.$$eval('#rvg-body tr:not([hidden])', r => r.length);
  // channel comparison: share toggle + tooltip
  await p.goto(file + '#rv-chcomp'); await p.waitForTimeout(200);
  await p.hover('#rvc-bars .row[data-i="0"]'); await p.waitForTimeout(100);
  I.chTip = await p.evaluate(() => { const t = document.querySelector('#view-rv-chcomp .tip'); return t.hidden ? '' : t.textContent.slice(0, 80); });
  await p.click('#rvc-seg [data-s="pct"]'); I.chAx = await p.$eval('#rvc-ax', e => e.textContent);
  await p.screenshot({ path: path.join(out, 'chk48-rv-chcomp-share.png'), fullPage: true });
  // contribution line chart tooltip
  await p.goto(file + '#rv-contrib'); await p.waitForTimeout(250);
  await p.hover('#rvco-wrap .hover-col[data-i="3"]'); await p.waitForTimeout(100);
  I.lineTip = await p.evaluate(() => { const t = document.querySelector('#rvco-wrap .tip'); return t.hidden ? '' : t.textContent; });
  // F&B combo tooltip
  await p.goto(file + '#rv-fnb'); await p.waitForTimeout(250);
  await p.hover('#rvf-chart rect.rbar[data-i="3"]'); await p.waitForTimeout(100);
  I.fnbTip = await p.evaluate(() => { const t = document.querySelector('#rvf-wrap .tip'); return t.hidden ? '' : t.textContent; });
  await p.screenshot({ path: path.join(out, 'chk48-rv-fnb-tip.png'), fullPage: false });
  // complimentary settings add / delete
  await p.goto(file + '#rv-compset'); await p.waitForTimeout(200);
  await p.fill('#rvcs-new', 'Test category'); await p.click('#rvcs-add'); I.csAdd = [(await p.textContent('#rvcs-n')).trim(), await toast()];
  await p.click('#rvcs-body tr:last-child [data-cs="del"]'); I.csDel = (await p.textContent('#rvcs-n')).trim();
  // pricing: hide checks, auto push
  await p.goto(file + '#rv-pricing'); await p.waitForTimeout(200);
  await p.click('#rvpr-hide'); I.checks = await p.evaluate(() => [document.getElementById('rvpr-checks').hidden, getComputedStyle(document.getElementById('rvpr-checks')).display]);
  await p.click('#rvpr-auto div:first-child button'); I.auto = [await p.textContent('#rvpr-auto div:first-child .st'), await toast()];
  // month view base count
  await p.goto(file + '#rv-pr-month'); await p.waitForTimeout(200);
  await p.fill('#rvmv-body input[data-k="b"] >> nth=0', '799'); I.base = (await p.textContent('#rvmv-cnt')).trim();
  // push readiness filter
  await p.goto(file + '#rv-pr-ready'); await p.waitForTimeout(200);
  await p.click('#rvrd-seg [data-s="r"]'); I.ready = await p.$$eval('#rvrd-body tr:not([hidden])', r => r.length);
  // push log filters
  await p.goto(file + '#rv-pr-log'); await p.waitForTimeout(200);
  await p.click('#rvpl-seg [data-s="B"]'); I.logB = await p.$$eval('#rvpl-body tr:not([hidden])', r => r.length);
  await p.click('#rvpl-seg [data-s="C"]'); I.logC = await p.evaluate(() => !document.getElementById('rvpl-none').hidden);
  await p.click('#rvpl-seg [data-s=""]'); await p.uncheck('#rvpl-zero'); I.logNz = await p.$$eval('#rvpl-body tr:not([hidden])', r => r.length);
  // rate shopper attention
  await p.goto(file + '#rv-shopper'); await p.waitForTimeout(200);
  await p.check('#rvsh-att'); I.att = (await p.textContent('#rvsh-n')).trim();
  // daily budget override
  await p.goto(file + '#rv-fnbbud'); await p.waitForTimeout(200);
  await p.fill('#rvfb-body tr:first-child input', '50000'); I.fbSum = (await p.textContent('#rvfb-sum')).trim();
  // item sub-categories edit
  await p.goto(file + '#rv-items'); await p.waitForTimeout(200);
  await p.fill('#rvit-body tr:first-child input', 'Lager'); I.items = (await p.textContent('#rvit-n')).trim().slice(0, 30);
  // sync filter
  await p.goto(file + '#rv-sync'); await p.waitForTimeout(200);
  await p.selectOption('#rvsy-p', 'Goa Luxuria'); I.sync = (await p.textContent('#rvsy-n')).trim();
  await p.click('#rvsy-seg [data-s="error"]'); I.syncErr = await p.evaluate(() => !document.getElementById('rvsy-none').hidden);
  // team reassign
  await p.goto(file + '#rv-team'); await p.waitForTimeout(200);
  await p.selectOption('#rvtm-body tr:nth-child(20) select >> nth=0', 'C'); I.team = (await p.textContent('#rvtm-gap')).trim();
  // audit log filter
  await p.goto(file + '#rv-auditlog'); await p.waitForTimeout(200);
  await p.selectOption('#rval-a', 'budget_upload'); await p.click('#rval-f [type="submit"]'); I.audit = (await p.textContent('#rval-n')).trim();
  // live-only button
  await p.goto(file + '#rv-sync'); await p.waitForTimeout(200);
  await p.click('[data-rvm-x="Trigger sync"]'); I.trig = (await toast()).slice(0, 40);
  const bad = Object.entries(res).filter(([k, r]) => r.sw !== 1600 || !r.ok || r.empty.length).map(([k]) => k);
  console.log(JSON.stringify({ res, I, bad, errs }, null, 1));
  await b.close();
})();
