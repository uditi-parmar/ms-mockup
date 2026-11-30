const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({viewport:{width:1600,height:900}});
  const errs=[]; p.on('pageerror',e=>errs.push(e.message));
  const dir='/tmp/claude-0/-home-user/f7db019a-fc06-5e38-ba68-be3fbdbacbb4/scratchpad/';
  await p.goto('file://'+dir+'mms-home.html#founder'); await p.waitForTimeout(300);
  await p.click('a[data-fv="ezee"]'); await p.waitForTimeout(300);
  await p.fill('#ez-from','2026-09-01'); await p.click('#ez-fin button[type=submit]');
  const msg = await p.evaluate(()=>document.querySelector('#ez-fin-msg').textContent);
  const info = await p.evaluate(()=>({sh:document.documentElement.scrollHeight, sw:document.documentElement.scrollWidth, vis:!document.querySelector('#view-ezee').hidden}));
  await p.screenshot({path:dir+'ezee.png', fullPage:true});
  console.log(JSON.stringify({msg,info,errs})); await b.close();
})();
