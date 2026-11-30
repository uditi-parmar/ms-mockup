const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({viewport:{width:1600,height:900}});
  const errs=[]; p.on('pageerror',e=>errs.push(e.message));
  await p.goto('file:///tmp/claude-0/-home-user/f7db019a-fc06-5e38-ba68-be3fbdbacbb4/scratchpad/mms-home.html#founder'); await p.waitForTimeout(300);
  await p.click('[data-ftab="okr"]'); await p.waitForTimeout(200);
  await p.click('#okr-body tr.okr-row .caret-btn');
  await p.screenshot({path:'/tmp/claude-0/-home-user/f7db019a-fc06-5e38-ba68-be3fbdbacbb4/scratchpad/okr.png', fullPage:true});
  await p.click('[data-okrteam="loc"]'); await p.waitForTimeout(200);
  const info = await p.evaluate(()=>({sh:document.documentElement.scrollHeight, sw:document.documentElement.scrollWidth, rows:[...document.querySelectorAll('#okr-loc-body tr.okr-row')].filter(r=>!r.hidden).length}));
  await p.screenshot({path:'/tmp/claude-0/-home-user/f7db019a-fc06-5e38-ba68-be3fbdbacbb4/scratchpad/loc.png', fullPage:true});
  await p.click('[data-drawer="Location performance"]'); await p.waitForTimeout(200);
  const dr = await p.evaluate(()=>({n:document.querySelectorAll('#dr-body tbody tr').length, note:document.querySelector('#dr-note').textContent}));
  console.log(JSON.stringify({info,dr,errs})); await b.close();
})();
