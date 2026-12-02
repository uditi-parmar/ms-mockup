// fix62 check: Offer Letter & Templates uses one grouped side list (no stacked tab bars); every letter type and button responds.
// Usage: node tools/chk62.js [shotsDir]
const { chromium } = require('playwright');
const path = require('path');
const file = 'file://' + path.resolve(__dirname, '..', 'mms-home.html');
const out = process.argv[2];
(async () => {
  const b = await chromium.launch(); const R = {}; const errs = [];
  for (const W of [1600, 1280]) {
    const p = await b.newPage({ viewport: { width: W, height: 900 } });
    p.on('pageerror', e => errs.push(W + ' ' + e.message));
    const toast = async () => ((await p.$('#toast:not([hidden])')) ? (await p.textContent('#toast')).trim() : '');
    await p.goto(file + '#hr-letters'); await p.waitForTimeout(250);
    const r = R[W] = {};
    r.layout = await p.evaluate(() => ({ tabBars: document.querySelectorAll('#view-hr-letters .ol-tabs,#view-hr-letters .ol-seg').length,
      groups: [...document.querySelectorAll('.ol-ng p')].map(x => x.textContent), items: document.querySelectorAll('.ol-nav [data-olt]').length }));
    r.types = {};
    for (const t of await p.$$eval('.ol-nav [data-olt]', a => a.map(x => x.dataset.olt))) {
      await p.click(`.ol-nav [data-olt="${t}"]`); await p.waitForTimeout(60);
      r.types[t] = await p.evaluate(() => ({ h: document.getElementById('ol-title').textContent, acts: [...document.querySelectorAll('.ol-hda button')].map(x => x.textContent.trim()), cur: document.querySelector('.ol-nav [aria-current]')?.dataset.olt }));
      if (out) await p.screenshot({ path: path.join(out, `chk62-${W}-${t}.png`), fullPage: true });
    }
    const s = r.flow = {};
    await p.click('[data-olt="offer"]'); await p.click('[data-ola="new"]'); s.form = await p.isVisible('.ol-form');
    s.tplSel = await p.$$eval('[data-ola="tpl"] option', o => o.length);
    await p.click('[data-ola="done"]'); s.blocked = await toast();
    await p.selectOption('[data-f="sal"]', 'Miss'); await p.fill('[data-f="name"]', 'Employee 149');
    for (const [k, v] of [['des', 'Associate'], ['dept', 'Front Desk'], ['prop', 'Gokarna Luxuria'], ['mgr', 'Employee 150'], ['ctc', '18000'], ['pl', '12']]) await p.fill(`[data-f="${k}"]`, v);
    await p.selectOption('[data-f="sd"]', { index: 1 }); await p.selectOption('[data-f="np"]', { index: 2 });
    s.miss = await p.textContent('.ol-miss'); s.badge = await p.textContent('.ol-nav [data-olt="offer"] em');
    await p.click('[data-ola="prev"]'); s.preview = await p.isVisible('.ol-paper');
    if (out) await p.screenshot({ path: path.join(out, `chk62-${W}-offer-form.png`), fullPage: true });
    await p.selectOption('[data-ola="tpl"]', '3'); s.tplH = await p.textContent('.ol-edh h4');
    await p.selectOption('[data-ola="tpl"]', '2'); s.internFields = await p.isVisible('[data-f="addr"]');
    await p.selectOption('[data-ola="tpl"]', '0');
    for (const [k, v] of [['des', 'Associate'], ['dept', 'Front Desk'], ['prop', 'Gokarna Luxuria'], ['mgr', 'Employee 150'], ['ctc', '18000'], ['pl', '12']]) await p.fill(`[data-f="${k}"]`, v);
    await p.selectOption('[data-f="sal"]', 'Miss'); await p.selectOption('[data-f="sd"]', { index: 1 }); await p.selectOption('[data-f="np"]', { index: 2 });
    await p.click('[data-ola="word"]'); s.word = await toast();
    await p.click('[data-ola="done"]'); s.done = await toast(); s.sentRows = await p.$$eval('.ol-main tbody tr', x => x.length);
    await p.click('[data-olv="ack"]'); await p.selectOption('[data-ola="ackm"]', 'October 2026'); s.ack = await p.textContent('.ol-main .mt-empty');
    await p.click('[data-olv="sent"]');
    await p.click('[data-ola="upopen"]'); s.up = await p.isVisible('.ol-upf'); await p.click('.ol-upf button[type=submit]'); s.upBlocked = await toast(); await p.click('[data-ola="upclose"]');
    await p.click('[data-olt="appoint"]'); await p.click('[data-ola="upopen"]'); await p.fill('.ol-upf [name=n]', 'Employee 151'); await p.fill('.ol-upf [name=e]', 'candidate@example.com');
    await p.setInputFiles('.ol-upf [name=f]', { name: 'letter.pdf', mimeType: 'application/pdf', buffer: Buffer.from('%PDF-1.4') });
    await p.click('.ol-upf button[type=submit]'); s.appoint = await toast();
    await p.click('[data-olt="exp"]'); await p.click('[data-olw="Everyone"]'); await p.click('[data-ola="selall"]'); await p.click('[data-ola="mkexp"]'); s.exp = await p.$$eval('.ol-dr', x => x.length);
    await p.click('[data-ola="pick"]'); s.pickAgain = await p.isVisible('.ol-pp'); await p.click('[data-ola="pickclose"]');
    await p.click('[data-olt="appraisal"]'); await p.click('[data-ola="add"]'); await p.fill('[data-ola="q"]', '145'); await p.click('[data-olpick]'); s.ap = await p.$$eval('.ol-dr', x => x.length);
    await p.click('[data-olt="transfer"]'); await p.click('[data-ola="add"]'); await p.fill('[data-ola="q"]', 'Employee 14'); await p.click('[data-olpick]'); s.tr = await p.isVisible('.ol-form');
    await p.click('[data-olt="custom"]'); await p.fill('[data-ola="q"]', 'IHPL9912'); await p.click('[data-olpick]'); s.cu = await p.isVisible('textarea[data-f="body"]');
    await p.click('[data-olt="templates"]'); s.cards = await p.$$eval('.ol-card', x => x.length);
    await p.click('[data-olgo="offer"][data-oltp="3"]'); s.routed = [await p.textContent('#ol-title'), await p.$eval('[data-ola="tpl"]', x => x.selectedOptions[0].text)];
    await p.click('[data-olt="templates"]'); await p.click('[data-olgo="promotion"][data-oltp="2"]'); s.routed2 = [await p.textContent('#ol-title'), await p.isVisible('[data-ola="q"]')];
    await p.focus('.ol-nav [data-olt="promotion"]'); await p.keyboard.press('ArrowDown'); s.key = await p.textContent('#ol-title');
    s.fit = await p.evaluate(() => { const c = document.querySelector('#view-hr-letters .ol-wrap').getBoundingClientRect(); return [...document.querySelectorAll('#view-hr-letters .ol-wrap *')].filter(e => e.offsetParent && e.getBoundingClientRect().right > c.right + 1).map(e => e.className || e.tagName).slice(0, 5); });
    await p.close();
  }
  console.log(JSON.stringify({ R, errs }, null, 1));
  await b.close();
})();
