const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({viewport:{width:1600,height:900}});
  const errs=[]; p.on('pageerror',e=>errs.push(e.message));
  await p.goto('file:///tmp/claude-0/-home-user/f7db019a-fc06-5e38-ba68-be3fbdbacbb4/scratchpad/mms-home.html#founder'); await p.waitForTimeout(300);
  await p.click('[data-ftab="okr"]'); await p.waitForTimeout(300);
  await p.click('#okr-body .caret-btn[data-row="0"]');
  const info = await p.evaluate(()=>({sh:document.documentElement.scrollHeight, sw:document.documentElement.scrollWidth}));
  await p.screenshot({path:'/tmp/claude-0/-home-user/f7db019a-fc06-5e38-ba68-be3fbdbacbb4/scratchpad/okr.png', fullPage:true});
  await p.click('[data-ftab="ops"]'); await p.waitForTimeout(200);
  await p.click('[data-drawer="Deep cleaning"]'); await p.waitForTimeout(200);
  await p.fill('#dr-q','goa');
  const dr = await p.evaluate(()=>({open:!document.querySelector('#drawer').hidden, visible:[...document.querySelectorAll('#dr-body tbody tr')].filter(r=>!r.hidden).length, note:document.querySelector('#dr-note').textContent}));
  await p.screenshot({path:'/tmp/claude-0/-home-user/f7db019a-fc06-5e38-ba68-be3fbdbacbb4/scratchpad/drawer.png'});
  await p.keyboard.press('Escape');
  const closed = await p.evaluate(()=>document.querySelector('#drawer').hidden);
  console.log(JSON.stringify({info,dr,closed,errs})); await b.close();
})();
