const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({viewport:{width:1600,height:900}});
  const errs=[]; p.on('pageerror',e=>errs.push(e.message));
  await p.goto('file:///tmp/claude-0/-home-user/f7db019a-fc06-5e38-ba68-be3fbdbacbb4/scratchpad/mms-home.html#founder'); await p.waitForTimeout(300);
  await p.hover('#rev-chart .rbar[data-i="1"]'); await p.waitForTimeout(100);
  const t1 = await p.evaluate(()=>document.querySelector('#chart-wrap .tip').innerText);
  await p.click('[data-ftab="hr"]'); await p.waitForTimeout(300);
  const hrH = await p.evaluate(()=>document.documentElement.scrollHeight);
  await p.screenshot({path:'/tmp/claude-0/-home-user/f7db019a-fc06-5e38-ba68-be3fbdbacbb4/scratchpad/hr.png', fullPage:true});
  await p.click('[data-ftab="ops"]'); await p.waitForTimeout(300);
  const info = await p.evaluate(()=>({sh:document.documentElement.scrollHeight, sw:document.documentElement.scrollWidth}));
  await p.screenshot({path:'/tmp/claude-0/-home-user/f7db019a-fc06-5e38-ba68-be3fbdbacbb4/scratchpad/ops.png', fullPage:true});
  console.log(JSON.stringify({t1,hrH,info,errs})); await b.close();
})();
