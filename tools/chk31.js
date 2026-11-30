const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({viewport:{width:1600,height:900}});
  const errs=[]; p.on('pageerror',e=>errs.push(e.message));
  const dir='/tmp/claude-0/-home-user/f7db019a-fc06-5e38-ba68-be3fbdbacbb4/scratchpad/';
  await p.goto('file://'+dir+'mms-home.html#mt-hlp-read'); await p.waitForTimeout(400);
  const r = await p.evaluate(()=>({sh:document.documentElement.scrollHeight, sw:document.documentElement.scrollWidth,
    vis:!document.querySelector('#view-mt-hlp-read').hidden, home:document.querySelector('#view-home').hidden,
    sub:!document.querySelector('#mt-sub').hidden, hlp:!document.querySelector('#hlp-sub').hidden,
    tw:(()=>{const w=document.querySelector('#view-mt-hlp-read .tbl-wrap');return [w.scrollWidth,w.clientWidth]})(),
    r1h:document.querySelector('.hlp-tbl thead tr').getBoundingClientRect().height, title:document.title}));
  await p.screenshot({path:dir+'hlp.png', fullPage:true});
  await p.click('#hlp-new'); const t = await p.textContent('#toast');
  await p.click('a[data-fv="mt-hlp"]'); await p.waitForTimeout(200); const dash = await p.evaluate(()=>!document.querySelector('#view-mt-hlp').hidden && !document.querySelector('#hlp-sub').hidden);
  await p.click('a[data-view="portal"]'); await p.waitForTimeout(200); const att = await p.evaluate(()=>!document.querySelector('#view-mp-overview').hidden && document.querySelector('#mt-sub').hidden);
  await p.setViewportSize({width:1280,height:900}); await p.goto('file://'+dir+'mms-home.html#mt-hlp-read'); await p.waitForTimeout(300);
  const sw2 = await p.evaluate(()=>document.documentElement.scrollWidth);
  await p.emulateMedia({colorScheme:'dark'}); await p.setViewportSize({width:1600,height:900}); await p.screenshot({path:dir+'hlp-dark.png'});
  console.log(JSON.stringify({r,t,dash,att,sw2,errs})); await b.close();
})();
