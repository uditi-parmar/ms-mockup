const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({viewport:{width:1440,height:900}});
  const errs=[]; p.on('pageerror',e=>errs.push(e.message));
  const dir='/tmp/claude-0/-home-user/f7db019a-fc06-5e38-ba68-be3fbdbacbb4/scratchpad/';
  await p.goto('file://'+dir+'mms-home.html#ezee'); await p.waitForTimeout(300);
  const ez = await p.evaluate(()=>[...document.querySelectorAll('.ez-top .card')].map(c=>Math.round(c.getBoundingClientRect().height)).concat([...document.querySelectorAll('.ez-top select')].map(s=>Math.round(s.getBoundingClientRect().top))));
  await p.screenshot({path:dir+'ez2.png', clip:{x:250,y:60,width:1190,height:300}});
  await p.goto('file://'+dir+'mms-home.html#audit-log'); await p.reload(); await p.waitForTimeout(300);
  const al = await p.evaluate(()=>{const w=document.querySelector('#al-tbl').parentElement; return {h:w.clientHeight, sh:w.scrollHeight, chips:!!document.querySelector('#al-chips'), sw:document.documentElement.scrollWidth}});
  await p.screenshot({path:dir+'audit.png'});
  await p.goto('file://'+dir+'mms-home.html#portals'); await p.reload(); await p.waitForTimeout(300);
  const gh = await p.evaluate(()=>[...document.querySelectorAll('.ghead .tg')].map(t=>Math.round(t.getBoundingClientRect().height)));
  await p.goto('file://'+dir+'mms-home.html#founder'); await p.reload(); await p.waitForTimeout(300);
  await p.click('[data-ftab="okr"]'); await p.click('[data-okrteam="loc"]');
  const loc = await p.evaluate(()=>[...document.querySelectorAll('#okr-loc-body tr.okr-row')].filter(r=>!r.hidden).length);
  console.log(JSON.stringify({ez,al,gh,loc,errs})); await b.close();
})();
