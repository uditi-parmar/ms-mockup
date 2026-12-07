// v2 check with real clicks: for every sidebar dropdown group, open its module, click the group's sidebar item, then click
// each of its tabs (opening More when needed) and confirm the page, the highlighted sidebar item and the marked tab.
// Usage: node tools/chkv2.js <file> [width...]
const { chromium } = require('playwright');
const path = require('path');
const file = 'file://' + path.resolve(__dirname, '..', process.argv[2]);
const widths = process.argv.slice(3).map(Number); if (!widths.length) widths.push(1600, 1280);
(async () => {
  const b = await chromium.launch(); const errs = [];
  for (const W of widths) {
    const p = await b.newPage({ viewport: { width: W, height: 900 } }); p.on('pageerror', e => errs.push(W + ' ' + e.message));
    await p.goto(file + '#home'); await p.waitForTimeout(300);
    const groups = await p.$$eval('.subnav .sub2', s => s.filter(x => { const par = x.closest('.subnav').previousElementSibling; return !par || getComputedStyle(par).display !== 'none'; }).map(x => ({ id: x.id, mod: x.closest('.subnav').id, items: [...x.querySelectorAll('a:not([data-tabof])')].map(a => ({ h: a.getAttribute('href'), fv: a.dataset.fv || null })) })));
    const bad = []; let n = 0;
    const state = sub => p.evaluate(sub => { const v = [...document.querySelectorAll('main.view')].filter(m => !m.hidden); let head = document.getElementById(sub).previousElementSibling; while (head.classList.contains('v2-in')) head = head.previousElementSibling.previousElementSibling; /* fix96: merged items */
      const on = [...document.querySelectorAll('.v2-tabs a.on')].map(a => a.getAttribute('href'));
      return { hash: location.hash, views: v.length, inView: !!(v[0] && v[0].querySelector('.v2-tabs')), headOn: head.classList.contains('pg-open'), on, lists: [...document.querySelectorAll('.subnav .sub2')].some(s => s.offsetParent) }; }, sub);
    for (const g of groups) {
      await p.evaluate(m => { const t = document.querySelector(`.nav a[data-view][aria-controls="${m}"]`) || [...document.querySelectorAll('.nav a[data-view]')].find(a => a.nextElementSibling && a.nextElementSibling.id === m); if (t) location.hash = t.getAttribute('href').slice(1); }, g.mod);
      await p.waitForTimeout(80);
      const inMerged = await p.evaluate(id => document.getElementById(id).previousElementSibling.classList.contains('v2-in'), g.id);
      if (inMerged) { /* fix96: an absorbed group is reached through the merged item, then its area switch */
        const own = await p.evaluate(id => { let h = document.getElementById(id).previousElementSibling; while (h.classList.contains('v2-in')) h = h.previousElementSibling.previousElementSibling; return h.nextElementSibling.id; }, g.id);
        await p.click(`#${own} >> xpath=preceding-sibling::a[1]`); await p.waitForTimeout(80);
        await p.click(`.v2-areas a[href="${g.items[0].h}"]`); await p.waitForTimeout(80);
      } else { await p.click(`#${g.id} >> xpath=preceding-sibling::a[1]`); await p.waitForTimeout(80); }
      for (const it of g.items.filter(i => i.fv)) {
        const tab = await p.$(`.v2-tabs .v2-row a[href="${it.h}"]`);
        if (tab) await tab.click(); else { await p.click('.v2-more > button'); await p.waitForTimeout(30); await p.click(`.v2-menu a[href="${it.h}"]`); }
        await p.waitForTimeout(80); n++;
        const r = await state(g.id);
        if (r.hash !== it.h || r.views !== 1 || !r.inView || !r.headOn || r.on.length !== 1 || r.on[0] !== it.h || r.lists) bad.push(it.h + ' ' + JSON.stringify(r));
      }
    }
    console.log(W, JSON.stringify({ groups: groups.length, tabsClicked: n, badCount: bad.length, bad: bad.slice(0, 6) }));
    await p.close();
  }
  console.log('errs', errs.slice(0, 5)); await b.close();
})();
