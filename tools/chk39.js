const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({viewport:{width:1600,height:900}});
  const errs=[]; p.on('pageerror',e=>errs.push(e.message));
  const dir='/tmp/claude-0/-home-user/f7db019a-fc06-5e38-ba68-be3fbdbacbb4/scratchpad/';
  await p.goto('file://'+dir+'mms-home.html#mt-hlp-read'); await p.waitForTimeout(400);
  await p.click('#hlp-new'); await p.waitForTimeout(200);
  await p.screenshot({path:dir+'dre-new.png'});
  await p.click('#dre-save'); await p.waitForTimeout(100); const t0 = await p.textContent('#toast'); const stillOpen = await p.evaluate(()=>document.querySelector('#dre').open);
  await p.fill('#dre-close','191.8'); await p.fill('#dre-dclose','68'); await p.fill('#dre-tank','2');
  await p.click('#dre-save'); await p.waitForTimeout(200);
  const last = await p.evaluate(()=>['#hlp-body','#ds-body','#wt-body'].map(id=>{const r=document.querySelectorAll(id+' tr');return r[r.length-1].innerText.replace(/\s+/g,' ')}));
  // edit mode still right
  await p.click('#hlp-body .hlp-ed >> nth=0'); await p.waitForTimeout(150);
  const ed = await p.evaluate(()=>[document.querySelector('#dre-t').textContent, document.querySelector('#dre-open-w').hidden, document.querySelector('#dre-save').textContent]);
  console.log(JSON.stringify({t0,stillOpen,last,ed,errs})); await b.close();
})();
