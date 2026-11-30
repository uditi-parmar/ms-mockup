const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({viewport:{width:1600,height:900}});
  const errs=[]; p.on('pageerror',e=>errs.push(e.message));
  const dir='/tmp/claude-0/-home-user/f7db019a-fc06-5e38-ba68-be3fbdbacbb4/scratchpad/';
  await p.goto('file://'+dir+'mms-home.html#mp-goals'); await p.waitForTimeout(400);
  await p.screenshot({path:dir+'goals3.png'});
  const r = await p.evaluate(()=>({ovShort:!!document.querySelector('#view-mp-overview .mp-short'), sh:document.documentElement.scrollHeight}));
  console.log(JSON.stringify({r,errs})); await b.close();
})();
