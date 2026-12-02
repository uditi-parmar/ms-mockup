// fix63 check: each Offer Letter & Templates section shows what the live page shows, and every control responds.
// Usage: node tools/chk63.js [shotsDir]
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
    const view = () => p.evaluate(() => { const m = document.getElementById('ol-main');
      return { modes: [...m.querySelectorAll('[data-olm]')].map(x => x.textContent.replace(/^\d/, '') + (x.classList.contains('on') ? '*' : '')),
        tpls: [...m.querySelectorAll('[data-oltpl]')].map(x => x.textContent.replace(/^\d/, '') + (x.classList.contains('on') ? '*' : '')),
        inputs: [...m.querySelectorAll('input,select')].filter(x => x.offsetParent && !x.dataset.f).map(x => x.tagName === 'SELECT' ? 'select:' + x.value : x.type + ':' + (x.placeholder || '')),
        btns: [...m.querySelectorAll('button')].filter(x => x.offsetParent && !x.dataset.olm && !x.dataset.oltpl).map(x => x.textContent.trim()).slice(0, 12),
        text: (m.querySelector('.ol-start span,.ol-none0,.ol-upt,.ol-q') || {}).textContent }; });
    await p.goto(file + '#hr-letters'); await p.waitForTimeout(250);
    const r = R[W] = { views: {} };
    const at = async (k, mode) => { await p.click(`.ol-nav [data-olt="${k}"]`); if (mode) await p.click(`[data-olm="${mode}"]`); await p.waitForTimeout(50); r.views[k + (mode ? '/' + mode : '')] = await view();
      if (out) await p.screenshot({ path: path.join(out, `chk63-${W}-${k}${mode ? '-' + mode : ''}.png`), fullPage: true }); };
    for (const [k, m] of [['offer', 'gen'], ['offer', 'up'], ['offer', 'ack'], ['appoint'], ['intern', 'gen'], ['intern', 'up'], ['trainee', 'gen'], ['trainee', 'up'], ['exp', 'gen'], ['exp', 'up'], ['appraisal'], ['promotion'], ['transfer'], ['custom'], ['templates']]) await at(k, m);
    const s = r.flow = {};
    // offer: template, write, fill, preview, complete
    await p.click('[data-olt="offer"]'); await p.click('[data-olm="gen"]'); await p.click('[data-oltpl="3"]'); s.tpl = await p.textContent('[data-oltpl].on');
    await p.click('[data-ola="new"]'); s.chip = await p.textContent('.ol-dr.on'); s.dlDisabled = await p.$eval('[data-ola="pdf"]', x => x.disabled);
    await p.click('[data-ola="done"]'); s.blocked = await toast();
    await p.selectOption('[data-f="sal"]', 'Miss'); await p.fill('[data-f="name"]', 'Riya Kapoor');
    for (const [k, v] of [['des', 'Associate'], ['dept', 'Front Desk'], ['prop', 'Gokarna Luxuria'], ['mgr', 'Vivek Arora'], ['ctc', '18000'], ['pl', '12']]) await p.fill(`[data-f="${k}"]`, v);
    await p.selectOption('[data-f="sd"]', { index: 1 }); await p.selectOption('[data-f="np"]', { index: 2 });
    s.ready = [await p.textContent('.ol-dr.on'), await p.$eval('[data-ola="pdf"]', x => x.disabled)];
    s.preview = (await p.textContent('.ol-paper')).replace(/\s+/g, ' ').slice(0, 140);
    if (out) await p.screenshot({ path: path.join(out, `chk63-${W}-offer-form.png`), fullPage: true });
    await p.click('[data-oli="form"]'); s.info = await toast();
    await p.click('[data-ola="done"]'); s.done = await toast(); s.sentRows = await p.$$eval('.ol-sent tbody tr', x => x.length);
    // upload validation + success
    await p.click('[data-olm="up"]'); await p.click('.ol-upf button[type=submit]'); s.upBlocked = await toast();
    await p.fill('.ol-upf [name=n]', 'Offer: Nikhil Shetty'); await p.fill('.ol-upf [name=e]', 'candidate@example.com');
    await p.setInputFiles('.ol-upf [name=f]', { name: 'letter.pdf', mimeType: 'application/pdf', buffer: Buffer.from('%PDF-1.4') });
    await p.click('.ol-upf button[type=submit]'); s.upDone = await toast();
    await p.click('[data-olm="ack"]'); await p.selectOption('[data-ola="ackm"]', 'October 2026'); s.ack = await p.textContent('.ol-none0');
    // experience: filters, start letters, upload by employee
    await p.click('[data-olt="exp"]'); await p.click('[data-olm="gen"]'); s.expDisabled = await p.$eval('[data-ola="mkexp"]', x => x.disabled);
    await p.click('[data-olw="Everyone"]'); s.everyone = await p.textContent('.ol-all');
    await p.selectOption('[data-ola="prop"]', 'Goa Luxuria'); s.goa = await p.textContent('.ol-all');
    await p.selectOption('[data-ola="prop"]', 'All properties'); await p.fill('[data-ola="eq"]', '1'); s.search = await p.textContent('.ol-all'); await p.fill('[data-ola="eq"]', '');
    await p.click('[data-ola="selall"]'); s.startBtn = await p.textContent('[data-ola="mkexp"]'); await p.click('[data-ola="mkexp"]'); s.expDrafts = await p.$$eval('.ol-dr', x => x.length);
    s.expPrev = (await p.textContent('.ol-paper')).replace(/\s+/g, ' ').slice(0, 120);
    await p.click('[data-olm="up"]'); await p.fill('[data-ola="q"]', 'IHPL9903'); await p.click('[data-olpick]'); s.expUp = await p.textContent('.ol-upt');
    // appraisal: live wording, add people
    await p.click('[data-olt="appraisal"]'); s.apChip = await p.textContent('.ol-dr.on'); s.apPrev = (await p.textContent('.ol-paper')).replace(/\s+/g, ' ').slice(0, 330);
    s.apJ = await (async () => { await p.click('[data-oltpl="1"]'); return [await p.textContent('.ol-dr.on'), await p.isVisible('[data-f="ref"]'), (await p.textContent('.ol-paper')).includes('Ref. No.: JAW/HR/2026/114'), await p.textContent('.ol-edh b')]; })();
    s.apM = await (async () => { await p.click('[data-oltpl="2"]'); return [await p.textContent('.ol-dr.on'), await p.isVisible('[data-f="mname"]'), (await p.textContent('.ol-paper')).includes('Arvind Nair'), await p.textContent('.ol-edh b'), await p.textContent('.ol-nav [data-olt="appraisal"] em')]; })();
    if (out) await p.screenshot({ path: path.join(out, `chk63-${W}-appraisal-mvr.png`), fullPage: true });
    await p.click('[data-oltpl="0"]'); s.ap0 = await p.textContent('.ol-dr.on'); await p.click('[data-oltpl="2"]'); s.apTpl = await p.textContent('[data-oltpl].on');
    s.placeholders = await p.evaluate(() => [...document.querySelectorAll('#view-hr-letters *')].some(e => /Employee \d/.test(e.textContent)) || /Employee \d/.test(document.querySelector('#view-hr-letters').innerHTML));
    await p.click('[data-ola="add"]'); await p.fill('[data-ola="q"]', 'IHPL9909'); await p.click('[data-olpick]'); s.apN = await p.$$eval('.ol-dr', x => x.length);
    await p.click('[data-ola="done"]'); s.apDone = await toast();
    await p.click('[data-olt="promotion"]'); s.prPrev = (await p.textContent('.ol-paper')).replace(/\s+/g, ' ').slice(0, 330);
    if (out) await p.screenshot({ path: path.join(out, `chk63-${W}-promotion-form.png`), fullPage: true });
    await p.click('[data-olt="transfer"]'); await p.fill('[data-ola="q"]', 'Joel'); await p.click('[data-olpick]'); s.tr = await p.isVisible('.ol-form');
    await p.click('[data-olt="custom"]'); await p.fill('[data-ola="q"]', 'IHPL9912'); await p.click('[data-olpick]'); s.cu = await p.isVisible('textarea[data-f="body"]');
    await p.click('[data-olt="templates"]'); s.cards = await p.$$eval('.ol-card', x => x.map(c => c.querySelector('b').textContent));
    await p.click('[data-olgo="offer"][data-oltp="1"]'); s.routed = [await p.textContent('#ol-title'), await p.textContent('[data-oltpl].on')];
    s.fit = await p.evaluate(() => { const c = document.querySelector('#view-hr-letters .ol-wrap').getBoundingClientRect(); return [...document.querySelectorAll('#view-hr-letters .ol-wrap *')].filter(e => e.offsetParent && e.getBoundingClientRect().right > c.right + 1).map(e => e.className || e.tagName).slice(0, 5); });
    await p.close();
  }
  console.log(JSON.stringify({ R, errs }, null, 1));
  await b.close();
})();
