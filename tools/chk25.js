const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({viewport:{width:1600,height:900}, deviceScaleFactor:2});
  const errs=[]; p.on('pageerror',e=>errs.push(e.message));
  const dir='/tmp/claude-0/-home-user/f7db019a-fc06-5e38-ba68-be3fbdbacbb4/scratchpad/';
  await p.goto('file://'+dir+'mms-home.html#mp-profile'); await p.waitForTimeout(400);
  await p.click('[data-side="back"]');
  const ov = await p.evaluate(()=>{ const c=document.querySelector('#idc-back'); return {sh:c.scrollHeight, h:c.clientHeight}; });
  const el = await p.$('#idc-back'); await el.screenshot({path:dir+'idb.png'});
  const ql = await p.evaluate(()=>[...document.querySelectorAll('.mp-ql b')].map(b=>[b.textContent, Math.round(b.getBoundingClientRect().height), b.scrollWidth>b.clientWidth]));
  console.log(JSON.stringify({ov,ql,errs})); await b.close();
})();
