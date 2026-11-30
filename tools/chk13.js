const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({viewport:{width:1600,height:900}});
  const errs=[]; p.on('pageerror',e=>errs.push(e.message));
  const dir='/tmp/claude-0/-home-user/f7db019a-fc06-5e38-ba68-be3fbdbacbb4/scratchpad/';
  await p.goto('file://'+dir+'mms-home.html#ezee'); await p.waitForTimeout(300);
  const ez = await p.evaluate(()=>[...document.querySelectorAll('.ez-top select')].map(s=>Math.round(s.getBoundingClientRect().top)));
  await p.click('a[data-ctl]'); await p.waitForTimeout(300);
  await p.click('#al-body [data-raw="0"]');
  await p.click('#al-chips [data-g="ASSET"]');
  const a = await p.evaluate(()=>({rows:document.querySelectorAll('#al-body tr.al-row').length, cnt:document.querySelector('#al-count').textContent, sw:document.documentElement.scrollWidth}));
  await p.click('#al-chips [data-g="ALL"]');
  await p.screenshot({path:dir+'audit.png'});
  await p.click('a[data-fv="typography"]'); await p.waitForTimeout(400);
  await p.selectOption('#ty-head','DM Sans'); await p.fill('[data-k="page"]','24');
  const t = await p.evaluate(()=>({pair:document.querySelector('#pv-pair').textContent, page:getComputedStyle(document.querySelector('.pv-page')).fontSize, sh:document.documentElement.scrollHeight, sw:document.documentElement.scrollWidth}));
  await p.screenshot({path:dir+'typo.png', fullPage:true});
  console.log(JSON.stringify({ez,a,t,errs})); await b.close();
})();
