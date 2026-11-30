const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({viewport:{width:1600,height:900}});
  const errs=[]; p.on('pageerror',e=>errs.push(e.message));
  const dir='/tmp/claude-0/-home-user/f7db019a-fc06-5e38-ba68-be3fbdbacbb4/scratchpad/';
  await p.goto('file://'+dir+'mms-home.html#db-overview'); await p.waitForTimeout(400);
  const r = await p.evaluate(()=>({drill:document.querySelectorAll('.w-drill').length}));
  await p.screenshot({path:dir+'wcards.png', clip:{x:560,y:220,width:1020,height:680}});
  console.log(JSON.stringify({r,errs})); await b.close();
})();
