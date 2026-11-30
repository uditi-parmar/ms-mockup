const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({viewport:{width:1600,height:900}});
  const dir='/tmp/claude-0/-home-user/f7db019a-fc06-5e38-ba68-be3fbdbacbb4/scratchpad/';
  await p.goto('file://'+dir+'mms-home.html#mt-hlp-read'); await p.waitForTimeout(300);
  await p.evaluate(()=>document.querySelector('.nav a[data-view="maint"]').scrollIntoView());
  await p.screenshot({path:dir+'hlp-nav.png', clip:{x:0,y:500,width:280,height:400}});
  await p.emulateMedia({colorScheme:'dark'}); await p.evaluate(()=>window.scrollTo(0,0)); await p.screenshot({path:dir+'hlp-dark.png'});
  await b.close();
})();
