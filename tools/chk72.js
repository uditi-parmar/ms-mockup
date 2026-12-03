// fix72 check: every HR sidebar item opens its page with its dropdown open and the item marked; new pages work; calculator matches live.
const { chromium } = require('playwright');
const path = require('path');
const file = 'file://' + path.resolve(__dirname, '..', 'mms-home.html');
const out = process.argv[2];
(async () => {
  const b = await chromium.launch(); const errs = [];
  for (const W of [1600, 1280]) {
    const p = await b.newPage({ viewport: { width: W, height: 900 } });
    p.on('pageerror', e => errs.push(W + ' ' + e.message));
    const toast = async () => ((await p.$('#toast:not([hidden])')) ? (await p.textContent('#toast')).trim() : '');
    await p.goto(file + '#hr-overview'); await p.waitForTimeout(250);
    const items = await p.$$eval('#hr-sub a[data-fv]', a => a.map(x => x.dataset.fv));
    const bad = [];
    for (const h of items) {
      await p.goto(file + '#' + h); await p.waitForTimeout(80);
      const r = await p.evaluate(h => { const a = document.querySelector(`#hr-sub a[data-fv="${h}"]`); const sub = a.closest('.sub2'); const v = [...document.querySelectorAll('main.view')].filter(m => !m.hidden);
        return { shown: v.length === 1 ? v[0].id : v.map(x => x.id).join(','), hrOpen: !document.getElementById('hr-sub').hidden, on: a.classList.contains('on'), ddOpen: sub ? !sub.hidden : true, title: document.title }; }, h);
      if (!r.shown || r.shown.includes(',') || !r.hrOpen || !r.on || !r.ddOpen) bad.push(h + ' ' + JSON.stringify(r));
    }
    const groups = await p.$$eval('#hr-sub > a', a => a.map(x => x.textContent.trim() + (x.nextElementSibling && x.nextElementSibling.classList.contains('sub2') ? ' (' + x.nextElementSibling.querySelectorAll('a').length + ')' : '')));
    const s = {};
    await p.goto(file + '#hr-calc'); await p.waitForTimeout(150);
    s.calc = [await p.inputValue('#sc-net'), await p.textContent('#sc-earn'), await p.textContent('#sc-emp')].map(x => x.replace(/\s+/g, ' ').slice(0, 160));
    await p.check('[name="sc-m"][value="net"]'); await p.fill('#sc-net', '20000'); s.rev = [await p.inputValue('#sc-ctc'), await p.textContent('#sc-nm')];
    await p.click('#sc-print'); s.print = await toast();
    if (out) await p.screenshot({ path: path.join(out, `chk72-${W}-calc.png`), fullPage: true });
    await p.goto(file + '#hr-cand'); await p.waitForTimeout(150);
    s.cols = await p.$$eval('.cp-ch', x => x.map(c => c.textContent.replace(/\s+/g, ' ').trim()));
    await p.selectOption('[data-cpi="0"]', 'Shortlisted'); s.move = [await toast(), (await p.$$eval('.cp-ch', x => x.map(c => c.textContent.replace(/\s+/g, '')))).join(' ')];
    await p.fill('#cp-q', 'Rohit'); s.search = await p.$$eval('.cp-card', x => x.length);
    if (out) await p.screenshot({ path: path.join(out, `chk72-${W}-cand.png`), fullPage: true });
    await p.goto(file + '#hr-refs'); await p.waitForTimeout(150); s.refs = await p.$$eval('#rf-b tr', x => x.length);
    await p.click('[data-rfc="0"]'); s.close = [await toast(), await p.textContent('.rf-seg [data-rf="Submitted"]')];
    await p.click('[data-rf="Closed"]'); await p.waitForTimeout(30); s.closed = await p.$$eval('#rf-b tr', x => x.length);
    await p.goto(file + '#hr-uwait'); await p.waitForTimeout(150); s.uw = [await p.$$eval('#uw-b tr', x => x.length), await p.textContent('#uw-k'), await p.textContent('#uw-val')];
    await p.click('[data-uw="Allotted"]'); await p.waitForTimeout(30); s.uwA = await p.$$eval('#uw-b tr', x => x.length);
    await p.goto(file + '#hr-umast'); await p.waitForTimeout(150); s.um = [await p.$$eval('.um-d', x => x.length), await p.$$eval('.um-t tbody tr', x => x.length)];
    await p.goto(file + '#hr-audit'); await p.waitForTimeout(150); s.au = await p.$$eval('#au-b tr', x => x.length);
    await p.goto(file + '#hr-hiran'); await p.waitForTimeout(150); s.ha = [await p.$$eval('.ha-fr', x => x.length), await p.$$eval('#ha-lo tr', x => x.length)];
    await p.goto(file + '#hr-itacc'); await p.waitForTimeout(150); await p.click('#view-hr-itacc [data-nd="Asset register"]'); s.ia = await toast();
    await p.goto(file + '#hr-offers'); await p.waitForTimeout(150); await p.click('#view-hr-offers .hr2-seg button:nth-child(3)'); s.of = await p.$eval('#view-hr-offers .hr2-seg .on', x => x.textContent);
    // Positions page removed in fix79
    //     await p.goto(file + '#hr-pos'); await p.waitForTimeout(150); s.pos = [await p.$$eval('#hrp-pos tr', x => x.length), await p.textContent('#view-hr-pos .crumb')];
    await p.goto(file + '#hr-addemp'); await p.waitForTimeout(150); s.addemp = await p.evaluate(() => [!document.getElementById('view-tm-addemp').hidden, !document.getElementById('hr-sub').hidden, document.getElementById('team-sub').hidden]);
    await p.goto(file + '#tm-addemp'); await p.waitForTimeout(150); s.tmAddemp = await p.evaluate(() => [!document.getElementById('view-tm-addemp').hidden, !document.getElementById('team-sub').hidden]);
    console.log(W, JSON.stringify({ items: items.length, bad, groups, s }));
    await p.close();
  }
  console.log('errs', errs); await b.close();
})();
