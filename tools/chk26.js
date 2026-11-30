const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({viewport:{width:1600,height:900}});
  const errs=[]; p.on('pageerror',e=>errs.push(e.message));
  const dir='/tmp/claude-0/-home-user/f7db019a-fc06-5e38-ba68-be3fbdbacbb4/scratchpad/';
  await p.goto('file://'+dir+'mms-home.html#mp-overview'); await p.waitForTimeout(400);
  await p.screenshot({path:dir+'mp-ov.png'});
  const sub = await p.evaluate(()=>[...document.querySelectorAll('#prof-sub a')].map(a=>a.textContent));
  await p.goto('file://'+dir+'mms-home.html#mp-policy'); await p.reload(); await p.waitForTimeout(300);
  await p.screenshot({path:dir+'hrp.png'});
  await p.goto('file://'+dir+'mms-home.html#mp-goals'); await p.reload(); await p.waitForTimeout(300);
  await p.screenshot({path:dir+'goals2.png'});
  await p.goto('file://'+dir+'mms-home.html#mp-profile'); await p.reload(); await p.waitForTimeout(300);
  await p.click('[data-jump="idc-h"]'); await p.waitForTimeout(700);
  const y = await p.evaluate(()=>Math.round(document.getElementById('idc-h').getBoundingClientRect().top));
  console.log(JSON.stringify({sub,y,errs})); await b.close();
})();
