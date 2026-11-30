const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({viewport:{width:1600,height:900}});
  const errs=[]; p.on('pageerror',e=>errs.push(e.message));
  await p.goto('file:///tmp/claude-0/-home-user/f7db019a-fc06-5e38-ba68-be3fbdbacbb4/scratchpad/mms-home.html#founder');
  await p.waitForTimeout(400);
  const bar = await p.$('#rev-chart .rbar[data-i="0"]'); await bar.hover(); await p.waitForTimeout(150);
  const info = await p.evaluate(()=>({sh:document.documentElement.scrollHeight, sw:document.documentElement.scrollWidth, tip:document.querySelector('#tip').innerText}));
  await p.screenshot({path:'/tmp/claude-0/-home-user/f7db019a-fc06-5e38-ba68-be3fbdbacbb4/scratchpad/founder.png'});
  console.log(JSON.stringify({info,errs})); await b.close();
})();
