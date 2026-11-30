const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({viewport:{width:1600,height:900}});
  const errs=[]; p.on('pageerror',e=>errs.push(e.message));
  const base='file:///tmp/claude-0/-home-user/f7db019a-fc06-5e38-ba68-be3fbdbacbb4/scratchpad/mms-home.html';
  await p.goto(base+'#perf'); await p.waitForTimeout(400);
  await p.hover('#mt-chart .hover-col[data-i="1"]'); await p.waitForTimeout(100);
  const tip = await p.evaluate(()=>document.querySelector('#mt-wrap .tip').innerText);
  const i1 = await p.evaluate(()=>({sh:document.documentElement.scrollHeight, sw:document.documentElement.scrollWidth}));
  await p.screenshot({path:'/tmp/claude-0/-home-user/f7db019a-fc06-5e38-ba68-be3fbdbacbb4/scratchpad/perf.png', fullPage:true});
  await p.click('a[data-fv="goals"]'); await p.waitForTimeout(300);
  await p.check('input[data-sel]:nth-of-type(1) >> nth=1');
  const i2 = await p.evaluate(()=>({sh:document.documentElement.scrollHeight, sw:document.documentElement.scrollWidth, rows:document.querySelectorAll('#emp-body tr').length, bulk:document.querySelector('#bulk-n').textContent}));
  await p.screenshot({path:'/tmp/claude-0/-home-user/f7db019a-fc06-5e38-ba68-be3fbdbacbb4/scratchpad/goals.png', fullPage:true});
  await p.click('a[data-view="founder"]'); await p.waitForTimeout(200);
  const i3 = await p.evaluate(()=>!document.querySelector('#view-founder').hidden);
  console.log(JSON.stringify({tip,i1,i2,i3,errs})); await b.close();
})();
