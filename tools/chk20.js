const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({viewport:{width:1400,height:900}});
  const dir='/tmp/claude-0/-home-user/f7db019a-fc06-5e38-ba68-be3fbdbacbb4/scratchpad/';
  await p.goto('file://'+dir+'mms-home.html#db-overview'); await p.waitForTimeout(400); await p.evaluate(()=>{document.querySelector('[data-w="w2"]').style.width='270px';}); await p.waitForTimeout(100);
  const r = await p.evaluate(()=>{ const c=document.querySelector('[data-w="w2"]'), cr=c.getBoundingClientRect();
    const out=[...c.querySelectorAll('.bv,.gv b,.gv em,.bl')].filter(e=>e.offsetParent).map(e=>e.getBoundingClientRect()).filter(x=>x.right>cr.right-1||x.left<cr.left+1).length;
    return {cardW:Math.round(cr.width), outside:out}; });
  const el = await p.$('[data-w="w2"]'); await el.screenshot({path:dir+'gmv.png'});
  console.log(JSON.stringify(r)); await b.close();
})();
