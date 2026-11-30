// Check every view of Maintenance, Dashboards, Founder approvals, My Portal, Team, Travel, Tasks & Projects, OKR and Revenue at 1600px:
// no horizontal page scroll, exactly the routed view shown, its sidebar item highlighted, every visible table container fits
// (no .tbl-wrap / overflow-x container around a table with scrollWidth > clientWidth), no console/page errors, full-page screenshots.
// The view list is read from the page's routing maps, so split pages are picked up automatically.
const { chromium } = require('playwright');
const path = require('path');
const file = 'file://' + path.resolve(__dirname, '..', 'mms-home.html');
const out = process.argv[2] || '/private/tmp/claude-501/-Users-pc-Desktop/73bbaed5-c86b-4b7a-a38d-7a52282cbc36/scratchpad/shots';
const PFX = /^(mt|db|ap|mp|tm|tv|tk|ok|rv)-/;
(async () => {
  require('fs').mkdirSync(out, { recursive: true });
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
  const errs = [];
  p.on('pageerror', e => errs.push(e.message));
  p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  await p.goto(file + '#home'); await p.waitForTimeout(200);
  const V = await p.evaluate(pfx => [...document.querySelectorAll('.nav a[data-fv]')].map(a => a.dataset.fv).filter(v => new RegExp(pfx).test(v)), PFX.source);
  const res = {}, tw = {};
  for (const v of V) {
    await p.goto(file + '#' + v); await p.waitForTimeout(250);
    res[v] = await p.evaluate(id => {
      const shown = [...document.querySelectorAll('main.view')].filter(m => !m.hidden).map(m => m.id);
      const want = 'view-' + id;
      const on = [...document.querySelectorAll('.nav a.on')];
      const navOk = on.length === 1 && on[0].dataset.fv === id;
      const v = document.getElementById(want);
      const box = v ? [...new Set([...v.querySelectorAll('.tbl-wrap'), ...[...v.querySelectorAll('table')].map(t => {
        for (let e = t.parentElement; e && e !== v; e = e.parentElement) { const o = getComputedStyle(e).overflowX; if (o === 'auto' || o === 'scroll' || o === 'hidden') return e; }
        return null; }).filter(Boolean)])] : [];
      const wide = box.filter(w => w.offsetParent && w.scrollWidth > w.clientWidth + 1).map(w => `${((w.querySelector('th') || {}).textContent || '?').trim().slice(0, 20)}: ${w.scrollWidth}>${w.clientWidth}`);
      const vr = v ? v.getBoundingClientRect().right : 0;
      [...(v ? v.querySelectorAll('table') : [])].filter(t => t.offsetParent && t.getBoundingClientRect().right > vr + 1).forEach(t => wide.push(`spill ${((t.querySelector('th') || {}).textContent || '?').trim().slice(0, 20)}: ${Math.round(t.getBoundingClientRect().right)}>${Math.round(vr)}`));
      return { sw: document.documentElement.scrollWidth, ok: shown.length === 1 && shown[0] === want && navOk, nav: on.map(a => a.textContent.trim()).join('|'), title: document.title, wide };
    }, v);
    if (res[v].wide.length) tw[v] = res[v].wide;
    await p.screenshot({ path: path.join(out, 'chk50-' + v + '.png'), fullPage: true });
  }
  const dup = await p.evaluate(() => [...document.querySelectorAll('[id]')].map(e => e.id).filter((x, i, a) => a.indexOf(x) !== i));
  const bad = Object.entries(res).filter(([, r]) => r.sw !== 1600 || !r.ok).map(([k, r]) => ({ v: k, sw: r.sw, ok: r.ok, nav: r.nav }));
  console.log(JSON.stringify({ views: V.length, sw: [...new Set(Object.values(res).map(r => r.sw))], okFalse: Object.values(res).filter(r => !r.ok).length, bad, tw, dupIds: dup,
    titles: Object.fromEntries(Object.entries(res).map(([k, r]) => [k, r.title])), errs }, null, 1));
  await b.close();
})();
