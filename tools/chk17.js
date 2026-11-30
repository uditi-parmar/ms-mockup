const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({viewport:{width:1600,height:900}});
  const errs=[]; p.on('pageerror',e=>errs.push(e.message));
  const dir='/tmp/claude-0/-home-user/f7db019a-fc06-5e38-ba68-be3fbdbacbb4/scratchpad/';
  await p.goto('file://'+dir+'mms-home.html'); await p.waitForTimeout(300);
  await p.click('a[data-view="dash"]'); await p.waitForTimeout(400);
  const v = await p.evaluate(()=>({ov:!document.querySelector('#view-db-overview').hidden, home:document.querySelector('#view-home').hidden, sw:document.documentElement.scrollWidth, sh:document.documentElement.scrollHeight}));
  await p.screenshot({path:dir+'db.png'});
  await p.click('[data-add="gmv"]');
  await p.dragAndDrop('[data-w="w4"]', '[data-w="w0"]');
  const order = await p.evaluate(()=>[...document.querySelectorAll('#wgrid [data-w]')].map(x=>x.dataset.w).join(','));
  const cnt = await p.evaluate(()=>document.querySelector('#db-count').textContent);
  await p.click('a[data-bld]'); await p.waitForTimeout(200);
  const f = await p.evaluate(()=>({feeds:!document.querySelector('#view-db-feeds').hidden, bld:!document.querySelector('#bld-sub').hidden}));
  await p.click('a[data-view="founder"]'); await p.waitForTimeout(200);
  const fo = await p.evaluate(()=>({founder:!document.querySelector('#view-founder').hidden, dashsub:document.querySelector('#dash-sub').hidden}));
  console.log(JSON.stringify({v,order,cnt,f,fo,errs})); await b.close();
})();
