const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({viewport:{width:1600,height:900}});
  const errs=[]; p.on('pageerror',e=>errs.push(e.message));
  await p.goto('file:///tmp/claude-0/-home-user/f7db019a-fc06-5e38-ba68-be3fbdbacbb4/scratchpad/mms-home.html#founder'); await p.waitForTimeout(300);
  await p.click('[data-ftab="finance"]'); await p.waitForTimeout(200);
  const seg = await p.$('#donut .seg[data-i="3"]'); const bb = await seg.boundingBox(); await p.mouse.move(bb.x+8, bb.y+bb.height/2); await p.waitForTimeout(150);
  const info = await p.evaluate(()=>({sh:document.documentElement.scrollHeight, sw:document.documentElement.scrollWidth, tip:document.querySelector('#d-tip').innerText}));
  await p.screenshot({path:'/tmp/claude-0/-home-user/f7db019a-fc06-5e38-ba68-be3fbdbacbb4/scratchpad/fin.png', fullPage:true});
  console.log(JSON.stringify({info,errs})); await b.close();
})();
