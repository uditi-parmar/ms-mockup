const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({viewport:{width:1600,height:900}});
  const errs=[]; p.on('pageerror',e=>errs.push(e.message));
  const dir='/tmp/claude-0/-home-user/f7db019a-fc06-5e38-ba68-be3fbdbacbb4/scratchpad/';
  await p.goto('file://'+dir+'mms-home.html#perf'); await p.waitForTimeout(400);
  await p.screenshot({path:dir+'perf.png'});
  await p.goto('file://'+dir+'mms-home.html#goals'); await p.reload(); await p.waitForTimeout(300);
  let boxes = await p.$$('input[data-sel]'); await boxes[1].click({modifiers:['Shift']});
  boxes = await p.$$('input[data-sel]'); await boxes[5].click();
  const n = await p.evaluate(()=>document.querySelector('#bulk-n').textContent);
  await p.screenshot({path:dir+'goals.png', fullPage:true});
  console.log(JSON.stringify({n,errs})); await b.close();
})();
