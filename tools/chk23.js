const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({viewport:{width:1600,height:900}});
  const errs=[]; p.on('pageerror',e=>errs.push(e.message));
  const dir='/tmp/claude-0/-home-user/f7db019a-fc06-5e38-ba68-be3fbdbacbb4/scratchpad/';
  await p.goto('file://'+dir+'mms-home.html#mp-profile'); await p.waitForTimeout(400);
  await p.fill('#pw-cur','x'); await p.fill('#pw-new','Strong#Pass9'); await p.fill('#pw-conf','Strong#Pass9');
  const en = await p.evaluate(()=>!document.querySelector('#pw-go').disabled);
  await p.selectOption('#idc-bgsel','O+');
  const bg = await p.evaluate(()=>document.querySelector('#idc-bg').textContent);
  const el = await p.$('.id-row'); await el.screenshot({path:dir+'idrow.png'});
  const sw = await p.evaluate(()=>document.documentElement.scrollWidth);
  console.log(JSON.stringify({en,bg,sw,errs})); await b.close();
})();
