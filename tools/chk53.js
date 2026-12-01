// Check the BD Control Center pages (one view per live page) at 1600px: no horizontal page scroll, right view shown, sidebar item highlighted,
// every visible table fits its card (no sideways scroll inside .tbl-wrap), no console/page errors, full-page screenshots, and a few interactions.
const { chromium } = require('playwright');
const path = require('path');
const file = 'file://' + path.resolve(__dirname, '..', 'mms-home.html');
const out = process.argv[2] || '/private/tmp/claude-501/-Users-pc-Desktop/73bbaed5-c86b-4b7a-a38d-7a52282cbc36/scratchpad/shots';
const BD = ['overview','pipeline','newlead','idle','qa','qadmin','brokers','brlb','an','src','prod','team','tasks','travel','travelnew',
  'settings','admin','stages','dues','meta','deptap','salrole','inspq'].map(v => 'bd-' + v);
const V = [...BD, 'rv-overview', 'hr-overview', 'home'];
(async () => {
  require('fs').mkdirSync(out, { recursive: true });
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
  const errs = [];
  p.on('pageerror', e => errs.push(e.message));
  p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  const res = {}, tw = {};
  for (const v of V) {
    await p.goto(file + '#' + v); await p.waitForTimeout(250);
    res[v] = await p.evaluate(id => {
      const shown = [...document.querySelectorAll('main.view')].filter(m => !m.hidden).map(m => m.id);
      const want = id === 'home' ? 'view-home' : 'view-' + id;
      const on = document.querySelector('.nav a.on');
      const navOk = id === 'home' ? !!on : !!(on && on.dataset.fv === id);
      const v = document.getElementById(want);
      const wide = v ? [...v.querySelectorAll('.tbl-wrap')].filter(w => w.offsetParent && w.scrollWidth > w.clientWidth + 1).map(w => `${(w.querySelector('th') || {}).textContent || '?'}: ${w.scrollWidth}>${w.clientWidth}`) : [];
      const empty = v ? [...v.querySelectorAll('tbody')].filter(t => t.offsetParent && !t.children.length).length : 0;
      return { sw: document.documentElement.scrollWidth, ok: shown.length === 1 && shown[0] === want && navOk, nav: on ? on.textContent.trim() : '', title: document.title, wide, empty };
    }, v);
    if (res[v].wide.length) tw[v] = res[v].wide;
    await p.screenshot({ path: path.join(out, 'chk53-' + v + '.png'), fullPage: true });
  }
  const I = {};
  const toast = async () => (await p.textContent('#toast')).trim();
  await p.goto(file + '#bd-team'); await p.waitForTimeout(150);
  I.nav = await p.evaluate(() => ({ an: !document.getElementById('bdan-sub').hidden, set: !document.getElementById('bdset-sub').hidden, items: document.querySelectorAll('#bd-sub a[data-fv]').length,
    ids: [...document.querySelectorAll('[id]')].map(e => e.id).filter((x, i, a) => a.indexOf(x) !== i) }));
  await p.goto(file + '#bd-overview'); await p.waitForTimeout(150);
  await p.click('#bdo-seg button[data-v="desk"]'); I.desk = await p.evaluate(() => [...document.querySelectorAll('#view-bd-overview section.card')].filter(s => s.offsetParent).map(s => s.querySelector('h3').textContent.trim()));
  await p.click('#bdo-seg button[data-v="lead"]');
  await p.click('#view-bd-overview .hr-na a >> nth=0'); I.alertLink = await p.evaluate(() => location.hash);
  await p.goto(file + '#bd-pipeline'); await p.waitForTimeout(150);
  I.cols = await p.$$eval('.bdm-col', c => c.length);
  await p.fill('#bdp-q', 'goa'); I.goa = await p.$$eval('.bdm-card', c => c.filter(x => !x.hidden).length);
  await p.fill('#bdp-q', ''); await p.selectOption('#bdp-dt', 'Franchise'); await p.click('#bdp-f button[type=submit]'); I.fr = await p.$$eval('.bdm-card', c => c.filter(x => !x.hidden).length);
  await p.selectOption('#bdp-dt', ''); await p.click('#bdp-f button[type=submit]');
  await p.dragAndDrop('.bdm-col[data-i="3"] .bdm-card >> nth=0', '.bdm-col[data-i="4"] header'); I.drag = [await toast(), await p.textContent('.bdm-col[data-i="4"] header .chip')];
  await p.goto(file + '#bd-idle'); await p.waitForTimeout(150);
  await p.check('#bdi-all'); I.idle = await p.textContent('#bdi-n');
  await p.goto(file + '#bd-src'); await p.waitForTimeout(150);
  await p.click('#bds-tbl th[data-k="6"]'); I.srcTop = (await p.textContent('#bds-body tr:first-child td:first-child')).trim();
  await p.goto(file + '#bd-meta'); await p.waitForTimeout(150);
  await p.fill('#bdmt-id', '123456789'); await p.fill('#bdmt-l', 'Test form'); await p.click('#bdmt-f button[type=submit]'); I.meta = await p.textContent('#bdmt-n');
  await p.goto(file + '#bd-salrole'); await p.waitForTimeout(150);
  await p.fill('#bdsr-body tr:first-child input[data-f="3"]', '2'); I.sal = (await p.textContent('#bdsr-body tr:first-child [data-c]')).trim();
  await p.goto(file + '#bd-deptap'); await p.waitForTimeout(150);
  await p.click('.bdm-dep[data-d="0"] .bdm-ap[data-a="0"] [data-x="act"]'); I.dep = await p.$$eval('.bdm-dep[data-d="0"] .bdm-ap.off', x => x.length);
  await p.goto(file + '#bd-inspq'); await p.waitForTimeout(150);
  await p.click('#bdq-qs [data-q="2"]'); I.q = await p.inputValue('#bdq-id');
  await p.click('#bdq-secs [data-s="1"]'); I.q2 = (await p.textContent('#bdq-qs')).trim().slice(0, 40);
  await p.goto(file + '#bd-settings'); await p.waitForTimeout(150);
  await p.fill('.bdm-hd[data-p="5"] input', 'Signing Fee'); await p.click('.bdm-hd[data-p="5"] button[type=submit]'); I.head = (await p.textContent('.bdm-hd[data-p="5"] header .chip')).trim();
  console.log(JSON.stringify({ res: Object.fromEntries(Object.entries(res).map(([k, r]) => [k, { sw: r.sw, ok: r.ok, nav: r.nav, title: r.title, empty: r.empty }])), tw, I, errs }, null, 1));
  await b.close();
})();
