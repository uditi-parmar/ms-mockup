const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({viewport:{width:1600,height:900}});
  const errs=[]; p.on('pageerror',e=>errs.push(e.message));
  const dir='/tmp/claude-0/-home-user/f7db019a-fc06-5e38-ba68-be3fbdbacbb4/scratchpad/';
  await p.goto('file://'+dir+'mms-home.html#mt-hlp-read'); await p.waitForTimeout(400);
  const u = await p.$$('#view-mt-hlp-read .hlp-util');
  await u[0].screenshot({path:dir+'hlp-el.png'}); await u[1].screenshot({path:dir+'hlp-ds.png'});
  await p.click('#ds-body .hlp-ed >> nth=15'); await p.waitForTimeout(150);
  await p.fill('#he-close', '60'); await p.screenshot({path:dir+'hlp-ed.png'});
  await p.click('#hlp-edit .btn-solid'); await p.waitForTimeout(150);
  const row = await p.evaluate(()=>document.querySelectorAll('#ds-body tr')[15].innerText.replace(/\s+/g,' '));
  await p.click('#hlp-body .hlp-ed >> nth=0'); await p.fill('#he-used','500'); await p.click('#hlp-edit .btn-solid'); await p.waitForTimeout(150);
  const row2 = await p.evaluate(()=>document.querySelectorAll('#hlp-body tr')[0].innerText.replace(/\s+/g,' '));
  const sw = await p.evaluate(()=>document.documentElement.scrollWidth);
  console.log(JSON.stringify({row,row2,sw,errs})); await b.close();
})();
