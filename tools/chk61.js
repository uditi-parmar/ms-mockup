// fix61 check: HR sidebar has one "Employees" link (no People dropdown); every Offer Letter & Templates tab and button responds.
// Usage: node tools/chk61.js [shotsDir]
const { chromium } = require('playwright');
const path = require('path');
const file = 'file://' + path.resolve(__dirname, '..', 'mms-home.html');
const out = process.argv[2];
(async () => {
  const b = await chromium.launch(); const R = {}; const errs = [];
  for (const W of [1600, 1280]) {
    const p = await b.newPage({ viewport: { width: W, height: 900 } });
    p.on('pageerror', e => errs.push(W + ' ' + e.message));
    await p.goto(file + '#hr-emp'); await p.waitForTimeout(250);
    const toast = async () => ((await p.$('#toast:not([hidden])')) ? (await p.textContent('#toast')).trim() : '');
    const r = R[W] = {};
    r.nav = await p.evaluate(() => ({ people: !!document.querySelector('[data-hrppl]'), emp: document.querySelector('#hr-sub > a[data-fv="hr-emp"]')?.textContent.trim(),
      active: document.querySelector('#hr-sub > a[data-fv="hr-emp"]')?.getAttribute('aria-current') || document.querySelector('#hr-sub > a[data-fv="hr-emp"]')?.className, crumb: document.querySelector('#view-hr-emp .crumb').textContent }));
    await p.goto(file + '#hr-letters'); await p.waitForTimeout(250);
    const tabs = await p.$$eval('#ol-tabs [data-olt]', a => a.map(x => x.dataset.olt));
    r.tabs = {};
    for (const t of tabs) {
      await p.click(`[data-olt="${t}"]`); await p.waitForTimeout(80);
      const info = await p.evaluate(() => ({ title: document.getElementById('ol-title').textContent, btns: [...document.querySelectorAll('#ol-body button')].filter(x => x.offsetParent).map(x => x.textContent.trim().slice(0, 28)), empty: document.querySelector('#ol-body .mt-empty')?.textContent }));
      r.tabs[t] = info;
      if (out) await p.screenshot({ path: path.join(out, `chk61-${W}-${t}.png`), fullPage: true });
    }
    // Offer: new letter, fill, preview, complete
    const s = r.flow = {};
    await p.click('[data-olt="offer"]');
    await p.click('[data-ola="new"]'); s.form = await p.isVisible('.ol-form');
    s.miss0 = (await p.textContent('.ol-miss')).slice(0, 20);
    await p.click('[data-ola="done"]'); s.blocked = await toast();
    await p.selectOption('[data-f="sal"]', 'Miss'); await p.fill('[data-f="name"]', 'Employee 149');
    for (const [k, v] of [['des', 'Associate'], ['dept', 'Front Desk'], ['prop', 'Gokarna Luxuria'], ['mgr', 'Employee 150'], ['ctc', '18000'], ['pl', '12']]) await p.fill(`[data-f="${k}"]`, v);
    await p.selectOption('[data-f="sd"]', { index: 1 }); await p.selectOption('[data-f="np"]', { index: 2 });
    s.miss1 = await p.textContent('.ol-miss'); s.chip = await p.textContent('.ol-dr.on [data-old]');
    await p.click('[data-ola="prev"]'); s.preview = (await p.textContent('.ol-paper')).slice(0, 80);
    if (out) await p.screenshot({ path: path.join(out, `chk61-${W}-offer-form.png`), fullPage: true });
    await p.click('[data-ola="pdf"]'); s.pdf = await toast();
    await p.click('[data-ola="done"]'); s.done = await toast(); s.sentRows = await p.$$eval('#ol-body tbody tr', x => x.length);
    // template pills, upload step, ack step
    await p.click('[data-oltpl="1"]'); s.tplOn = await p.textContent('[data-oltpl].on');
    await p.click('[data-ols="up"]'); await p.click('[data-ola="upopen"]'); s.upForm = await p.isVisible('.ol-upf');
    await p.click('.ol-upf button[type=submit]'); s.upBlocked = await toast();
    await p.click('[data-ola="upclose"]'); s.upClosed = !(await p.isVisible('.ol-upf'));
    await p.click('[data-ols="ack"]'); await p.selectOption('[data-ola="ackm"]', 'October 2026'); s.ack = await p.textContent('#ol-body .mt-empty');
    // Experience: pick people
    await p.click('[data-olt="exp"]'); await p.click('[data-olw="Everyone"]'); s.expList = await p.$$eval('.ol-pp li', x => x.length);
    await p.click('[data-ola="selall"]'); s.expBtn = await p.textContent('[data-ola="mkexp"]');
    await p.click('[data-ola="mkexp"]'); s.expDrafts = await p.$$eval('.ol-dr', x => x.length);
    await p.click('[data-old="0"]'); s.expName = await p.inputValue('[data-f="name"]');
    await p.click('[data-ola="discard"]'); s.expAfter = await p.$$eval('.ol-dr', x => x.length);
    // Appraisal: existing draft, add more people via search
    await p.click('[data-olt="appraisal"]'); s.apDraft = await p.textContent('.ol-dr.on'); await p.click('[data-ola="add"]');
    await p.fill('[data-ola="q"]', '145'); s.hits = await p.$$eval('[data-olpick]', x => x.length); await p.click('[data-olpick]'); s.apDrafts = await p.$$eval('.ol-dr', x => x.length);
    await p.click('[data-olx="0"]'); s.apX = await p.$$eval('.ol-dr', x => x.length);
    // Transfer: search then form
    await p.click('[data-olt="transfer"]'); await p.fill('[data-ola="q"]', 'Employee 14'); await p.click('[data-olpick]'); s.trForm = await p.isVisible('.ol-form');
    // Custom: textarea
    await p.click('[data-olt="custom"]'); await p.fill('[data-ola="q"]', 'IHPL9912'); await p.click('[data-olpick]'); s.cuArea = await p.isVisible('textarea[data-f="body"]');
    // Templates: open buttons route to the right tab + template
    await p.click('[data-olt="templates"]'); s.cards = await p.$$eval('.ol-card', x => x.length);
    await p.click('[data-olgo="promotion"][data-oltp="2"]'); s.routed = [await p.textContent('#ol-title'), await p.textContent('[data-oltpl].on')];
    // Appoint: upload & email works
    await p.click('[data-olt="appoint"]'); await p.click('[data-ola="upopen"]'); await p.fill('.ol-upf [name=n]', 'Employee 151'); await p.fill('.ol-upf [name=e]', 'candidate@example.com');
    await p.setInputFiles('.ol-upf [name=f]', { name: 'letter.pdf', mimeType: 'application/pdf', buffer: Buffer.from('%PDF-1.4') });
    await p.click('.ol-upf button[type=submit]'); s.appoint = await toast(); s.appointRows = await p.$$eval('#ol-body tbody tr', x => x.length);
    // keyboard on tabs
    await p.focus('[data-olt="appoint"]'); await p.keyboard.press('ArrowRight'); s.key = await p.textContent('#ol-title');
    // fit: nothing wider than the card
    s.fit = await p.evaluate(() => { const c = document.querySelector('#view-hr-letters .card.panel').getBoundingClientRect(); return [...document.querySelectorAll('#view-hr-letters .card.panel *')].filter(e => e.offsetParent && e.getBoundingClientRect().right > c.right + 1).map(e => e.className || e.tagName).slice(0, 5); });
    await p.close();
  }
  console.log(JSON.stringify({ R, errs }, null, 1));
  await b.close();
})();
