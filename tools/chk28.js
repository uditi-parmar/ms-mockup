const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({viewport:{width:1600,height:900}});
  const errs=[]; p.on('pageerror',e=>errs.push(e.message));
  const dir='/tmp/claude-0/-home-user/f7db019a-fc06-5e38-ba68-be3fbdbacbb4/scratchpad/';
  await p.goto('file://'+dir+'mms-home.html#mp-tds'); await p.waitForTimeout(400);
  const z = await p.evaluate(()=>({o:document.querySelector('#old-annual').textContent, n:document.querySelector('#new-annual').textContent, reco:document.querySelector('#tds-reco').textContent, sub:[...document.querySelectorAll('#pay-sub a')].map(a=>a.textContent), shown:!document.querySelector('#pay-sub').hidden}));
  await p.screenshot({path:dir+'tds.png', fullPage:true});
  await p.fill('#t-pinc','1500000'); await p.fill('#t-ppf','150000');
  const t = await p.evaluate(()=>({o:document.querySelector('#old-annual').textContent, n:document.querySelector('#new-annual').textContent, om:document.querySelector('#old-monthly').textContent, reco:document.querySelector('#tds-reco').textContent}));
  await p.goto('file://'+dir+'mms-home.html#mp-goals'); await p.reload(); await p.waitForTimeout(300);
  const g = await p.evaluate(()=>getComputedStyle(document.querySelector('#view-mp-goals')).rowGap);
  console.log(JSON.stringify({z,t,g,errs})); await b.close();
})();
