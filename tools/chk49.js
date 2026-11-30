// Check the HR pages (one view per live page) at 1600px: no horizontal page scroll, right view shown, sidebar item highlighted,
// every visible table fits its card (no sideways scroll inside .tbl-wrap), no console/page errors, full-page screenshots,
// Overview tiles / Needs attention rows / seat rows land on the right page, and a few page interactions.
const { chromium } = require('playwright');
const path = require('path');
const file = 'file://' + path.resolve(__dirname, '..', 'mms-home.html');
const out = process.argv[2] || '/private/tmp/claude-501/-Users-pc-Desktop/73bbaed5-c86b-4b7a-a38d-7a52282cbc36/scratchpad/shots';
const HR = ['overview','emp','pos','onb','forms','openreq','openpos','recruit','letters','resig','exits','exitrep','att','punch','punchap','leave','compoff','reg','lbal','ledger','rules','matt',
  'tds','tds-classic','assets','itreq','wf','wf-classic','head','perf','gaps','reports','settings','import','fix','hol','shifts','lf','salc','doct','uniform','lochr'].map(v => 'hr-' + v);
const V = [...HR, 'tm-overview', 'rv-overview', 'home'];
(async () => {
  require('fs').mkdirSync(out, { recursive: true });
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
  const errs = [];
  p.on('pageerror', e => errs.push(e.message));
  p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  const res = {}, tw = {};
  for (const v of V) {
    await p.goto(file + '#' + v); await p.waitForTimeout(300);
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
    await p.screenshot({ path: path.join(out, 'chk49-' + v + '.png'), fullPage: true });
  }
  // Overview links: tiles, Needs attention rows, seat rows
  const I = { links: {} };
  const go = async (sel, i) => { await p.goto(file + '#hr-overview'); await p.waitForTimeout(150); const l = p.locator(sel).nth(i); const t = (await l.textContent()).trim().replace(/\s+/g, ' ').slice(0, 24);
    await l.click(); await p.waitForTimeout(150); return [t, await p.evaluate(() => location.hash.slice(1) + (document.getElementById('view-' + location.hash.slice(1)).hidden ? ' HIDDEN' : ''))]; };
  for (let i = 0; i < 6; i++) { const [t, h] = await go('.hr2-lk > a', i); I.links['tile ' + t] = h; }
  for (let i = 0; i < 6; i++) { const [t, h] = await go('.hr-na a', i); I.links['need ' + t] = h; }
  { const [t, h] = await go('#hro-seats tr td:nth-child(3)', 0); I.links['seat row ' + t] = h; }
  { const [t, h] = await go('#hro-seats a', 1); I.links['seat link ' + t] = h; }
  // sidebar groups
  await p.goto(file + '#hr-matt'); await p.waitForTimeout(200);
  I.nav = await p.evaluate(() => ({ att: !document.getElementById('hratt-sub').hidden, ppl: !document.getElementById('hrppl-sub').hidden, items: document.querySelectorAll('#hr-sub a[data-fv]').length,
    matt: document.querySelectorAll('#view-hr-matt tbody tr').length, ids: [...document.querySelectorAll('[id]')].map(e => e.id).filter((x, i, a) => a.indexOf(x) !== i) }));
  // interactions
  const toast = async () => (await p.textContent('#toast')).trim();
  await p.goto(file + '#hr-onb'); await p.waitForTimeout(150);
  await p.selectOption('#hrh-obs', 'all'); I.obRows = await p.$$eval('#hrh-ob tr', r => r.length);
  await p.goto(file + '#hr-recruit'); await p.waitForTimeout(150);
  I.recruit = await p.evaluate(() => { const v = document.getElementById('view-hr-recruit'); return { banner: !v.querySelector('.hr2-mine').hidden, table: !v.querySelector('.hr2-opw').hidden, empty: !v.querySelector('.hr2-ope').hidden }; });
  await p.goto(file + '#hr-emp'); await p.waitForTimeout(150);
  await p.click('#view-hr-emp .hr2-all'); I.checked = await p.$$eval('#hrp-emp .hr-cb', c => c.filter(x => x.checked).length);
  await p.goto(file + '#hr-pos'); await p.waitForTimeout(150);
  I.pick = await p.evaluate(() => { const c = document.querySelector('#view-hr-pos .hr2-pick').getBoundingClientRect(), f = document.querySelector('#view-hr-pos .hr2-pick .fld').getBoundingClientRect(), l = document.querySelector('#view-hr-pos .hr2-pick .link').getBoundingClientRect();
    return { leftGap: Math.round(f.left - c.left), rightGap: Math.round(c.right - l.right), fldMid: Math.round((f.top + f.bottom) / 2 - (c.top + c.bottom) / 2), linkMid: Math.round((l.top + l.bottom) / 2 - (c.top + c.bottom) / 2) }; });
  await p.selectOption('#hrp-prop', { label: 'Bhimtal Select (BHIM) - 0 positions' }); I.pe = await p.isVisible('#hrp-pe');
  await p.goto(file + '#hr-leave'); await p.waitForTimeout(150);
  await p.click('#view-hr-leave .hr2-seg button:nth-child(4)'); I.leaveAll = (await p.textContent('#view-hr-leave .hr2-segt')).trim();
  await p.goto(file + '#hr-wf-classic'); await p.waitForTimeout(150);
  await p.fill('#view-hr-wf-classic .hr2-wfq', 'goa'); I.wfFilter = await p.$$eval('#view-hr-wf-classic tbody.hr2-wfov tr', r => r.filter(x => !x.hidden).length);
  await p.goto(file + '#hr-settings'); await p.waitForTimeout(150);
  await p.fill('.hr-le[data-k="exit"] .hr-add input', 'Test reason'); await p.click('.hr-le[data-k="exit"] .hr-add button');
  I.exitN = await p.textContent('.hr-le[data-k="exit"] .hr-n');
  await p.goto(file + '#hr-doct'); await p.waitForTimeout(150);
  await p.click('#hrv-body'); await p.click('#hrv-vars button >> nth=0'); I.ins = (await p.inputValue('#hrv-body')).includes('{{full_name}}');
  await p.goto(file + '#hr-uniform'); await p.waitForTimeout(150);
  await p.click('#hru-steps tr:first-child button'); I.uniformToast = await toast();
  console.log(JSON.stringify({ res: Object.fromEntries(Object.entries(res).map(([k, r]) => [k, { sw: r.sw, ok: r.ok, nav: r.nav, title: r.title, empty: r.empty }])), tw, I, errs }, null, 1));
  await b.close();
})();
