const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({viewport:{width:1600,height:900}});
  const errs=[]; p.on('pageerror',e=>errs.push(e.message));
  const dir='/tmp/claude-0/-home-user/f7db019a-fc06-5e38-ba68-be3fbdbacbb4/scratchpad/';
  await p.goto('file://'+dir+'mms-home.html#mp-att'); await p.waitForTimeout(400);
  const r = await p.evaluate(()=>({sh:document.documentElement.scrollHeight, sw:document.documentElement.scrollWidth, sub:[...document.querySelectorAll('#att-sub a')].map(a=>a.textContent), open:!document.querySelector('#att-sub').hidden, rows:document.querySelectorAll('#punch-body tr').length}));
  await p.screenshot({path:dir+'att.png', fullPage:true});
  await p.click('#cal-prev'); const oct = await p.evaluate(()=>document.querySelector('#cal-month').textContent);
  await p.click('a[data-fv="mp-holidays"]'); const hol = await p.evaluate(()=>!document.querySelector('#view-mp-holidays').hidden);
  console.log(JSON.stringify({r,oct,hol,errs})); await b.close();
})();
