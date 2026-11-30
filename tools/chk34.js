const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({viewport:{width:1600,height:900}});
  const errs=[]; p.on('pageerror',e=>errs.push(e.message));
  const dir='/tmp/claude-0/-home-user/f7db019a-fc06-5e38-ba68-be3fbdbacbb4/scratchpad/';
  await p.goto('file://'+dir+'mms-home.html#mt-hlp-read'); await p.waitForTimeout(400);
  const el = await p.$('#view-mt-hlp-read .hlp-util'); await el.screenshot({path:dir+'hlp-tbl.png'});
  await p.click('.hlp-ph'); await p.waitForTimeout(200); await p.screenshot({path:dir+'hlp-dlg.png'});
  await p.keyboard.press('Escape'); const open = await p.evaluate(()=>document.querySelector('#hlp-photo').open);
  const sw = await p.evaluate(()=>document.documentElement.scrollWidth);
  console.log(JSON.stringify({open,sw,errs})); await b.close();
})();
