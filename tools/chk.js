const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({viewport:{width:1600,height:1000}});
  const errs=[]; p.on('pageerror',e=>errs.push(e.message));
  await p.goto('file:///tmp/claude-0/-home-user/f7db019a-fc06-5e38-ba68-be3fbdbacbb4/scratchpad/mms-home.html');
  await p.click('a[data-view="founder"]'); await p.waitForTimeout(300);
  const st = await p.evaluate(()=>({home:document.querySelector('#view-home').hidden, f:document.querySelector('#view-founder').hidden, sub:document.querySelector('#founder-sub').hidden, rows:document.querySelectorAll('#low-body tr').length, bars:document.querySelectorAll('#rev-chart rect').length, sw:document.documentElement.scrollWidth}));
  await p.screenshot({path:'/tmp/claude-0/-home-user/f7db019a-fc06-5e38-ba68-be3fbdbacbb4/scratchpad/founder.png'});
  await p.click('a[data-view="home"]'); await p.waitForTimeout(200);
  const st2 = await p.evaluate(()=>({home:document.querySelector('#view-home').hidden, tab:document.querySelector('[aria-selected="true"]')?.textContent}));
  console.log(JSON.stringify({st,st2,errs})); await b.close();
})();
