const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({viewport:{width:1600,height:900}});
  const errs=[]; p.on('pageerror',e=>errs.push(e.message));
  const dir='/tmp/claude-0/-home-user/f7db019a-fc06-5e38-ba68-be3fbdbacbb4/scratchpad/';
  await p.goto('file://'+dir+'mms-home.html#mt-hlp-read'); await p.waitForTimeout(400);
  await p.click('#hlp-body .hlp-ed >> nth=0'); await p.waitForTimeout(200);
  await p.screenshot({path:dir+'dre.png'});
  const box = await p.evaluate(()=>{const d=document.querySelector('#dre');const b=d.querySelector('.dre-body');return [d.getBoundingClientRect().height,b.scrollHeight,b.clientHeight]});
  await p.setInputFiles('#dre-file', dir+'meter.webp');
  await p.fill('#dre-close','166.9'); await p.fill('#dre-dclose','70'); await p.fill('#dre-tank','4');
  await p.click('#dre .btn-solid'); await p.waitForTimeout(200);
  const rows = await p.evaluate(()=>['#hlp-body','#ds-body','#wt-body'].map(id=>document.querySelector(id+' tr').innerText.replace(/\s+/g,' ')));
  await p.emulateMedia({colorScheme:'dark'}); await p.click('#hlp-body .hlp-ed >> nth=0'); await p.waitForTimeout(200);
  await p.evaluate(()=>document.querySelector('#dre .dre-body').scrollTop=400); await p.screenshot({path:dir+'dre-dark.png'});
  console.log(JSON.stringify({box,rows,errs})); await b.close();
})();
