const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({viewport:{width:1600,height:900}});
  await p.goto('file:///tmp/claude-0/-home-user/f7db019a-fc06-5e38-ba68-be3fbdbacbb4/scratchpad/mms-home.html#founder'); await p.waitForTimeout(300);
  await p.click('[data-ftab="finance"]'); await p.waitForTimeout(200);
  const bb = await (await p.$('#donut')).boundingBox(); await p.mouse.move(bb.x+26, bb.y+110); await p.waitForTimeout(150);
  console.log(await p.evaluate(()=>document.querySelector('#d-tip').innerText)); await b.close();
})();
