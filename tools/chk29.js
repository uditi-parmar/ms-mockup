const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({viewport:{width:1600,height:900}});
  const errs=[]; p.on('pageerror',e=>errs.push(e.message));
  const dir='/tmp/claude-0/-home-user/f7db019a-fc06-5e38-ba68-be3fbdbacbb4/scratchpad/';
  await p.goto('file://'+dir+'mms-home.html#mp-tds'); await p.waitForTimeout(400);
  await p.check('#t-senior');
  const r = await p.evaluate(()=>({sh:document.documentElement.scrollHeight, sw:document.documentElement.scrollWidth, bg:getComputedStyle(document.querySelector('#t-senior')).backgroundColor}));
  await p.evaluate(()=>document.querySelector('.tds-save').style.position='static');
  await p.screenshot({path:dir+'tds2.png', fullPage:true});
  console.log(JSON.stringify({r,errs})); await b.close();
})();
