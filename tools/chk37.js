const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({viewport:{width:1600,height:900}});
  const errs=[]; p.on('pageerror',e=>errs.push(e.message));
  const dir='/tmp/claude-0/-home-user/f7db019a-fc06-5e38-ba68-be3fbdbacbb4/scratchpad/';
  await p.goto('file://'+dir+'mms-home.html#mt-hlp-read'); await p.waitForTimeout(400);
  const u = await p.$$('#view-mt-hlp-read .hlp-util');
  await u[2].screenshot({path:dir+'hlp-wt.png'});
  await p.click('#wt-body .hlp-ed >> nth=1'); await p.fill('#he-n','5'); await p.click('#hlp-edit .btn-solid'); await p.waitForTimeout(150);
  const row = await p.evaluate(()=>document.querySelectorAll('#wt-body tr')[1].innerText.replace(/\s+/g,' '));
  const sw = await p.evaluate(()=>[document.documentElement.scrollWidth, document.documentElement.scrollHeight]);
  console.log(JSON.stringify({row,sw,errs})); await b.close();
})();
