const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({viewport:{width:1600,height:900}});
  const errs=[]; p.on('pageerror',e=>errs.push(e.message));
  const dir='/tmp/claude-0/-home-user/f7db019a-fc06-5e38-ba68-be3fbdbacbb4/scratchpad/';
  await p.goto('file://'+dir+'mms-home.html#mp-profile'); await p.waitForTimeout(400);
  await p.screenshot({path:dir+'brand.png', clip:{x:0,y:0,width:260,height:140}});
  const el = await p.$('#idc-front'); await el.screenshot({path:dir+'idc.png'});
  console.log(JSON.stringify({errs})); await b.close();
})();
