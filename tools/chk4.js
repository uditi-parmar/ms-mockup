const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({viewport:{width:1600,height:900}});
  const errs=[]; p.on('pageerror',e=>errs.push(e.message));
  const base='file:///tmp/claude-0/-home-user/f7db019a-fc06-5e38-ba68-be3fbdbacbb4/scratchpad/mms-home.html';
  await p.goto(base); await p.waitForTimeout(200);
  await p.click('a[data-view="founder"]'); await p.waitForTimeout(400);
  const sel = await p.evaluate(()=>document.querySelector('[data-ftab="revenue"]').getAttribute('aria-selected'));
  await p.hover('#rev-chart .rbar[data-i="5"]'); await p.waitForTimeout(150);
  await p.screenshot({path:'/tmp/claude-0/-home-user/f7db019a-fc06-5e38-ba68-be3fbdbacbb4/scratchpad/rev.png'});
  await p.click('[data-ftab="hr"]'); await p.waitForTimeout(400);
  await p.hover('#hc-chart .xbar[data-i="3"]'); await p.waitForTimeout(150);
  const info = await p.evaluate(()=>({sh:document.documentElement.scrollHeight, sw:document.documentElement.scrollWidth, tips:[...document.querySelectorAll('.tip')].map(t=>t.hidden?'':t.innerText)}));
  await p.screenshot({path:'/tmp/claude-0/-home-user/f7db019a-fc06-5e38-ba68-be3fbdbacbb4/scratchpad/hr.png', fullPage:true});
  console.log(JSON.stringify({sel,info,errs})); await b.close();
})();
